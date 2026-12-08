"use client";
import { useState } from "react";

const MATIERES = {
  hemato: {
    nom: "🩸 Hématologie",
    questions: [
      { q: "Quelle cellule transporte l'oxygène ?", options: ["Globule blanc", "Globule rouge", "Plaquette", "Plasma"], reponse: 1 },
      { q: "Où sont fabriqués les globules rouges ?", options: ["Le foie", "La rate", "La moelle osseuse", "Le poumon"], reponse: 2 },
      { q: "Quel est le rôle des plaquettes ?", options: ["Transporter l'oxygène", "Défendre le corps", "La coagulation du sang", "Transporter le CO2"], reponse: 2 },
      { q: "Quelle protéine transporte l'oxygène ?", options: ["L'albumine", "L'hémoglobine", "Le fibrinogène", "La globuline"], reponse: 1 },
      { q: "Quel globule défend contre les infections ?", options: ["Globule rouge", "Plaquette", "Globule blanc", "Hématie"], reponse: 2 },
      { q: "La durée de vie d'un globule rouge est de ?", options: ["7 jours", "30 jours", "120 jours", "1 an"], reponse: 2 },
      { q: "L'anémie, c'est quoi ?", options: ["Trop de globules blancs", "Manque d'hémoglobine / globules rouges", "Trop de plaquettes", "Sang trop épais"], reponse: 1 },
      { q: "Le plasma, c'est quoi ?", options: ["La partie liquide du sang", "Un globule", "Un os", "Un muscle"], reponse: 0 },
      { q: "Quel organe détruit les vieux globules rouges ?", options: ["Le rein", "La rate", "Le coeur", "Le foie"], reponse: 1 },
      { q: "Le groupe sanguin O- est ?", options: ["Donneur universel", "Receveur universel", "Le plus rare", "N'existe pas"], reponse: 0 },
    ]
  },
  histo: {
    nom: "🔬 Histologie",
    questions: [
      { q: "Le tissu épithélial recouvre quoi ?", options: ["Les os", "La surface du corps et des organes", "Les muscles", "Les nerfs"], reponse: 1 },
      { q: "Combien de types de tissus principaux ?", options: ["2", "3", "4", "6"], reponse: 2 },
      { q: "Le tissu conjonctif sert à ?", options: ["Contracter", "Soutenir et relier", "Transmettre l'influx", "Recouvrir"], reponse: 1 },
      { q: "Le tissu musculaire sert à ?", options: ["La contraction / mouvement", "La défense", "La sécrétion", "Le soutien"], reponse: 0 },
      { q: "Le tissu nerveux est fait de ?", options: ["Ostéocytes", "Neurones", "Fibroblastes", "Myocytes"], reponse: 1 },
      { q: "L'épithélium de la peau est ?", options: ["Simple", "Stratifié", "Pseudostratifié", "De transition"], reponse: 1 },
      { q: "Le cartilage est un tissu ?", options: ["Épithélial", "Musculaire", "Conjonctif", "Nerveux"], reponse: 2 },
      { q: "Le neurone transmet ?", options: ["Du sang", "L'influx nerveux", "De l'oxygène", "Des hormones"], reponse: 1 },
      { q: "Les fibroblastes fabriquent ?", options: ["Du collagène", "De l'hémoglobine", "Des neurones", "Du calcium"], reponse: 0 },
      { q: "Le muscle cardiaque est ?", options: ["Volontaire", "Involontaire et strié", "Lisse", "Épithélial"], reponse: 1 },
    ]
  }
};

