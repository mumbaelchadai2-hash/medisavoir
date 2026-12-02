"use client";
import { useState } from "react";

const FICHES = [
  { cat: "traditionnelle", titre: "🌿 Menthe Poivree", intro: "Plante pour troubles digestifs et maux de tete.", agit: "Le menthol detend l intestin et reduit les spasmes.", usage: "Infusion : 1 c. a cafe dans 250ml, 10 min, 1-2 fois / jour apres repas.", precautions: "Eviter grossesse, bebe < 6 ans, reflux severe.", source: "OMS, Vidal" },
  { cat: "traditionnelle", titre: "🫚 Gingembre", intro: "Racine anti-nausee et anti-inflammatoire.", agit: "Les gingerols bloquent l inflammation et le centre du vomissement.", usage: "1g poudre ou 2-3 tranches en infusion, 30 min avant un voyage.", precautions: "Attention anticoagulants, ulceres, calculs biliaires. Max 4g / jour.", source: "EMA, OMS" },
  { cat: "traditionnelle", titre: "🌼 Camomille", intro: "Plante calmante pour sommeil et digestion.", agit: "L apigenine favorise la detente et le sommeil.", usage: "Infusion le soir, 30 min avant de dormir.", precautions: "Allergie si allergique aux marguerites.", source: "EMA" },
  { cat: "traditionnelle", titre: "🧄 Ail", intro: "Protecteur cardiovasculaire.", agit: "L allicine baisse legerement tension et cholesterol.", usage: "1-2 gousses crues ecrasees / jour.", precautions: "Attention anticoagulants, avant operation.", source: "OMS" },
  { cat: "traditionnelle", titre: "🟡 Curcuma", intro: "Epice anti-inflammatoire.", agit: "La curcumine bloque l inflammation chronique.", usage: "1 c. a cafe / jour dans plat gras + poivre noir.", precautions: "Eviter forte dose si calculs biliaires.", source: "INSERM" },
  { cat: "traditionnelle", titre: "🍯 Miel", intro: "Antibacterien pour toux et plaies.", agit: "Tue les bacteries, apaise la gorge.", usage: "1 c. a soupe le soir dans lait chaud.", precautions: "INTERDIT avant 1 an. Attention diabete.", source: "OMS, HAS" },
  { cat: "traditionnelle", titre: "🌿 Thym", intro: "Antiseptique respiratoire pour toux grasse.", agit: "Le thymol fluidifie les secretions.", usage: "Infusion 2-3 fois / jour.", precautions: "Eviter huile essentielle chez femme enceinte, enfant < 6 ans.", source: "EMA" },
  { cat: "moderne", titre: "💊 Paracetamol", intro: "Antalgique et antipyretique de 1ere intention.", agit: "Agit dans le cerveau pour baisser fievre et douleur.", usage: "Adulte : 500mg-1g toutes les 6h, max 3g / jour. Enfant : 15mg/kg.", precautions: "DANGER FOIE en surdosage. Zero alcool.", source: "Vidal 2025, ANSM" },
  { cat: "moderne", titre: "💊 Ibuprofene", intro: "Anti-inflammatoire pour douleur et fievre.", agit: "Bloque les prostaglandines de l inflammation.", usage: "200-400mg toutes les 6h, max 1200mg / jour, PENDANT repas.", precautions: "Interdit : ulcere, insuffisance renale, 3e trimestre grossesse.", source: "Vidal, ANSM" },
  { cat: "moderne", titre: "💊 Amoxicilline", intro: "Antibiotique pour infections bacteriennes.", agit: "Tue les bacteries. INUTILE contre virus.", usage: "Uniquement sur ordonnance. Terminer la boite.", precautions: "Allergie penicilline = danger.", source: "HAS" },
  { cat: "moderne", titre: "💊 Vitamine D", intro: "Essentielle pour os et immunite.", agit: "Permet d absorber le calcium.", usage: "1000-2000 UI / jour en hiver ou ampoule sur avis medical.", precautions: "Surdosage dangereux pour les reins.", source: "HAS 2023" },
  { cat: "moderne", titre: "💊 Omeprazole", intro: "Protecteur gastrique, reflux et ulcere.", agit: "Bloque la fabrication d acide.", usage: "20mg le matin a jeun, 2-4 semaines.", precautions: "Pas au long cours sans avis.", source: "Vidal" },
  { cat: "moderne", titre: "💊 Loratadine", intro: "Antihistaminique pour allergie.", agit: "Bloque l histamine.", usage: "10mg 1 fois / jour.", precautions: "Eviter alcool.", source: "Vidal" },
  { cat: "encyclopedie", titre: "📖 Diabete Type 2", intro: "Sucre trop eleve dans le sang.", agit: "Le corps ne repond plus a l insuline.", usage: "30 min marche / jour, moins de sucre, bilan 1 fois / an.", precautions: "Soif intense, urines frequentes, fatigue, vision floue.", source: "OMS" },
  { cat: "encyclopedie", titre: "📖 Hypertension", intro: "Tension trop elevee, 1ere cause d AVC.", agit: "Force le coeur, abime arteres et reins.", usage: "Moins de 5g sel / jour, sport, controle 1 fois / an.", precautions: "Souvent ZERO symptome. Ne jamais arreter traitement seul.", source: "OMS, HAS" },
  { cat: "encyclopedie", titre: "📖 Anemie Ferriprive", intro: "Manque de fer, manque de globules rouges.", agit: "Le sang transporte moins d oxygene.", usage: "Viande, lentilles, epinards + vitamine C.", precautions: "Fatigue, ongles cassants, cheveux qui tombent.", source: "OMS" },
  { cat: "encyclopedie", titre: "📖 Asthme", intro: "Bronches qui se resserrent.", agit: "Crise = difficulte a respirer, sifflement.", usage: "Traitement de fond + ventoline en crise.", precautions: "Crise severe = urgence.", source: "OMS" },
  { cat: "encyclopedie", titre: "📖 AVC", intro: "Urgence vitale.", agit: "Caillot ou vaisseau casse dans le cerveau.", usage: "FAST : Visage - Bras - Parole - Appeler urgences.", precautions: "Ne pas attendre, ne pas donner a boire.", source: "OMS" },
  { cat: "encyclopedie", titre: "📖 Migraine", intro: "Maux de tete intenses d un cote.", agit: "Vaisseaux du cerveau qui s enflamment.", usage: "Repos noir, calme, hydratation.", precautions: "Consulter si premiere migraine apres 50 ans.", source: "HAS" },
  { cat: "encyclopedie", titre: "📖 Hemorroides", intro: "Veines gonflees autour de l anus.", agit: "Pression (constipation, grossesse) dilate les veines.", usage: "Eau 1.5L, fibres, ne pas pousser fort, bain de siege tiede.", precautions: "Consulter si saignement abondant ou boule qui ne rentre pas.", source: "HAS" },
  { cat: "encyclopedie", titre: "📖 Constipation", intro: "Selles rares, dures.", agit: "Colon trop lent ou trop d eau absorbee.", usage: "Eau 2L, fibres, marcher 30 min / jour.", precautions: "Consulter si sang, perte de poids, > 2 semaines.", source: "HAS" },
  { cat: "encyclopedie", titre: "📖 Reflux - Gastrite", intro: "Brulures d estomac qui remontent.", agit: "Le clapet ne ferme pas bien, acide remonte.", usage: "Manger leger le soir, eviter gras, cafe, alcool.", precautions: "Consulter si difficulte a avaler ou vomissement de sang.", source: "HAS" },
  { cat: "encyclopedie", titre: "📖 Rhume et Grippe", intro: "Infections virales.", agit: "Virus attaque nez et gorge.", usage: "Repos, boire, miel, paracetamol. Antibiotiques INUTILES.", precautions: "Consulter si fievre > 3 jours ou essoufflement.", source: "OMS" },
  { cat: "encyclopedie", titre: "📖 Cystite", intro: "Infection de la vessie.", agit: "Bacteries remontent dans l uretre.", usage: "Boire 2L, ne pas se retenir, uriner apres rapports.", precautions: "Consulter si fievre, douleur reins, sang, grossesse.", source: "HAS" },
];

