"use client";
import Link from "next/link";

const BASE = "https://raw.githubusercontent.com/mumbaelchadai2-hash/medisavoir/main/public";

const viewer = (url) => `https://docs.google.com/viewer?url=${encodeURIComponent(url)}&embedded=true`;

export default function Cours() {
  const livres = [
    {
      titre: "Hématologie",
      desc: "9 chapitres - Le sang",
      icone: "🩸",
      chapitres: [
        { nom: "Chapitre 1", fichier: `${BASE}/MediSavoir_Cours_Hematologie_Chapitre_1_version_pedagogique.pdf` },
        { nom: "Chapitre 2", fichier: `${BASE}/MediSavoir_Cours_Hematologie_Chapitre_2_version_pedagogique.pdf` },
        { nom: "Chapitre 3", fichier: `${BASE}/MediSavoir_Cours_Hematologie_Chapitre_3_version_pedagogique.pdf` },
        { nom: "Chapitre 4", fichier: `${BASE}/MediSavoir_Cours_Hematologie_Chapitre_4_version_pedagogique.pdf` },
        { nom: "Chapitre 5", fichier: `${BASE}/MediSavoir_Cours_Hematologie_Chapitre_5_version_pedagogique.pdf` },
        { nom: "Chapitre 6", fichier: `${BASE}/MediSavoir_Cours_Hematologie_Chapitre_6_version_pedagogique.pdf` },
        { nom: "Chapitre 7", fichier: `${BASE}/MediSavoir_Cours_Hematologie_Chapitre_7_version_pedagogique.pdf` },
        { nom: "Chapitre 8", fichier: `${BASE}/MediSavoir_Cours_Hematologie_Chapitre_8_version_pedagogique.pdf` },
        { nom: "Chapitre 9", fichier: `${BASE}/MediSavoir_Cours_Hematologie_Chapitre_9_version_pedagogique.pdf` },
      ]
    },
    {
      titre: "Histologie",
      desc: "4 chapitres - Cellules et Tissus",
      icone: "🔬",
      chapitres: [
        { nom: "Chapitre 1 - Tissu épithélial", fichier: `${BASE}/MediSavoir_Histologie_Chapitre_1_Tissu_epithelial.pdf` },
        { nom: "Chapitre 2 - Tissu conjonctif", fichier: `${BASE}/MediSavoir_Histologie_Chapitre_2_Tissu_conjonctif.pdf` },
        { nom: "Chapitre 3 - Tissu musculaire", fichier: `${BASE}/MediSavoir_Histologie_Chapitre_3_Tissu_musculaire.pdf` },
        { nom: "Chapitre 4 - Tissu nerveux", fichier: `${BASE}/MediSavoir_Histologie_Chapitre_4_Tissu_nerveux.pdf` },
      ]
    },
  ];

  return (
    <div style={{ background: "#f8f9fa", minHeight: "100vh", padding: 16, fontFamily: "Arial" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <Link href="/" style={{ textDecoration: "none", color: "#007bff" }}>← Retour</Link>
        <h1 style={{ fontSize: 26 }}>📖 Cours médicaux</h1>
        {livres.map((livre) => (
          <div key={livre.titre} style={{ background: "white", borderRadius: 14, padding: 16, marginTop: 16 }}>
            <div style={{ fontSize: 28 }}>{livre.icone}</div>
            <div style={{ fontWeight: "bold", fontSize: 18 }}>{livre.titre}</div>
            <div style={{ color: "#888", fontSize: 13 }}>{livre.desc}</div>
            {livre.chapitres.map((ch) => (
              <a key={ch.nom} href={viewer(ch.fichier)} target="_blank" style={{ display: "block", background: "#f0f0f0", padding: 10, borderRadius: 10, marginTop: 8, textDecoration: "none", color: "black" }}>
                📄 {ch.nom} →
              </a>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
