"use client";
import { useState } from "react";
import Link from "next/link";

const schemas = {
  schema1: "https://cdn-icons-png.flaticon.com/512/2966/2966486.png",
  schema2: "https://cdn-icons-png.flaticon.com/512/2966/2966486.png",
  schema3: "https://cdn-icons-png.flaticon.com/512/2966/2966486.png",
  schema4: "https://cdn-icons-png.flaticon.com/512/2966/2966486.png",
  schema5: "https://cdn-icons-png.flaticon.com/512/2966/2966486.png",
  schema6: "https://cdn-icons-png.flaticon.com/512/2966/2966486.png",
  schema7: "https://cdn-icons-png.flaticon.com/512/2966/2966486.png",
  schema8: "https://cdn-icons-png.flaticon.com/512/2966/2966486.png",
  schema9: "https://cdn-icons-png.flaticon.com/512/2966/2966486.png",
};

const modules = [
  { id: "biochimie", titre: "Biochimie", emoji: "🧪", desc: "Métabolisme, enzymes, acides aminés, glucides, lipides...", quiz: { q: "Quelle molécule stocke l'énergie cellulaire ?", options: ["ATP", "ADN", "ARN", "Glucose"], rep: 0 } },
  { id: "anatomie", titre: "Anatomie", emoji: "🦴", desc: "Ostéologie, myologie, systèmes...", quiz: { q: "Combien d'os dans le corps humain adulte ?", options: ["206", "106", "306", "186"], rep: 0 } },
  { id: "physio", titre: "Physiologie", emoji: "🫀", desc: "Fonctionnement des organes...", quiz: { q: "Quel organe pompe le sang ?", options: ["Cœur", "Foie", "Poumon", "Rein"], rep: 0 } },
  { id: "genetique", titre: "Génétique", emoji: "🧬", desc: "ADN, hérédité, mutations...", quiz: { q: "Où se trouve l'ADN ?", options: ["Noyau", "Cytoplasme", "Membrane", "Ribosome"], rep: 0 } },
  { id: "histo", titre: "Histologie", emoji: "🔬", desc: "Tissus, cellules...", quiz: { q: "Combien de types de tissus ?", options: ["4", "2", "6", "8"], rep: 0 } },
  { id: "embryo", titre: "Embryologie", emoji: "👶", desc: "Développement embryonnaire...", quiz: { q: "La fécondation a lieu dans ?", options: ["Trompe", "Utérus", "Ovaire", "Vagin"], rep: 0 } },
  { id: "pharmacie", titre: "Pharmacie", emoji: "💊", desc: "Médicaments, pharmacologie...", quiz: { q: "Le paracétamol est un ?", options: ["Antalgique", "Antibiotique", "Antiviral", "Antifongique"], rep: 0 } },
  { id: "stomato", titre: "Stomatologie", emoji: "🦷", desc: "Bouche, dents, mâchoires...", quiz: { q: "Combien de dents chez l'adulte ?", options: ["32", "28", "30", "20"], rep: 0 } },
  { id: "hematologie", titre: "Hématologie", emoji: "🩸", desc: "Sang, anémies, hémostase - 9 chapitres", quiz: null },
];

export default function Cours() {
  const [selected, setSelected] = useState(null);
  const [recherche, setRecherche] = useState("");
  const [reponse, setReponse] = useState(null);
  const [score, setScore] = useState(0);
  const [termine, setTermine] = useState(false);
  const [filtre, setFiltre] = useState("tous");

  const modulesFiltres = modules.filter((m) =>
    m.titre.toLowerCase().includes(recherche.toLowerCase())
  );

  const m = modules.find((x) => x.id === selected);

  // CAS SPÉCIAL : HÉMATOLOGIE -> OUVRE LA VRAIE PAGE AVEC LES 9 CHAPITRES
  if (selected === "hematologie") {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <button onClick={() => setSelected(null)} className="text-sm text-blue-600 font-bold mb-4">← Retour</button>
        <div className="bg-white rounded-2xl p-6 shadow text-center">
          <div className="text-5xl mb-3">🩸</div>
          <h1 className="text-2xl font-bold mb-2">Hématologie</h1>
          <p className="text-gray-500 mb-6">Sang, anémies, hémostase - 9 chapitres avec PDF</p>
          <Link href="/cours/hematologie" className="inline-block bg-red-600 text-white font-bold px-6 py-3 rounded-xl">Ouvrir les 9 chapitres →</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="text-sm">←</Link>
          <div>
            <h1 className="text-xl font-bold">Mes cours</h1>
            <p className="text-xs opacity-80">Apprends à ton rythme</p>
          </div>
        </div>
        <input value={recherche} onChange={(e) => setRecherche(e.target.value)} placeholder="Rechercher un cours..." className="w-full mt-3 p-2.5 rounded-xl text-black text-sm outline-none" />
        <div className="flex gap-2 mt-3 overflow-x-auto">
          {["tous", "favoris"].map((f) => (
            <button key={f} onClick={() => setFiltre(f)} className={`px-3 py-1.5 rounded-full text-xs font-bold ${filtre === f ? "bg-white text-blue-600" : "bg-blue-500"}`}>{f === "tous" ? "Tous" : "⭐ Favoris"}</button>
          ))}
        </div>
      </div>

      <div className="p-4">
        {selected && m && m.quiz ? (
          <div className="bg-white rounded-2xl p-4 shadow">
            <button onClick={() => { setSelected(null); setReponse(null); setTermine(false); }} className="text-sm text-blue-600 font-bold">← Retour</button>
            <div className="text-4xl my-3">{m.emoji}</div>
            <h2 className="font-bold text-lg">{m.titre}</h2>
            <p className="text-gray-500 text-sm mb-4">{m.desc}</p>
            <p className="font-bold mb-3">{m.quiz.q}</p>
            {m.quiz.options.map((o, i) => (
              <button key={i} onClick={() => { setReponse(i); if (i === m.quiz.rep) setScore(score + 1); setTermine(true); }} className={`w-full text-left p-3 rounded-xl mb-2 border ${reponse === i ? (i === m.quiz.rep ? "bg-green-100 border-green-500" : "bg-red-100 border-red-500") : "bg-gray-50"}`}>{o}</button>
            ))}
            {termine && <p className="text-sm font-bold mt-2">Score : {score}</p>}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {modulesFiltres.map((mod) => (
              <button key={mod.id} onClick={() => setSelected(mod.id)} className="bg-white rounded-2xl p-4 shadow text-left">
                <div className="text-3xl mb-2">{mod.emoji}</div>
                <div className="font-bold text-sm">{mod.titre}</div>
                <div className="text-xs text-gray-500 mt-1 line-clamp-2">{mod.desc}</div>
                <div className="text-xs text-blue-600 font-bold mt-2">Ouvrir →</div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
