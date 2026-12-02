"use client";
import { useState } from "react";

const sections = [
  { id: "maladies", label: "Maladies", icon: "🩺", items: ["Diabète", "Hypertension artérielle", "Asthme", "Anémie", "Allergies", "Migraine", "Gastrite", "Infections urinaires", "Grippe et rhume", "Insuffisance cardiaque"] },
  { id: "anatomie", label: "Anatomie", icon: "🦴", items: ["Système nerveux", "Système cardiovasculaire", "Système respiratoire", "Système digestif", "Système musculaire", "Système squelettique", "Système urinaire", "Système endocrinien", "Peau et système tégumentaire", "Organes des sens"] },
  { id: "physiologie", label: "Physiologie", icon: "❤️", items: ["Fonction cardiaque", "Respiration", "Digestion", "Circulation sanguine", "Fonction rénale", "Système immunitaire", "Régulation hormonale", "Métabolisme", "Fonction musculaire", "Thermorégulation"] },
  { id: "examens", label: "Examens", icon: "🔬", items: ["Analyse de sang", "Radiographie", "Échographie", "IRM", "Scanner", "Électrocardiogramme", "Analyse d'urine", "Test de glycémie", "Mammographie", "Endoscopie"] },
  { id: "medicaments", label: "Médicaments", icon: "💊", items: ["Paracétamol", "Ibuprofène", "Amoxicilline", "Insuline", "Aspirine", "Oméprazole", "Vitamine D", "Antihistaminiques", "Antibiotiques", "Antidiabétiques"] },
  { id: "prevention", label: "Prévention", icon: "🛡️", items: ["Vaccination et immunisation", "Hygiène et prévention des infections", "Dépistage et examens préventifs", "Santé maternelle et infantile", "Prévention des maladies chroniques", "Santé sexuelle et reproductive"] },
  { id: "nutrition", label: "Nutrition", icon: "🥗", items: ["Protéines", "Glucides", "Lipides", "Vitamines", "Minéraux", "Eau et hydratation", "Fibres alimentaires", "Carences nutritionnelles"] },
  { id: "urgences", label: "Urgences", icon: "🚨", items: ["Arrêt cardiaque", "Étouffement", "Hémorragie", "Brûlures", "Fractures", "Intoxication", "Crise d'asthme", "AVC", "Choc anaphylactique", "Perte de connaissance"] },
  { id: "sante-mentale", label: "Santé mentale", icon: "🧠", items: ["Anxiété", "Dépression", "Stress", "Troubles du sommeil", "Troubles de l'humeur", "Bien-être psychologique", "Addictions", "Soutien psychologique"] },
  { id: "specialites", label: "Spécialités", icon: "👩‍⚕️", items: ["Cardiologie", "Neurologie", "Pédiatrie", "Gynécologie", "Dermatologie", "Ophtalmologie", "Orthopédie", "Psychiatrie", "Endocrinologie", "Pneumologie"] },
  { id: "naturel", label: "Médecine naturelle", icon: "🌿", items: ["Plantes médicinales", "Gingembre", "Ail", "Curcuma", "Menthe", "Moringa", "Précautions et interactions"] },
];

const starterTopics = {
  prevention: ["Vaccination et immunisation", "Hygiène et prévention des infections", "Dépistage et examens préventifs", "Santé maternelle et infantile", "Prévention des maladies chroniques", "Santé sexuelle et reproductive"],
  nutrition: ["Protéines", "Glucides", "Lipides", "Vitamines", "Minéraux", "Eau et hydratation", "Fibres alimentaires", "Carences nutritionnelles"],
  natural: ["Plantes médicinales", "Gingembre", "Ail", "Curcuma", "Menthe", "Moringa", "Précautions et interactions"],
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
      const response = await fetch(`/api/medical-search?q=${encodeURIComponent(query.trim())}&lang=${language}`);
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

  const currentSection = sections.find((item) => item.id === active);

  return (
    <main style={{ minHeight: "100vh", background: "#f3f8fa", color: "#15334b", fontFamily: "Arial, sans-serif" }}>
      <header style={{ background: "#102b46", color: "white", padding: "22px 18px" }}>
        <div style={{ maxWidth: "1050px", margin: "auto" }}>
          <div onClick={goHome} style={{ fontSize: "27px", fontWeight: "bold", color: "#ffffff", cursor: "pointer" }}>
            Medi<span style={{ color: "#50d3bd" }}>Savoir</span>
          </div>
          <p style={{ margin: "7px 0 18px", color: "#d5e5ed" }}>Comprendre sa santé. Préserver sa vie.</p>
          <form onSubmit={searchMedical}>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher une maladie ou un sujet médical..."
                aria-label="Recherche médicale"
                style={{ flex: "1 1 220px", minWidth: 0, padding: "14px", borderRadius: "8px", border: "none", fontSize: "15px" }}
              />
              <button type="submit" disabled={loading} style={{ padding: "14px 20px", borderRadius: "8px", border: "none", background: "#50d3bd", color: "#102b46", fontWeight: "bold", cursor: "pointer" }}>
                {loading ? "Recherche..." : "Rechercher"}
              </button>
            </div>
          </form>
          <nav style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "16px" }}>
            <button onClick={goHome} style={navStyle(active === "home")}>Accueil</button>
            <a href="/cours" style={{ ...navStyle(false), textDecoration: "none", display: "inline-block", background: "#7c3aed", color: "white", border: "1px solid #7c3aed" }}>📚 Cours Année 1</a>
            {sections.map((section) => (
              <button key={section.id} onClick={() => openSection(section.id)} style={navStyle(active === section.id)}>{section.icon} {section.label}</button>
            ))}
          </nav>
        </div>
      </header>

      <div style={{ maxWidth: "1050px", margin: "auto", padding: "22px 16px 40px" }}>
        {active === "home" && (
          <>
            <section style={{ background: "#e0f3ef", padding: "25px", borderRadius: "14px", marginBottom: "28px" }}>
              <h1 style={{ fontSize: "32px", margin: "0 0 10px" }}>Bienvenue sur MediSavoir</h1>
              <p style={{ fontSize: "17px", lineHeight: 1.6, margin: 0 }}>Une plateforme claire et fiable pour comprendre les maladies, les examens, les médicaments et la prévention — avec des informations sourcées.</p>
            </section>

            <a href="/cours" style={{ display: "block", background: "#7c3aed", color: "white", padding: "22px", borderRadius: "14px", textAlign: "center", textDecoration: "none", fontWeight: "bold", fontSize: "19px", marginBottom: "28px", boxShadow: "0 8px 20px rgba(124,58,237,0.3)" }}>📚 Cours Année 1 — 8 Modules : Anatomie, Histologie, Embryologie, Biochimie, Physiologie, Biophysique, Biostat + Secourisme → Cliquez ici</a>

            <h2 style={{ fontSize: "24px", margin: "0 0 14px" }}>Explorer les connaissances médicales</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "14px" }}>
              {sections.map((section) => (
                <button key={section.id} onClick={() => openSection(section.id)} style={{ ...cardStyle, textAlign: "left", cursor: "pointer" }}>
                  <span style={{ fontSize: "30px" }}>{section.icon}</span>
                  <h3 style={{ margin: "10px 0 4px", fontSize: "18px" }}>{section.label}</h3>
                  <p style={{ margin: 0, color: "#607783", fontSize: "14px" }}>{section.items.length} sujets</p>
                </button>
              ))}
           
