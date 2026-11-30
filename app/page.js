
"use client";

import { useState } from "react";

const sections = [
  {
    id: "body",
    name: "Corps humain",
    icon: "🫀",
    description: "Comprendre le fonctionnement du corps et de ses organes."
  },
  {
    id: "diseases",
    name: "Maladies",
    icon: "🔬",
    description: "Rechercher et comprendre les maladies et leurs manifestations."
  },
  {
    id: "prevention",
    name: "Prévention",
    icon: "🛡️",
    description: "Apprendre à protéger sa santé et prévenir les maladies."
  },
  {
    id: "nutrition",
    name: "Nutrition",
    icon: "🥗",
    description: "Découvrir les aliments, les nutriments et leurs rôles."
  },
  {
    id: "natural",
    name: "Médecine naturelle",
    icon: "🌿",
    description: "Étudier les plantes, leurs usages et les preuves scientifiques."
  },
  {
    id: "assistant",
    name: "Assistant santé",
    icon: "💬",
    description: "Un espace de questions et d'informations éducatives."
  }
];

const bodySystems = [
  ["Système cardiovasculaire", "Cœur, sang et vaisseaux sanguins"],
  ["Système respiratoire", "Poumons et voies respiratoires"],
  ["Système digestif", "Bouche, estomac, intestins et digestion"],
  ["Système nerveux", "Cerveau, moelle épinière et nerfs"],
  ["Système urinaire", "Reins, uretères et vessie"],
  ["Système endocrinien", "Glandes et hormones"],
  ["Système musculaire", "Muscles et mouvements"],
  ["Système squelettique", "Os, articulations et cartilage"],
  ["Système immunitaire", "Défenses naturelles de l'organisme"],
  ["Système reproducteur", "Organes et fonctions reproductives"],
  ["Peau et système tégumentaire", "Peau, cheveux et ongles"],
  ["Organes des sens", "Vue, audition, odorat, goût et toucher"]
];

const starterTopics = {
  prevention: [
    "Vaccination et immunisation",
    "Hygiène et prévention des infections",
    "Dépistage et examens préventifs",
    "Santé maternelle et infantile",
    "Prévention des maladies chroniques",
    "Santé sexuelle et reproductive"
  ],
  nutrition: [
    "Protéines",
    "Glucides",
    "Lipides",
    "Vitamines",
    "Minéraux",
    "Eau et hydratation",
    "Fibres alimentaires",
    "Carences nutritionnelles"
  ],
  natural: [
    "Plantes médicinales",
    "Gingembre",
    "Ail",
    "Curcuma",
    "Menthe",
    "Moringa",
    "Précautions et interactions"
  ]
};

