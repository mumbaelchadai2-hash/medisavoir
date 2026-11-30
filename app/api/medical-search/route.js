
function cleanHtml(value = "") {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) =>
      String.fromCodePoint(Number(code))
    )
    .replace(/\s+/g, " ")
    .trim();
}

function getAttribute(text, name) {
  const match = text.match(
    new RegExp(`${name}="([^"]*)"`)
  );
  return match ? cleanHtml(match[1]) : "";
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = (searchParams.get("q") || "").trim();
    const language = searchParams.get("lang") === "es"
      ? "healthTopicsSpanish"
      : "healthTopics";

    if (query.length < 2) {
      return Response.json(
        { error: "Entrez au moins deux caractères." },
        { status: 400 }
      );
    }

    const endpoint = new URL(
      "https://wsearch.nlm.nih.gov/ws/query"
    );

    endpoint.searchParams.set("db", language);
    endpoint.searchParams.set("term", query);
    endpoint.searchParams.set("rettype", "brief");
    endpoint.searchParams.set("retmax", "20");
    endpoint.searchParams.set("tool", "MediSavoir");

    const response = await fetch(endpoint.toString(), {
      next: { revalidate: 86400 }
    });

    if (!response.ok) {
      throw new Error("La source documentaire est momentanément indisponible.");
    }

    const xml = await response.text();
    const documents = [
      ...xml.matchAll(/<document\b([^>]*)>([\s\S]*?)<\/document>/g)
    ];

    const results = documents.map((document) => {
      const attributes = document[1];
      const body = document[2];

      const fields = {};
      for (const item of body.matchAll(
        /<content name="([^"]+)">([\s\S]*?)<\/content>/g
      )) {
        const key = item[1];
        const value = cleanHtml(item[2]);

        if (!fields[key]) fields[key] = [];
        fields[key].push(value);
      }

      return {
        title: fields.title?.[0] || "Sujet médical",
        summary: fields.FullSummary?.[0] || fields.snippet?.[0] || "",
        synonyms: fields.altTitle || [],
        categories: fields.groupName || [],
        source: fields.organizationName?.[0] || "National Library of Medicine",
        url: getAttribute(attributes, "url")
      };
    });

    return Response.json({
      query,
      source: "MedlinePlus – National Library of Medicine",
      language: language === "healthTopicsSpanish" ? "es" : "en",
      count: results.length,
      results
    });
  } catch (error) {
    return Response.json(
      { error: "Impossible d'effectuer la recherche médicale pour le moment." },
      { status: 502 }
    );
  }
}
