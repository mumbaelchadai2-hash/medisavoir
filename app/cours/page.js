"use client";
import { useState } from "react";
import Link from "next/link";

export default function CoursPage() {
  const questions = [
    { q: "Quelle est la position anatomique de référence ?", options: ["Couché sur le dos", "Debout, face en avant, paumes en avant", "Assis, bras croisés"], bonne: 1 },
    { q: "Combien d'os a un adulte ?", options: ["106", "206", "306"], bonne: 1 },
    { q: "Quel plan divise le corps en droite et gauche ?", options: ["Plan frontal", "Plan sagittal", "Plan transversal"], bonne: 1 },
    { q: "Quel tissu permet le mouvement ?", options: ["Tissu nerveux", "Tissu musculaire", "Tissu épithélial"], bonne: 1 },
    { q: "Où se trouve le coeur ?", options: ["Dans l'abdomen", "Dans le thorax, médiastin", "Dans le bassin"], bonne: 1 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-r from-blue-600 to-teal-500 text-white p-6 rounded-b-3xl">
        <Link href="/" className="text-sm opacity-80">← Retour à l'accueil</Link>
        <h1 className="text-3xl font-bold mt-2">🎓 Cours de Médecine</h1>
        <p className="mt-1 opacity-90">Bac 1 jusqu'à Doctorat • Contenu éducatif</p>
        <p className="text-xs mt-3 bg-white/20 p-2 rounded-lg">⚠️ Contenu éducatif, ne remplace pas l'avis d'un médecin.</p>
      </div>

      <div className="p-4">
        <h2 className="text-xl font-bold mb-3">📚 Choisis ton année</h2>
        <div className="grid grid-cols-2 gap-3">
          {["Année 1","Année 2","Année 3","Année 4","Année 5","Doctorat"].map((a, i) => (
            <div key={a} className={`p-4 rounded-2xl shadow ${i === 0 ? "bg-blue-600 text-white" : "bg-white"}`}>
              <p className="font-bold">{a}</p>
              <p className="text-xs opacity-80">{i === 0 ? "8 modules • Disponible" : "Bientôt disponible"}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4">
        <h2 className="text-xl font-bold mb-3">Année 1 - Modules</h2>
        <div className="space-y-3">
          {[
            ["1. Anatomie Générale","Plans, Os, Muscles, Coeur","✅"],
            ["2. Histologie","Cellule, Tissus","🔒"],
            ["3. Embryologie","Fécondation à la naissance","🔒"],
            ["4. Biochimie","Glucides, Lipides, Protéines","🔒"],
            ["5. Physiologie","Coeur, Sang, Rein","🔒"],
            ["6. Biophysique","Rayons, Optique","🔒"],
            ["7. Biostatistiques","Santé Publique","🔒"],
            ["8. Secourisme","Hygiène","🔒"],
          ].map(([titre, desc, etat]) => (
            <div key={titre} className="bg-white p-4 rounded-2xl shadow flex justify-between">
              <div><p className="font-bold">{titre}</p><p className="text-sm text-gray-500">{desc}</p></div>
              <span>{etat}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 mt-4">
        <div className="bg-white p-5 rounded-3xl shadow">
          <h2 className="text-2xl font-bold">🦴 Module 1 : Anatomie Générale</h2>
          <p className="text-gray-600 text-sm mt-1">Le cours complet, simplifié pour bien retenir.</p>

          <h3 className="font-bold mt-5 text-lg">1. Position anatomique</h3>
          <p className="text-gray-700 mt-1">Debout, face en avant, bras le long du corps, paumes vers l'avant, pieds en avant. C'est la référence pour toutes les descriptions.</p>

          <h3 className="font-bold mt-4 text-lg">2. Les 3 plans</h3>
          <ul className="list-disc ml-5 text-gray-700">
            <li><b>Sagittal :</b> divise en droite et gauche</li>
            <li><b>Frontal / Coronal :</b> divise en avant et arrière</li>
            <li><b>Transversal / Horizontal :</b> divise en haut et bas</li>
          </ul>

          <h3 className="font-bold mt-4 text-lg">3. Le squelette : 206 os</h3>
          <ul className="list-disc ml-5 text-gray-700">
            <li><b>Squelette axial :</b> Crâne, colonne vertébrale, côtes, sternum</li>
            <li><b>Squelette appendiculaire :</b> Bras, jambes, ceintures</li>
            <li><b>Fonctions :</b> Soutien, protection, mouvement, fabrique du sang</li>
          </ul>

          <h3 className="font-bold mt-4 text-lg">4. Les muscles</h3>
          <p className="text-gray-700 mt-1">3 types : Squelettique (volontaire), Cardiaque (coeur), Lisse (organes). Le muscle s'attache par des tendons.</p>

          <h3 className="font-bold mt-4 text-lg">5. Le Coeur</h3>
          <p className="text-gray-700 mt-1">Situé dans le thorax, dans le médiastin, entre les 2 poumons. 4 cavités : 2 oreillettes + 2 ventricules. Il pompe environ 5 litres de sang par minute.</p>

          <h3 className="font-bold mt-4 text-lg">6. À retenir pour l'examen ⭐</h3>
          <div className="bg-yellow-50 p-3 rounded-xl mt-2 text-sm">
            - Adulte = 206 os, Bébé = 300 os<br/>
            - Le plus long os = Fémur<br/>
            - Le plus petit os = Étrier (oreille)<br/>
            - Le plus gros muscle = Grand fessier
          </div>
        </div>
      </div>

      <div className="px-4">
        <div className="bg-blue-600 text-white p-5 rounded-3xl">
          <h2 className="text-xl font-bold">🧠 Quiz - Teste-toi</h2>
          <p className="text-sm opacity-80">5 questions pour valider le module.</p>
          <div className="mt-4 space-y-3">
            {questions.map((qq, idx) => (
              <div key={idx} className="bg-white text-black p-3 rounded-xl">
                <p className="font-bold text-sm">{idx + 1}. {qq.q}</p>
                {qq.options.map((op, oi) => (
                  <button key={oi} onClick={() => alert(oi === qq.bonne ? "✅ Bravo !" : "❌ Pas ça, réessaie")}
                    className="block w-full text-left mt-2 bg-gray-100 p-2 rounded-lg text-sm">{op}</button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-gray-400 mt-6">MediSavoir • Apprendre la médecine partout</p>
    </div>
  );
}
