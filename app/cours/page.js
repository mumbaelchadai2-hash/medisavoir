"use client";
import { useState } from "react";
import Link from "next/link";

// --- SCHÉMAS QUI SE DESSINENT TOUT SEULS ---
function SchemaDent() {
  return (
    <div className="bg-white p-4 rounded-2xl border">
      <h3 className="font-bold text-center mb-2">🦷 Anatomie de la dent</h3>
      <svg viewBox="0 0 300 220" className="w-full max-w-[320px] mx-auto">
        {/* Couronne - Émail */}
        <path d="M70 30 Q150 10 230 30 Q230 90 200 110 L180 130 L120 130 L100 110 Q70 90 70 30" fill="#fef9c3" stroke="#000" strokeWidth="2" />
        <text x="150" y="55" textAnchor="middle" fontSize="11" fontWeight="bold">ÉMAIL</text>
        <text x="150" y="70" textAnchor="middle" fontSize="9">Couronne</text>
        {/* Dentine */}
        <path d="M100 110 L200 110 L185 130 L115 130 Z" fill="#fde68a" stroke="#000" strokeWidth="1.5" />
        <text x="150" y="125" textAnchor="middle" fontSize="9" fontWeight="bold">DENTINE</text>
        {/* Racines */}
        <path d="M115 130 L105 190 Q105 200 115 200 L135 130 Z" fill="#fef3c7" stroke="#000" strokeWidth="1.5" />
        <path d="M185 130 L165 130 L185 200 Q195 200 195 190 Z" fill="#fef3c7" stroke="#000" strokeWidth="1.5" />
        <text x="150" y="175" textAnchor="middle" fontSize="9" fontWeight="bold">RACINE</text>
        {/* Pulpe */}
        <path d="M140 80 Q150 70 160 80 L155 130 L145 130 Z" fill="#fca5a5" stroke="#ef4444" strokeWidth="1.5" />
        <text x="150" y="105" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#991b1b">PULPE</text>
        {/* Légende */}
        <text x="20" y="215" fontSize="10">Collet = entre Couronne et Racine</text>
      </svg>
      <p className="text-center text-sm text-gray-600 mt-1">Couronne en haut, Racine dans l'os, Pulpe au centre = nerf + vaisseaux</p>
    </div>
  );
}

function SchemaCarie() {
  const etapes = [
    { t: "1. Saine", c: "bg-green-100", d: "Émail blanc, pas de douleur" },
    { t: "2. Émail", c: "bg-yellow-100", d: "Tache blanche, pas de douleur" },
    { t: "3. Dentine", c: "bg-orange-100", d: "Douleur provoquée, chaud / froid" },
    { t: "4. Pulpe", c: "bg-red-100", d: "Douleur vive, spontanée, lancinante" },
  ];
  return (
    <div className="bg-white p-4 rounded-2xl border mt-3">
      <h3 className="font-bold text-center mb-3">📈 Évolution de la Carie - pH &lt; 5,7</h3>
      <div className="flex items-center justify-between gap-1">
        {etapes.map((e, i) => (
          <div key={i} className={`flex-1 ${e.c} p-2 rounded-xl text-center border`}>
            <div className="text-2xl">{["😁","🦷","😬","🤕"][i]}</div>
            <div className="font-bold text-xs mt-1">{e.t}</div>
            <div className="text-[11px] leading-tight mt-1">{e.d}</div>
          </div>
        ))}
      </div>
      <p className="text-center text-xs mt-2">Sucre → Acide lactique → Dissout l'émail → Carie</p>
      <div className="w-full bg-gray-200 h-2 rounded-full mt-2 overflow-hidden"><div className="bg-gradient-to-r from-green-400 via-yellow-400 to-red-500 h-full w-full"></div></div>
    </div>
  );
}

function SchemaFace() {
  return (
    <div className="bg-white p-4 rounded-2xl border mt-3">
      <h3 className="font-bold text-center mb-2">🙂 La Face en 3 Étages</h3>
      <svg viewBox="0 0 260 150" className="w-full max-w-[300px] mx-auto">
        <rect x="30" y="10" width="200" height="40" rx="10" fill="#bfdbfe" stroke="#000" />
        <text x="130" y="35" textAnchor="middle" fontSize="12" fontWeight="bold">1. FRONTAL - Supérieur</text>
        <rect x="30" y="55" width="200" height="40" rx="10" fill="#bbf7d0" stroke="#000" />
        <text x="130" y="80" textAnchor="middle" fontSize="12" fontWeight="bold">2. MAXILLAIRE - Moyen</text>
        <rect x="30" y="100" width="200" height="40" rx="10" fill="#fde68a" stroke="#000" />
        <text x="130" y="125" textAnchor="middle" fontSize="12" fontWeight="bold">3. MANDIBULAIRE - Inférieur</text>
      </svg>
      <p className="text-center text-sm text-gray-600">Frontal en haut, Maxillaire au milieu, Mandibule en bas</p>
    </div>
  );
}

