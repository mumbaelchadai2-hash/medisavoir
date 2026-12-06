"use client";
import Link from "next/link";

export default function Anatomie() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-teal-600 text-white p-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="text-sm">←</Link>
          <div>
            <h1 className="text-xl font-bold">Anatomie</h1>
            <p className="text-xs opacity-80">Schémas & Planches</p>
          </div>
        </div>
      </div>

      <div className="p-6 text-center">
        <div className="text-5xl mb-4">🦴</div>
        <h2 className="font-bold text-lg mb-2">Schémas & Planches</h2>
        <p className="text-gray-500 text-sm mb-6">On ajoutera ici uniquement des schémas et planches d'anatomie.</p>

        <div className="grid grid-cols-2 gap-3 text-left">
          <div className="bg-white p-4 rounded-xl border">
            <div className="text-2xl mb-2">🫀</div>
            <p className="font-bold text-sm">Schémas</p>
            <p className="text-xs text-gray-500">Bientôt disponible</p>
          </div>
          <div className="bg-white p-4 rounded-xl border">
            <div className="text-2xl mb-2">📋</div>
            <p className="font-bold text-sm">Planches</p>
            <p className="text-xs text-gray-500">Bientôt disponible</p>
          </div>
        </div>
      </div>
    </div>
  );
}
