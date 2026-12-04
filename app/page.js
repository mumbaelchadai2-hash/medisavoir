"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Accueil() {
  const [q, setQ] = useState("");
  const router = useRouter();

  const categories = [
    { titre: "Encyclopédie", icone: "📖", lien: "/bibliotheque", desc: "Toutes les maladies" },
    { titre: "Anatomie", icone: "🫀", lien: "/bibliotheque", desc: "Organes & corps" },
    { titre: "Pathologies", icone: "🔬", lien: "/bibliotheque", desc: "Maladies par système" },
    { titre: "Pharmacologie", icone: "💊", lien: "/bibliotheque", desc: "Médicaments" },
    { titre: "Examens médicaux", icone: "🩺", lien: "/bibliotheque", desc: "Analyses & imagerie" },
    { titre: "Prévention", icone: "🛡️", lien: "/bibliotheque", desc: "Se protéger" },
    { titre: "Cours médicaux", icone: "🎓", lien: "/bibliotheque", desc: "Apprendre" },
    { titre: "Médecine traditionnelle", icone: "🌿", lien: "/bibliotheque", desc: "Plantes & naturel" },
  ];

  const chercher = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    router.push("/bibliotheque?q=" + encodeURIComponent(q));
  };

  return (
    <div style={{ background: "#eef3f7", minHeight: "100vh", padding: 20, fontFamily: "Arial" }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.1, color: "#1a2a3a", margin: "20px 0" }}>
          Que souhaitez-vous<br />apprendre ?
        </h1>

        <form onSubmit={chercher} style={{ background: "white", borderRadius: 16, padding: "12px 12px", display: "flex", alignItems: "center", gap: 8, boxShadow: "0 4px 20px rgba(0,0,0,0.05)" }}>
          <span style={{ fontSize: 22 }}>🔍</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Rechercher..."
            style={{ border: "none", outline: "none", width: "100%", fontSize: 18, color: "#333" }}
          />
          <button type="submit" style={{ background: "#0d6efd", color: "white", border: "none", borderRadius: 12, padding: "12px 16px", fontSize: 15, fontWeight: "bold" }}>Voir</button>
        </form>

        <h2 style={{ fontSize: 20, fontWeight: 700, margin: "28px 0 14px 0", color: "#1a2a3a" }}>Explorer la médecine</h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {categories.map((c) => (
            <div
              key={c.titre}
              onClick={() => router.push(c.lien)}
              style={{ background: "white", borderRadius: 16, padding: 18, cursor: "pointer", minHeight: 105, display: "flex", flexDirection: "column", justifyContent: "center", boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}
            >
              <div style={{ fontSize: 26 }}>{c.icone}</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#1a2a3a", marginTop: 8, lineHeight: 1.2 }}>{c.titre}</div>
              <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>{c.desc}</div>
            </div>
          ))}
        </div>

        <p style={{ textAlign: "center", color: "#888", fontSize: 13, marginTop: 30 }}>
          📚 Bibliothèque Médicale Mondiale • OMS CIM-11 • 37 maladies
        </p>
      </div>
    </div>
  );
}