function SchemaExtraction() {
  const steps = ["1. Anesthésie", "2. Syndesmotomie", "3. Subluxation", "4. Avulsion"];
  return (
    <div className="bg-white p-4 rounded-2xl border mt-3">
      <h3 className="font-bold text-center mb-2">🔧 Extraction en 4 Étapes</h3>
      <div className="flex justify-between items-center">
        {steps.map((s, i) => (
          <div key={i} className="text-center flex-1">
            <div className="w-10 h-10 mx-auto bg-teal-500 text-white rounded-full flex items-center justify-center font-bold">{i+1}</div>
            <div className="text-xs font-bold mt-1">{s}</div>
            {i < 3 && <div className="text-teal-500">→</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

const modules = [
  { id: "anatomie", titre: "Anatomie", emoji: "🦴", desc: "Bases anatomiques", couleur: "from-red-500 to-pink-500", synthese: "Anatomie générale : os, muscles, organes.", quiz: { q: "Combien d'os dans le corps adulte ?", options: ["206", "106", "306"], reponse: 0 } },
  { id: "histologie", titre: "Histologie", emoji: "🔬", desc: "Tissus et cellules", couleur: "from-purple-500 to-indigo-500", synthese: "4 tissus : épithélial, conjonctif, musculaire, nerveux.", quiz: { q: "Combien de types de tissus ?", options: ["2", "4", "6"], reponse: 1 } },
  { id: "embryologie", titre: "Embryologie", emoji: "👶", desc: "Développement embryonnaire", couleur: "from-blue-500 to-cyan-500", synthese: "3 feuillets : ectoderme, mésoderme, endoderme.", quiz: { q: "Combien de feuillets ?", options: ["2", "3", "4"], reponse: 1 } },
  { id: "biochimie", titre: "Biochimie", emoji: "🧪", desc: "Métabolisme", couleur: "from-green-500 to-emerald-500", synthese: "Glucides, lipides, protéines, enzymes.", quiz: { q: "L'ATP c'est quoi ?", options: ["Énergie de la cellule", "Un os", "Un muscle"], reponse: 0 } },
  { id: "physiologie", titre: "Physiologie", emoji: "❤️", desc: "Fonctionnement du corps", couleur: "from-orange-500 to-amber-500", synthese: "Coeur, poumons, reins, cerveau.", quiz: { q: "Le coeur pompe vers ?", options: ["Tout le corps", "Que le bras", "Que la tête"], reponse: 0 } },
  { id: "biophysique", titre: "Biophysique", emoji: "⚡", desc: "Physique du corps", couleur: "from-yellow-500 to-orange-500", synthese: "Radiations, optique, fluides.", quiz: { q: "Unité de radioactivité ?", options: ["Becquerel", "Mètre", "Litre"], reponse: 0 } },
  { id: "biostat", titre: "Biostatistique", emoji: "📊", desc: "Statistiques médicales", couleur: "from-slate-500 to-gray-500", synthese: "Moyenne, médiane, p-value.", quiz: { q: "p < 0.05 ?", options: ["Significatif", "Faux", "Rien"], reponse: 0 } },
  { id: "secourisme", titre: "Secourisme", emoji: "🚑", desc: "Gestes qui sauvent", couleur: "from-rose-500 to-red-500", synthese: "PLS, RCP, hémorragie.", quiz: { q: "Arrêt cardiaque ?", options: ["RCP", "Attendre", "Donner à boire"], reponse: 0 } },
  { id: "cardio", titre: "Cardiologie", emoji: "🫀", desc: "Cœur et vaisseaux", couleur: "from-pink-500 to-rose-500", synthese: "Coeur, ECG, hypertension.", quiz: { q: "Tension normale ?", options: ["120/80", "200/100", "90/200"], reponse: 0 } },
  { id: "stomato", titre: "Stomatologie", emoji: "🦷", desc: "Bouche, dents et face - Synthèse Pr Odimba / Pr Kaij", couleur: "from-teal-500 to-green-500", synthese: "1. C'EST QUOI ? Médecine de la bouche et de la face. 2. ANATOMIE : 20 dents de lait, 32 définitives. Parotide = Sténon, Sous-mandibulaire = Wharton (70% salive), Sublinguale = Bartholin. Nerfs : V = Trijumeau, VII = Facial. 3. CARIE : Streptocoques + Saccharose -> pH < 5,7 -> Dissout l'émail. 4. EXTRACTION : Anesthésie -> Syndesmotomie -> Subluxation -> Avulsion. 5. URGENCE : Cellulite = Œdème + Fièvre + Trismus. Si plancher buccal = HOSPITALISATION. Source : Synthèse originale basée sur le cours - Pr Odimba / Pr Kaij.", quiz: { q: "Quel canal pour la parotide ?", options: ["Wharton", "Sténon", "Bartholin"], reponse: 1 } },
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
        {m.id === "stomato" && (<div className="mt-4 space-y-3"><SchemaDent /><SchemaFace /><SchemaCarie /><SchemaExtraction /></div>)}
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
    </div>
  );
}
