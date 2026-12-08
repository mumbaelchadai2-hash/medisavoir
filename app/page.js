"use client";
import { useState } from "react";

const TEXT = {
  fr: {
    titre: "MediSavoir",
    sous: "Apprends à réagir comme un médecin",
    choisir: "Choisis ton mode :",
    simu: "🩺 Simulateur de Médecin",
    simuDesc: "Tu es le médecin, tu décides",
    urgence: "🚨 Guide d'Urgence",
    urgenceDesc: "Que faire avant l'hôpital ?",
    retour: "← Retour",
    score: "Score",
    question: "Question",
    suivant: "Suite →",
    voirScore: "Voir mon résultat →",
    recommencer: "🔄 Recommencer",
    accueil: "🏠 Accueil",
    bravo: "✅ Bravo ! Bonne décision.",
    faux: "❌ Attention, la bonne réponse est :",
    termine: "Terminé !",
    excellent: "Excellent, tu réagis comme un vrai médecin ! 🔥",
    bien: "Bien, continue à t'entraîner ! 💪",
    recommence: "Recommence, tu vas y arriver ! 📚",
    lire: "Lire le geste à faire →",
    geste: "Geste à faire :",
  },
  en: {
    titre: "MediSavoir",
    sous: "Learn to react like a doctor",
    choisir: "Choose your mode :",
    simu: "🩺 Doctor Simulator",
    simuDesc: "You are the doctor, you decide",
    urgence: "🚨 Emergency Guide",
    urgenceDesc: "What to do before hospital ?",
    retour: "← Back",
    score: "Score",
    question: "Question",
    suivant: "Next →",
    voirScore: "See my result →",
    recommencer: "🔄 Restart",
    accueil: "🏠 Home",
    bravo: "✅ Bravo ! Good decision.",
    faux: "❌ Careful, the right answer is :",
    termine: "Finished !",
    excellent: "Excellent, you react like a real doctor ! 🔥",
    bien: "Good, keep training ! 💪",
    recommence: "Try again, you will make it ! 📚",
    lire: "Read what to do →",
    geste: "What to do :",
  }
};

const CAS = {
  fr: [
    { titre: "Enfant avec fièvre 39°", situation: "Une maman arrive avec son enfant de 5 ans. Il a 39° de fièvre, il tousse depuis 3 jours, il a mal à la tête. Que fais-tu en premier ?", options: ["Tu donnes un antibiotique direct", "Tu poses des questions, tu regardes la gorge, tu vérifies si c'est le palu", "Tu le renvoies à la maison"], reponse: 1, explication: "Toujours examiner avant de donner un médicament. Fièvre + toux = vérifier palu, gorge, respiration." },
    { titre: "Homme qui s'évanouit", situation: "Un homme tombe dans la rue, il ne répond pas. Que fais-tu ?", options: ["Tu lui donnes de l'eau", "Tu vérifies s'il respire, tu le mets en position latérale, tu appelles à l'aide", "Tu le secoues très fort"], reponse: 1, explication: "Vérifier la respiration d'abord, puis position latérale de sécurité et appeler à l'aide." },
    { titre: "Brûlure à la main", situation: "Quelqu'un se brûle la main avec de l'eau chaude. Que fais-tu ?", options: ["Tu mets du beurre dessus", "Tu mets sous l'eau froide pendant 10 minutes", "Tu perces la cloque"], reponse: 1, explication: "Eau froide 10 min, jamais de beurre, ne pas percer." },
  ],
  en: [
    { titre: "Child with 39° fever", situation: "A mother comes with her 5-year-old child. He has 39° fever, cough for 3 days, headache. What do you do first?", options: ["You give antibiotic directly", "You ask questions, check throat, check if it's malaria", "You send him home"], reponse: 1, explication: "Always examine before giving medicine. Fever + cough = check malaria, throat, breathing." },
    { titre: "Man faints", situation: "A man falls in the street, he doesn't answer. What do you do?", options: ["You give him water", "You check if he breathes, put him in recovery position, call for help", "You shake him very hard"], reponse: 1, explication: "Check breathing first, then recovery position and call for help." },
    { titre: "Hand burn", situation: "Someone burns his hand with hot water. What do you do?", options: ["You put butter on it", "You put under cold water for 10 minutes", "You pierce the blister"], reponse: 1, explication: "Cold water 10 min, never butter, don't pierce." },
  ]
};

