"use client";
import Link from "next/link";

export default function Bibliotheque() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-teal-600 text-white p-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="text-sm">←</Link>
          <div>
            <h1 className="text-xl font-bold">Bibliothèque Médicale</h1>
            <p className="text-xs opacity-80">Bientôt disponible</p>
          </div>
        </div>
      </div>

      <div className="p-6 text-center">
        <div className="text-5xl mb-4">📚</div>
        <h2 className="font-bold text-lg mb-2">Bibliothèque vide pour l'instant</h2>
        <p className="text-gray-500 text-sm">On ajoutera les maladies une par une, avec du vrai contenu vérifié.</p>
      </div>
    </div>
  );
}
