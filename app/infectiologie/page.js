"use client";
import Link from "next/link";

export default function Infectiologie() {
  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto", fontFamily: "sans-serif" }}>
      <Link href="/" style={{ color: "#7c3aed", fontWeight: "bold", textDecoration: "none" }}>← Retour à l'accueil</Link>
      <h1 style={{ fontSize: "28px", marginTop: "16px" }}>🦠 Infectiologie - Module 1</h1>
      <p style={{ color: "#555", lineHeight: "1.6" }}>Introduction aux maladies infectieuses : comprendre les microbes, les modes de transmission et les moyens de prévention.</p>

      <div style={{ background: "#f5f3ff", padding: "16px", borderRadius: "12px", marginTop: "20px" }}>
        <h2 style={{ fontSize: "18px" }}>📚 Leçons du Module 1</h2>
        <div style={{ background: "white", padding: "14px", borderRadius: "10px", marginTop: "12px" }}>
          <b>1. Qu'est-ce qu'une infection ?</b>
          <p style={{ color: "#555", fontSize: "14px" }}>Bactéries, virus, champignons, parasites : qui fait quoi ?</p>
        </div>
        <div style={{ background: "white", padding: "14px", borderRadius: "10px", marginTop: "10px" }}>
          <b>2. Comment on attrape une infection ?</b>
          <p style={{ color: "#555", fontSize: "14px" }}>Transmission par l'air, l'eau, le contact, les aliments et les moustiques.</p>
        </div>
        <div style={{ background: "white", padding: "14px", borderRadius: "10px", marginTop: "10px" }}>
          <b>3. Les signes d'alerte</b>
          <p style={{ color: "#555", fontSize: "14px" }}>Fièvre, fatigue, douleurs, signes qui doivent pousser à consulter vite.</p>
        </div>
        <div style={{ background: "white", padding: "14px", borderRadius: "10px", marginTop: "10px" }}>
          <b>4. Se protéger au quotidien</b>
          <p style={{ color: "#555", fontSize: "14px" }}>Hygiène des mains, vaccination, eau propre, moustiquaires.</p>
        </div>
      </div>

      <div style={{ background: "#fef3c7", padding: "14px", borderRadius: "12px", marginTop: "16px" }}>
        <b>⚠️ Important :</b> Ce contenu est éducatif. Il ne remplace pas un avis médical.
      </div>
    </div>
  );
}
