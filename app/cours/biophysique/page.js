"use client";
import Link from "next/link";

export default function Biophysique() {
  const questions = [
    { q: "Quel examen utilise les rayons X ?", options: ["Échographie", "Radiographie", "IRM"], bonne: 1 },
    { q: "Quelle est l'unité de la vision ?", options: ["La dioptrie", "Le volt", "Le watt"], bonne: 0 },
    { q: "Quel examen utilise les ultrasons ?", options: ["Scanner", "Échographie", "Radio"], bonne: 1 },
    { q: "L'IRM utilise quoi ?", options: ["Des rayons X", "Un champ magnétique", "Des ultrasons"], bonne: 1 },
    { q: "L'oeil myope voit mal ?", options: ["De près", "De loin", "Les couleurs"], bonne: 1 },
  ];
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white p-6 rounded-b-3xl">
        <Link href="/cours" className="text-sm opacity-80">← Retour aux cours</Link>
        <h1 className="text-3xl font-bold mt-2">⚡ Biophysique</h1>
        <p className="mt-1 opacity-90">Année 1 • Module 6 • Physique du corps humain</p>
      </div>

      <div className="p-4">
        <div className="bg-white p-5 rounded-3xl shadow">
          <h2 className="text-xl font-bold">1. Rayonnements et Imagerie</h2>
          <ul className="list-disc ml-5 text-gray-700 mt-1">
            <li><b>Radiographie / Scanner :</b> Rayons X. Voit les os.</li>
            <li><b>Échographie :</b> Ultrasons. Voit bébé, organes. Sans danger.</li>
            <li><b>IRM :</b> Champ magnétique. Voit cerveau, muscles, très précis.</li>
          </ul>

          <h2 className="text-xl font-bold mt-5">2. Optique - L'Oeil</h2>
          <p className="text-gray-700 mt-1">L'oeil est comme un appareil photo. Cristallin = lentille. Rétine = capteur. Myope = voit mal de loin. Hypermétrope = voit mal de près.</p>

          <h2 className="text-xl font-bold mt-5">3. Électricité du corps</h2>
          <p className="text-gray-700 mt-1">Le coeur et le cerveau fonctionnent avec de petits courants électriques. ECG = enregistre le coeur. EEG = enregistre le cerveau.</p>

          <h2 className="text-xl font-bold mt-5">⭐ À retenir</h2>
          <div className="bg-yellow-50 p-3 rounded-xl mt-2 text-sm">
            - Radio = Rayons X = Os<br/>
            - Écho = Ultrasons = Bébé<br/>
            - IRM = Magnétique = Cerveau<br/>
            - ECG = Coeur, EEG = Cerveau<br/>
            - Myope = mal de loin
          </div>
        </div>
      </div>

      <div className="px-4">
        <div className="bg-indigo-600 text-white p-5 rounded-3xl">
          <h2 className="text-xl font-bold">🧠 Quiz Biophysique</h2>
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
