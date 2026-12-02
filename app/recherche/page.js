"use client";
import { useState } from "react";

export default function Recherche() {
  const [q, setQ] = useState("");
  const [wiki, setWiki] = useState(null);
  const [loading, setLoading] = useState(false);

  async function chercher() {
    if (!q) return;
    setLoading(true); setWiki(null);
    try {
      const res = await fetch(`https://fr.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(q)}`);
      const data = await res.json();
      if (data.extract) setWiki(data);
      else setWiki({ title: q, extract: "Aucun resultat. Essayez un autre mot." });
    } catch { setWiki({ title: q, extract: "Erreur de connexion." }); }
    setLoading(false);
  }

  return (
    <div style={{ padding: 20, fontFamily: "Arial", maxWidth: 780, margin: "auto", background: "#f8f9fa", minHeight: "100vh" }}>
      <a href="/">← Retour Accueil</a>
      <h1>🌍 Recherche Universelle MediSavoir</h1>
      <p style={{ color: "#555" }}>Medecine + Sante Publique + Cours + Bibliotheque. Tapez n importe quel sujet.</p>
      
      <div style={{ display: "flex", gap: 8 }}>
        <input placeholder="🔍 Ex : diabete, hypertension, paludisme, sante publique, vaccination..." value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === "Enter" && chercher()} style={{ flex: 1, padding: 14, borderRadius: 12, border: "1px solid #ddd", fontSize: 16 }} />
        <button onClick={chercher} style={{ padding: "14px 20px", borderRadius: 12, border: "none", background: "#111", color: "white", fontWeight: "bold" }}>Chercher</button>
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
        <a href={`/bibliotheque`} style={{ padding: "10px 14px", background: "#0d6efd", color: "white", borderRadius: 20, textDecoration: "none" }}>📚 Voir dans Bibliotheque</a>
        <a href={`/cours`} style={{ padding: "10px 14px", background: "#198754", color: "white", borderRadius: 20, textDecoration: "none" }}>🎓 Voir dans Cours</a>
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
        {["Diabete", "Hypertension", "Paludisme", "Vaccination", "Sante publique", "Cancer", "Tuberculose", "Cholera", "Anemie", "Asthme", "Sante mentale", "Nutrition"].map(t => (
          <button key={t} onClick={() => { setQ(t); setTimeout(() => {}, 100); }} style={{ padding: "8px 12px", borderRadius: 20, border: "1px solid #ddd", background: "white" }}>{t}</button>
        ))}
      </div>

      {loading && <p style={{ textAlign: "center", marginTop: 20 }}>🌍 Recherche dans la medecine + sante publique...</p>}

      {wiki && (
        <div style={{ background: "white", borderRadius: 14, padding: 18, marginTop: 20, border: "2px solid #111" }}>
          <h2>🌍 {wiki.title}</h2>
          {wiki.thumbnail && <img src={wiki.thumbnail.source} style={{ width: "100%", borderRadius: 10, maxHeight: 240, objectFit: "cover" }} />}
          <p style={{ lineHeight: 1.7, fontSize: 16 }}>{wiki.extract}</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a href={`/bibliotheque`} style={{ background: "#0d6efd", color: "white", padding: "10px 14px", borderRadius: 10, textDecoration: "none" }}>📚 Fiche Bibliotheque</a>
            <a href={`/cours`} style={{ background: "#198754", color: "white", padding: "10px 14px", borderRadius: 10, textDecoration: "none" }}>🎓 Cours lie</a>
            {wiki.content_urls && <a href={wiki.content_urls.desktop.page} target="_blank" style={{ background: "#111", color: "white", padding: "10px 14px", borderRadius: 10, textDecoration: "none" }}>📖 Article complet →</a>}
          </div>
          <p style={{ fontSize: 12, color: "#888", marginTop: 12 }}>Sources : Wikipedia Medical + MediSavoir verifie. Contenu educatif, ne remplace pas un medecin.</p>
        </div>
      )}

      {!wiki && !loading && (
        <div style={{ background: "white", padding: 16, borderRadius: 12, marginTop: 20 }}>
          <h3>🎓 Themes Sante Publique disponibles en 1 clic :</h3>
          <p>• Vaccination • Hygiene • Nutrition • Paludisme • Cholera • Tuberculose • Sante Maternelle • Sante Mentale • Eau Potable • Prevention</p>
          <p style={{ color: "#666" }}>Tapez n importe quel theme ci-dessus, vous aurez : la fiche + le cours + l encyclopedie.</p>
        </div>
      )}
    </div>
  );
}
