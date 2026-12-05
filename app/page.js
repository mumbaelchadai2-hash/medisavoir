"use client";
import { useState } from "react";

export default function Accueil() {
  const [recherche, setRecherche] = useState("");

  const categories = [
    { titre: "Encyclopédie", icone: "📚", lien: "/bibliotheque", desc: "37 maladies" },
    { titre: "Anatomie", icone: "🦴", lien: "/cours/anatomie", desc: "Livre 50 pages" },
    { titre: "Pathologies", icone: "🩺", lien: "/bibliotheque", desc: "Maladies A-Z" },
    { titre: "Pharmacologie", icone: "💊", lien: "/medicaments", desc: "Médicaments" },
    { titre: "Examens médicaux", icone: "🧪", lien: "/examens", desc: "Analyses" },
    { titre: "Prévention", icone: "🛡️", lien: "/prevention", desc: "Se protéger" },
    { titre: "Cours médicaux", icone: "🎓", lien: "/cours", desc: "Tous les livres" },
    { titre: "Médecine traditionnelle", icone: "🌿", lien: "/traditionnelle", desc: "Plantes" },
  ];

  const maladies = [
    { nom: "Diabète", icone: "🩸", desc: "Sucre élevé dans le sang", couleur: "#ff6b6b" },
    { nom: "Hypertension", icone: "❤️", desc: "Tension artérielle élevée", couleur: "#e74c3c" },
    { nom: "Asthme", icone: "🫁", desc: "Difficulté à respirer", couleur: "#3498db" },
    { nom: "Grippe", icone: "🤒", desc: "Fièvre, toux, fatigue", couleur: "#f39c12" },
    { nom: "Migraine", icone: "🤕", desc: "Maux de tête intenses", couleur: "#9b59b6" },
    { nom: "Gastrite", icone: "🤢", desc: "Inflammation de l'estomac", couleur: "#1abc9c" },
    { nom: "Anémie", icone: "🥀", desc: "Manque de fer dans le sang", couleur: "#e67e22" },
    { nom: "Allergie", icone: "🤧", desc: "Éternuements, démangeaisons", couleur: "#2ecc71" },
    { nom: "Bronchite", icone: "😮‍💨", desc: "Toux et inflammation des bronches", couleur: "#34495e" },
    { nom: "Angine", icone: "😷", desc: "Mal de gorge", couleur: "#ff7675" },
    { nom: "Otite", icone: "👂", desc: "Douleur à l'oreille", couleur: "#6c5ce7" },
    { nom: "Conjonctivite", icone: "👁️", desc: "Yeux rouges", couleur: "#00b894" },
    { nom: "Eczéma", icone: "🖐️", desc: "Peau sèche et démangeaisons", couleur: "#d63031" },
    { nom: "Acné", icone: "😶", desc: "Boutons sur le visage", couleur: "#fdcb6e" },
    { nom: "Rhumatisme", icone: "🦴", desc: "Douleurs articulaires", couleur: "#636e72" },
    { nom: "Arthrose", icone: "🦵", desc: "Usure des articulations", couleur: "#b2bec3" },
    { nom: "Insomnie", icone: "😴", desc: "Difficulté à dormir", couleur: "#2d3436" },
    { nom: "Dépression", icone: "😔", desc: "Tristesse persistante", couleur: "#74b9ff" },
    { nom: "Anxiété", icone: "😰", desc: "Stress et inquiétude", couleur: "#a29bfe" },
    { nom: "Constipation", icone: "🚽", desc: "Difficulté à aller aux toilettes", couleur: "#e17055" },
    { nom: "Diarrhée", icone: "💩", desc: "Selles liquides fréquentes", couleur: "#00cec9" },
    { nom: "Hémorroïdes", icone: "🩹", desc: "Douleur à l'anus", couleur: "#d63031" },
    { nom: "Infection urinaire", icone: "💧", desc: "Brûlure en urinant", couleur: "#0984e3" },
    { nom: "Calcul rénal", icone: "🪨", desc: "Pierre dans le rein", couleur: "#6c5ce7" },
    { nom: "Hépatite", icone: "🫀", desc: "Inflammation du foie", couleur: "#e84393" },
    { nom: "Tuberculose", icone: "🫁", desc: "Infection pulmonaire", couleur: "#2d3436" },
    { nom: "Paludisme", icone: "🦟", desc: "Fièvre transmise par moustique", couleur: "#00b894" },
    { nom: "Typhoïde", icone: "🤒", desc: "Fièvre et douleurs abdominales", couleur: "#fdcb6e" },
    { nom: "Cholestérol", icone: "🧈", desc: "Graisse élevée dans le sang", couleur: "#e17055" },
    { nom: "Obésité", icone: "⚖️", desc: "Excès de poids", couleur: "#636e72" },
    { nom: "Cancer", icone: "🎗️", desc: "Cellules anormales", couleur: "#d63031" },
    { nom: "AVC", icone: "🧠", desc: "Accident vasculaire cérébral", couleur: "#e74c3c" },
    { nom: "Infarctus", icone: "💔", desc: "Crise cardiaque", couleur: "#c0392b" },
    { nom: "Pneumonie", icone: "🫁", desc: "Infection des poumons", couleur: "#2980b9" },
    { nom: "Sinusite", icone: "🤧", desc: "Inflammation des sinus", couleur: "#8e44ad" },
    { nom: "Varicelle", icone: "🔴", desc: "Boutons et fièvre chez l'enfant", couleur: "#e74c3c" },
    { nom: "Rougeole", icone: "🌡️", desc: "Fièvre et éruption cutanée", couleur: "#f39c12" },
  ];

  const filtrees = maladies.filter((m) =>
    m.nom.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div style={{ background: "#f8f9fa", minHeight: "100vh", padding: 16, fontFamily: "Arial" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <div style={{ textAlign: "center", padding: "20px 0 10px" }}>
          <h1 style={{ fontSize: 32, fontWeight: 800, margin: 0 }}>🩺 MediGuide</h1>
          <p style={{ color: "#666", margin: "8px 0" }}>Ton guide médical en poche</p>
        </div>

        <input
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          placeholder="🔍 Rechercher une maladie..."
          style={{ width: "100%", padding: 14, borderRadius: 12, border: "1px solid #ddd", fontSize: 16, boxSizing: "border-box" }}
        />

        <h2 style={{ fontSize: 18, marginTop: 24 }}>📂 Rubriques</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {categories.map((c, i) => (
            <a key={i} href={c.lien} style={{ background: "white", borderRadius: 14, padding: 14, textDecoration: "none", color: "#000", border: "1px solid #eee" }}>
              <div style={{ fontSize: 26 }}>{c.icone}</div>
              <div style={{ fontWeight: "bold", marginTop: 6 }}>{c.titre}</div>
              <div style={{ fontSize: 12, color: "#888" }}>{c.desc}</div>
            </a>
          ))}
        </div>

        <h2 style={{ fontSize: 18, marginTop: 24 }}>📖 Maladies - {filtrees.length} trouvées</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {filtrees.map((m, i) => (
            <a key={i} href={`/bibliotheque?maladie=${encodeURIComponent(m.nom)}`} style={{ background: "white", borderRadius: 14, padding: 14, textDecoration: "none", color: "#000", border: "1px solid #eee" }}>
              <div style={{ fontSize: 26 }}>{m.icone}</div>
              <div style={{ fontWeight: "bold", marginTop: 6 }}>{m.nom}</div>
              <div style={{ fontSize: 12, color: "#888" }}>{m.desc}</div>
            </a>
          ))}
        </div>

        <p style={{ textAlign: "center", fontSize: 12, color: "#aaa", marginTop: 30 }}>
          MediGuide - Contenu éducatif, ne remplace pas un médecin
        </p>
      </div>
    </div>
  );
}
