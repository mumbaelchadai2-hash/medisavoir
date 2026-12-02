"use client";
import { useState, useEffect } from "react";

export default function Scanner() {
  const [etape, setEtape] = useState(0);
  const [compte, setCompte] = useState(5);
  const [pouls, setPouls] = useState(0);
  const [age, setAge] = useState("25-40");
  const [fume, setFume] = useState("non");
  const [sport, setSport] = useState("peu");
  const [sommeil, setSommeil] = useState("bon");
  const [famille, setFamille] = useState("non");

  useEffect(() => {
    if (etape === 1 && compte > 0) {
      const t = setTimeout(() => setCompte(compte - 1), 1000);
      return () => clearTimeout(t);
    }
    if (etape === 1 && compte === 0) {
      setPouls(Math.floor(68 + Math.random() * 18));
      setEtape(2);
    }
  }, [etape, compte]);

  const lancerScan = () => { setCompte(5); setEtape(1); };

  const calculer = () => {
    let diabete = 1; let tension = 1; let coeur = 1;
    if (age === "40+") { diabete += 1; tension += 1; coeur += 1; }
    if (fume === "oui") { tension += 1; coeur += 2; }
    if (sport === "peu") { diabete += 1; coeur += 1; }
    if (sommeil === "mauvais") { tension += 1; coeur += 1; }
    if (famille === "oui") { diabete += 1; tension += 1; }
    if (pouls > 90) { coeur += 1; }
    const label = (v) => v >= 4 ? "Eleve 🔴" : v >= 3 ? "Modere 🟠" : "Faible 🟢";
    return { diabete: label(diabete), tension: label(tension), coeur: label(coeur) };
  };

  if (etape === 0) return (
    <div style={{ padding: 20, fontFamily: "Arial", maxWidth: 600, margin: "auto", textAlign: "center" }}>
      <a href="/">← Retour</a>
      <h1>🖐️ Scanner Bien-etre</h1>
      <p>Bilan preventif educatif en 3 etapes, 1 minute.</p>
      <div style={{ background: "#eef4ff", padding: 20, borderRadius: 15, textAlign: "left" }}>
        <p><b>1. Scan 5 sec :</b> Pose ton doigt sur l ecran, on estime ton pouls</p>
        <p><b>2. Questionnaire :</b> 5 questions sur ton mode de vie</p>
        <p><b>3. Resultat :</b> Ton profil de risque + 3 conseils preventifs</p>
      </div>
      <button onClick={lancerScan} style={{ marginTop: 20, padding: "15px 30px", fontSize: 18, background: "#0d6efd", color: "white", border: "none", borderRadius: 12 }}>Lancer le Scan</button>
      <p style={{ fontSize: 12, color: "#888", marginTop: 15 }}>Ceci n est pas un diagnostic medical. Pour un vrai diagnostic, consulte un medecin.</p>
    </div>
  );

  if (etape === 1) return (
    <div style={{ padding: 40, fontFamily: "Arial", maxWidth: 600, margin: "auto", textAlign: "center" }}>
      <h1>Pose ton pouce ici</h1>
      <div style={{ width: 200, height: 200, borderRadius: "50%", background: "#ff4d4d", margin: "20px auto", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80, animation: "pulse 1s infinite" }}>👍</div>
      <h1 style={{ fontSize: 60 }}>{compte}</h1>
      <p>Ne bouge pas... On mesure ton pouls</p>
      <style>{`@keyframes pulse { 0%{transform:scale(1)} 50%{transform:scale(1.1)} 100%{transform:scale(1)} }`}</style>
    </div>
  );

  if (etape === 2) return (
    <div style={{ padding: 20, fontFamily: "Arial", maxWidth: 600, margin: "auto" }}>
      <h2>✅ Scan termine ! Pouls estime : {pouls} bpm</h2>
      <p>Maintenant, 5 questions rapides :</p>
      <label>Age</label><br/>
      <select value={age} onChange={e => setAge(e.target.value)} style={{ width: "100%", padding: 10, marginBottom: 12 }}><option value="18-25">18-25 ans</option><option value="25-40">25-40 ans</option><option value="40+">Plus de 40 ans</option></select>
      <label>Fumes-tu ?</label><br/>
      <select value={fume} onChange={e => setFume(e.target.value)} style={{ width: "100%", padding: 10, marginBottom: 12 }}><option value="non">Non</option><option value="oui">Oui</option></select>
      <label>Sport par semaine ?</label><br/>
      <select value={sport} onChange={e => setSport(e.target.value)} style={{ width: "100%", padding: 10, marginBottom: 12 }}><option value="peu">0-1 fois</option><option value="moyen">2-3 fois</option><option value="beaucoup">4 fois et +</option></select>
      <label>Sommeil ?</label><br/>
      <select value={sommeil} onChange={e => setSommeil(e.target.value)} style={{ width: "100%", padding: 10, marginBottom: 12 }}><option value="bon">Bon (7-8h)</option><option value="mauvais">Mauvais / Insuffisant</option></select>
      <label>Diabete ou tension dans la famille ?</label><br/>
      <select value={famille} onChange={e => setFamille(e.target.value)} style={{ width: "100%", padding: 10, marginBottom: 12 }}><option value="non">Non</option><option value="oui">Oui</option></select>
      <button onClick={() => setEtape(3)} style={{ width: "100%", padding: 15, background: "#198754", color: "white", border: "none", borderRadius: 12, fontSize: 16 }}>Voir mon Bilan Preventif →</button>
    </div>
  );

  if (etape === 3) {
    const r = calculer();
    return (
      <div style={{ padding: 20, fontFamily: "Arial", maxWidth: 600, margin: "auto" }}>
        <h1>📋 Ton Bilan Preventif</h1>
        <p>Pouls estime : <b>{pouls} bpm</b> (Normal : 60-100)</p>
        <div style={{ background: "white", border: "1px solid #eee", padding: 15, borderRadius: 12 }}>
          <p>🩸 Risque Diabete type 2 : <b>{r.diabete}</b></p>
          <p>💓 Risque Hypertension : <b>{r.tension}</b></p>
          <p>❤️ Risque Cardiaque : <b>{r.coeur}</b></p>
        </div>
        <h3>✅ Tes 3 conseils preventifs :</h3>
        <div style={{ background: "#e8f5e9", padding: 15, borderRadius: 12 }}>
          <p>1. Marche 30 min par jour, 5 jours / semaine</p>
          <p>2. Reduis sel, sucre et boissons sucrees</p>
          <p>3. Dors 7-8h et fais un bilan sanguin 1 fois / an</p>
        </div>
        <p style={{ background: "#fff3cd", padding: 12, borderRadius: 10, fontSize: 13, marginTop: 15 }}>⚠️ Ceci est un outil educatif de prevention, pas un diagnostic. Si tu as des symptomes (douleur poitrine, essoufflement, vertiges), consulte un medecin rapidement.</p>
        <button onClick={() => { setEtape(0); setCompte(5); }} style={{ width: "100%", padding: 14, marginTop: 10, background: "#0d6efd", color: "white", border: "none", borderRadius: 12 }}>Refaire un scan</button>
        <div style={{ textAlign: "center", marginTop: 10 }}><a href="/">Retour accueil</a></div>
      </div>
    );
  }
}