export default function Bibliotheque() {
  const [cat, setCat] = useState("tout");
  const [recherche, setRecherche] = useState("");
  const [ouverte, setOuverte] = useState(0);
  const [wiki, setWiki] = useState(null);
  const [loadingWiki, setLoadingWiki] = useState(false);

  const filtrees = FICHES.filter(f => (cat === "tout" || f.cat === cat) && f.titre.toLowerCase().includes(recherche.toLowerCase()));

  async function chercherUniversel() {
    if (!recherche) return;
    setLoadingWiki(true); setWiki(null);
    try {
      const res = await fetch(`https://fr.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(recherche)}`);
      const data = await res.json();
      if (data.extract) setWiki(data);
      else setWiki({ title: recherche, extract: "Aucun resultat trouve dans l encyclopedie. Essayez un autre mot." });
    } catch { setWiki({ title: recherche, extract: "Erreur de connexion. Reessayez." }); }
    setLoadingWiki(false);
  }

  return (
    <div style={{ padding: 20, fontFamily: "Arial", maxWidth: 780, margin: "auto", background: "#f8f9fa", minHeight: "100vh" }}>
      <a href="/">← Retour Accueil</a>
      <h1>📚 Bibliotheque Medicale Universelle</h1>
      <p style={{ color: "#555" }}>Nos 25 fiches verifiees + TOUTE l encyclopedie medicale mondiale. Tapez n importe quelle maladie.</p>
      <div style={{ display: "flex", gap: 8 }}>
        <input placeholder="🔍 Rechercher : n importe quelle maladie, plante, medicament..." value={recherche} onChange={e => { setRecherche(e.target.value); setWiki(null); }} style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #ddd", fontSize: 15 }} />
        <button onClick={chercherUniversel} style={{ padding: "12px 16px", borderRadius: 10, border: "none", background: "#0d6efd", color: "white", fontWeight: "bold" }}>🌍 Universel</button>
      </div>

      <div style={{ display: "flex", gap: 8, margin: "15px 0", flexWrap: "wrap" }}>
        <button onClick={() => setCat("tout")} style={{ padding: "10px 14px", borderRadius: 20, border: "none", background: cat === "tout" ? "#111" : "#ddd", color: cat === "tout" ? "white" : "black" }}>Tout</button>
        <button onClick={() => setCat("traditionnelle")} style={{ padding: "10px 14px", borderRadius: 20, border: "none", background: cat === "traditionnelle" ? "#198754" : "#ddd", color: cat === "traditionnelle" ? "white" : "black" }}>🌿 Traditionnelle</button>
        <button onClick={() => setCat("moderne")} style={{ padding: "10px 14px", borderRadius: 20, border: "none", background: cat === "moderne" ? "#0d6efd" : "#ddd", color: cat === "moderne" ? "white" : "black" }}>🔬 Moderne</button>
        <button onClick={() => setCat("encyclopedie")} style={{ padding: "10px 14px", borderRadius: 20, border: "none", background: cat === "encyclopedie" ? "#6f42c1" : "#ddd", color: cat === "encyclopedie" ? "white" : "black" }}>📖 Encyclopedie</button>
      </div>

      {filtrees.map((f, i) => (
        <div key={i} style={{ background: "white", borderRadius: 14, padding: 16, marginBottom: 12 }}>
          <h3 style={{ margin: 0, cursor: "pointer" }} onClick={() => setOuverte(i)}>{f.titre} <span style={{ float: "right" }}>{ouverte === i ? "▲" : "▼"}</span></h3>
          {ouverte === i && (
            <div style={{ marginTop: 12 }}>
              <p><b>📌 C est quoi ?</b><br/>{f.intro}</p>
              <p><b>⚙️ Comment ca agit ?</b><br/>{f.agit}</p>
              <p><b>✅ Comment l utiliser ?</b><br/>{f.usage}</p>
              <p style={{ background: "#fff3cd", padding: 12, borderRadius: 10 }}><b>⚠️ Precautions :</b><br/>{f.precautions}</p>
              <p style={{ fontSize: 12, color: "#888" }}>📚 Source MediSavoir verifiee : {f.source} ✅</p>
            </div>
          )}
        </div>
      ))}

      {filtrees.length === 0 && !wiki && !loadingWiki && (
        <div style={{ background: "#e7f1ff", padding: 18, borderRadius: 12, textAlign: "center" }}>
          <p>Pas de fiche MediSavoir pour <b>{recherche}</b></p>
          <p>Mais on a l encyclopedie universelle !</p>
          <button onClick={chercherUniversel} style={{ padding: "12px 20px", borderRadius: 10, border: "none", background: "#0d6efd", color: "white", fontWeight: "bold" }}>🌍 Chercher {recherche} dans l encyclopedie universelle</button>
        </div>
      )}

      {loadingWiki && <p style={{ textAlign: "center" }}>🌍 Recherche dans l encyclopedie universelle...</p>}

      {wiki && (
        <div style={{ background: "white", borderRadius: 14, padding: 16, marginTop: 12, border: "2px solid #0d6efd" }}>
          <h3>🌍 Encyclopedie Universelle : {wiki.title}</h3>
          {wiki.thumbnail && <img src={wiki.thumbnail.source} style={{ width: "100%", borderRadius: 10, maxHeight: 220, objectFit: "cover" }} />}
          <p style={{ lineHeight: 1.6 }}>{wiki.extract}</p>
          {wiki.content_urls && <a href={wiki.content_urls.desktop.page} target="_blank" style={{ color: "#0d6efd", fontWeight: "bold" }}>📖 Lire l article complet →</a>}
          <p style={{ fontSize: 12, color: "#888" }}>Source : Wikipedia - Contenu educatif, ne remplace pas un medecin.</p>
        </div>
      )}

      <div style={{ background: "#e7f1ff", padding: 14, borderRadius: 12, marginTop: 20 }}>
        <b>⚕️ Avertissement :</b> Contenu educatif. Ne remplace jamais l avis d un medecin ou pharmacien.
      </div>
    </div>
  );
}
