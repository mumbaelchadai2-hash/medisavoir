
"use client";

import { useState } from "react";

const organes = [
  {
    nom: "Le cerveau",
    emoji: "🧠",
    systeme: "Système nerveux",
    description:
      "Le cerveau est le principal centre de commande du système nerveux. Il participe à la pensée, la mémoire, les émotions, les sensations et aux mouvements.",
    role: "Il reçoit et traite les informations, puis coordonne de nombreuses activités du corps."
  },
  {
    nom: "Le cœur",
    emoji: "❤️",
    systeme: "Système cardiovasculaire",
    description:
      "Le cœur est un organe musculaire creux situé dans la cage thoracique. Il possède quatre cavités.",
    role: "Il propulse le sang vers les poumons et les autres organes pour apporter notamment de l'oxygène."
  },
  {
    nom: "Les poumons",
    emoji: "🫁",
    systeme: "Système respiratoire",
    description:
      "Les poumons sont deux organes situés dans la cage thoracique. Ils contiennent des millions de petites structures appelées alvéoles.",
    role: "Ils permettent les échanges gazeux : l'oxygène entre dans le sang et le dioxyde de carbone en est éliminé."
  },
  {
    nom: "Le foie",
    emoji: "🟤",
    systeme: "Système digestif",
    description:
      "Le foie est une grande glande située dans la partie supérieure droite de l'abdomen.",
    role: "Il transforme et stocke des nutriments, participe à la digestion et contribue à éliminer certaines substances."
  },
  {
    nom: "L'estomac",
    emoji: "🫃",
    systeme: "Système digestif",
    description:
      "L'estomac est un organe musculaire creux situé entre l'œsophage et l'intestin grêle.",
    role: "Il mélange les aliments avec les sucs gastriques et participe à leur digestion."
  },
  {
    nom: "Les reins",
    emoji: "🫘",
    systeme: "Système urinaire",
    description:
      "Les reins sont deux organes situés de chaque côté de la colonne vertébrale, dans la partie postérieure de l'abdomen.",
    role: "Ils filtrent le sang, produisent l'urine et contribuent à réguler l'eau et les sels minéraux."
  },
  {
    nom: "Le squelette",
    emoji: "🦴",
    systeme: "Système squelettique",
    description:
      "Le squelette adulte comporte généralement 206 os.",
    role: "Il soutient le corps, protège certains organes et participe au mouvement avec les muscles."
  },
  {
    nom: "Les muscles",
    emoji: "💪",
    systeme: "Système musculaire",
    description:
      "Les muscles sont des tissus capables de se contracter et de produire une force.",
    role: "Ils permettent les mouvements, maintiennent la posture et produisent de la chaleur."
  }
];

export default function Anatomie() {
  const [selection, setSelection] = useState(organes[0]);
  const [reponse, setReponse] = useState("");
  const [corrige, setCorrige] = useState(false);

  return (
    <main style={{
      minHeight: "100vh",
      background: "#f3f5f9",
      color: "#14213d",
      padding: "22px 15px",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{ maxWidth: 950, margin: "auto" }}>

        <a href="/cours" style={{
          color: "#a67c22",
          textDecoration: "none",
          fontWeight: "bold"
        }}>
          ← Retour aux cours
        </a>

        <header style={{
          background: "#101d38",
          color: "white",
          padding: "28px 20px",
          borderRadius: 18,
          marginTop: 20,
          textAlign: "center"
        }}>
          <div style={{ color: "#e6bd62", fontSize: 13 }}>
            MEDISAVOIR • APPRENDRE PAR L'IMAGE
          </div>
          <h1>ANATOMIE HUMAINE</h1>
          <p>Découvrir, observer et comprendre le corps humain.</p>
        </header>

        <section style={{ marginTop: 28 }}>
          <h2>Explorer les organes</h2>
          <p>
            Sélectionne un organe pour découvrir sa structure et son rôle
            dans le fonctionnement du corps humain.
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(135px, 1fr))",
            gap: 12,
            marginTop: 18
          }}>
            {organes.map((organe) => (
              <button
                key={organe.nom}
                onClick={() => setSelection(organe)}
                style={{
                  background: selection.nom === organe.nom ? "#15294b" : "white",
                  color: selection.nom === organe.nom ? "white" : "#15294b",
                  border: "1px solid #dce2ec",
                  borderRadius: 13,
                  padding: 17,
                  cursor: "pointer",
                  fontSize: 15,
                  fontWeight: "bold"
                }}
              >
                <div style={{ fontSize: 32 }}>{organe.emoji}</div>
                {organe.nom}
              </button>
            ))}
          </div>
        </section>

        <section style={{
          background: "white",
          padding: 22,
          borderRadius: 16,
          marginTop: 25,
          border: "1px solid #e0e5ed"
        }}>
          <div style={{ color: "#a67c22", fontWeight: "bold" }}>
            {selection.systeme}
          </div>

          <h2>{selection.emoji} {selection.nom}</h2>

          <h3>Qu'est-ce que c'est ?</h3>
          <p style={{ lineHeight: 1.8 }}>
            {selection.description}
          </p>

          <h3>Quel est son rôle ?</h3>
          <p style={{ lineHeight: 1.8 }}>
            {selection.role}
          </p>
        </section>

        <section style={{
          background: "#15294b",
          color: "white",
          padding: 22,
          borderRadius: 16,
          marginTop: 25
        }}>
          <h2>📝 Vérifie tes connaissances</h2>
          <p>Combien d'os compte généralement le squelette d'un adulte ?</p>

          {["106 os", "206 os", "306 os", "406 os"].map((choix) => (
            <button
              key={choix}
              onClick={() => {
                setReponse(choix);
                setCorrige(false);
              }}
              style={{
                display: "block",
                width: "100%",
                padding: 13,
                marginTop: 9,
                borderRadius: 9,
                border: "1px solid #dce2ec",
                background: reponse === choix ? "#e6bd62" : "white",
                color: "#14213d",
                cursor: "pointer",
                textAlign: "left"
              }}
            >
              {choix}
            </button>
          ))}

          <button
            onClick={() => setCorrige(true)}
            disabled={!reponse}
            style={{
              marginTop: 17,
              padding: "12px 22px",
              borderRadius: 9,
              border: "none",
              background: "#e6bd62",
              color: "#14213d",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Vérifier ma réponse
          </button>

          {corrige && (
            <p style={{ marginTop: 15 }}>
              {reponse === "206 os"
                ? "Bravo ! C'est la bonne réponse."
                : "Pas tout à fait. La bonne réponse est 206 os."}
            </p>
          )}
        </section>

        <footer style={{
          textAlign: "center",
          padding: 25,
          color: "#65728a",
          fontSize: 13
        }}>
          MEDISAVOIR — Comprendre la médecine pour mieux connaître son corps.
        </footer>

      </div>
    </main>
  );
}