const URGENCES = {
  fr: [
    { titre: "🔥 Brûlure", geste: "1. Mets sous l'eau froide 10 min. 2. Ne mets pas de beurre, ni dentifrice. 3. Ne perce pas la cloque. 4. Va à l'hôpital si c'est grand." },
    { titre: "🤢 Intoxication - Eau de javel", geste: "1. Ne fais PAS vomir. 2. Ne donne pas de lait. 3. Donne un peu d'eau à boire. 4. Va VITE à l'hôpital avec le produit." },
    { titre: "😵 Évanouissement", geste: "1. Vérifie s'il respire. 2. Mets-le sur le côté (position latérale). 3. Appelle à l'aide. 4. Ne lui donne pas d'eau s'il ne répond pas." },
    { titre: "🩸 Saignement du nez", geste: "1. Assieds-toi, penche la tête en AVANT. 2. Pince le nez 10 min. 3. Ne mets pas la tête en arrière. 4. Si ça ne s'arrête pas, va à l'hôpital." },
  ],
  en: [
    { titre: "🔥 Burn", geste: "1. Put under cold water 10 min. 2. No butter, no toothpaste. 3. Don't pierce blister. 4. Go to hospital if big." },
    { titre: "🤢 Poisoning - Bleach", geste: "1. Do NOT make vomit. 2. Do NOT give milk. 3. Give a little water. 4. Go FAST to hospital with the product." },
    { titre: "😵 Fainting", geste: "1. Check if he breathes. 2. Put him on his side (recovery position). 3. Call for help. 4. Don't give water if he doesn't answer." },
    { titre: "🩸 Nosebleed", geste: "1. Sit, lean head FORWARD. 2. Pinch nose 10 min. 3. Don't lean head back. 4. If it doesn't stop, go to hospital." },
  ]
};

