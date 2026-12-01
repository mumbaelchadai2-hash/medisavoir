"use client";
import Link from "next/link";

export default function Embryologie() {
  const questions = [
    { q: "La fécondation a lieu où ?", options: ["Dans l'utérus", "Dans la trompe de Fallope", "Dans l'ovaire"], bonne: 1 },
    { q: "Combien de semaines dure la période embryonnaire ?", options: ["4 semaines", "8 semaines", "40 semaines"], bonne: 1 },
    { q: "Quel organe nourrit le bébé ?", options: ["Le cordon", "Le placenta", "L'utérus"], bonne: 1 },
    { q: "À partir de quand on parle de foetus ?", options: ["Semaine 3", "Semaine 9", "Semaine 20"], bonne: 1 },
    { q: "Combien de feuillets embryonnaires ?", options: ["2", "3", "4"], bonne: 1 },
  ];
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-r from-teal-600 to-green-500 text-white p-6 rounded-b-3xl">
        <Link href="/cours" className="text-sm opacity-80">← Retour aux cours</Link>
        <h1 className="text-3xl font-bold mt-2">👶 Embryologie</h1>
        <p className="mt-1 opacity-90">Année 1 • Module 3 • De la fécondation à la naissance</p>
      </div>

      <div className="p-4">
        <div className="bg-white p-5 rounded-3xl shadow">
          <h2 className="text-xl font-bold">1. Fécondation</h2>
          <p className="text-gray-700 mt-1">Un spermatozoïde + un ovule = zygote. Ça se passe dans la trompe de Fallope, puis le zygote descend vers l'utérus.</p>

          <h2 className="text-xl font-bold mt-5">2. Les 8 premières semaines</h2>
          <ul className="list-disc ml-5 text-gray-700 mt-1">
            <li><b>Semaine 1-2 :</b> Division, implantation</li>
            <li><b>Semaine 3 :</b> 3 feuillets : Ectoderme, Mésoderme, Endoderme</li>
            <li><b>Semaine 4-8 :</b> Tous les organes se forment. C'est la période la plus sensible.</li>
          </ul>

          <h2 className="text-xl font-bold mt-5">3. Le Placenta</h2>
          <p className="text-gray-700 mt-1">Il nourrit le bébé, lui donne l'oxygène, et élimine les déchets. Relié par le cordon ombilical.</p>

          <h2 className="text-xl font-bold mt-5">4. Foetus</h2>
          <p className="text-gray-700 mt-1">À partir de la semaine 9, on parle de foetus. Il grandit et mûrit jusqu'à la naissance (environ 40 semaines).</p>

          <h2 className="text-xl font-bold mt-5">⭐ À retenir</h2>
          <div className="bg-yellow-50 p-3 rounded-xl mt-2 text-sm">
            - Fécondation = Trompe de Fallope<br/>
            - 3 feuillets : Ecto, Méso, Endo<br/>
            - Embryon = 0 à 8 semaines, Foetus = 9 à 40 semaines<br/>
            - Placenta = nutrition + oxygène
          </div>
        </div>
      </div>

      <div className="px-4">
        <div className="bg-teal-600 text-white p-5 rounded-3xl">
          <h2 className="text-xl font-bold">🧠 Quiz Embryologie</h2>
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
