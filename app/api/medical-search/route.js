
function decodeEntities(value = "") {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) =>
      String.fromCodePoint(Number(n))
    )
    .replace(/&#x([0-9a-f]+);/gi, (_, n) =>
      String.fromCodePoint(parseInt(n, 16))
    );
}

function cleanText(value = "") {
  return decodeEntities(value)
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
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
      throw new Error("Source médicale indisponible.");
    }

    const xml = await response.text();

    const documents = [
      ...xml.matchAll(
        /<document\b[^>]*>([\s\S]*?)<\/document>/g
      )
    ];

    const results = documents.map(match => {
      const fields = {};

      for (const item of match[1].matchAll(
        /<content\b[^>]*name="([^"]+)"[^>]*>([\s\S]*?)<\/content>/g
      )) {
        const name = item[1];
        const value = cleanText(item[2]);

        if (!fields[name]) fields[name] = [];
        fields[name].push(value);
      }

      const rawUrl = fields.url?.[0] || "";

      let safeUrl = "";
      try {
        const parsed = new URL(rawUrl);
        if (parsed.protocol === "https:") {
          safeUrl = parsed.toString();
        }
      } catch {}

      return {
        title: fields.title?.[0] || "Sujet médical",
        summary:
          fields.FullSummary?.[0] ||
          fields.snippet?.[0] ||
          "",
        synonyms: fields.altTitle || [],
        source:
          fields.organizationName?.[0] ||
          "MedlinePlus",
        url: safeUrl
      };
    }).filter(item => item.title);

    return Response.json({
      query,
      source: "MedlinePlus",
      language: language === "healthTopicsSpanish" ? "es" : "en",
      count: results.length,
      results
    });

  } catch (error) {
    return Response.json(
      {
        error:
          "La recherche documentaire est momentanément indisponible."
      },
      { status: 502 }
    );
  }
}
