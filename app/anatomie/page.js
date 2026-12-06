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

      <div className="p-4">
        <h2 className="font-bold text-lg mb-1">Ostéologie</h2>
        <p className="text-sm text-gray-500 mb-4">Squelette humain - Vue antérieure - 206 os</p>

        <div className="bg-white rounded-2xl border overflow-hidden">
          <img src="/osteologie.jpg" alt="Ostéologie - Squelette humain" className="w-full" />
          <div className="p-4">
            <p className="font-bold text-sm">Ostéologie - Le Squelette</p>
            <p className="text-xs text-gray-500 mt-1">
              Squelette axial : 80 os - Squelette appendiculaire : 126 os.
              Le squelette assure le soutien, la protection et le mouvement.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border p-4 mt-4">
          <p className="font-bold text-sm mb-2">📋 Planches</p>
          <p className="text-xs text-gray-500">Bientôt disponible</p>
        </div>
      </div>
    </div>
  );
}