export default function Home() {
  const [lang, setLang] = useState("fr");
  const [mode, setMode] = useState(null);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [choix, setChoix] = useState(null);
  const [fini, setFini] = useState(false);
  const [urgenceOuverte, setUrgenceOuverte] = useState(null);
  const t = TEXT[lang];

  const demarrerSimu = () => { setMode("simu"); setIndex(0); setScore(0); setChoix(null); setFini(false); };

  if (!mode) {
    return (
      <div style={{ minHeight: "100vh", background: "#f0f4ff", padding: 20, fontFamily: "Arial", textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
          <button onClick={() => setLang("fr")} style={{ padding: "8px 16px", borderRadius: 20, border: "none", background: lang === "fr" ? "#007bff" : "white", color: lang === "fr" ? "white" : "black" }}>🇫🇷 Français</button>
          <button onClick={() => setLang("en")} style={{ padding: "8px 16px", borderRadius: 20, border: "none", background: lang === "en" ? "#007bff" : "white", color: lang === "en" ? "white" : "black" }}>🇬🇧 English</button>
        </div>
        <div style={{ fontSize: 50, marginTop: 30 }}>🩺</div>
        <h1 style={{ fontSize: 32, margin: 5 }}>{t.titre}</h1>
        <p style={{ color: "#666" }}>{t.sous}</p>
        <p style={{ fontSize: 13, color: "#888" }}>{t.choisir}</p>
        <button onClick={demarrerSimu} style={{ display: "block", width: "100%", maxWidth: 400, margin: "12px auto", padding: 20, fontSize: 18, borderRadius: 14, border: "none", background: "white", textAlign: "left" }}>{t.simu}<br /><span style={{ fontSize: 13, color: "#888" }}>{t.simuDesc}</span></button>
        <button onClick={() => setMode("urgence")} style={{ display: "block", width: "100%", maxWidth: 400, margin: "12px auto", padding: 20, fontSize: 18, borderRadius: 14, border: "none", background: "white", textAlign: "left" }}>{t.urgence}<br /><span style={{ fontSize: 13, color: "#888" }}>{t.urgenceDesc}</span></button>
      </div>
    );
  }

  if (mode === "urgence") {
    return (
      <div style={{ minHeight: "100vh", background: "#fff5f5", padding: 16, fontFamily: "Arial" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <button onClick={() => setMode(null)} style={{ background: "none", border: "none", color: "#007bff" }}>{t.retour}</button>
            <button onClick={() => setLang(lang === "fr" ? "en" : "fr")} style={{ padding: "6px 12px", borderRadius: 20, border: "none", background: "white" }}>{lang === "fr" ? "🇬🇧 English" : "🇫🇷 Français"}</button>
          </div>
          <h1>{t.urgence}</h1>
          {URGENCES[lang].map((u, i) => (
            <div key={i} style={{ background: "white", borderRadius: 14, padding: 16, marginTop: 12 }}>
              <div style={{ fontWeight: "bold", fontSize: 17 }}>{u.titre}</div>
              {urgenceOuverte === i ? <p style={{ background: "#fff3cd", padding: 12, borderRadius: 10 }}>{t.geste} {u.geste}</p> : <button onClick={() => setUrgenceOuverte(i)} style={{ marginTop: 10, padding: "10px 16px", borderRadius: 10, border: "none", background: "#dc3545", color: "white" }}>{t.lire}</button>}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const cas = CAS[lang][index];
  if (fini) {
    return (
      <div style={{ minHeight: "100vh", background: "#f0f4ff", padding: 20, fontFamily: "Arial", textAlign: "center" }}>
        <div style={{ fontSize: 60, marginTop: 50 }}>🎉</div>
        <h1>{t.termine}</h1>
        <p style={{ fontSize: 24 }}>{t.score} : {score} / {CAS[lang].length}</p>
        <p>{score >= 3 ? t.excellent : score >= 2 ? t.bien : t.recommence}</p>
        <button onClick={demarrerSimu} style={{ padding: "14px 24px", borderRadius: 12, border: "none", background: "#007bff", color: "white", fontSize: 16, margin: 8 }}>{t.recommencer}</button>
        <button onClick={() => setMode(null)} style={{ padding: "14px 24px", borderRadius: 12, border: "1px solid #ddd", background: "white", fontSize: 16, margin: 8 }}>{t.accueil}</button>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4ff", padding: 16, fontFamily: "Arial" }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <button onClick={() => setMode(null)} style={{ background: "none", border: "none", color: "#007bff" }}>{t.retour}</button>
          <button onClick={() => setLang(lang === "fr" ? "en" : "fr")} style={{ padding: "6px 12px", borderRadius: 20, border: "none", background: "white" }}>{lang === "fr" ? "🇬🇧 English" : "🇫🇷 Français"}</button>
        </div>
        <p style={{ color: "#888" }}>{cas.titre} - {t.question} {index + 1} / {CAS[lang].length} - {t.score} : {score}</p>
        <div style={{ background: "white", borderRadius: 16, padding: 20 }}>
          <h2 style={{ fontSize: 19 }}>{cas.situation}</h2>
          {cas.options.map((opt, i) => {
            let bg = "#f0f0f0";
            if (choix !== null) { if (i === cas.reponse) bg = "#d4edda"; else if (i === choix) bg = "#f8d7da"; }
            return <button key={i} onClick={() => { if (choix === null) { setChoix(i); if (i === cas.reponse) setScore(score + 1); } }} style={{ display: "block", width: "100%", padding: 14, marginTop: 10, borderRadius: 12, border: "none", background: bg, textAlign: "left", fontSize: 16 }}>{opt}</button>;
          })}
          {choix !== null && (
            <div style={{ marginTop: 16 }}>
              <p>{choix === cas.reponse ? t.bravo : t.faux + " " + cas.options[cas.reponse]}</p>
              <p style={{ background: "#e7f1ff", padding: 12, borderRadius: 10, fontSize: 14 }}>💡 {cas.explication}</p>
              <button onClick={() => { if (index + 1 >= CAS[lang].length) setFini(true); else { setIndex(index + 1); setChoix(null); } }} style={{ width: "100%", padding: 14, borderRadius: 12, border: "none", background: "#007bff", color: "white", fontSize: 16 }}>{index + 1 >= CAS[lang].length ? t.voirScore : t.suivant}</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
