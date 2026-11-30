
"use client";

import { useMemo, useState } from "react";

const categories = [
  { id: "corps", name: "Corps humain", icon: "🫀", desc: "Comprendre l'anatomie et le fonctionnement du corps." },
  { id: "maladies", name: "Maladies", icon: "🩺", desc: "Explorer les maladies et leurs caractéristiques." },
  { id: "prevention", name: "Prévention", icon: "🛡️", desc: "Préserver sa santé et réduire les risques." },
  { id: "nutrition", name: "Nutrition", icon: "🥗", desc: "Comprendre les aliments et les besoins nutritionnels." },
  { id: "naturelle", name: "Médecine naturelle", icon: "🌿", desc: "Étudier les plantes, leurs usages et leurs risques." },
  { id: "assistant", name: "Assistant santé", icon: "💬", desc: "Obtenir des explications éducatives sur la santé." }
];

const articles = [
  {
    id: 1, category: "maladies", title: "Cancer", type: "Maladie",
    summary: "Ensemble de maladies caractérisées par la multiplication incontrôlée de cellules anormales.",
    sections: [
      ["Définition", "Le cancer désigne un ensemble de maladies dans lesquelles certaines cellules se multiplient de manière incontrôlée. Elles peuvent envahir les tissus voisins et, dans certains cas, se propager à distance par le sang ou le système lymphatique."],
      ["Mécanismes biologiques", "Le développement d'un cancer implique des modifications du matériel génétique et des mécanismes qui régulent la croissance, la réparation et la mort des cellules. Ces modifications peuvent toucher plusieurs gènes et s'accumuler au cours du temps."],
      ["Types", "Il existe de nombreux cancers. Les grandes familles comprennent les carcinomes, les sarcomes, les leucémies, les lymphomes et les myélomes. Chaque famille comporte plusieurs formes distinctes."],
      ["Facteurs de risque", "Le tabac, certains agents infectieux, l'alcool, les rayonnements ultraviolets, certaines expositions professionnelles, l'âge et des prédispositions génétiques peuvent augmenter le risque. Les facteurs varient selon le cancer."],
      ["Manifestations", "Les signes dépendent de l'organe concerné. Une masse inhabituelle, un saignement inexpliqué, une perte de poids involontaire, une fatigue persistante ou une modification durable des habitudes corporelles peuvent nécessiter une évaluation médicale. Ces signes ne signifient pas nécessairement un cancer."],
      ["Diagnostic", "L'évaluation peut associer examen clinique, imagerie, analyses biologiques et prélèvement de tissu. L'analyse anatomopathologique joue souvent un rôle essentiel pour identifier la nature de la tumeur."],
      ["Traitements", "Selon le type et le stade, les traitements peuvent comprendre chirurgie, radiothérapie, chimiothérapie, hormonothérapie, thérapies ciblées et immunothérapie. Le choix relève d'une équipe médicale spécialisée."],
      ["Prévention", "La réduction du tabagisme, la vaccination contre certains virus, la protection solaire, la limitation de l'alcool et la participation aux dépistages recommandés peuvent réduire certains risques."],
      ["Important", "Il n'existe pas un traitement unique pour tous les cancers. Aucune plante ou préparation naturelle ne doit être présentée comme un remède contre le cancer."]
    ],
    sources: "Organisation mondiale de la Santé (OMS) ; National Cancer Institute (NCI)."
  },
  {
    id: 2, category: "maladies", title: "Paludisme", type: "Maladie infectieuse",
    summary: "Maladie parasitaire transmise principalement par la piqûre de moustiques Anopheles infectés.",
    sections: [
      ["Définition", "Le paludisme est une maladie provoquée par des parasites du genre Plasmodium. Il constitue un problème majeur de santé publique dans de nombreuses régions tropicales."],
      ["Transmission", "La transmission se produit principalement lorsqu'un moustique Anopheles femelle infecté pique une personne. Le paludisme ne se transmet généralement pas par les contacts ordinaires entre personnes."],
      ["Symptômes", "La fièvre, les frissons, les maux de tête, les douleurs musculaires, la fatigue, les nausées et les vomissements sont fréquents. Les manifestations peuvent apparaître après une période d'incubation variable."],
      ["Diagnostic", "La confirmation repose notamment sur la recherche du parasite dans le sang par microscopie ou par test de diagnostic rapide."],
      ["Complications", "Le paludisme grave peut provoquer une atteinte cérébrale, une anémie sévère, une insuffisance rénale, des difficultés respiratoires et d'autres complications potentiellement mortelles."],
      ["Traitement", "Le traitement dépend de l'espèce de parasite, de la gravité, de la région et des recommandations sanitaires. Les combinaisons thérapeutiques à base d'artémisinine sont utilisées pour de nombreuses formes de paludisme à P. falciparum."],
      ["Prévention", "Les moustiquaires imprégnées, les mesures de lutte antivectorielle, les répulsifs adaptés, la prévention du paludisme chez les voyageurs et la vaccination dans les contextes où elle est recommandée contribuent à la protection."]
    ],
    sources: "Organisation mondiale de la Santé (OMS)."
  },
  {
    id: 3, category: "maladies", title: "Diabète", type: "Maladie métabolique",
    summary: "Groupe de maladies caractérisées par une élévation durable du glucose dans le sang.",
    sections: [
      ["Définition", "Le diabète est une maladie chronique liée à une production insuffisante d'insuline, à une mauvaise utilisation de cette hormone par l'organisme, ou aux deux."],
      ["Principaux types", "Le diabète de type 1 implique généralement une destruction auto-immune des cellules qui produisent l'insuline. Le type 2 associe notamment résistance à l'insuline et insuffisance progressive de sa production. Il existe aussi le diabète gestationnel et d'autres formes spécifiques."],
      ["Manifestations", "Soif excessive, urines fréquentes, fatigue, vision trouble et perte de poids inexpliquée peuvent apparaître. Certaines personnes présentent peu de symptômes."],
      ["Diagnostic", "Le diagnostic repose sur des examens sanguins tels que la glycémie et l'hémoglobine glyquée, selon des critères médicaux établis."],
      ["Complications", "Un diabète insuffisamment contrôlé peut endommager les yeux, les reins, les nerfs, le cœur et les vaisseaux sanguins."],
      ["Prise en charge", "Elle peut associer alimentation adaptée, activité physique, suivi médical, médicaments et insuline selon le type de diabète et la situation de la personne."],
      ["Prévention", "Certaines habitudes de vie peuvent réduire le risque de diabète de type 2. Le diabète de type 1 ne dispose pas actuellement d'une méthode de prévention générale établie."]
    ],
    sources: "Organisation mondiale de la Santé (OMS) ; International Diabetes Federation."
  },
  {
    id: 4, category: "corps", title: "Le cœur", type: "Organe",
    summary: "Organe musculaire qui assure la circulation du sang dans l'organisme.",
    sections: [
      ["Anatomie", "Le cœur comporte quatre cavités : deux oreillettes et deux ventricules. Des valves orientent le sang dans le bon sens."],
      ["Fonction", "Le côté droit envoie le sang vers les poumons pour les échanges gazeux. Le côté gauche propulse le sang oxygéné vers les organes."],
      ["Activité électrique", "Un système spécialisé produit et conduit les impulsions électriques qui coordonnent les contractions cardiaques."],
      ["Santé cardiovasculaire", "L'hypertension, le tabagisme, le diabète et certains troubles lipidiques peuvent augmenter le risque de maladie cardiovasculaire."]
    ],
    sources: "Manuels de physiologie humaine ; Organisation mondiale de la Santé."
  },
  {
    id: 5, category: "prevention", title: "La vaccination", type: "Prévention",
    summary: "Méthode de prévention qui entraîne le système immunitaire à reconnaître certains agents infectieux.",
    sections: [
      ["Principe", "Les vaccins exposent le système immunitaire à un antigène ou à une instruction permettant de le produire, afin de préparer une réponse immunitaire."],
      ["Protection", "La vaccination réduit le risque de certaines infections et de leurs complications. La protection varie selon le vaccin et la maladie."],
      ["Sécurité", "Les vaccins font l'objet d'évaluations et d'une surveillance de leur sécurité. Des réactions temporaires peuvent survenir."]
    ],
    sources: "Organisation mondiale de la Santé (OMS)."
  },
  {
    id: 6, category: "nutrition", title: "Les protéines", type: "Nutrition",
    summary: "Nutriments indispensables à la construction et au renouvellement des tissus et à de nombreuses fonctions biologiques.",
    sections: [
      ["Composition", "Les protéines sont constituées de chaînes d'acides aminés. Certains acides aminés doivent être apportés par l'alimentation."],
      ["Fonctions", "Elles participent à la structure des tissus, aux enzymes, aux hormones, au transport de substances et à la défense immunitaire."],
      ["Sources alimentaires", "On trouve des protéines dans les œufs, les produits laitiers, les poissons, les viandes, les légumineuses, les noix et certaines céréales."]
    ],
    sources: "Organisation mondiale de la Santé ; références de nutrition humaine."
  },
  {
    id: 7, category: "naturelle", title: "Le gingembre", type: "Plante",
    summary: "Plante utilisée dans l'alimentation et dans différentes traditions médicinales.",
    sections: [
      ["Présentation", "Le gingembre, Zingiber officinale, est une plante dont le rhizome est utilisé comme aliment, épice et préparation traditionnelle."],
      ["Recherche scientifique", "Des recherches ont étudié certains effets du gingembre, notamment sur les nausées. Le niveau de preuve et les résultats dépendent de l'indication et de la préparation."],
      ["Précautions", "Le gingembre peut provoquer des troubles digestifs chez certaines personnes et peut présenter des interactions avec certains médicaments. Demander conseil à un professionnel de santé en cas de traitement ou de maladie."]
    ],
    sources: "Publications scientifiques sur Zingiber officinale ; National Center for Complementary and Integrative Health."
  }
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("accueil");
  const [search, setSearch] = useState("");
  const [selectedArticle, setSelectedArticle] = useState(null);

  const results = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter(a =>
      (!q || (a.title + " " + a.summary + " " + a.type + " " +
      a.sections.map(s => s.join(" ")).join(" ")).toLowerCase().includes(q)) &&
      (activeCategory === "accueil" || a.category === activeCategory)
    );
  }, [search, activeCategory]);

  const currentCategory = categories.find(c => c.id === activeCategory);

  return (
    <main style={{ minHeight: "100vh", background: "#f3f7fa", color: "#122c45", fontFamily: "Arial, sans-serif" }}>
      <header style={{ background: "#102b46", color: "white", padding: "25px 18px 30px" }}>
        <div style={{ maxWidth: 1050, margin: "auto" }}>
          <div style={{ color: "#58d6bd", fontWeight: "bold", letterSpacing: 2, fontSize: 12 }}>ENCYCLOPÉDIE INTERNATIONALE DE LA SANTÉ</div>
          <h1 style={{ fontSize: 34, margin: "12px 0 5px" }}>MediSavoir</h1>
          <p style={{ color: "#d9e7ef", margin: "0 0 20px", fontSize: 15 }}>Comprendre sa santé. Préserver sa vie.</p>
          <p style={{ lineHeight: 1.6, maxWidth: 650, color: "#e6eff5" }}>
            Une bibliothèque de connaissances pour comprendre le corps humain,
            découvrir les maladies et apprendre à préserver sa santé.
          </p>
          <div style={{ background: "white", borderRadius: 12, padding: 5, display: "flex", marginTop: 22 }}>
            <input
              value={search}
              onChange={e => { setSearch(e.target.value); setSelectedArticle(null); }}
              placeholder="Rechercher une maladie, un organe, un sujet..."
              style={{ flex: 1, minWidth: 0, border: 0, outline: 0, padding: 12, fontSize: 14, color: "#122c45" }}
            />
            <button onClick={() => setActiveCategory("accueil")} style={{ background: "#13a98d", color: "white", border: 0, borderRadius: 9, padding: "0 15px", fontWeight: "bold" }}>Chercher</button>
          </div>
        </div>
      </header>

      <div style={{ maxWidth: 1050, margin: "auto", padding: "22px 16px" }}>
        <section>
          <h2 style={{ fontSize: 21 }}>Explorer les rubriques</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(145px,1fr))", gap: 10 }}>
            {categories.map(c => (
              <button key={c.id} onClick={() => { setActiveCategory(c.id); setSelectedArticle(null); }}
                style={{ textAlign: "left", background: activeCategory === c.id ? "#d8f3ed" : "white", border: activeCategory === c.id ? "2px solid #13a98d" : "1px solid #dce6ec", borderRadius: 13, padding: 14, color: "#122c45" }}>
                <div style={{ fontSize: 25 }}>{c.icon}</div>
                <strong style={{ display: "block", margin: "8px 0 5px" }}>{c.name}</strong>
                <span style={{ fontSize: 12, lineHeight: 1.4, color: "#52697b" }}>{c.desc}</span>
              </button>
            ))}
          </div>
        </section>

        <section style={{ marginTop: 30 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <div>
              <h2 style={{ fontSize: 21, marginBottom: 5 }}>{selectedArticle ? selectedArticle.title : currentCategory ? currentCategory.name : search ? "Résultats de recherche" : "Bibliothèque de connaissances"}</h2>
              <p style={{ color: "#627789", fontSize: 13, marginTop: 0 }}>{selectedArticle ? selectedArticle.type : results.length + " contenu(s) disponible(s) dans ce premier catalogue"}</p>
            </div>
            {selectedArticle && <button onClick={() => setSelectedArticle(null)} style={{ border: 0, background: "#dce9ef", borderRadius: 8, padding: "10px 14px", color: "#122c45" }}>← Retour</button>}
          </div>

          {selectedArticle ? (
            <article style={{ background: "white", borderRadius: 14, padding: 20, border: "1px solid #dce6ec" }}>
              <p style={{ color: "#52697b", lineHeight: 1.7 }}>{selectedArticle.summary}</p>
              {selectedArticle.sections.map((s, i) => (
                <section key={i} style={{ borderTop: "1px solid #e6edf1", paddingTop: 13, marginTop: 13 }}>
                  <h3 style={{ color: "#087d70", fontSize: 17 }}>{s[0]}</h3>
                  <p style={{ lineHeight: 1.8, fontSize: 15 }}>{s[1]}</p>
                </section>
              ))}
              <div style={{ background: "#eef5f7", borderRadius: 10, padding: 13, marginTop: 20, fontSize: 13, lineHeight: 1.6 }}>
                <strong>Références indicatives</strong><br />{selectedArticle.sources}
              </div>
            </article>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 13 }}>
              {results.map(a => (
                <button key={a.id} onClick={() => setSelectedArticle(a)} style={{ textAlign: "left", background: "white", border: "1px solid #dce6ec", borderRadius: 13, padding: 17, color: "#122c45" }}>
                  <span style={{ color: "#078a79", fontSize: 11, fontWeight: "bold", textTransform: "uppercase" }}>{a.type}</span>
                  <h3 style={{ margin: "9px 0", fontSize: 18 }}>{a.title}</h3>
                  <p style={{ fontSize: 13, lineHeight: 1.6, color: "#52697b" }}>{a.summary}</p>
                  <span style={{ color: "#078a79", fontWeight: "bold", fontSize: 13 }}>Consulter la fiche →</span>
                </button>
              ))}
              {results.length === 0 && <p style={{ background: "white", padding: 18, borderRadius: 12, lineHeight: 1.6 }}>Aucun contenu correspondant dans le catalogue actuel. La maladie ou le sujet peut exister même s'il n'a pas encore été ajouté à la bibliothèque MediSavoir.</p>}
            </div>
          )}
        </section>

        <section style={{ marginTop: 28, background: "#e3f3ef", padding: 18, borderRadius: 13 }}>
          <strong>Une plateforme en développement continu</strong>
          <p style={{ fontSize: 13, lineHeight: 1.7, marginBottom: 0 }}>
            Ce catalogue est une première base de démonstration, et non une encyclopédie exhaustive.
            Les contenus médicaux doivent être enrichis, vérifiés et validés par des professionnels de santé.
          </p>
        </section>
      </div>

      <footer style={{ background: "#102b46", color: "#dce8ef", padding: 22, textAlign: "center", fontSize: 12, lineHeight: 1.7 }}>
        <strong style={{ color: "white" }}>MediSavoir</strong><br />
        Comprendre sa santé. Préserver sa vie.<br />
        Informations éducatives — ne remplacent pas une consultation médicale.
      </footer>
    </main>
  );
}
