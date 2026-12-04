"use client";
import { useState } from "react";

const modules = [
  { id: "anatomie", titre: "Anatomie", emoji: "🦴", desc: "Les os, muscles, organes", couleur: "from-blue-500 to-blue-700", cours: "Le corps humain est formé de systèmes : squelettique (206 os), musculaire (600 muscles), nerveux, circulatoire. L'os le plus long : le fémur. L'os le plus petit : l'étrier dans l'oreille. Le coeur pompe 5 litres de sang par minute.", quiz: { q: "Combien d'os dans le corps adulte ?", options: ["206 os", "100 os", "300 os"], reponse: 0 } },
  { id: "histologie", titre: "Histologie", emoji: "🔬", desc: "La science des tissus", couleur: "from-purple-500 to-purple-700", cours: "Il existe 4 tissus : épithélial (recouvre), conjonctif (soutient), musculaire (bouge), nerveux (transmet). Le sang est un tissu conjonctif liquide. Chaque tissu est fait de cellules spécialisées.", quiz: { q: "Combien de types de tissus ?", options: ["4 tissus", "2 tissus", "10 tissus"], reponse: 0 } },
  { id: "embryologie", titre: "Embryologie", emoji: "👶", desc: "De la fécondation à la naissance", couleur: "from-pink-500 to-pink-700", cours: "La fécondation : spermatozoïde + ovule = zygote. En 9 mois, une seule cellule devient un bébé de 3kg. Les 3 premiers mois sont les plus importants : tous les organes se forment. C'est la période d'organogenèse.", quiz: { q: "La fécondation donne ?", options: ["Un zygote", "Un os", "Un muscle"], reponse: 0 } },
  { id: "biochimie", titre: "Biochimie", emoji: "🧪", desc: "La chimie du vivant", couleur: "from-green-500 to-green-700", cours: "Le corps est fait de : eau (60%), protéines, lipides, glucides, vitamines. Le glucose est le carburant du cerveau. Les protéines construisent les muscles. Les lipides stockent l'énergie.", quiz: { q: "Quel est le carburant du cerveau ?", options: ["Le glucose", "Le fer", "Le calcium"], reponse: 0 } },
  { id: "physiologie", titre: "Physiologie", emoji: "🫀", desc: "Comment le corps fonctionne", couleur: "from-red-500 to-red-700", cours: "Physiologie = fonctionnement. Le coeur bat 70 fois/min, 100 000 fois/jour. Les poumons échangent O2 et CO2. Les reins filtrent 180L de sang par jour pour faire 1,5L d'urine.", quiz: { q: "Combien de fois le coeur bat par jour ?", options: ["Environ 100 000 fois", "1000 fois", "10 fois"], reponse: 0 } },
  { id: "biophysique", titre: "Biophysique", emoji: "⚡", desc: "Physique appliquée au corps", couleur: "from-yellow-500 to-yellow-700", cours: "La tension, la pression, les rayons X, l'échographie : c'est de la biophysique. L'échographie utilise des ultrasons. La radio utilise des rayons X. L'IRM utilise des aimants.", quiz: { q: "L'échographie utilise ?", options: ["Des ultrasons", "Des rayons X", "Du laser"], reponse: 0 } },
  { id: "biostat", titre: "Biostat + Santé Publique", emoji: "📊", desc: "Statistiques et prévention", couleur: "from-teal-500 to-teal-700", cours: "La santé publique cherche à protéger toute la population : vaccins, eau propre, dépistage. La prévalence = nombre de malades. L'incidence = nouveaux cas. Le vaccin est la plus grande réussite de la médecine.", quiz: { q: "La prévalence c'est ?", options: ["Le nombre total de malades", "Le nombre de médecins", "Le nombre d'hôpitaux"], reponse: 0 } },
  { id: "secourisme", titre: "Secourisme", emoji: "🚑", desc: "Sauver une vie", couleur: "from-orange-500 to-orange-700", cours: "4 gestes qui sauvent : 1) Vérifier la sécurité 2) Appeler les secours 3) PLS si inconscient qui respire 4) Massage cardiaque si ne respire pas : 100 compressions/min au milieu de la poitrine. Ne jamais laisser une victime seule.", quiz: { q: "Si quelqu'un ne respire pas, on fait ?", options: ["Massage cardiaque", "On lui donne à boire", "On attend"], reponse: 0 } },
  { id: "cardio", titre: "Cardiologie - Hypertension", emoji: "🫀", desc: "Cours pilote complet", couleur: "from-rose-500 to-rose-700", cours: "COURS COMPLET : Hypertension = tension ≥ 14/9 à plusieurs mesures. 1 adulte sur 3. Souvent sans symptôme, mais abîme coeur, cerveau, reins, yeux. Causes : 90% essentielle (sel, surpoids, stress, hérédité), 10% secondaire (rein, thyroïde). Traitement : moins de sel, sport, perte de poids + médicaments à vie, ne jamais arrêter seul. Complications : infarctus, AVC, insuffisance rénale.", quiz: { q: "Hypertension = ?", options: ["≥ 14/9 à plusieurs mesures", "10/6 une fois", "12/8 une fois"], reponse: 0 } },
];

export default function Cours() {
  const [ouvert, setOuvert] = useState(null);
  const [reponses, setReponses] = useState({});
  const [scores, setScores] = useState({});

  function verifier(id, choix) {
    const m = modules.find((x) => x.id === id);
    setReponses({ ...reponses, [id]: choix });
    setScores({ ...scores, [id]: choix === m.quiz.reponse ? "✅ Bravo !" : "❌ Raté, relis le cours" });
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
        <a href="/" className="text-sm opacity-80">← Accueil</a>
        <h1 className="text-3xl font-bold mt-2">Cours Année 1</h1>
        <p className="mt-1 opacity-90">9 Modules • Cours + Quiz</p>
      </div>
      <div className="p-4 grid gap-4 max-w-3xl mx-auto">
        {modules.map((m, i) => (
          <div key={m.id} className={`bg-gradient-to-r ${m.couleur} text-white rounded-2xl p-4`}>
            <div className="flex items-center gap-3">
              <span className="text-4xl">{m.emoji}</span>
              <div><p className="font-bold text-lg">Module {i + 1} : {m.titre}</p><p className="text-sm opacity-90">{m.desc}</p></div>
            </div>
            {ouvert === m.id ? (
              <div className="mt-4 bg-white text-gray-800 rounded-2xl p-4">
                <p className="mb-2">{m.cours}</p>
                <div className="mt-4 bg-purple-50 p-3 rounded-xl">
                  <p className="font-bold">📝 Quiz : {m.quiz.q}</p>
                  {m.quiz.options.map((op, oi) => (
                    <button key={oi} onClick={() => verifier(m.id, oi)} className="block w-full text-left mt-2 bg-white border rounded-lg p-2">{op}</button>
                  ))}
                  {scores[m.id] && <p className="mt-2 font-bold">{scores[m.id]}</p>}
                </div>
                <button onClick={() => setOuvert(null)} className="mt-3 bg-gray-800 text-white px-4 py-2 rounded-lg">Fermer</button>
              </div>
            ) : (<button onClick={() => setOuvert(m.id)} className="mt-3 bg-white text-gray-900 px-4 py-2 rounded-lg font-bold">Ouvrir le cours ↓</button>)}
          </div>
        ))}
      </div>
    </div>
  );
}
