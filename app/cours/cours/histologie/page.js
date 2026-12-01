"use client";
import Link from "next/link";

export default function Histologie() {
  const questions = [
    { q: "Quelle est l'unité de base du vivant ?", options: ["Le tissu", "La cellule", "L'organe"], bonne: 1 },
    { q: "Combien de types de tissus principaux ?", options: ["2", "4", "6"], bonne: 1 },
    { q: "Quel tissu recouvre la peau ?", options: ["Tissu nerveux", "Tissu épithélial", "Tissu musculaire"], bonne: 1 },
    { q: "Quel est le rôle des globules rouges ?", options: ["Défendre", "Transporter l'oxygène", "Coaguler"], bonne: 1 },
    { q: "Où se trouve l'ADN ?", options: ["Dans le cytoplasme", "Dans le noyau", "Dans la membrane"], bonne: 1 },
  ];
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-r from-purple-600 to-pink-500 text-white p-6 rounded-b-3xl">
        <Link href="/cours" className="text-sm opacity-80">← Retour aux cours</Link>
        <h1 className="text-3xl font-bold mt-2">🔬 Histologie</h1>
        <p className="mt-1 opacity-90">Année 1 • Module 2 • La science des tissus</p>
      </div>

      <div className="p-4">
        <div className="bg-white p-5 rounded-3xl shadow">
          <h2 className="text-xl font-bold">1. La Cellule</h2>
          <p className="text-gray-700 mt-1">La cellule est l'unité de base de la vie. Elle contient : Noyau (ADN), Cytoplasme, Membrane, Mitochondries (énergie), Ribosomes (fabrique protéines).</p>

          <h2 className="text-xl font-bold mt-5">2. Les 4 tissus</h2>
          <ul className="list-disc ml-5 text-gray-700 mt-1">
            <li><b>Épithélial :</b> Recouvre peau, organes. Protection.</li>
            <li><b>Conjonctif :</b> Soutien. Ex: os, cartilage, sang, graisse.</li>
            <li><b>Musculaire :</b> Mouvement. Squelettique, cardiaque, lisse.</li>
            <li><b>Nerveux :</b> Neurones + glie. Transmet les messages.</li>
          </ul>

          <h2 className="text-xl font-bold mt-5">3. Le Sang</h2>
          <p className="text-gray-700 mt-1">Globules rouges = transport O2. Globules blancs = défense. Plaquettes = coagulation. Plasma = liquide.</p>

          <h2 className="text-xl font-bold mt-5">⭐ À retenir</h2>
          <div className="bg-yellow-50 p-3 rounded-xl mt-2 text-sm">
            - 4 tissus : Épithélial, Conjonctif, Musculaire, Nerveux<br/>
            - Mitochondrie = centrale d'énergie<br/>
            - Neurone = cellule nerveuse, ne se divise presque pas
          </div>
        </div>
      </div>

      <div className="px-4">
        <div className="bg-purple-600 text-white p-5 rounded-3xl">
          <h2 className="text-xl font-bold">🧠 Quiz Histologie</h2>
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
