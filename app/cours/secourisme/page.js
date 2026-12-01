"use client";
import Link from "next/link";

export default function Secourisme() {
  const questions = [
    { q: "Premier geste devant un danger ?", options: ["Secourir vite", "Protéger / Sécuriser la zone", "Appeler"], bonne: 1 },
    { q: "Quel numéro appeler en Tunisie en urgence ?", options: ["190 - SAMU", "191", "198"], bonne: 0 },
    { q: "Si la personne ne respire pas, on fait ?", options: ["Position latérale", "Massage cardiaque", "On lui donne de l'eau"], bonne: 1 },
    { q: "Combien de compressions par minute ?", options: ["30", "60", "100 à 120"], bonne: 2 },
    { q: "Hémorragie = on fait quoi ?", options: ["On nettoie", "On comprime fort", "On met un pansement léger"], bonne: 1 },
  ];
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-r from-slate-800 to-red-600 text-white p-6 rounded-b-3xl">
        <Link href="/cours" className="text-sm opacity-80">← Retour aux cours</Link>
        <h1 className="text-3xl font-bold mt-2">🚑 Secourisme</h1>
        <p className="mt-1 opacity-90">Année 1 • Module 8 • Sauver une vie</p>
      </div>

      <div className="p-4">
        <div className="bg-white p-5 rounded-3xl shadow">
          <h2 className="text-xl font-bold">1. La Chaîne de Survie : P.A.S</h2>
          <ul className="list-disc ml-5 text-gray-700 mt-1">
            <li><b>P - Protéger :</b> Sécuriser la zone, ne pas se mettre en danger</li>
            <li><b>A - Alerter :</b> Appeler SAMU 190 en Tunisie, Protection Civile 198</li>
            <li><b>S - Secourir :</b> Faire les gestes</li>
          </ul>

          <h2 className="text-xl font-bold mt-5">2. Arrêt Cardiaque</h2>
          <p className="text-gray-700 mt-1">Personne ne réagit + ne respire pas = Massage cardiaque tout de suite. 100 à 120 compressions par minute, au milieu de la poitrine, 5 cm de profondeur. 30 compressions + 2 insufflations si tu sais faire.</p>

          <h2 className="text-xl font-bold mt-5">3. Hémorragie</h2>
          <p className="text-gray-700 mt-1">Sang qui coule beaucoup = Comprimer FORT avec un tissu propre, sans lâcher. Ne jamais enlever le tissu. Allonger la personne.</p>

          <h2 className="text-xl font-bold mt-5">4. Position Latérale de Sécurité (PLS)</h2>
          <p className="text-gray-700 mt-1">Personne inconsciente MAIS qui respire = PLS sur le côté pour éviter qu'elle s'étouffe avec sa langue ou son vomi.</p>

          <h2 className="text-xl font-bold mt-5">⭐ À retenir</h2>
          <div className="bg-red-50 p-3 rounded-xl mt-2 text-sm">
            - P.A.S : Protéger, Alerter, Secourir<br/>
            - SAMU Tunisie = 190, Protection = 198<br/>
            - Massage = 100 à 120 / min<br/>
            - Hémorragie = Comprimer fort<br/>
            - Inconscient + respire = PLS
          </div>
        </div>
      </div>

      <div className="px-4">
        <div className="bg-slate-800 text-white p-5 rounded-3xl">
          <h2 className="text-xl font-bold">🧠 Quiz Secourisme</h2>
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
