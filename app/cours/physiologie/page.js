"use client";
import Link from "next/link";

export default function Physiologie() {
  const questions = [
    { q: "Quelle est la fonction du coeur ?", options: ["Filtrer le sang", "Pomper le sang", "Fabriquer le sang"], bonne: 1 },
    { q: "Combien de battements par minute au repos ?", options: ["20-40", "60-100", "150-200"], bonne: 1 },
    { q: "Où se fait l'échange d'oxygène ?", options: ["Dans le foie", "Dans les alvéoles", "Dans l'estomac"], bonne: 1 },
    { q: "Quel organe filtre le sang et fabrique l'urine ?", options: ["Le foie", "Le rein", "La rate"], bonne: 1 },
    { q: "Quel est le pH normal du sang ?", options: ["6.0", "7.4", "8.5"], bonne: 1 },
  ];
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-6 rounded-b-3xl">
        <Link href="/cours" className="text-sm opacity-80">← Retour aux cours</Link>
        <h1 className="text-3xl font-bold mt-2">❤️ Physiologie</h1>
        <p className="mt-1 opacity-90">Année 1 • Module 5 • Comment le corps fonctionne</p>
      </div>

      <div className="p-4">
        <div className="bg-white p-5 rounded-3xl shadow">
          <h2 className="text-xl font-bold">1. Le Sang</h2>
          <p className="text-gray-700 mt-1">5 litres dans le corps. Transporte O2, nutriments, hormones. pH normal = 7.4. Globules rouges vivent 120 jours.</p>

          <h2 className="text-xl font-bold mt-5">2. Le Coeur</h2>
          <p className="text-gray-700 mt-1">Pompe. 60 à 100 battements/min au repos. 2 circulations : petite (poumons) et grande (corps entier). Débit = 5L/min.</p>

          <h2 className="text-xl font-bold mt-5">3. La Respiration</h2>
          <p className="text-gray-700 mt-1">Dans les alvéoles des poumons : O2 entre dans le sang, CO2 sort. 12 à 20 respirations/min au repos.</p>

          <h2 className="text-xl font-bold mt-5">4. Le Rein</h2>
          <p className="text-gray-700 mt-1">Filtre le sang, fabrique l'urine, contrôle l'eau, le sel et la tension. On a 2 reins, 1 million de néphrons chacun.</p>

          <h2 className="text-xl font-bold mt-5">⭐ À retenir</h2>
          <div className="bg-yellow-50 p-3 rounded-xl mt-2 text-sm">
            - Coeur = 60-100 bpm, 5L/min<br/>
            - Respiration = 12-20 /min<br/>
            - Rein = filtre + urine<br/>
            - pH sang = 7.4<br/>
            - Alvéole = échange O2 / CO2
          </div>
        </div>
      </div>

      <div className="px-4">
        <div className="bg-red-500 text-white p-5 rounded-3xl">
          <h2 className="text-xl font-bold">🧠 Quiz Physiologie</h2>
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
