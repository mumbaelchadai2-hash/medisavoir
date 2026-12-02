"use client";
import { useState } from "react";

const data = {
  traditionnelle: {
    titre: "🌿 Médecine Traditionnelle",
    desc: "Les grands ouvrages des savants musulmans et de la médecine ancienne",
    livres: [
      { titre: "Le Canon de la Médecine", auteur: "Avicenne (Ibn Sina) - 1025", desc: "Le livre de médecine le plus utilisé au monde pendant 600 ans. Anatomie, maladies, remèdes à base de plantes." },
      { titre: "Kitab al-Hawi", auteur: "Al-Razi (Rhazès) - 900", desc: "Encyclopédie de 23 volumes. Il a découvert l'alcool comme antiseptique et décrit la variole et la rougeole." },
      { titre: "La Médecine Prophétique", auteur: "Ibn Qayyim al-Jawziyya", desc: "Les remèdes du Prophète ﷺ : miel, habba sawda (nigelle), hijama, dattes, huile d'olive." },
      { titre: "Kitab al-Tasrif", auteur: "Abulcasis (Al-Zahrawi) - 1000", desc: "Le père de la chirurgie. 200 instruments chirurgicaux inventés, encore utilisés aujourd'hui." },
      { titre: "Sharh Tashrih al-Qanun", auteur: "Ibn al-Nafis - 1242", desc: "Il a découvert la circulation pulmonaire du sang, 300 ans avant l'Europe !" },
    ]
  },
  moderne: {
    titre: "🔬 Médecine Moderne",
    desc: "Les ouvrages de référence utilisés aujourd'hui dans les facultés",
    livres: [
      { titre: "Gray's Anatomy", auteur: "Henry Gray", desc: "La bible de l'anatomie. Tous les os, muscles, organes en images détaillées." },
      { titre: "Harrison - Médecine Interne", auteur: "Harrison", desc: "Le livre de référence pour comprendre toutes les maladies internes." },
      { titre: "Atlas d'Histologie", auteur: "Junqueira", desc: "Les tissus du corps humain au microscope, en images couleurs." },
      { titre: "Biochimie - Lehninger", auteur: "Lehninger", desc: "Comment le corps fabrique son énergie, protéines, glucides, lipides." },
      { titre: "Physiologie - Guyton", auteur: "Guyton & Hall", desc: "Comment le cœur, les poumons, les reins fonctionnent." },
    ]
  },
  encyclopedie: {
    titre: "📖 Encyclopédie Médicale",
    desc: "Cherche une maladie, un organe, un mot médical",
    livres: [
      { titre: "A - Anémie", auteur: "Encyclopédie", desc: "Manque de globules rouges. Symptômes : fatigue, pâleur, essoufflement. Causes : manque de fer, de vitamine B12." },
      { titre: "C - Cœur", auteur: "Encyclopédie", desc: "Muscle de la taille du poing. Il pompe 5 litres de sang par minute, 100 000 battements par jour." },
      { titre: "D - Diabète", auteur: "Encyclopédie", desc: "Trop de sucre dans le sang. Type 1 : manque d'insuline. Type 2 : le corps résiste à l'insuline." },
      { titre: "H - Hypertension", auteur: "Encyclopédie", desc: "Pression du sang trop haute : plus de 140/90. Cause : sel, stress, manque de sport. C'est le tueur silencieux." },
      { titre: "V - Vaccin", auteur: "Encyclopédie", desc: "Il apprend au corps à se défendre contre un virus sans tomber malade. Ex : vaccin contre la rougeole, la polio." },
    ]
  },
};

export default function Bibliotheque() {
  const [onglet, setOnglet] = useState("traditionnelle");
  const actuel = data[onglet];
  return (
    <div style={{ padding: 20, fontFamily: "Arial", maxWidth: 800, margin: "auto", background: "#f8f9fa", minHeight: "100vh" }}>
      <a href="/">← Accueil</a>
      <h1>📚 Bibliothèque Médicale</h1>
      <p>3 rubriques pour tout apprendre</p>
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        <button onClick={() => setOnglet("traditionnelle")} style={{ padding: "10px 15px", borderRadius: 20, border: "none", background: onglet === "traditionnelle" ? "#16a34a" : "#ddd", color: onglet === "traditionnelle" ? "white" : "black", fontWeight: "bold" }}>🌿 Traditionnelle</button>
        <button onClick={() => setOnglet("moderne")} style={{ padding: "10px 15px", borderRadius: 20, border: "none", background: onglet === "moderne" ? "#2563eb" : "#ddd", color: onglet === "moderne" ? "white" : "black", fontWeight: "bold" }}>🔬 Moderne</button>
        <button onClick={() => setOnglet("encyclopedie")} style={{ padding: "10px 15px", borderRadius: 20, border: "none", background: onglet === "encyclopedie" ? "#7c3aed" : "#ddd", color: onglet === "encyclopedie" ? "white" : "black", fontWeight: "bold" }}>📖 Encyclopédie</button>
      </div>
      <h2>{actuel.titre}</h2>
      <p>{actuel.desc}</p>
      {actuel.livres.map((l, i) => (
        <div key={i} style={{ background: "white", padding: 15, borderRadius: 15, marginBottom: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
          <h3 style={{ margin: "0 0 5px 0" }}>{l.titre}</h3>
          <p style={{ color: "#2563eb", fontWeight: "bold", margin: "0 0 5px 0", fontSize: 13 }}>{l.auteur}</p>
          <p style={{ margin: 0, color: "#444" }}>{l.desc}</p>
        </div>
      ))}
    </div>
  );
}
