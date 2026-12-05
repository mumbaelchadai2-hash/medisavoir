"use client";
import { useState } from "react";

const COURS = [
  {
    id: 1,
    image: "image: "/osteologie.jpg",
    titre: { fr: "Vue d'ensemble du corps", en: "Overview of the Body" },
    explication: {
      fr: "Le corps est formé de 4 systèmes principaux : squelette, muscles, circulation et nerfs. Le squelette soutient, les muscles bougent, le sang nourrit, les nerfs commandent.",
      en: "The body has 4 main systems: skeleton, muscles, circulation and nerves. Skeleton supports, muscles move, blood feeds, nerves control."
    },
    points: [
      { fr: "Squelette = soutient le corps", en: "Skeleton = supports the body" },
      { fr: "Muscles = permettent le mouvement", en: "Muscles = allow movement" },
      { fr: "Cœur = pompe le sang", en: "Heart = pumps blood" },
    ]
  },
  {
    id: 2,
    image: "/planches/coeur.jpg",
    titre: { fr: "Le Cœur", en: "The Heart" },
    explication: {
      fr: "Le cœur est une pompe. Il envoie le sang dans tout le corps. Il a 4 cavités : 2 oreillettes en haut, 2 ventricules en bas.",
      en: "The heart is a pump. It sends blood to the whole body. It has 4 chambers: 2 atria on top, 2 ventricles below."
    },
    points: [
      { fr: "Oreillette droite = reçoit le sang", en: "Right atrium = receives blood" },
      { fr: "Ventricule gauche = le plus puissant", en: "Left ventricle = the strongest" },
      { fr: "Artère coronaire = nourrit le cœur", en: "Coronary artery = feeds the heart" },
    ]
  },
  {
    id: 3,
    image: "/planches/poumons.jpg",
    titre: { fr: "Les Poumons", en: "The Lungs" },
    explication: {
      fr: "Les poumons servent à respirer. L'air entre par la trachée, puis va dans les bronches. Le poumon droit a 3 lobes, le gauche en a 2.",
      en: "Lungs are for breathing. Air enters through the trachea, then goes to the bronchi. Right lung has 3 lobes, left lung has 2."
    },
    points: [
      { fr: "Trachée = tuyau de l'air", en: "Trachea = air pipe" },
      { fr: "Bronches = distribuent l'air", en: "Bronchi = distribute air" },
      { fr: "Diaphragme = muscle de la respiration", en: "Diaphragm = breathing muscle" },
    ]
  },
  {
    id: 4,
    image: "/planches/cerveau.jpg",
    titre: { fr: "Le Cerveau", en: "The Brain" },
    explication: {
      fr: "Le cerveau commande tout. Le cerveau (cerebrum) pense, le cervelet (cerebellum) équilibre, le tronc cérébral contrôle la respiration.",
      en: "The brain controls everything. Cerebrum thinks, cerebellum balances, brainstem controls breathing."
    },
    points: [
      { fr: "Cerveau = pensée, mémoire", en: "Cerebrum = thinking, memory" },
      { fr: "Cervelet = équilibre", en: "Cerebellum = balance" },
      { fr: "Moelle épinière = transmet les ordres", en: "Spinal cord = sends orders" },
    ]
  },
  {
    id: 5,
    image: "/planches/nerveux.jpg",
    titre: { fr: "Système Nerveux", en: "Nervous System" },
    explication: {
      fr: "Les nerfs sont comme des câbles électriques. Ils portent les ordres du cerveau vers les muscles et ramènent les sensations.",
      en: "Nerves are like electric cables. They carry orders from brain to muscles and bring back sensations."
    },
    points: [
      { fr: "Nerfs crâniens = tête et cou", en: "Cranial nerves = head and neck" },
      { fr: "Nerfs spinaux = reste du corps", en: "Spinal nerves = rest of body" },
    ]
  },
];

export default function AnatomieVisuelle() {
  const [langue, setLangue] = useState("fr");
  const [chapitreActif, setChapitreActif] = useState(0);
  const cours = COURS[chapitreActif];

  return (
    <div style={{ background: "#f8f9fa", minHeight: "100vh", padding: 16, fontFamily: "Arial" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <a href="/cours" style={{ color: "#0d6efd", fontWeight: "bold", textDecoration: "none" }}>← Tous les cours</a>
        
        <h2 style={{ textAlign: "center" }}>🦴 {langue === "fr" ? "Anatomie Visuelle" : "Visual Anatomy"}</h2>

        {/* BOUTON LANGUE */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", margin: "16px 0" }}>
          <button onClick={() => setLangue("fr")} style={{ padding: "12px 24px", borderRadius: 25, border: "none", background: langue === "fr" ? "#0d6efd" : "#ddd", color: langue === "fr" ? "white" : "#000", fontWeight: "bold", fontSize: 16 }}>🇫🇷 Français</button>
          <button onClick={() => setLangue("en")} style={{ padding: "12px 24px", borderRadius: 25, border: "none", background: langue === "en" ? "#0d6efd" : "#ddd", color: langue === "en" ? "white" : "#000", fontWeight: "bold", fontSize: 16 }}>🇬🇧 English</button>
        </div>

        {/* MENU CHAPITRES */}
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8 }}>
          {COURS.map((c, i) => (
            <button key={c.id} onClick={() => setChapitreActif(i)} style={{ whiteSpace: "nowrap", padding: "8px 14px", borderRadius: 20, border: "none", background: i === chapitreActif ? "#198754" : "white", color: i === chapitreActif ? "white" : "#000", fontWeight: "bold" }}>
              {c.titre[langue]}
            </button>
          ))}
        </div>

        {/* PLANCHE DÉTAILLÉE */}
        <div style={{ background: "white", borderRadius: 16, padding: 16, marginTop: 12, boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}>
          <h3 style={{ textAlign: "center" }}>{cours.titre[langue]}</h3>
          <img src={cours.image} alt={cours.titre[langue]} style={{ width: "100%", borderRadius: 12, border: "1px solid #eee" }} />
          
          {/* EXPLICATION SIMPLE */}
          <p style={{ fontSize: 16, lineHeight: 1.6, marginTop: 16 }}>{cours.explication[langue]}</p>
          
          <div style={{ background: "#fff3cd", padding: 12, borderRadius: 12 }}>
            <b>📌 {langue === "fr" ? "À retenir :" : "To remember:"}</b>
            <ul style={{ margin: "8px 0 0 0", paddingLeft: 18 }}>
              {cours.points.map((p, idx) => <li key={idx} style={{ marginBottom: 6 }}>{p[langue]}</li>)}
            </ul>
          </div>

          {/* NAVIGATION */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16 }}>
            <button disabled={chapitreActif === 0} onClick={() => setChapitreActif(chapitreActif - 1)} style={{ padding: "10px 16px", borderRadius: 10, border: "none", background: "#eee" }}>← {langue === "fr" ? "Précédent" : "Previous"}</button>
            <button disabled={chapitreActif === COURS.length - 1} onClick={() => setChapitreActif(chapitreActif + 1)} style={{ padding: "10px 16px", borderRadius: 10, border: "none", background: "#0d6efd", color: "white", fontWeight: "bold" }}>{langue === "fr" ? "Suivant" : "Next"} →</button>
          </div>
        </div>

        <p style={{ textAlign: "center", color: "#888", fontSize: 12, marginTop: 16 }}>
          {langue === "fr" ? "Planches détaillées • Explications simples • Médecine" : "Detailed plates • Simple explanations • Medicine"}
        </p>
      </div>
    </div>
  );
}
