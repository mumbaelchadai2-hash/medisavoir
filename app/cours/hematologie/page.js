"use client";

const CHAPITRES = [
  { n: 1, titre: "Chapitre 1 - Généralités sur le sang", file: "/MediSavoir_Cours_Hematologie_Chapitre_1_version_pedagogique.pdf" },
  { n: 2, titre: "Chapitre 2", file: "/MediSavoir_Cours_Hematologie_Chapitre_2_version_pedagogique.pdf" },
  { n: 3, titre: "Chapitre 3", file: "/MediSavoir_Cours_Hematologie_Chapitre_3_version_pedagogique.pdf" },
  { n: 4, titre: "Chapitre 4", file: "/MediSavoir_Cours_Hematologie_Chapitre_4_version_pedagogique.pdf" },
  { n: 5, titre: "Chapitre 5", file: "/MediSavoir_Cours_Hematologie_Chapitre_5_version_pedagogique.pdf" },
  { n: 6, titre: "Chapitre 6", file: "/MediSavoir_Cours_Hematologie_Chapitre_6_version_pedagogique.pdf" },
  { n: 7, titre: "Chapitre 7", file: "/MediSavoir_Cours_Hematologie_Chapitre_7_version_pedagogique.pdf" },
  { n: 8, titre: "Chapitre 8", file: "/MediSavoir_Cours_Hematologie_Chapitre_8_version_pedagogique.pdf" },
  { n: 9, titre: "Chapitre 9", file: "/MediSavoir_Cours_Hematologie_Chapitre_9_version_pedagogique.pdf" },
];

export default function HematologiePage() {
  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto", fontFamily: "sans-serif" }}>
      <h1>Hématologie - 9 Chapitres</h1>
      <p style={{ color: "#555" }}>Tes PDF tels quels, sans transformation. Clique pour ouvrir.</p>
      {CHAPITRES.map((c) => (
        <div key={c.n} style={{ border: "1px solid #ddd", borderRadius: 16, padding: 20, marginBottom: 16 }}>
          <h2 style={{ margin: "0 0 12px 0" }}>{c.titre}</h2>
          <a href={c.file} target="_blank" style={{ display: "inline-block", background: "#111", color: "#fff", padding: "10px 18px", borderRadius: 20, textDecoration: "none", marginRight: 10 }}>Ouvrir le PDF</a>
          <a href={c.file} download style={{ display: "inline-block", border: "1px solid #111", padding: "10px 18px", borderRadius: 20, textDecoration: "none", color: "#111" }}>Télécharger</a>
          <div style={{ marginTop: 16 }}>
            <iframe src={c.file} style={{ width: "100%", height: 500, border: "1px solid #ddd", borderRadius: 12 }} />
          </div>
        </div>
      ))}
    </div>
  );
}
