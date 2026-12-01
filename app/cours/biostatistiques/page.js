"use client";
import Link from "next/link";

export default function Biostat() {
  const questions = [
    { q: "Qu'est-ce que la moyenne ?", options: ["La valeur du milieu", "La somme divisée par le nombre", "La plus grande valeur"], bonne: 1 },
    { q: "Que veut dire prévalence ?", options: ["Nombre de nouveaux cas", "Nombre total de cas", "Nombre de décès"], bonne: 1 },
    { q: "Que veut dire incidence ?", options: ["Nouveaux cas", "Anciens cas", "Cas guéris"], bonne: 0 },
    { q: "Quel est le rôle de la vaccination ?", options: ["Soigner", "Prévenir les maladies", "Diagnostiquer"], bonne: 1 },
    { q: "La santé publique s'occupe de ?", options: ["Un seul patient", "Toute la population", "Un seul hôpital"], bonne: 1 },
  ];
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-r from-green-600 to-emerald-500 text-white p-6 rounded-b-3xl">
        <Link href="/cours" className="text-sm opacity-80">← Retour aux cours</Link>
        <h1 className="text-3xl font-bold mt-2">📊 Biostat + Santé Publique</h1>
        <p className="mt-1 opacity-90">Année 1 • Module 7 • Les chiffres de la santé</p>
      </div>

      <div className="p-4">
        <div className="bg-white p-5 rounded-3xl shadow">
          <h2 className="text-xl font-bold">1. Biostatistiques - Simple</h2>
          <ul className="list-disc ml-5 text-gray-700 mt-1">
            <li><b>Moyenne :</b> Somme / Nombre. Ex: (10+20)/2 = 15</li>
            <li><b>Médiane :</b> Valeur du milieu quand on trie</li>
            <li><b>Pourcentage :</b> Sur 100</li>
          </ul>

          <h2 className="text-xl font-bold mt-5">2. Prévalence vs Incidence</h2>
          <p className="text-gray-700 mt-1"><b>Prévalence =</b> Tous les cas existants. <b>Incidence =</b> Seulement les NOUVEAUX cas. C'est la question piège de l'examen !</p>

          <h2 className="text-xl font-bold mt-5">3. Santé Publique</h2>
          <p className="text-gray-700 mt-1">Ce n'est pas soigner 1 patient, c'est protéger TOUTE la population : Vaccination, Hygiène, Eau propre, Dépistage, Éducation à la santé.</p>

          <h2 className="text-xl font-bold mt-5">⭐ À retenir</h2>
          <div className="bg-yellow-50 p-3 rounded-xl mt-2 text-sm">
            - Prévalence = Total des cas<br/>
            - Incidence = Nouveaux cas<br/>
            - Santé publique = Population entière<br/>
            - Prévention = Vaccin, Hygiène
          </div>
        </div>
      </div>

      <div className="px-4">
        <div className="bg-green-600 text-white p-5 rounded-3xl">
          <h2 className="text-xl font-bold">🧠 Quiz</h2>
          <div className="mt-4 space-y-3">
            {questions.map((qq, idx) => (
              <div key={idx} className="bg-white text-black p-3 rounded-xl">
                <p className="font-bold text-sm">{idx+1}. {qq.q}</p>
                {qq.options.map((op, oi) => (
                  <button key={oi} onClick={()=> alert(oi===qq.bonne ? "✅ Bravo !" : "❌ Pas ça, réessaie")} className="block w-full text-left mt-2 bg-gray-100 p-2 rounded-lg text-sm">{op}</button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
