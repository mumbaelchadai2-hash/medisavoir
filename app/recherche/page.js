
"use client";

import { useState } from "react";

function simplifier(texte = "") {
  const dico = [
    ["pathologie", "maladie"],
    ["thrombose", "formation d'un caillot sanguin"],
    ["hypertension", "pression artérielle trop élevée"],
    ["inflammation", "réaction de défense de l'organisme"],
    ["chronique", "qui dure longtemps"],
    ["aiguë", "qui apparaît rapidement"],
    ["étiologie", "cause de la maladie"],
    ["diagnostic", "identification d'une maladie"],
    ["thérapeutique", "traitement"],
    ["prophylaxie", "prévention"],
    ["hémorragie", "saignement"],
    ["œdème", "gonflement lié à un excès de liquide"],
    ["cardiovasculaire", "du cœur et des vaisseaux sanguins"],
    ["neurologique", "du cerveau et des nerfs"],
    ["rénal", "des reins"],
    ["hépatique", "du foie"]
  ];

  let resultat = texte;

  dico.forEach(([mot, explication]) => {
    resultat = resultat.replace(
      new RegExp(`\\b${mot}\\b`, "gi"),
      explication
    );
  });

  return resultat;
}

export default function Recherche() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [simple, setSimple] = useState(false);
  const [searched, setSearched] = useState(false);

  async function chercher() {
    const terme = q.trim();

    if (terme.length < 2) {
      setError("Veuillez entrer au moins deux caractères.");
      return;
    }

    setLoading(true);
    setError("");
    setResults([]);
    setSearched(true);
    setSimple(false);

    let resultats = [];

    try {
      // 1. Recherche dans le moteur documentaire MediSavoir
      const response = await fetch(
        `/api/medical-search?q=${encodeURIComponent(terme)}&lang=en`
      );

      if (response.ok) {
        const data = await response.json();

        if (Array.isArray(data.results)) {
          resultats = data.results.map(item => ({
            title: item.title,
            summary: item.summary || "Résumé non disponible.",
            source: item.source || "MedlinePlus",
            url: item.url || "",
            type: "documentaire"
          }));
        }
      }
    } catch (e) {
      console.error("Erreur moteur MediSavoir:", e);
    }

    // 2. Si aucune réponse, consulter Wikipédia français
    if (resultats.length === 0) {
      try {
        const response = await fetch(
          `https://fr.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(terme)}`
        );

        if (response.ok) {
          const data = await response.json();

          if (data.extract) {
            resultats.push({
              title: data.title || terme,
              summary: data.extract,
              source: "Wikipédia français",
              url: data.content_urls?.desktop?.page || "",
              image: data.thumbnail?.source || "",
              type: "encyclopedique"
            });
          }
        }
      } catch (e) {
        console.error("Erreur Wikipédia:", e);
      }
    }

    if (resultats.length === 0) {
      setError(
        "Aucun document trouvé dans les sources actuellement connectées. Essayez un autre terme."
      );
    }

    setResults(resultats);
    setLoading(false);
  }

  return (
    <main style={{
      padding: 20,
      fontFamily: "Arial, sans-serif",
      maxWidth: 850,
      margin: "auto",
      background: "#f5f7fa",
      minHeight: "100vh"
    }}>

      <a href="/" style={{ color: "#173451" }}>
        ← Retour Accueil
      </a>

      <h1 style={{ color: "#173451" }}>
        🌍 Recherche Universelle MediSavoir
      </h1>

      <p style={{ color: "#555" }}>
        Médecine, santé publique, anatomie, maladies,
        pharmacologie et connaissances scientifiques.
      </p>

      <div style={{
        display: "flex",
        gap: 8,
        flexWrap: "wrap"
      }}>
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          onKeyDown={e => e.key === "Enter" && chercher()}
          placeholder="Rechercher une maladie ou un sujet médical..."
          style={{
            flex: 1,
            minWidth: 180,
            padding: 15,
            borderRadius: 12,
            border: "1px solid #ccc",
            fontSize: 16
          }}
        />

        <button
          onClick={chercher}
          disabled={loading}
          style={{
            padding: "14px 20px",
            borderRadius: 12,
            border: "none",
            background: "#173451",
            color: "white",
            fontWeight: "bold"
          }}
        >
          {loading ? "Recherche..." : "Chercher"}
        </button>
      </div>

      <div style={{
        display: "flex",
        gap: 10,
        marginTop: 16,
        flexWrap: "wrap"
      }}>
        <a href="/bibliotheque"
          style={{
            background: "#1769aa",
            color: "white",
            padding: 12,
            borderRadius: 10,
            textDecoration: "none"
          }}>
          📚 Bibliothèque
        </a>

        <a href="/cours"
          style={{
            background: "#198754",
            color: "white",
            padding: 12,
            borderRadius: 10,
            textDecoration: "none"
          }}>
          🎓 Cours médicaux
        </a>
      </div>

      {loading && (
        <p style={{ textAlign: "center", padding: 25 }}>
          🔎 Recherche dans les ressources documentaires...
        </p>
      )}

      {error && (
        <div style={{
          background: "#fff3cd",
          padding: 15,
          borderRadius: 10,
          marginTop: 20,
          color: "#664d03"
        }}>
          ⚠️ {error}
        </div>
      )}

      {results.map((item, index) => (
        <article
          key={index}
          style={{
            background: "white",
            padding: 20,
            marginTop: 20,
            borderRadius: 14,
            border: "1px solid #ddd"
          }}
        >
          <h2 style={{ color: "#173451" }}>
            {item.title}
          </h2>

          <p style={{
            fontSize: 12,
            color: "#777"
          }}>
            Source documentaire : {item.source}
          </p>

          {item.image && (
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: "100%",
                maxHeight: 240,
                objectFit: "cover",
                borderRadius: 10
              }}
            />
          )}

          <div style={{
            display: "flex",
            gap: 8,
            margin: "15px 0"
          }}>
            <button
              onClick={() => setSimple(false)}
              style={{
                flex: 1,
                padding: 10,
                border: "none",
                borderRadius: 8,
                background: !simple ? "#173451" : "#eee",
                color: !simple ? "white" : "#222"
              }}>
              📖 Version documentaire
            </button>

            <button
              onClick={() => setSimple(true)}
              style={{
                flex: 1,
                padding: 10,
                border: "none",
                borderRadius: 8,
                background: simple ? "#198754" : "#eee",
                color: simple ? "white" : "#222"
              }}>
              💬 Version simple
            </button>
          </div>

          <p style={{
            lineHeight: 1.8,
            fontSize: 16,
            color: "#333"
          }}>
            {simple
              ? simplifier(item.summary)
              : item.summary}
          </p>

          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                marginTop: 12,
                color: "#1769aa",
                fontWeight: "bold"
              }}>
              Consulter la source originale →
            </a>
          )}
        </article>
      ))}

      <p style={{
        marginTop: 35,
        textAlign: "center",
        color: "#888",
        fontSize: 12
      }}>
        MediSavoir est une plateforme éducative.
        Les informations ne remplacent pas une consultation médicale.
      </p>

    </main>
  );
}
