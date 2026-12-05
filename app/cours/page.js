"use client";
import { useState } from "react";
import Link from "next/link";

const modules = [
  { id: "anatomie", titre: "Anatomie", emoji: "🦴", desc: "Bases anatomiques - Ostéologie, Myologie, Splanchnologie", couleur: "from-red-500 to-pink-500", synthese: "Anatomie générale : étude du corps humain, os, muscles, organes. Base de toute la médecine.", quiz: { q: "Combien d'os dans le corps adulte ?", options: ["206", "106", "306"], reponse: 0 } },
  { id: "histologie", titre: "Histologie", emoji: "🔬", desc: "Tissus et cellules", couleur: "from-purple-500 to-indigo-500", synthese: "Histologie : étude des tissus. 4 tissus : épithélial, conjonctif, musculaire, nerveux.", quiz: { q: "Combien de types de tissus ?", options: ["2", "4", "6"], reponse: 1 } },
  { id: "embryologie", titre: "Embryologie", emoji: "👶", desc: "Développement embryonnaire", couleur: "from-blue-500 to-cyan-500", synthese: "Embryologie : de la fécondation à la naissance. 3 feuillets : ectoderme, mésoderme, endoderme.", quiz: { q: "Combien de feuillets embryonnaires ?", options: ["2", "3", "4"], reponse: 1 } },
  { id: "biochimie", titre: "Biochimie", emoji: "🧪", desc: "Métabolisme et molécules", couleur: "from-green-500 to-emerald-500", synthese: "Biochimie : glucides, lipides, protéines, enzymes, métabolisme énergétique.", quiz: { q: "L'ATP c'est quoi ?", options: ["Énergie de la cellule", "Un os", "Un muscle"], reponse: 0 } },
  { id: "physiologie", titre: "Physiologie", emoji: "❤️", desc: "Fonctionnement du corps", couleur: "from-orange-500 to-amber-500", synthese: "Physiologie : comment le corps fonctionne. Coeur, poumons, reins, cerveau.", quiz: { q: "Le coeur pompe le sang vers ?", options: ["Tout le corps", "Que le bras", "Que la tête"], reponse: 0 } },
  { id: "biophysique", titre: "Biophysique", emoji: "⚡", desc: "Physique appliquée au corps", couleur: "from-yellow-500 to-orange-500", synthese: "Biophysique : radiations, optique, acoustique, fluides appliqués à la médecine.", quiz: { q: "L'unité de la radioactivité ?", options: ["Becquerel", "Mètre", "Litre"], reponse: 0 } },
  { id: "biostat", titre: "Biostatistique", emoji: "📊", desc: "Statistiques médicales", couleur: "from-slate-500 to-gray-500", synthese: "Biostatistique : moyenne, médiane, écart-type, p-value, sensibilité et spécificité.", quiz: { q: "p < 0.05 veut dire ?", options: ["Résultat significatif", "Résultat faux", "Pas de résultat"], reponse: 0 } },
  { id: "secourisme", titre: "Secourisme", emoji: "🚑", desc: "Gestes qui sauvent", couleur: "from-rose-500 to-red-500", synthese: "Secourisme : PLS, RCP, hémorragie, étouffement. Réagir vite pour sauver une vie.", quiz: { q: "En cas d'arrêt cardiaque, on fait ?", options: ["RCP", "On attend", "On donne à boire"], reponse: 0 } },
  { id: "cardio", titre: "Cardiologie", emoji: "🫀", desc: "Cœur et vaisseaux", couleur: "from-pink-500 to-rose-500", synthese: "Cardiologie : coeur, ECG, hypertension, insuffisance cardiaque.", quiz: { q: "La tension normale ?", options: ["120/80", "200/100", "90/200"], reponse: 0 } },
  { id: "stomato", titre: "Stomatologie", emoji: "🦷", desc: "Bouche, dents et face - Synthèse Pr Odimba / Pr Kaij", couleur: "from-teal-500 to-green-500", synthese: "1. C'EST QUOI ? Médecine de la bouche et de la face. Odontologie + Stomatologie + Chirurgie Maxillo-Faciale. 2. ANATOMIE : Crâne : Frontal, Ethmoïde, Occipital, 2 Temporaux, 2 Pariétaux. Face en 3 étages : Frontal, Maxillaire, Mandibulaire. Dent : Couronne + Collet + Racine. Émail + Dentine + Pulpe. 20 dents de lait, 32 dents définitives. Glandes : Parotide = Canal de Sténon, Sous-mandibulaire = Canal de Wharton (70% salive), Sublinguale = Canal de Bartholin. Nerfs : V = Trijumeau, VII = Facial. 3. EXAMEN : Exobuccal : Inspection, Palpation, Motricité. Endobuccal : Lèvres, Joues, Langue, Palais, Denture, Parodonte. 4. CARIE : Streptocoques + Saccharose + Mauvaise hygiène. Sucre -> Acide -> pH < 5,7 -> Dissout l'émail. Traitement : Brossage + Fluor + Moins de sucre. Curatif : Obturation, Dévitalisation, Extraction. 5. EXTRACTION : Anesthésie -> Syndesmotomie -> Subluxation -> Luxation + Avulsion. Complications : Saignement, Douleur, Œdème, Alvéolite, Paresthésie. 6. URGENCE : Cellulite faciale = Œdème + Fièvre + Trismus = Antibiotiques + Extraction. Si plancher buccal = HOSPITALISATION. Endocardite = Bactériémie après extraction -> Infection du coeur. Source : Synthèse originale basée sur le cours de Stomatologie - Pr Odimba BFK Etienne - Pr Kaij K. Alphonse.", quiz: { q: "Quel canal pour la glande parotide ?", options: ["Wharton", "Sténon", "Bartholin"], reponse: 1 } },
];

