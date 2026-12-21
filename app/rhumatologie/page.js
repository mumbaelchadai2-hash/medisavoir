"use client";
import Link from "next/link";

export default function Module1() {
  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto", fontFamily: "sans-serif", lineHeight: "1.8" }}>
      <Link href="/rhumatologie" style={{ color: "#7c3aed", fontWeight: "bold", textDecoration: "none" }}>← Retour Rhumatologie</Link>
      <h1>Module 1 : Introduction Générale à la Rhumatologie</h1>

      <h2>1. Définition de la Rhumatologie</h2>
      <p>La rhumatologie est la spécialité médicale qui étudie, diagnostique et traite les maladies de l'appareil locomoteur : articulations, os, muscles, tendons, ligaments et tissus mous. Elle prend en charge plus de 200 maladies différentes, allant de l'arthrose, maladie dégénérative très fréquente, aux maladies inflammatoires auto-immunes comme la polyarthrite rhumatoïde, en passant par les maladies métaboliques comme la goutte et les maladies osseuses comme l'ostéoporose.</p>
      <p>Le rhumatologue est le médecin spécialiste de la douleur articulaire chronique. Son rôle n'est pas seulement de calmer la douleur, mais de comprendre son mécanisme, d'empêcher la destruction articulaire et de préserver la fonction et l'autonomie du patient.</p>

      <h2>2. Rappel Anatomique : L'articulation</h2>
      <p><b>2.1 Le cartilage :</b> Tissu lisse, élastique, sans vaisseaux ni nerfs, qui recouvre les extrémités osseuses. Il permet le glissement sans frottement et absorbe les chocs. Sa destruction est au centre de l'arthrose.</p>
      <p><b>2.2 La membrane synoviale :</b> Elle tapisse l'intérieur de l'articulation et produit le liquide synovial. C'est elle qui s'enflamme dans la polyarthrite rhumatoïde et qui provoque gonflement et destruction.</p>
      <p><b>2.3 Le liquide synovial :</b> Il nourrit le cartilage et lubrifie l'articulation. Son analyse par ponction est un examen clé en rhumatologie.</p>
      <p><b>2.4 L'os sous-chondral, les ligaments, les tendons et les muscles :</b> Ils assurent la stabilité et le mouvement. Une atteinte de l'un de ces éléments retentit sur tout l'appareil locomoteur.</p>

      <h2>3. Les Grands Mécanismes de la Douleur Articulaire</h2>
      <p><b>3.1 Douleur mécanique :</b> Elle apparaît à l'effort, s'améliore au repos, raideur matinale courte de moins de 15 minutes. Exemple type : arthrose. Elle est liée à l'usure.</p>
      <p><b>3.2 Douleur inflammatoire :</b> Elle réveille la nuit, raideur matinale de plus de 30 minutes, amélioration par le mouvement, aggravation par le repos. Exemple type : polyarthrite rhumatoïde, spondyloarthrite. Elle est liée à une inflammation.</p>
      <p><b>3.3 Douleur métabolique :</b> Liée à un désordre du métabolisme, comme la goutte due à l'acide urique.</p>
      <p><b>3.4 Douleur infectieuse :</b> Une articulation chaude, rouge, gonflée avec fièvre est une urgence : arthrite septique. Il ne faut jamais attendre.</p>

      <h2>4. La Démarche Diagnostique en Rhumatologie</h2>
      <p><b>4.1 L'interrogatoire :</b> Âge, début brutal ou progressif, nombre d'articulations touchées, horaire de la douleur, raideur matinale, fièvre, antécédents familiaux, traitements en cours.</p>
      <p><b>4.2 L'examen clinique :</b> Inspection (gonflement, déformation), palpation (chaleur, douleur), mobilisation (limitation), examen général (peau, yeux, poumons).</p>
      <p><b>4.3 Les examens complémentaires :</b> Prise de sang (VS, CRP, facteur rhumatoïde, anti-CCP, acide urique, HLA-B27), radiographie, échographie articulaire, IRM, ponction articulaire, ostéodensitométrie.</p>

      <h2>5. Les Signes d'Alerte - Quand Consulter en Urgence</h2>
      <p>- Une articulation rouge, chaude, gonflée + fièvre<br/>- Un blocage brutal d'une articulation<br/>- Une douleur après un traumatisme avec impossibilité de bouger<br/>- Une perte de poids + douleurs articulaires<br/>- Une raideur matinale qui dure depuis des semaines</p>

      <h2>6. Principes Généraux du Traitement</h2>
      <p>Le traitement en rhumatologie repose sur 4 piliers : 1) Le traitement de la douleur (antalgiques, anti-inflammatoires), 2) Le traitement de fond pour les maladies inflammatoires (pour stopper la maladie), 3) La rééducation et l'activité physique adaptée, 4) L'éducation du patient, la perte de poids si besoin, et la prévention des chutes et des fractures. Aucun traitement ne marche seul. C'est la combinaison qui donne le résultat.</p>

      <h2>7. Cas Clinique d'Application</h2>
      <p><b>Cas :</b> Femme de 55 ans, douleurs des deux genoux depuis 2 ans, augmentées à la marche et aux escaliers, améliorées au repos, raideur de 5 minutes le matin, craquements. <b>Question :</b> Quel est le mécanisme le plus probable ? <b>Réponse :</b> Mécanisme mécanique, en faveur d'une arthrose du genou (gonarthrose). L'examen et la radiographie vont confirmer.</p>

      <h2>8. Points Clés à Retenir</h2>
      <p>1. Toute douleur articulaire n'est pas de l'arthrose.<br/>2. Douleur mécanique = effort, douleur inflammatoire = nuit + raideur longue.<br/>3. Une articulation rouge + fièvre = urgence.<br/>4. Le diagnostic précoce change le pronostic, surtout dans les rhumatismes inflammatoires.</p>

      <div style={{ background: "#fef3c7", padding: "14px", borderRadius: "12px", marginTop: "20px" }}>
        <b>⚠️ Note :</b> Ce cours est à but éducatif. Il ne remplace pas une consultation médicale.
      </div>
    </div>
  );
}
