"use client";
import { useState } from "react";
import Link from "next/link";

export default function Cours() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="text-sm">←</Link>
          <div>
            <h1 className="text-xl font-bold">Mes cours</h1>
            <p className="text-xs opacity-80">Apprends à ton rythme</p>
          </div>
        </div>
      </div>

      <div className="p-4">
        <Link href="/cours/hematologie" className="block bg-white rounded-2xl p-4 shadow">
          <div className="text-3xl mb-2">🩸</div>
          <div className="font-bold text-sm">Hématologie</div>
          <div className="text-xs text-gray-500 mt-1">Sang, anémies, hémostase - 9 chapitres</div>
          <div className="text-xs text-blue-600 font-bold mt-2">Ouvrir →</div>
        </Link>
      </div>
    </div>
  );
}
