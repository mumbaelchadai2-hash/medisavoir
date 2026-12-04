"use client";
import { useState } from "react";
import neuro from "../../data/neurologie.json";
import endo from "../../data/endocrinologie.json";
import communes from "../../data/communes.json";
import top1 from "../../data/01-top25.json";
import top2 from "../../data/02-top25.json";
import top3 from "../../data/03-top25.json";
import top4 from "../../data/04-top25.json";
import top5 from "../../data/05-top25.json";
import top6 from "../../data/06-top25.json";
import top7 from "../../data/07-top25.json";
import top8 from "../../data/08-top25.json";
import top9 from "../../data/09-top25.json";
import top10 from "../../data/10-top25.json";
import top11 from "../../data/11-top25.json";
import top12 from "../../data/12-top25.json";
import top13 from "../../data/13-top25.json";

const toutes = [...neuro, ...endo, ...communes, ...top1, ...top2, ...top3, ...top4, ...top5, ...top6, ...top7, ...top8, ...top9, ...top10, ...top11, ...top12, ...top13];

export default function Bibliotheque() {
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState(null);
  const recherche = q.toLowerCase().trim();
  const resultats = toutes.filter(m => {
    if (!recherche) return true;
    return m.nom.toLowerCase().includes(recherche) ||
      m.synonymes.some(s => s.toLowerCase().includes(recherche)) ||
      m.definition.toLowerCase().includes(recherche);
  });

  if (selected) {
    return (
      <div style={{ padding: 20, fontFamily: "Arial", maxWidth: 700, margin: "0 auto" }}>
        <button onClick={() => setSelected(null)} style={{ background: "#eee", border: "none", padding: "8px 14px", borderRadius: 20 }}>← Retour</button>
        <h1 style={{ fontSize: 28 }}>{selected.nom}</h1>
        <p style={{ background: "#fff3cd", padding: 10, borderRadius: 10 }}>⚠️ {selected.signes_alerte}</p>
        <p><b>Code OMS CIM-11 :</b> {selected.code_cim11} • {selected.chapitre_cim11}</p>
        <h3>📖 Définition</h3><p>{selected.definition}</p>
        <h3>🔍 Causes</h3><p>{selected.causes}</p>
        <h3>⚠️ Facteurs de risque</h3><ul>{selected.facteurs_risque.map((f,i) => <li key={i}>{f}</li>)}</ul>
        <h3>🩺 Symptômes</h3><ul>{selected.symptomes.map((s,i) => <li key={i}>{s}</li>)}</ul>
        <h3>🔬 Diagnostic</h3><p>{selected.diagnostic}</p>
        <h3>💊 Traitement</h3><p>{selected.traitement}</p>
        <h3>🛡️ Prévention</h3><p>{selected.prevention}</p>
        <p style={{ color: "#888", fontSize: 12 }}>Sources : {selected.sources}</p>
        <p style={{ background: "#e8f5e9", padding: 12, borderRadius: 10 }}>📚 Cours lié : {selected.cours_lie}</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20, fontFamily: "Arial", maxWidth: 700, margin: "0 auto" }}>
      <h1>📚 Bibliothèque Médicale Mondiale</h1>
      <p style={{ color: "#666" }}>337 maladies - OMS CIM-11 • Tape pour chercher</p>
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="Tape : tension, rhume, diabète, mal de dos..." style={{ width: "100%", padding: 14, fontSize: 16, borderRadius: 12, border: "1px solid #ddd" }} />
      {recherche && resultats.length === 0 && (
        <div style={{ marginTop: 20, background: "#fff3cd", padding: 15, borderRadius: 12 }}>
          <b>Aucune maladie exacte pour "{q}".</b><br/>Essaie : Migraine, Diabète, Hypertension, Rhume.
        </div>
      )}
      {recherche && resultats.length > 0 && <p style={{ color: "green" }}>✅ {resultats.length} résultat(s) - Vouliez-vous dire : {resultats[0].nom} ?</p>}
      <div style={{ marginTop: 20, display: "grid", gap: 12 }}>
        {resultats.map(m => (
          <div key={m.id} onClick={() => setSelected(m)} style={{ background: "white", border: "1px solid #eee", padding: 16, borderRadius: 14, cursor: "pointer" }}>
            <h3 style={{ margin: 0 }}>{m.nom}</h3>
            <p style={{ color: "#666", margin: "5px 0 0 0" }}>{m.chapitre_cim11} • {m.code_cim11}</p>
            <p style={{ fontSize: 14 }}>{m.definition.slice(0, 120)}...</p>
            <span style={{ color: "#0d6efd", fontWeight: "bold" }}>Ouvrir la fiche complète →</span>
          </div>
        ))}
      </div>
    </div>
  );
}
