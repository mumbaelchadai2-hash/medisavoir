"use client";
import Link from "next/link";

export default function Biochimie() {
  const questions = [
    { q: "Quelle est la principale source d'énergie du corps ?", options: ["Lipides", "Glucides", "Vitamines"], bonne: 1 },
    { q: "Quelle molécule est l'énergie de la cellule ?", options: ["ADN", "ATP", "ARN"], bonne: 1 },
    { q: "Les enzymes servent à quoi ?", options: ["Accélérer les réactions", "Stocker l'énergie", "Transporter l'oxygène"], bonne: 0 },
    { q: "Où sont fabriquées les protéines ?", options: ["Dans le noyau", "Dans les ribosomes", "Dans la membrane"], bonne: 1 },
    { q: "Quelle vitamine est fabriquée par le soleil ?", options: ["Vitamine C", "Vitamine D", "Vitamine B12"], bonne: 1 },
  ];
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white p-6 rounded-b-3xl">
        <Link href="/cours" className="text-sm opacity-80">← Retour aux cours</Link>
        <h1 className="text-3xl font-bold mt-2">🧪 Biochimie</h1>
        <p className="mt-1 opacity-90">Année 1 • Module 4 • La chimie de la vie</p>
      </div>

      <div className="p-4">
        <div className="bg-white p-5 rounded-3xl shadow">
          <h2 className="text-xl font-bold">1. Glucides = Énergie rapide</h2>
          <p className="text-gray-700 mt-1">Glucose = le sucre du sang. Le corps le transforme en ATP, l'énergie de la cellule. Ex: pain, riz, fruits.</p>

          <h2 className="text-xl font-bold mt-5">2. Lipides = Énergie + Protection</h2>
          <p className="text-gray-700 mt-1">Graisses, cholestérol. Réserve d'énergie, protège les organes, forme les membranes des cellules.</p>

          <h2 className="text-xl font-bold mt-5">3. Protéines = Construction</h2>
          <p className="text-gray-700 mt-1">Faites d'acides aminés, fabriquées dans les ribosomes. Elles construisent les muscles, les enzymes, les anticorps.</p>

          <h2 className="text-xl font-bold mt-5">4. Enzymes = Accélérateurs</h2>
          <p className="text-gray-700 mt-1">Ce sont des protéines qui accélèrent les réactions chimiques sans être consommées. Ex: amylase digère l'amidon.</p>

          <h2 className="text-xl font-bold mt-5">5. Vitamines</h2>
          <p className="text-gray-700 mt-1">Petites quantités, indispensables. Vitamine C = immunité, Vitamine D = os (soleil), Vitamine B12 = sang.</p>

          <h2 className="text-xl font-bold mt-5">⭐ À retenir</h2>
          <div className="bg-yellow-50 p-3 rounded-xl mt-2 text-sm">
            - Glucides = énergie rapide<br/>
            - Lipides = réserve<br/>
            - Protéines = construction<br/>
            - Enzymes = accélèrent<br/>
            - ATP = énergie de la cellule
          </div>
        </div>
      </div>

      <div className="px-4">
        <div className="bg-orange-500 text-white p-5 rounded-3xl">
          <h2 className="text-xl font-bold">🧠 Quiz Biochimie</h2>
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
