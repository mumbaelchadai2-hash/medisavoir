"use client";
import { useState } from "react";

function simplifier(texte) {
  if (!texte) return "";
  let t = texte;
  const dico = [
    ["pathologie", "maladie"], ["plexus", "groupe de veines"], ["anastomoses", "connexions entre veines"],
    ["hémorroïdaire", "des hémorroïdes"], ["hemorroidaire", "des hemorroides"],
    ["prolapsus", "sortie vers l exterieur"], ["thrombose", "caillot de sang"],
    ["hypertension", "tension trop elevee"], ["diabete", "trop de sucre dans le sang"],
    ["inflammation", "gonflement et rougeur"], ["symptome", "signe de la maladie"],
    ["chronique", "qui dure longtemps"], ["aigue", "soudain et fort"],
    ["etiologie", "cause"], ["diagnostic", "identification de la maladie"],
    ["therapeutique", "traitement"], ["prophylaxie", "prevention"],
    ["hemorragie", "saignement"], ["oedeme", "gonflement"],
    ["arteriel", "des arteres"], ["veineux", "des veines"],
    ["gastro-intestinal", "de l estomac et des intestins"],
    ["cardiovasculaire", "du coeur et des vaisseaux"],
    ["respiratoire", "de la respiration"], ["renal", "des reins"],
    ["hepatique", "du foie"], ["neurologique", "du cerveau et des nerfs"],
    ["benin", "pas grave"], ["malin", "grave"],
    ["lesion", "blessure"], ["ulcere", "petite plaie"],
    ["constipation", "difficulte a aller aux toilettes"],
    ["hemorroides", "veines gonflees autour de l anus"],
  ];
  dico.forEach(([a, b]) => { t = t.split(a).join(b); t = t.split(a.charAt(0).toUpperCase() + a.slice(1)).join(b); });
  return t;
}

export default function Recherche() {
  const [q, setQ] = useState("");
  const [wiki, setWiki] = useState(null);
  const [loading, setLoading] = useState(false);
  const [simple, setSimple] = useState(false);

  async function chercher() {
    if (!q) return;
    setLoading(true); setWiki(null); setSimple(false);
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
        <input placeholder="🔍 Ex : diabete, hypertension, paludisme, sante publique..." value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === "Enter" && chercher()} style={{ flex: 1, padding: 14, borderRadius: 12, border: "1px solid #ddd", fontSize: 16 }} />
        <button onClick={chercher} style={{ padding: "14px 20px", borderRadius: 12, border: "none", background: "#111", color: "white", fontWeight: "bold" }}>Chercher</button>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
        <a href={`/bibliotheque`} style={{ padding: "10px 14px", background: "#0d6efd", color: "white", borderRadius: 20, textDecoration: "none" }}>📚 Voir dans Bibliotheque</a>
        <a href={`/cours`} style={{ padding: "10px 14px", background: "#198754", color: "white", borderRadius: 20, textDecoration: "none" }}>🎓 Voir dans Cours</a>
      </div>
      {loading && <p style={{ textAlign: "center", marginTop: 20 }}>🌍 Recherche...</p>}
      {wiki && (
        <div style={{ background: "white", borderRadius: 14, padding: 18, marginTop: 20, border: "2px solid #111" }}>
          <h2>🌍 {wiki.title}</h2>
          {wiki.thumbnail && <img src={wiki.thumbnail.source} style={{ width: "100%", borderRadius: 10, maxHeight: 240, objectFit: "cover" }} />}
          
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            <button onClick={() => setSimple(false)} style={{ flex: 1, padding: 10, borderRadius: 10, border: "none", background: !simple ? "#111" : "#ddd", color: !simple ? "white" : "black", fontWeight: "bold" }}>📖 Version Wikipedia</button>
            <button onClick={() => setSimple(true)} style={{ flex: 1, padding: 10, borderRadius: 10, border: "none", background: simple ? "#198754" : "#ddd", color: simple ? "white" : "black", fontWeight: "bold" }}>💬 Version Simple MediSavoir</button>
          </div>

          {!simple && <p style={{ lineHeight: 1.7, fontSize: 16 }}>{wiki.extract}</p>}
          {simple && (
            <div style={{ background: "#e8f5e9", padding: 14, borderRadius: 10 }}>
              <b>💬 En langage simple :</b>
              <p style={{ lineHeight: 1.7, fontSize: 16 }}>{simplifier(wiki.extract)}</p>
              <p style={{ fontSize: 13, color: "#555" }}>💡 Astuce : Si tu ne comprends pas un mot, c est normal. Retiens l idee principale : c est quoi, pourquoi ca arrive, et quand consulter.</p>
            </div>
          )}

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
            <a href={`/bibliotheque`} style={{ background: "#0d6efd", color: "white", padding: "10px 14px", borderRadius: 10, textDecoration: "none" }}>📚 Fiche Bibliotheque</a>
            <a href={`/cours`} style={{ background: "#198754", color: "white", padding: "10px 14px", borderRadius: 10, textDecoration: "none" }}>🎓 Cours lie</a>
            {wiki.content_urls && <a href={wiki.content_urls.desktop.page} target="_blank" style={{ background: "#111", color: "white", padding: "10px 14px", borderRadius: 10, textDecoration: "none" }}>📖 Article complet →</a>}
          </div>
          <p style={{ fontSize: 12, color: "#888", marginTop: 12 }}>Sources : Wikipedia Medical + MediSavoir verifie. Contenu educatif, ne remplace pas un medecin.</p>
        </div>
      )}
    </div>
  );
}
