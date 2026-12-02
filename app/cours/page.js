"use client";
import Link from "next/link";

export default function Cours() {
  const modules = [
    { titre: "Anatomie", emoji: "🦴", desc: "Les os, muscles, organes", lien: "/cours/anatomie", couleur: "from-blue-500 to-cyan-400" },
    { titre: "Histologie", emoji: "🔬", desc: "La science des tissus", lien: "/cours/histologie", couleur: "from-purple-500 to-pink-500" },
    { titre: "Embryologie", emoji: "👶", desc: "De la fécondation à la naissance", lien: "/cours/embryologie", couleur: "from-teal-500 to-green-500" },
    { titre: "Biochimie", emoji: "🧪", desc: "La chimie de la vie", lien: "/cours/biochimie", couleur: "from-orange-500 to-yellow-500" },
    { titre: "Physiologie", emoji: "❤️", desc: "Comment le corps fonctionne", lien: "/cours/physiologie", couleur: "from-red-500 to-pink-500" },
    { titre: "Biophysique", emoji: "⚡", desc: "Physique du corps humain", lien: "/cours/biophysique", couleur: "from-indigo-500 to-blue-500" },
    { titre: "Biostat + Santé Publique", emoji: "📊", desc: "Les chiffres de la santé", lien: "/cours/biostatistiques", couleur: "from-green-500 to-emerald-500" },
    { titre: "Secourisme", emoji: "🚑", desc: "Sauver une vie", lien: "/cours/secourisme", couleur: "from-slate-700 to-red-500" },
  ];
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-b-3xl">
        <Link href="/" className="text-sm opacity-80">← Accueil</Link>
        <h1 className="text-3xl font-bold mt-2">📚 Cours Année 1</h1>
        <p className="mt-1 opacity-90">8 modules • Cours + Quiz</p>
      </div>
      <div className="p-4 grid gap-4">
        {modules.map((m, i) => (
          <Link key={i} href={m.lien} className={`bg-gradient-to-r ${m.couleur} text-white p-5 rounded-3xl shadow flex items-center gap-4`}>
            <span className="text-4xl">{m.emoji}</span>
            <div>
              <p className="font-bold text-lg">Module {i+1} : {m.titre}</p>
              <p className="text-sm opacity-90">{m.desc}</p>
              <p className="text-sm font-bold mt-1">Ouvrir →</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
