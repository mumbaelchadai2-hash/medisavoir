"use client";
import Link from "next/link";

const modules = [
  {
    title: "Module 1 : Introduction à la Rhumatologie",
    content: "La rhumatologie s'occupe des articulations, des os, des muscles et des tendons. Une douleur articulaire n'est pas toujours de l'arthrose. Il faut distinguer une douleur mécanique (elle augmente avec l'effort, diminue au repos) d'une douleur inflammatoire (elle réveille la nuit, raideur le matin > 30 min, amélioration avec le mouvement). Signes d'alerte : gonflement d'une articulation, fièvre + douleur articulaire, rougeur, blocage, perte de poids."
  },
  {
    title: "Module 2 : Arthrose",
    content: "C'est quoi ? Usure du cartilage qui protège l'articulation. Le plus fréquent : genou, hanche, mains, colonne. Symptômes : douleur à l'effort, raideur courte le matin (< 15 min), craquements, déformation progressive. Diagnostic : examen + radiographie. Traitement : perte de poids, renforcement musculaire, marche, kiné, antalgiques si besoin, infiltrations dans certains cas. Il n'y a pas de médicament qui refait le cartilage, mais on peut beaucoup ralentir la maladie."
  },
  {
    title: "Module 3 : Polyarthrite Rhumatoïde",
    content: "C'est quoi ? Maladie inflammatoire auto-immune : le corps attaque ses propres articulations. Symptômes : plusieurs petites articulations gonflées et douloureuses (mains, poignets, pieds), raideur matinale longue, fatigue. Diagnostic : prise de sang (anti-CCP, facteur rhumatoïde) + échographie / radio. Traitement : il faut consulter vite. Traitement de fond pour stopper la destruction. Plus on traite tôt, mieux c'est. Ne pas attendre."
  },
  {
    title: "Module 4 : Mal de dos inflammatoire - Spondyloarthrite",
    content: "Ce n'est pas un simple lumbago. Signes : mal de dos chez un jeune adulte < 40 ans, douleur qui dure > 3 mois, qui réveille la nuit, qui s'améliore avec le mouvement et pas avec le repos, raideur matinale. Peut toucher aussi les talons, les yeux (uvéite), l'intestin. Diagnostic : IRM + prise de sang HLA-B27. Traitement : activité physique régulière, anti-inflammatoires, traitement de fond si besoin."
  },
  {
    title: "Module 5 : Goutte",
    content: "C'est quoi ? Accumulation d'acide urique qui forme des cristaux dans l'articulation. Crise typique : gros orteil rouge, gonflé, très douloureux, qui arrive la nuit, après un repas riche, alcool, viande rouge. Diagnostic : dosage d'acide urique + ponction si besoin. Traitement crise : anti-inflammatoires, repos, glace, boire beaucoup d'eau. Prévention : moins d'alcool, moins de viande rouge et d'abats, boire 2L d'eau, traiter l'acide urique si crises répétées."
  },
  {
    title: "Module 6 : Ostéoporose",
    content: "C'est quoi ? Os fragiles qui se cassent facilement. Silencieuse, sans douleur jusqu'à la fracture. Plus fréquente chez les femmes après la ménopause. Facteurs : âge, ménopause, manque de calcium et vitamine D, manque d'activité, tabac, cortisone au long cours. Prévention : marche, musculation douce, calcium (laitages), vitamine D, éviter les chutes à la maison. Diagnostic : ostéodensitométrie (DXA). Traitement : à voir avec le médecin si risque élevé."
  }
];

export default function Rhumatologie() {
  return (
    <div style={{ padding: "20px", maxWidth: "850px", margin: "0 auto", fontFamily: "sans-serif" }}>
      <Link href="/" style={{ color: "#7c3aed", fontWeight: "bold", textDecoration: "none" }}>← Retour à l'accueil</Link>
      <h1 style={{ fontSize: "28px", marginTop: "16px" }}>🦴 Rhumatologie - Cours Complet</h1>
      <p style={{ color: "#555", lineHeight: "1.6" }}>6 modules complets pour comprendre tes articulations, tes os et tes douleurs. En langage simple.</p>
      {modules.map((m, i) => (
        <div key={i} style={{ background: "#f5f3ff", padding: "16px", borderRadius: "12px", marginTop: "16px" }}>
          <h2 style={{ fontSize: "18px" }}>{m.title}</h2>
          <p style={{ color: "#333", lineHeight: "1.7", fontSize: "15px", whiteSpace: "pre-line" }}>{m.content}</p>
        </div>
      ))}
      <div style={{ background: "#fef3c7", padding: "14px", borderRadius: "12px", marginTop: "16px" }}>
        <b>⚠️ Important :</b> Ce cours est éducatif. Il ne remplace pas un avis médical. Si tu as une articulation gonflée, de la fièvre + douleur, ou une douleur qui dure, consulte rapidement.
      </div>
    </div>
  );
}
