
const TERMES_MEDICAUX = {
  "cancer": ["cancer"],
  "cancer du poumon": ["lung cancer"],
  "cancer du sein": ["breast cancer"],
  "leucemie": ["leukemia"],
  "diabete": ["diabetes"],
  "diabete de type 2": ["type 2 diabetes"],
  "hypertension": ["high blood pressure"],
  "hypertension arterielle": ["high blood pressure"],
  "ebola": ["ebola virus disease"],
  "paludisme": ["malaria"],
  "malaria": ["malaria"],
  "sida": ["aids", "hiv infection"],
  "vih": ["hiv infection"],
  "tuberculose": ["tuberculosis"],
  "pneumonie": ["pneumonia"],
  "asthme": ["asthma"],
  "alzheimer": ["alzheimer disease"],
  "insuffisance renale": ["kidney failure"],
  "insuffisance cardiaque": ["heart failure"],
  "hepatite": ["hepatitis"],
  "anemie": ["anemia"],
  "epilepsie": ["epilepsy"],
  "depression": ["depression"],
  "obesite": ["obesity"],
  "meningite": ["meningitis"],
  "cholera": ["cholera"],
  "dengue": ["dengue"],
  "anatomie humaine": ["human anatomy"],
  "coeur": ["heart anatomy"],
  "cerveau": ["brain anatomy"],
  "reins": ["kidney anatomy"],
  "foie": ["liver anatomy"]
};

function normaliser(texte = "") {
  return texte
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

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

function extraireDocuments(xml) {
  const documents = [
    ...xml.matchAll(
      /<document\b[^>]*>([\s\S]*?)<\/document>/g
    )
  ];

  return documents.map(match => {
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

      if (
        parsed.protocol === "https:" &&
        parsed.hostname.endsWith("nih.gov")
      ) {
        safeUrl = parsed.toString();
      }
    } catch {}

    return {
      title: fields.title?.[0] || "",
      summary:
        fields.FullSummary?.[0] ||
        fields.snippet?.[0] ||
        "",
      synonyms: fields.altTitle || [],
      source: fields.organizationName?.[0] || "MedlinePlus",
      url: safeUrl
    };
  }).filter(item => item.title);
}

async function rechercherMedlinePlus(terme) {
  const endpoint = new URL(
    "https://wsearch.nlm.nih.gov/ws/query"
  );

  endpoint.searchParams.set("db", "healthTopics");
  endpoint.searchParams.set("term", terme);
  endpoint.searchParams.set("rettype", "brief");
  endpoint.searchParams.set("retmax", "15");
  endpoint.searchParams.set("tool", "MediSavoir");

  const response = await fetch(endpoint.toString(), {
    signal: AbortSignal.timeout(12000),
    headers: {
      Accept: "application/xml"
    },
    next: {
      revalidate: 86400
    }
  });

  if (!response.ok) {
    throw new Error("Source documentaire indisponible");
  }

  const xml = await response.text();

  return extraireDocuments(xml);
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const query = (searchParams.get("q") || "").trim();

  if (query.length < 2 || query.length > 150) {
    return Response.json(
      {
        error: "Entrez un terme de recherche valide."
      },
      { status: 400 }
    );
  }

  try {
    const termeNormalise = normaliser(query);

    const variantes = TERMES_MEDICAUX[termeNormalise] || [];

    const recherches = [
      query,
      ...variantes
    ];

    const uniques = [...new Set(recherches)];

    const reponses = await Promise.allSettled(
      uniques.map(terme => rechercherMedlinePlus(terme))
    );

    const results = [];
    const titres = new Set();

    let sourceDisponible = false;

    for (const reponse of reponses) {
      if (reponse.status !== "fulfilled") continue;

      sourceDisponible = true;

      for (const item of reponse.value) {
        const identifiant = normaliser(item.title);

        if (!identifiant || titres.has(identifiant)) continue;

        titres.add(identifiant);
        results.push(item);
      }
    }

    return Response.json(
      {
        query,
        translatedTerms: variantes,
        source: "MedlinePlus",
        language: "en",
        count: results.length,
        sourceAvailable: sourceDisponible,
        results,
        message: results.length
          ? "Documents médicaux trouvés."
          : sourceDisponible
            ? "Aucun document correspondant trouvé dans cette source."
            : "La source documentaire est momentanément indisponible."
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400"
        }
      }
    );

  } catch (error) {
    console.error("MediSavoir Medical Search:", error);

    return Response.json(
      {
        query,
        source: "MedlinePlus",
        count: 0,
        results: [],
        sourceAvailable: false,
        error: "Le service documentaire est momentanément indisponible."
      },
      { status: 502 }
    );
  }
}