export default function Home() {
  const [active, setActive] = useState("home");
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("en");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  async function searchMedical(event) {
    event.preventDefault();

    if (query.trim().length < 2) {
      setError("Veuillez saisir au moins deux caractères.");
      return;
    }

    setLoading(true);
    setError("");
    setResults([]);
    setSearched(true);
    setActive("search");

    try {
      const response = await fetch(
        `/api/medical-search?q=${encodeURIComponent(query.trim())}&lang=${language}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Recherche indisponible.");
      }

      setResults(data.results || []);
    } catch (err) {
      setError(err.message || "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  }

  function goHome() {
    setActive("home");
    setError("");
  }

  function openSection(id) {
    setActive(id);
    setError("");
  }

  const currentSection = sections.find(item => item.id === active);

  return (
    <main style={{
      minHeight: "100vh",
      background: "#f3f8fa",
      color: "#15334b",
      fontFamily: "Arial, sans-serif"
    }}>

      <header style={{
        background: "#102b46",
        color: "white",
        padding: "22px 18px"
      }}>
        <div style={{
          maxWidth: "1050px",
          margin: "auto"
        }}>
          <div
            onClick={goHome}
            style={{
              fontSize: "27px",
              fontWeight: "bold",
              color: "#ffffff",
              cursor: "pointer"
            }}
          >
            Medi<span style={{ color: "#50d3bd" }}>Savoir</span>
          </div>

          <p style={{
            margin: "7px 0 18px",
            color: "#d5e5ed"
          }}>
            Comprendre sa santé. Préserver sa vie.
          </p>

          <form onSubmit={searchMedical}>
            <div style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap"
            }}>
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Rechercher une maladie ou un sujet médical..."
                aria-label="Recherche médicale"
                style={{
                  flex: "1 1 220px",
                  minWidth: 0,
                  padding: "14px",
                  borderRadius: "8px",
                  border: "none",
                  fontSize: "15px"
                }}
              />

              <button type="submit" disabled={loading} style={{
                padding: "14px 20px",
                borderRadius: "8px",
                border: "none",
                background: "#50d3bd",
                color: "#102b46",
                fontWeight: "bold",
                cursor: "pointer"
              }}>
                {loading ? "Recherche..." : "Rechercher"}
              </button>
            </div>
          </form>
        </div>
      </header>

      <nav style={{
        background: "white",
        borderBottom: "1px solid #dce7eb",
        padding: "12px 16px"
      }}>
        <div style={{
          maxWidth: "1050px",
          margin: "auto",
          display: "flex",
          gap: "18px",
          flexWrap: "wrap"
        }}>
          <button onClick={goHome} style={navStyle(active === "home")}>
            Accueil
          </button>

          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => openSection(section.id)}
              style={navStyle(active === section.id)}
            >
              {section.name}
            </button>
          ))}
        </div>
      </nav>

      <div style={{
        maxWidth: "1050px",
        margin: "auto",
        padding: "25px 16px 50px"
      }}>

        {active === "home" && (
          <>
            <section style={{
              background: "#e0f3ef",
              padding: "25px",
              borderRadius: "14px",
              marginBottom: "28px"
            }}>
              <h1 style={{
                fontSize: "27px",
                marginTop: 0
              }}>
                Bienvenue sur MediSavoir
              </h1>

              <p style={{ lineHeight: 1.8 }}>
                Une plateforme d'éducation à la santé pour
                comprendre le corps humain, rechercher des
                informations médicales et découvrir les
                connaissances scientifiques.
              </p>
            </section>

            <h2>Explorer les connaissances médicales</h2>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: "15px"
            }}>
              {sections.map(section => (
                <button
                  key={section.id}
                  onClick={() => openSection(section.id)}
                  style={{
                    textAlign: "left",
                    background: "white",
                    border: "1px solid #dce7eb",
                    borderRadius: "12px",
                    padding: "21px",
                    cursor: "pointer",
                    color: "#15334b"
                  }}
                >
                  <div style={{ fontSize: "29px" }}>
                    {section.icon}
                  </div>

                  <h3>{section.name}</h3>

                  <p style={{
                    lineHeight: 1.6,
                    color: "#607783"
                  }}>
                    {section.description}
                  </p>

                  <span style={{
                    color: "#087e83",
                    fontWeight: "bold"
                  }}>
                    Explorer →
                  </span>
                </button>
              ))}
            </div>

            <section style={{
              marginTop: "30px",
              padding: "22px",
              background: "white",
              borderRadius: "12px"
            }}>
              <h2>Recherche médicale</h2>
              <p>
                Saisissez directement le nom d'une maladie,
                même si elle ne figure pas parmi les sujets
                présentés sur l'accueil.
              </p>
              <p style={{ color: "#607783" }}>
                Exemples : cancer, Ebola, paludisme,
                diabète, tuberculose.
              </p>
            </section>
          </>
        )}

        {active === "body" && (
          <>
            <h1>Le corps humain</h1>
            <p style={{ lineHeight: 1.7 }}>
              Découvrez l'organisation et le fonctionnement
              normal des organes et des systèmes du corps humain.
            </p>

            <div style={gridStyle}>
              {bodySystems.map((item, index) => (
                <article key={item[0]} style={cardStyle}>
                  <h3>{index + 1}. {item[0]}</h3>
                  <p>{item[1]}</p>
                </article>
              ))}
            </div>
          </>
        )}

        {active === "diseases" && (
          <>
            <h1>Encyclopédie des maladies</h1>
            <p style={{ lineHeight: 1.7 }}>
              Recherchez une maladie par son nom dans les
              ressources documentaires connectées à MediSavoir.
            </p>

            <form onSubmit={searchMedical}>
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Nom de la maladie..."
                style={inputStyle}
              />
              <button type="submit" style={buttonStyle}>
                Rechercher une maladie
              </button>
            </form>
          </>
        )}

        {["prevention", "nutrition", "natural"].includes(active) && (
          <>
            <h1>{currentSection.name}</h1>
            <p style={{ lineHeight: 1.7 }}>
              {currentSection.description}
            </p>

            <div style={gridStyle}>
              {starterTopics[active].map((topic, index) => (
                <article key={topic} style={cardStyle}>
                  <h3>{index + 1}. {topic}</h3>
                  <p>
                    Sujet prévu pour la documentation et
                    l'enrichissement progressif de MediSavoir.
                  </p>
                </article>
              ))}
            </div>
          </>
        )}

        {active === "assistant" && (
          <>
            <h1>Assistant santé</h1>
            <section style={cardStyle}>
              <h3>Espace éducatif</h3>
              <p>
                Cet espace est prévu pour répondre aux questions
                générales sur la santé à partir de sources fiables.
              </p>
              <p>
                L'assistant conversationnel n'est pas encore
                connecté. En attendant, utilisez la recherche
                documentaire de MediSavoir.
              </p>
              <button
                onClick={() => openSection("diseases")}
                style={buttonStyle}
              >
                Consulter l'encyclopédie
              </button>
            </section>
          </>
        )}

        {active === "search" && (
          <>
            <h1>Résultats documentaires</h1>

            <p>
              Recherche : <strong>{query}</strong>
            </p>

            <div style={{ marginBottom: "18px" }}>
              <label htmlFor="language">Langue des documents : </label>
              <select
                id="language"
                value={language}
                onChange={e => setLanguage(e.target.value)}
                style={{ padding: "9px", borderRadius: "7px" }}
              >
                <option value="en">Anglais</option>
                <option value="es">Espagnol</option>
              </select>
              <button
                onClick={searchMedical}
                style={{ ...buttonStyle, marginLeft: "8px" }}
              >
                Actualiser
              </button>
            </div>

            {loading && <p>Recherche dans les ressources médicales...</p>}

            {error && (
              <p role="alert" style={{ color: "#b42318" }}>
                {error}
              </p>
            )}

            {!loading && searched && !error && results.length === 0 && (
              <p>
                Aucun résultat trouvé dans cette source.
                Cela ne signifie pas que la maladie ou le sujet
                n'existe pas.
              </p>
            )}

            {results.map((item, index) => (
              <article key={`${item.url}-${index}`} style={{
                ...cardStyle,
                marginBottom: "15px"
              }}>
                <h3>{item.title}</h3>
                <p style={{ lineHeight: 1.7 }}>{item.summary}</p>

                {item.synonyms?.length > 0 && (
                  <p>
                    Autres appellations : {item.synonyms.join(", ")}
                  </p>
                )}

                <p style={{ color: "#607783", fontSize: "13px" }}>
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
                    Lire la documentation originale →
                  </a>
                )}
              </article>
            ))}
          </>
        )}

        <footer style={{
          marginTop: "35px",
          padding: "20px",
          background: "#e5eff2",
          borderRadius: "12px",
          lineHeight: 1.7,
          fontSize: "13px"
        }}>
          <strong>MediSavoir — Comprendre sa santé. Préserver sa vie.</strong>
          <p>
            Plateforme d'éducation à la santé. Les informations
            ne remplacent pas une consultation médicale,
            un diagnostic ou un traitement professionnel.
          </p>
        </footer>
      </div>
    </main>
  );
}

function navStyle(selected) {
  return {
    border: "none",
    background: selected ? "#e0f3ef" : "transparent",
    color: selected ? "#087e83" : "#15334b",
    padding: "8px 4px",
    fontWeight: selected ? "bold" : "normal",
    cursor: "pointer"
  };
}

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "14px"
};

const cardStyle = {
  background: "white",
  border: "1px solid #dce7eb",
  borderRadius: "12px",
  padding: "20px"
};

const inputStyle = {
  width: "100%",
  padding: "14px",
  border: "1px solid #cbd9df",
  borderRadius: "8px",
  marginBottom: "12px",
  fontSize: "16px"
};

const buttonStyle = {
  padding: "13px 17px",
  border: "none",
  borderRadius: "8px",
  background: "#087e83",
  color: "white",
  fontWeight: "bold",
  cursor: "pointer"
};
