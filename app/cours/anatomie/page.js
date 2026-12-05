"use client";

import { useState } from "react";

const COURS = [
  {
    id: 1,
    image: "/osteologie.jpg",
    titre: { fr: "Vue d'ensemble du corps", en: "Overview of the Body" },
    explication: {
      fr: "Le corps est formé de 4 systèmes principaux : digestif, respiratoire, circulatoire et locomoteur.",
      en: "The body is made of 4 main systems: digestive, respiratory, circulatory and locomotor."
    },
    points: [
      { fr: "La digestion transforme la nourriture en énergie.", en: "Digestion turns food into energy." },
      { fr: "La respiration apporte l'oxygène.", en: "Breathing brings oxygen." },
      { fr: "Le cœur pompe le sang dans tout le corps.", en: "The heart pumps blood through the whole body." },
      { fr: "Les os et les muscles permettent le mouvement.", en: "Bones and muscles allow movement." }
    ]
  },
  {
    id: 2,
    image: "/planches/coeur.jpg",
    titre: { fr: "Appareil circulatoire", en: "Circulatory System" },
    explication: {
      fr: "Le cœur pompe le sang qui transporte l'oxygène et les nutriments.",
      en: "The heart pumps blood that carries oxygen and nutrients."
    },
    points: [
      { fr: "Le cœur a 4 cavités.", en: "The heart has 4 chambers." },
      { fr: "Les artères transportent le sang du cœur vers le corps.", en: "Arteries carry blood from the heart to the body." },
      { fr: "Les veines ramènent le sang vers le cœur.", en: "Veins bring blood back to the heart." },
      { fr: "Le sang transporte l'oxygène.", en: "Blood carries oxygen." }
    ]
  },
  {
    id: 3,
    image: "/planches/digestif.jpg",
    titre: { fr: "Appareil digestif", en: "Digestive System" },
    explication: {
      fr: "Il transforme les aliments en nutriments absorbés par le corps.",
      en: "It turns food into nutrients absorbed by the body."
    },
    points: [
      { fr: "La bouche commence la digestion.", en: "The mouth starts digestion." },
      { fr: "L'estomac mélange les aliments.", en: "The stomach mixes food." },
      { fr: "L'intestin absorbe les nutriments.", en: "The intestine absorbs nutrients." }
    ]
  },
  {
    id: 4,
    image: "/planches/locomoteur.jpg",
    titre: { fr: "Appareil locomoteur", en: "Locomotor System" },
    explication: {
      fr: "Il permet le mouvement grâce aux os, muscles et articulations.",
      en: "It allows movement thanks to bones, muscles and joints."
    },
    points: [
      { fr: "Le squelette soutient le corps.", en: "The skeleton supports the body." },
      { fr: "Les muscles produisent le mouvement.", en: "Muscles produce movement." },
      { fr: "Les articulations relient les os.", en: "Joints connect bones." }
    ]
  }
];

export default function AnatomiePage() {
  const [lang, setLang] = useState("fr");

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto" }}>
      <h1>{lang === "fr" ? "Anatomie" : "Anatomy"}</h1>

      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <button onClick={() => setLang("fr")}>Français</button>
        <button onClick={() => setLang("en")}>English</button>
      </div>

      {COURS.map((c) => (
        <div key={c.id} style={{ border: "1px solid #ddd", borderRadius: 12, padding: 16, marginBottom: 20 }}>
          <img src={c.image} alt={c.titre[lang]} style={{ width: "100%", borderRadius: 10 }} />
          <h2>{c.titre[lang]}</h2>
          <p>{c.explication[lang]}</p>
          <ul>
            {c.points.map((p, i) => (
              <li key={i}>{p[lang]}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
