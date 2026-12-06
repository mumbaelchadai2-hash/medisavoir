"use client";
import Link from "next/link";

export default function Accueil() {
  const categories = [
    { titre: "Encyclopédie", icone: "📚", lien: "/bibliotheque", desc: "Livres" },
    { titre: "Anatomie", icone: "🦴", lien: "/cours/anatomie", desc: "Livre 50 pages" },
    { titre: "Pathologies", icone: "🩺", lien: "/pathologies", desc: "Bientôt" },
    { titre: "Pharmacologie", icone: "💊", lien: "/medicaments", desc: "Médicaments" },
    { titre: "Examens médicaux", icone: "🧪", lien: "/examens", desc: "Analyses" },
    { titre: "Prévention", icone: "🛡️", lien: "/prevention", desc: "Se protéger" },
    { titre: "Cours médicaux", icone: "📖", lien: "/cours", desc: "Tous les livres" },
    { titre: "Médecine traditionnelle", icone: "🌿", lien: "/traditionnelle", desc: "Plantes" },
  ];

  return (
    <div style={{ background: "#f8f9fa", minHeight: "100vh", padding: 16, fontFamily: "Arial" }}>
      <div style={{ maxWidth: 700, margin: "0 auto" }}>
        <div style={{ textAlign: "center", padding: "20px 0 10px" }}>
          <h1 style={{ fontSize: 32, fontWeight: 800, margin: 0 }}>🩺 MediGuide</h1>
          <p style={{ color: "#666", margin: "8px 0" }}>Ton guide médical en poche</p>
        </div>

        <h2 style={{ fontSize: 18, marginTop: 24 }}>📂 Rubriques</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {categories.map((c) => (
            <Link key={c.titre} href={c.lien} style={{ background: "white", borderRadius: 14, padding: 14, textDecoration: "none", color: "black" }}>
              <div style={{ fontSize: 26 }}>{c.icone}</div>
              <div style={{ fontWeight: "bold", marginTop: 6 }}>{c.titre}</div>
              <div style={{ fontSize: 12, color: "#888" }}>{c.desc}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
