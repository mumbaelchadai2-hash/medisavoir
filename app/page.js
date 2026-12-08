"use client";
import { useState } from "react";

const MATIERES = {
  hemato: {
    nom: "🩸 Hématologie",
    questions: [
      { q: "Quelle cellule transporte l'oxygène ?", options: ["Globule blanc", "Globule rouge", "Plaquette", "Plasma"], reponse: 1 },
      { q: "Où sont fabriqués les globules rouges ?", options: ["Le foie", "La rate", "La moelle osseuse", "Le poumon"], reponse: 2 },
      { q: "Quel est le rôle des plaquettes ?", options: ["Transporter l'oxygène", "Défendre le corps", "La coagulation", "Transporter le CO2"], reponse: 2 },
      { q: "Quelle protéine transporte l'oxygène ?", options: ["Albumine", "Hémoglobine", "Fibrinogène", "Globuline"], reponse: 1 },
      { q: "Quel globule défend contre les infections ?", options: ["Globule rouge", "Plaquette", "Globule blanc", "Hématie"], reponse: 2 },
      { q: "Durée de vie d'un globule rouge ?", options: ["7 jours", "30 jours", "120 jours", "1 an"], reponse: 2 },
      { q: "L'anémie, c'est quoi ?", options: ["Trop de globules blancs", "Manque d'hémoglobine / globules rouges", "Trop de plaquettes", "Sang trop épais"], reponse: 1 },
      { q: "Le plasma, c'est quoi ?", options: ["Partie liquide du sang", "Un globule", "Un os", "Un muscle"], reponse: 0 },
      { q: "Quel organe détruit les vieux globules rouges ?", options: ["Le rein", "La rate", "Le coeur", "Le foie"], reponse: 1 },
      { q: "Le groupe O- est ?", options: ["Donneur universel", "Receveur universel", "Le plus rare", "N'existe pas"], reponse: 0 },
      { q: "Le sang est composé de combien de % de plasma ?", options: ["20%", "55%", "80%", "90%"], reponse: 1 },
      { q: "L'hématie est un autre nom de ?", options: ["Globule blanc", "Globule rouge", "Plaquette", "Plasma"], reponse: 1 },
      { q: "La leucémie touche surtout ?", options: ["Les globules rouges", "Les globules blancs", "Les plaquettes", "Le plasma"], reponse: 1 },
      { q: "Le fer sert à fabriquer ?", options: ["Le plasma", "L'hémoglobine", "Les plaquettes", "Les anticorps"], reponse: 1 },
      { q: "La thrombose, c'est ?", options: ["Un caillot dans un vaisseau", "Une anémie", "Une infection", "Une hémorragie"], reponse: 0 },
      { q: "Quel examen mesure les cellules du sang ?", options: ["Glycémie", "NFS / Numération", "ECG", "Radio"], reponse: 1 },
      { q: "Les neutrophiles sont des ?", options: ["Globules rouges", "Globules blancs", "Plaquettes", "Hormones"], reponse: 1 },
      { q: "La vitamine B12 est importante pour ?", options: ["Les os", "Les globules rouges", "La peau", "Les cheveux"], reponse: 1 },
      { q: "L'hémophilie est un trouble de ?", options: ["La coagulation", "L'oxygène", "L'immunité", "La vision"], reponse: 0 },
      { q: "Le taux normal d'hémoglobine chez l'homme est environ ?", options: ["5 g/dL", "10 g/dL", "14 g/dL", "25 g/dL"], reponse: 2 },
      { q: "La moelle osseuse rouge produit ?", options: ["Seulement les globules rouges", "Toutes les cellules sanguines", "Seulement le plasma", "Seulement les plaquettes"], reponse: 1 },
      { q: "Les lymphocytes produisent ?", options: ["Des anticorps", "De l'hémoglobine", "Des plaquettes", "Du plasma"], reponse: 0 },
      { q: "La drépanocytose touche ?", options: ["Les globules rouges", "Les globules blancs", "Les plaquettes", "Le foie"], reponse: 0 },
      { q: "Un taux de plaquettes bas augmente le risque de ?", options: ["Infection", "Hémorragie", "Anémie", "Diabète"], reponse: 1 },
      { q: "Le groupe AB+ est ?", options: ["Donneur universel", "Receveur universel", "Le plus fréquent", "N'existe pas"], reponse: 1 },
      { q: "L'érythropoïétine (EPO) stimule la production de ?", options: ["Globules blancs", "Globules rouges", "Plaquettes", "Plasma"], reponse: 1 },
      { q: "La rate est située ?", options: ["À droite", "À gauche sous les côtes", "Dans le cou", "Dans le bassin"], reponse: 1 },
      { q: "La transfusion sanguine doit respecter ?", options: ["La couleur", "La compatibilité ABO / Rhésus", "L'âge", "Le poids"], reponse: 1 },
      { q: "Le myélome touche ?", options: ["Les plasmocytes", "Les globules rouges", "Les plaquettes", "Le plasma"], reponse: 0 },
      { q: "Un globule blanc normal est entre ?", options: ["100-500 /mm3", "4000-10000 /mm3", "50000-100000 /mm3", "1 million /mm3"], reponse: 1 },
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
      { q: "L'unité de base du tissu nerveux est ?", options: ["Le fibroblaste", "Le neurone", "Le myocyte", "L'ostéocyte"], reponse: 1 },
      { q: "Le tissu adipeux stocke ?", options: ["Du calcium", "De la graisse", "Du sang", "Des neurones"], reponse: 1 },
      { q: "L'os est un tissu ?", options: ["Épithélial", "Conjonctif spécialisé", "Musculaire", "Nerveux"], reponse: 1 },
      { q: "Les glandes sont formées de tissu ?", options: ["Musculaire", "Épithélial glandulaire", "Nerveux", "Conjonctif"], reponse: 1 },
      { q: "Le muscle lisse se trouve dans ?", options: ["Les bras", "L'intestin", "Le coeur", "Les jambes"], reponse: 1 },
      { q: "La membrane basale se trouve sous ?", options: ["Le muscle", "L'épithélium", "Le neurone", "L'os"], reponse: 1 },
      { q: "Les cellules de Schwann entourent ?", options: ["Les os", "Les axones", "Les muscles", "Les vaisseaux"], reponse: 1 },
      { q: "Le tissu épithélial simple a ?", options: ["Plusieurs couches", "Une seule couche", "Aucune cellule", "Que du collagène"], reponse: 1 },
      { q: "L'ostéocyte est la cellule de ?", options: ["Du cartilage", "De l'os", "Du muscle", "Du sang"], reponse: 1 },
      { q: "Le chondrocyte est la cellule du ?", options: ["Os", "Cartilage", "Muscle", "Nerf"], reponse: 1 },
      { q: "La synapse est ?", options: ["Une cellule", "Une jonction entre neurones", "Un os", "Un muscle"], reponse: 1 },
      { q: "Le tissu sanguin est un tissu ?", options: ["Épithélial", "Musculaire", "Conjonctif liquide", "Nerveux"], reponse: 2 },
      { q: "Les kératinocytes sont dans ?", options: ["L'os", "La peau", "Le muscle", "Le sang"], reponse: 1 },
      { q: "Le muscle squelettique est ?", options: ["Lisse", "Strié volontaire", "Cardiaque", "Épithélial"], reponse: 1 },
      { q: "La dendrite sert à ?", options: ["Recevoir l'information", "Produire du sang", "Contracter", "Sécréter"], reponse: 0 },
      { q: "Le collagène donne au tissu ?", options: ["La couleur", "La résistance", "Le mouvement", "L'influx"], reponse: 1 },
      { q: "L'épithélium intestinal absorbe ?", options: ["La lumière", "Les nutriments", "Le sang", "L'air"], reponse: 1 },
      { q: "Les macrophages font partie du tissu ?", options: ["Nerveux", "Conjonctif", "Musculaire", "Épithélial"], reponse: 1 },
      { q: "Le tissu nerveux ne se régénère ?", options: ["Très bien", "Très mal / presque pas", "Comme la peau", "Comme l'os"], reponse: 1 },
      { q: "Le noyau de la cellule contient ?", options: ["L'ADN", "Le collagène", "Le sang", "Le calcium"], reponse: 0 },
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
        <button onClick={() => demarrer("hemato")} style={{ display: "block", width: "100%", maxWidth: 400, margin: "12px auto", padding: 20, fontSize: 18, borderRadius: 14, border: "none", background: "white", cursor: "pointer", textAlign: "left" }}>🩸 Hématologie<br /><span style={{ fontSize: 13, color: "#888" }}>30 questions - Le sang</span></button>
        <button onClick={() => demarrer("histo")} style={{ display: "block", width: "100%", maxWidth: 400, margin: "12px auto", padding: 20, fontSize: 18, borderRadius: 14, border: "none", background: "white", cursor: "pointer", textAlign: "left" }}>🔬 Histologie<br /><span style={{ fontSize: 13, color: "#888" }}>30 questions - Cellules et Tissus</span></button>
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
        <p>{score >= 21 ? "Excellent ! 🔥" : score >= 15 ? "Bien, continue ! 💪" : "Recommence, tu vas y arriver ! 📚"}</p>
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
