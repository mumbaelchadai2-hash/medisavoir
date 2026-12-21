"use client";
import Link from "next/link";

export default function Oncologie() {
  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto", fontFamily: "sans-serif" }}>
      <Link href="/" style={{ color: "#7c3aed", fontWeight: "bold", textDecoration: "none" }}>← Retour à l'accueil</Link>
      <h1 style={{ fontSize: "28px", marginTop: "16px" }}>🎗️ Oncologie - Module 1</h1>
      <p style={{ color: "#555", lineHeight: "1.6" }}>Comprendre le cancer simplement : ce que c'est, comment il se développe, comment le dépister tôt et comment se protéger.</p>

      <div style={{ background: "#fdf2f8", padding: "16px", borderRadius: "12px", marginTop: "20px" }}>
        <h2 style={{ fontSize: "18px" }}>📚 Leçons du Module 1</h2>
        <div style={{ background: "white", padding: "14px", borderRadius: "10px", marginTop: "12px" }}>
          <b>1. Qu'est-ce que le cancer ?</b>
          <p style={{ color: "#555", fontSize: "14px" }}>Une cellule qui se multiplie sans contrôle. Explication simple.</p>
        </div>
        <div style={{ background: "white", padding: "14px", borderRadius: "10px", marginTop: "10px" }}>
          <b>2. Quels sont les facteurs de risque ?</b>
          <p style={{ color: "#555", fontSize: "14px" }}>Tabac, alcool, alimentation, soleil, infections, antécédents familiaux.</p>
        </div>
        <div style={{ background: "white", padding: "14px", borderRadius: "10px", marginTop: "10px" }}>
          <b>3. Les signes qui doivent alerter</b>
          <p style={{ color: "#555", fontSize: "14px" }}>Perte de poids, boule, fatigue persistante, saignement anormal.</p>
        </div>
        <div style={{ background: "white", padding: "14px", borderRadius: "10px", marginTop: "10px" }}>
          <b>4. Dépistage et prévention</b>
          <p style={{ color: "#555", fontSize: "14px" }}>Pourquoi dépister tôt change tout. Les examens à connaître.</p>
        </div>
      </div>

      <div style={{ background: "#fef3c7", padding: "14px", borderRadius: "12px", marginTop: "16px" }}>
        <b>⚠️ Important :</b> Ce contenu est éducatif. Il ne remplace pas un avis médical. En cas de doute, consulte un médecin rapidement.
      </div>
    </div>
  );
}