export default function Cours() {
  const [selected, setSelected] = useState(null);
  const [recherche, setRecherche] = useState("");
  const [rep, setRep] = useState(null);

  const filtres = modules.filter(m => m.titre.toLowerCase().includes(recherche.toLowerCase()));

  if (selected) {
    const m = modules.find(x => x.id === selected);
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <button onClick={() => { setSelected(null); setRep(null); }} className="mb-4 bg-white px-4 py-2 rounded-full shadow">← Retour</button>
        <div className={`bg-gradient-to-r ${m.couleur} text-white p-6 rounded-2xl`}>
          <div className="text-4xl">{m.emoji}</div>
          <h1 className="text-2xl font-bold mt-2">{m.titre}</h1>
          <p className="opacity-90">{m.desc}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl mt-4 shadow whitespace-pre-line leading-relaxed">{m.synthese}</div>
        <div className="bg-white p-5 rounded-2xl mt-4 shadow">
          <h2 className="font-bold mb-3">📝 Quiz rapide</h2>
          <p className="mb-3">{m.quiz.q}</p>
          {m.quiz.options.map((o, i) => (
            <button key={i} onClick={() => setRep(i)} className={`block w-full text-left p-3 mb-2 rounded-xl border ${rep === i ? (i === m.quiz.reponse ? "bg-green-100 border-green-500" : "bg-red-100 border-red-500") : "bg-gray-50"}`}>{o}</button>
          ))}
          {rep !== null && <p className="font-bold mt-2">{rep === m.quiz.reponse ? "✅ Bravo !" : "❌ Essaie encore"}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <Link href="/" className="text-sm text-gray-500">← Accueil</Link>
      <h1 className="text-2xl font-bold mt-2">📚 Mes Cours</h1>
      <input value={recherche} onChange={e => setRecherche(e.target.value)} placeholder="Rechercher un cours..." className="w-full p-3 mt-4 rounded-xl border bg-white" />
      <div className="grid grid-cols-2 gap-3 mt-4">
        {filtres.map(m => (
          <button key={m.id} onClick={() => setSelected(m.id)} className={`bg-gradient-to-br ${m.couleur} text-white p-4 rounded-2xl text-left`}>
            <div className="text-3xl">{m.emoji}</div>
            <div className="font-bold mt-2">{m.titre}</div>
            <div className="text-xs opacity-90 mt-1">{m.desc}</div>
          </button>
        ))}
      </div>
      {filtres.length === 0 && <p className="text-center mt-10 text-gray-500">Aucun cours trouvé</p>}
    </div>
  );
}