export default function Home() {
  const [matiere, setMatiere] = useState(null);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [fini, setFini] = useState(false);
  const [choix, setChoix] = useState(null);

  const demarrer = (key) => { setMatiere(key); setIndex(0); setScore(0); setFini(false); setChoix(null); };

  if (!matiere) {
    return (
      <div style={{ minHeight: "100vh", background: "#f0f4ff", padding: 20, fontFamily: "Arial", textAlign: "center" }}>
        <div style={{ fontSize: 50, marginTop: 40 }}>🩺</div>
        <h1 style={{ fontSize: 32, margin: 5 }}>MediSavoir</h1>
        <p style={{ color: "#666" }}>Révise avec des QCM</p>
        <p style={{ fontSize: 13, color: "#888" }}>Choisis une matière :</p>
        <button onClick={() => demarrer("hemato")} style={{ display: "block", width: "100%", maxWidth: 400, margin: "12px auto", padding: 20, fontSize: 18, borderRadius: 14, border: "none", background: "white", cursor: "pointer", textAlign: "left" }}>🩸 Hématologie<br /><span style={{ fontSize: 13, color: "#888" }}>10 questions - Le sang</span></button>
        <button onClick={() => demarrer("histo")} style={{ display: "block", width: "100%", maxWidth: 400, margin: "12px auto", padding: 20, fontSize: 18, borderRadius: 14, border: "none", background: "white", cursor: "pointer", textAlign: "left" }}>🔬 Histologie<br /><span style={{ fontSize: 13, color: "#888" }}>10 questions - Cellules et Tissus</span></button>
      </div>
    );
  }

  const data = MATIERES[matiere];
  const current = data.questions[index];

  if (fini) {
    return (
      <div style={{ minHeight: "100vh", background: "#f0f4ff", padding: 20, fontFamily: "Arial", textAlign: "center" }}>
        <div style={{ fontSize: 60, marginTop: 50 }}>🎉</div>
        <h1>Terminé !</h1>
        <p style={{ fontSize: 24 }}>Ton score : {score} / {data.questions.length}</p>
        <p>{score >= 7 ? "Excellent ! 🔥" : score >= 5 ? "Bien, continue ! 💪" : "Recommence, tu vas y arriver ! 📚"}</p>
        <button onClick={() => demarrer(matiere)} style={{ padding: "14px 24px", borderRadius: 12, border: "none", background: "#007bff", color: "white", fontSize: 16, margin: 8 }}>🔄 Recommencer</button>
        <button onClick={() => setMatiere(null)} style={{ padding: "14px 24px", borderRadius: 12, border: "1px solid #ddd", background: "white", fontSize: 16, margin: 8 }}>🏠 Accueil</button>
      </div>
    );
  }

  const repondre = (i) => {
    if (choix !== null) return;
    setChoix(i);
    if (i === current.reponse) setScore(score + 1);
  };

  const suivant = () => {
    if (index + 1 >= data.questions.length) setFini(true);
    else { setIndex(index + 1); setChoix(null); }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4ff", padding: 16, fontFamily: "Arial" }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <button onClick={() => setMatiere(null)} style={{ background: "none", border: "none", color: "#007bff" }}>← Retour</button>
        <p style={{ color: "#888" }}>{data.nom} - Question {index + 1} / {data.questions.length} - Score : {score}</p>
        <div style={{ background: "white", borderRadius: 16, padding: 20 }}>
          <h2 style={{ fontSize: 20 }}>{current.q}</h2>
          {current.options.map((opt, i) => {
            let bg = "#f0f0f0";
            if (choix !== null) {
              if (i === current.reponse) bg = "#d4edda";
              else if (i === choix) bg = "#f8d7da";
            }
            return <button key={i} onClick={() => repondre(i)} style={{ display: "block", width: "100%", padding: 14, marginTop: 10, borderRadius: 12, border: "none", background: bg, textAlign: "left", fontSize: 16 }}>{["A", "B", "C", "D"][i]}. {opt}</button>;
          })}
          {choix !== null && (
            <div style={{ marginTop: 16 }}>
              <p>{choix === current.reponse ? "✅ Bravo !" : "❌ Faux, la bonne réponse est : " + current.options[current.reponse]}</p>
              <button onClick={suivant} style={{ width: "100%", padding: 14, borderRadius: 12, border: "none", background: "#007bff", color: "white", fontSize: 16 }}>{index + 1 >= data.questions.length ? "Voir mon score →" : "Question suivante →"}</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
