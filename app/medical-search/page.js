
"use client";

import { useState } from "react";

export default function MedicalSearchPage() {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("en");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  async function searchMedicalInfo(event) {
    event.preventDefault();

    if (query.trim().length < 2) {
      setError("Veuillez saisir au moins deux caractères.");
      return;
    }

    setLoading(true);
    setError("");
    setResults([]);
    setSearched(true);

    try {
      const response = await fetch(
        `/api/medical-search?q=${encodeURIComponent(query.trim())}&lang=${language}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "La recherche a échoué.");
      }

      setResults(data.results || []);
    } catch (err) {
      setError(err.message || "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#f3f8fa",
      color: "#102b46",
      padding: "28px 16px"
    }}>
      <div style={{ maxWidth: "850px", margin: "auto" }}>
        <header style={{ marginBottom: "28px" }}>
          <a href="/" style={{
            color: "#087e83",
            fontWeight: "bold"
          }}>
            ← MediSavoir
          </a>

          <h1 style={{
            color: "#102b46",
            fontSize: "32px",
            marginBottom: "8px"
          }}>
            Encyclopédie médicale
          </h1>

          <p style={{ lineHeight: 1.7 }}>
            Recherchez une maladie, un problème de santé
            ou un sujet médical dans les ressources documentaires.
          </p>
        </header>

        <form onSubmit={searchMedicalInfo} style={{
          background: "white",
          padding: "20px",
          borderRadius: "14px",
          boxShadow: "0 3px 15px rgba(0,0,0,0.06)"
        }}>
          <label htmlFor="medical-query" style={{
            display: "block",
            fontWeight: "bold",
            marginBottom: "9px"
          }}>
            Que souhaitez-vous connaître ?
          </label>

          <input
            id="medical-query"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ex. : cancer, diabète, paludisme..."
            style={{
              width: "100%",
              padding: "15px",
              border: "1px solid #cbd9df",
              borderRadius: "9px",
              fontSize: "16px",
              marginBottom: "12px"
            }}
          />

          <label htmlFor="medical-language" style={{
            display: "block",
            marginBottom: "8px"
          }}>
            Langue de la documentation
          </label>

          <select
            id="medical-language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "9px",
              border: "1px solid #cbd9df",
              marginBottom: "15px",
              background: "white"
            }}
          >
            <option value="en">Anglais</option>
            <option value="es">Espagnol</option>
          </select>

          <button type="submit" disabled={loading} style={{
            width: "100%",
            padding: "15px",
            border: "none",
            borderRadius: "9px",
            background: "#087e83",
            color: "white",
            fontSize: "16px",
            fontWeight: "bold"
          }}>
            {loading ? "Recherche en cours..." : "Rechercher"}
          </button>
        </form>

        {error && (
          <p role="alert" style={{
            color: "#a12626",
            background: "#fff0f0",
            padding: "14px",
            borderRadius: "8px",
            marginTop: "18px"
          }}>
            {error}
          </p>
        )}

        {loading && (
          <p style={{ marginTop: "24px" }}>
            Consultation des ressources médicales...
          </p>
        )}

        {searched && !loading && !error && (
          <section style={{ marginTop: "28px" }}>
            <h2>Résultats de recherche</h2>

            {results.length === 0 ? (
              <p>
                Aucun résultat trouvé dans cette source.
                Cela ne signifie pas que le sujet médical
                n'existe pas.
              </p>
            ) : (
              <>
                <p>{results.length} résultat(s) trouvé(s).</p>

                {results.map((item, index) => (
                  <article key={`${item.url}-${index}`} style={{
                    background: "white",
                    padding: "20px",
                    borderRadius: "12px",
                    marginBottom: "15px",
                    border: "1px solid #e1e9ed"
                  }}>
                    <h3 style={{
                      color: "#087e83",
                      marginTop: 0
                    }}>
                      {item.title}
                    </h3>

                    {item.summary && (
                      <p style={{ lineHeight: 1.7 }}>
                        {item.summary}
                      </p>
                    )}

                    {item.synonyms?.length > 0 && (
                      <p style={{ fontSize: "13px" }}>
                        Autres appellations : {item.synonyms.join(", ")}
                      </p>
                    )}

                    <p style={{
                      fontSize: "13px",
                      color: "#607783"
                    }}>
                      Source : {item.source}
                    </p>

                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          color: "#087e83",
                          fontWeight: "bold"
                        }}
                      >
                        Consulter la documentation originale →
                      </a>
                    )}
                  </article>
                ))}
              </>
            )}
          </section>
        )}

        <footer style={{
          marginTop: "35px",
          padding: "16px",
          background: "#e5f1f3",
          borderRadius: "10px",
          fontSize: "13px",
          lineHeight: 1.7
        }}>
          Les résultats proviennent de MedlinePlus.
          Cette recherche est informative et ne remplace
          ni un diagnostic ni une consultation médicale.
          La documentation proposée ici est en anglais
          ou en espagnol, selon votre choix.
        </footer>
      </div>
    </main>
  );
}
