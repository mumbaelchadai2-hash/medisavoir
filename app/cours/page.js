"use client";
import { useState } from "react";

const modules = [
  { id: "anatomie", titre: "Anatomie", emoji: "🦴", desc: "Les os, muscles, organes", couleur: "from-blue-500 to-cyan-500", cours: ["Le squelette : 206 os, il protège les organes et permet le mouvement.", "Les muscles : 600 muscles, ils permettent de bouger grâce aux contractions.", "Le cœur : pompe le sang dans tout le corps, 100 000 battements par jour.", "Le cerveau : contrôle tout le corps, mémoire, émotions, mouvements."], quiz: { q: "Combien d'os a un adulte ?", options: ["106", "206", "306"], reponse: 1 } },
  { id: "histologie", titre: "Histologie", emoji: "🔬", desc: "La science des tissus", couleur: "from-purple-500 to-pink-500", cours: ["Tissu épithélial : recouvre la peau et les organes, protection.", "Tissu conjonctif : soutient, ex: sang, os, graisse.", "Tissu musculaire : permet le mouvement.", "Tissu nerveux : transmet les messages, neurones."], quiz: { q: "Quel tissu transmet les messages ?", options: ["Épithélial", "Nerveux", "Conjonctif"], reponse: 1 } },
  { id: "embryologie", titre: "Embryologie", emoji: "👶", desc: "De la fécondation à la naissance", couleur: "from-pink-500 to-rose-500", cours: ["Fécondation : spermatozoïde + ovule = embryon.", "1er mois : cœur commence à battre.", "3ème mois : tous les organes sont formés.", "9 mois : bébé prêt à naître, environ 3 kg."], quiz: { q: "Quand le cœur commence à battre ?", options: ["9ème mois", "1er mois", "6ème mois"], reponse: 1 } },
  { id: "biochimie", titre: "Biochimie", emoji: "🧪", desc: "La chimie de la vie", couleur: "from-orange-500 to-yellow-500", cours: ["Protéines : construisent les muscles, enzymes.", "Glucides : principale source d'énergie.", "Lipides : graisses, réserve d'énergie.", "Vitamines : essentielles en petite quantité."], quiz: { q: "Quelle est la principale source d'énergie ?", options: ["Lipides", "Glucides", "Vitamines"], reponse: 1 } },
  { id: "physiologie", titre: "Physiologie", emoji: "❤️", desc: "Comment le corps fonctionne", couleur: "from-red-500 to-orange-500", cours: ["Respiration : poumons apportent l'oxygène, rejettent le CO2.", "Circulation : cœur + vaisseaux transportent sang et oxygène.", "Digestion : estomac + intestins transforment la nourriture.", "Reins : filtrent le sang, fabriquent l'urine."], quiz: { q: "Quel organe filtre le sang ?", options: ["Cœur", "Reins", "Poumons"], reponse: 1 } },
  { id: "biophysique", titre: "Biophysique", emoji: "⚡", desc: "Physique du corps humain", couleur: "from-indigo-500 to-blue-500", cours: ["Pression artérielle normale : environ 120/80.", "Température normale : 37°C.", "L'oreille capte les sons, l'œil capte la lumière.", "Les rayons X permettent de voir les os."], quiz: { q: "Température normale du corps ?", options: ["35°C", "37°C", "39°C"], reponse: 1 } },
  { id: "biostat", titre: "Biostat + Santé Publique", emoji: "📊", desc: "Les chiffres de la santé", couleur: "from-teal-500 to-emerald-500", cours: ["Prévention : vaccins, hygiène, dépistage.", "Épidémie : maladie qui se propage vite.", "Moyenne : permet de comparer des groupes.", "Santé publique : protéger toute la population."], quiz: { q: "Que permet un vaccin ?", options: ["Guérir", "Prévenir", "Rien"], reponse: 1 } },
  { id: "secourisme", titre: "Secourisme", emoji: "🚑", desc: "Sauver une vie", couleur: "from-slate-700 to-red-500", cours: ["1. Vérifier la sécurité, appeler les secours.", "2. Vérifier si la personne respire.", "3. Si elle ne respire pas : massage cardiaque 100/min.", "4. Position latérale de sécurité si elle respire mais inconsciente."], quiz: { q: "Si une personne ne respire pas, on fait ?", options: ["On attend", "Massage cardiaque", "On lui donne à boire"], reponse: 1 } },
];

export default function Cours() {
  const [ouvert, setOuvert] = useState(null);
  const [reponses, setReponses] = useState({});
  const [scores, setScores] = useState({});

  function verifier(id, choix) {
    const m = modules.find((x) => x.id === id);
    setReponses({ ...reponses, [id]: choix });
    setScores({ ...scores, [id]: choix === m.quiz.reponse ? "✅ Bravo ! Bonne réponse !" : "❌ Pas encore, réessaie !" });
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-b-3xl">
        <a href="/" className="text-sm opacity-80">← Accueil</a>
        <h1 className="text-3xl font-bold mt-2">📚 Cours Année 1</h1>
        <p className="mt-1 opacity-90">8 Modules • Cours + Quiz</p>
      </div>
      <div className="p-4 grid gap-4 max-w-3xl mx-auto">
        {modules.map((m, i) => (
          <div key={m.id} className={`bg-gradient-to-r ${m.couleur} text-white p-5 rounded-3xl shadow`}>
            <div className="flex items-center gap-3">
              <span className="text-4xl">{m.emoji}</span>
              <div>
                <p className="font-bold text-lg">Module {i + 1} : {m.titre}</p>
                <p className="text-sm opacity-90">{m.desc}</p>
              </div>
            </div>
            {ouvert === m.id ? (
              <div className="mt-4 bg-white text-gray-800 rounded-2xl p-4">
                {m.cours.map((c, idx) => (<p key={idx} className="mb-2">• {c}</p>))}
                <div className="mt-4 bg-purple-50 p-3 rounded-xl">
                  <p className="font-bold">📝 Quiz : {m.quiz.q}</p>
                  {m.quiz.options.map((op, oi) => (
                    <button key={oi} onClick={() => verifier(m.id, oi)} className={`block w-full text-left mt-2 p-2 rounded-lg border ${reponses[m.id] === oi ? "bg-purple-600 text-white" : "bg-white"}`}>{op}</button>
                  ))}
                  {scores[m.id] && <p className="mt-2 font-bold">{scores[m.id]}</p>}
                </div>
                <button onClick={() => setOuvert(null)} className="mt-3 text-sm font-bold text-purple-600">Fermer ↑</button>
              </div>
            ) : (
              <button onClick={() => setOuvert(m.id)} className="mt-3 bg-white text-gray-800 px-4 py-2 rounded-full font-bold text-sm">Ouvrir le cours →</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
