
"use client";

import { useState } from "react";

const spaces = [
  {
    id: "corps",
    icon: "🫀",
    title: "Corps humain",
    description: "Découvrir le fonctionnement du corps humain.",
    topics: [
      {
        title: "Le cerveau",
        summary: "Comprendre le centre de commande du système nerveux.",
        content: "Le cerveau est un organe essentiel du système nerveux central. Il participe à la mémoire, au langage, aux émotions, aux mouvements et à de nombreuses fonctions de l'organisme."
      },
      {
        title: "Le cœur",
        summary: "Découvrir le fonctionnement de la circulation sanguine.",
        content: "Le cœur est un muscle qui propulse le sang dans les vaisseaux sanguins. Il contribue à apporter l'oxygène et les nutriments aux différents organes."
      },
      {
        title: "Le système digestif",
        summary: "Comprendre comment le corps transforme les aliments.",
        content: "Le système digestif comprend notamment la bouche, l'œsophage, l'estomac et les intestins. Il transforme les aliments et permet l'absorption des nutriments."
      }
    ]
  },
  {
    id: "maladies",
    icon: "🔬",
    title: "Maladies",
    description: "Comprendre les maladies et les connaissances médicales.",
    topics: [
      {
        title: "Le diabète",
        summary: "Comprendre les différents types de diabète.",
        content: "Le diabète est une maladie chronique caractérisée par un taux de glucose sanguin trop élevé. Il existe plusieurs formes, notamment le diabète de type 1 et le diabète de type 2. Le diagnostic et la prise en charge nécessitent un suivi médical."
      },
      {
        title: "Le paludisme",
        summary: "Comprendre cette maladie transmise par les moustiques.",
        content: "Le paludisme est une maladie provoquée par des parasites du genre Plasmodium, transmis à l'être humain par certaines piqûres de moustiques Anopheles infectés. La fièvre ou d'autres symptômes chez une personne exposée nécessitent une évaluation médicale rapide."
      },
      {
        title: "L'hypertension artérielle",
        summary: "Découvrir les mécanismes et les risques de l'hypertension.",
        content: "L'hypertension artérielle correspond à une pression du sang trop élevée dans les artères. Elle peut augmenter le risque de maladies cardiovasculaires. Sa détection et son suivi reposent notamment sur des mesures de la pression artérielle."
      }
    ]
  },
  {
    id: "prevention",
    icon: "🛡️",
    title: "Prévention",
    description: "Apprendre à protéger sa santé au quotidien.",
    topics: [
      {
        title: "La vaccination",
        summary: "Comprendre le rôle des vaccins.",
        content: "La vaccination prépare le système immunitaire à reconnaître certains agents infectieux. Les vaccins contribuent à prévenir des maladies et leurs complications. Les recommandations dépendent notamment de l'âge et du pays."
      },
      {
        title: "L'hygiène des mains",
        summary: "Comprendre l'importance du lavage des mains.",
        content: "L'hygiène des mains est une mesure importante pour réduire la transmission de nombreux agents infectieux. Le lavage à l'eau et au savon est particulièrement utile lorsque les mains sont visiblement sales."
      },
      {
        title: "Le dépistage",
        summary: "Découvrir l'utilité des examens de dépistage.",
        content: "Le dépistage recherche une maladie ou un facteur de risque chez des personnes qui ne présentent pas nécessairement de symptômes. Son intérêt dépend de la maladie, de l'âge et des recommandations médicales."
      }
    ]
  },
  {
    id: "nutrition",
    icon: "🥗",
    title: "Nutrition",
    description: "Mieux comprendre l'alimentation et les nutriments.",
    topics: [
      {
        title: "Les protéines",
        summary: "Découvrir le rôle des protéines dans l'organisme.",
        content: "Les protéines sont des nutriments nécessaires notamment à la construction et à la réparation des tissus. On les trouve dans les aliments d'origine animale et végétale."
      },
      {
        title: "Les vitamines",
        summary: "Comprendre les fonctions des vitamines.",
        content: "Les vitamines sont des micronutriments nécessaires au fonctionnement normal de l'organisme. Les besoins varient selon les vitamines et les situations individuelles."
      },
      {
        title: "L'hydratation",
        summary: "Comprendre pourquoi l'eau est indispensable.",
        content: "L'eau participe à de nombreuses fonctions de l'organisme, notamment la régulation de la température et le transport de substances. Les besoins varient selon les personnes, le climat et l'activité."
      }
    ]
  },
  {
    id: "naturelle",
    icon: "🌿",
    title: "Médecine naturelle",
    description: "Étudier les plantes, les usages traditionnels et les preuves scientifiques.",
    topics: [
      {
        title: "Les plantes médicinales",
        summary: "Découvrir les usages traditionnels des plantes.",
        content: "Certaines plantes sont utilisées traditionnellement pour différents usages. Leur efficacité doit être évaluée à partir de données scientifiques. Une origine naturelle ne garantit ni l'efficacité ni l'innocuité."
      },
      {
        title: "Les risques des plantes",
        summary: "Comprendre les interactions et les effets indésirables.",
        content: "Certaines plantes peuvent provoquer des effets indésirables ou interagir avec des médicaments. Il est important de demander conseil à un professionnel de santé avant leur utilisation, notamment pendant la grossesse ou en cas de traitement."
      },
      {
        title: "Tradition et recherche",
        summary: "Distinguer les pratiques traditionnelles des preuves scientifiques.",
        content: "Un usage traditionnel constitue une information historique et culturelle. Il ne suffit pas à démontrer qu'un produit soigne une maladie. Des études rigoureuses sont nécessaires pour évaluer son efficacité et ses risques."
      }
    ]
  },
  {
    id: "assistant",
    icon: "💬",
    title: "Assistant santé",
    description: "Un espace d'éducation et de compréhension médicale.",
    topics: [
      {
        title: "Comprendre une question de santé",
        summary: "Apprendre à rechercher une information médicale fiable.",
        content: "MediSavoir développera un assistant éducatif capable d'expliquer des notions médicales dans un langage accessible. Les réponses devront s'appuyer sur des sources fiables et ne remplaceront jamais une consultation."
      },
      {
        title: "Préparer une consultation",
        summary: "Apprendre à organiser ses questions pour un professionnel.",
        content: "Avant une consultation, il peut être utile de noter ses questions, les symptômes observés, leur durée et les médicaments utilisés. Le professionnel de santé pourra ainsi mieux comprendre la situation."
      }
    ]
  }
];

export default function Home() {
  const [active, setActive] = useState(null);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");

  const allTopics = spaces.flatMap(space =>
    space.topics.map(topic => ({
      ...topic,
      space: space.title,
      icon: space.icon,
      spaceId: space.id
    }))
  );

  const results = allTopics.filter(topic =>
    (topic.title + " " + topic.summary + " " + topic.space)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const buttonStyle = {
    border: "1px solid #dce8ed",
    borderRadius: 14,
    background: "white",
    padding: 18,
    color: "#102b46",
    textAlign: "left",
    cursor: "pointer",
    width: "100%"
  };

  const openTopic = topic => {
    setSelected(topic);
    setActive(null);
  };

  return (
    <main style={{
      minHeight: "100vh",
      background: "#f3f8fa",
      color: "#102b46",
      fontFamily: "Arial, sans-serif"
    }}>

      <header style={{
        background: "#102b46",
        color: "white",
        padding: "25px 18px",
        textAlign: "center"
      }}>
        <h1 style={{margin: 0, fontSize: 30}}>
          ✚ MediSavoir
        </h1>
        <p style={{color: "#55d6bd", fontWeight: "bold"}}>
          Comprendre sa santé. Préserver sa vie.
        </p>
        <small>L'éducation à la santé pour tous</small>
      </header>

      <div style={{
        maxWidth: 760,
        margin: "auto",
        padding: "25px 16px"
      }}>

        <button
          onClick={() => {
            setActive(null);
            setSelected(null);
            setSearch("");
          }}
          style={{
            border: 0,
            background: "transparent",
            color: "#147d80",
            fontWeight: "bold",
            padding: "10px 0"
          }}
        >
          ← Accueil MediSavoir
        </button>

        {selected ? (
          <article style={{
            background: "white",
            padding: 22,
            borderRadius: 16,
            marginTop: 15
          }}>
            <small style={{color: "#168b83"}}>
              {selected.space || "MediSavoir"}
            </small>
            <h2>{selected.icon} {selected.title}</h2>
            <p style={{color: "#526779", lineHeight: 1.7}}>
              {selected.summary}
            </p>
            <div style={{
              background: "#f0f7f8",
              padding: 17,
              borderRadius: 12,
              lineHeight: 1.8
            }}>
              {selected.content}
            </div>
            <p style={{fontSize: 13, color: "#64748b", lineHeight: 1.6}}>
              Cette fiche est une introduction éducative. Les contenus
              médicaux détaillés devront être documentés et validés
              par des professionnels de santé.
            </p>
            <button
              onClick={() => setSelected(null)}
              style={{
                background: "#102b46",
                color: "white",
                border: 0,
                borderRadius: 9,
                padding: "12px 18px"
              }}
            >
              Retour aux rubriques
            </button>
          </article>
        ) : active ? (
          <section>
            <h2>{active.icon} {active.title}</h2>
            <p>{active.description}</p>
            <h3>Explorer cette rubrique</h3>
            <div style={{
              display: "grid",
              gap: 12
            }}>
              {active.topics.map((topic, index) => (
                <button
                  key={index}
                  onClick={() => openTopic({
                    ...topic,
                    space: active.title,
                    icon: active.icon
                  })}
                  style={buttonStyle}
                >
                  <strong>{topic.title}</strong>
                  <p style={{
                    color: "#64748b",
                    marginBottom: 0,
                    lineHeight: 1.5
                  }}>
                    {topic.summary}
                  </p>
                  <span style={{color: "#168b83", fontSize: 13}}>
                    Consulter la fiche →
                  </span>
                </button>
              ))}
            </div>
          </section>
        ) : (
          <>
            <section style={{textAlign: "center", padding: "15px 0"}}>
              <h2>Bienvenue sur MediSavoir</h2>
              <p style={{lineHeight: 1.7}}>
                La connaissance médicale à la portée de tous.
                Explorez, apprenez et comprenez votre santé.
              </p>
            </section>

            <input
              type="search"
              placeholder="Rechercher un sujet de santé..."
              value={search}
              onChange={event => setSearch(event.target.value)}
              style={{
                width: "100%",
                padding: 15,
                border: "1px solid #d4e0e6",
                borderRadius: 12,
                fontSize: 16,
                margin: "12px 0 25px"
              }}
            />

            {search ? (
              <>
                <h3>Résultats de recherche</h3>
                {results.length ? (
                  <div style={{display: "grid", gap: 12}}>
                    {results.map((topic, index) => (
                      <button
                        key={index}
                        onClick={() => openTopic(topic)}
                        style={buttonStyle}
                      >
                        <strong>{topic.icon} {topic.title}</strong>
                        <p>{topic.space} — {topic.summary}</p>
                        <span style={{color: "#168b83"}}>
                          Consulter →
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p>Aucun sujet trouvé. Essayez un autre mot.</p>
                )}
              </>
            ) : (
              <>
                <h3>Explorer nos six espaces</h3>
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))",
                  gap: 13
                }}>
                  {spaces.map(space => (
                    <button
                      key={space.id}
                      onClick={() => setActive(space)}
                      style={{
                        ...buttonStyle,
                        minHeight: 145,
                        textAlign: "center"
                      }}
                    >
                      <span style={{fontSize: 30}}>
                        {space.icon}
                      </span>
                      <h3 style={{fontSize: 16}}>
                        {space.title}
                      </h3>
                      <small style={{color: "#64748b", lineHeight: 1.5}}>
                        {space.description}
                      </small>
                    </button>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>

      <footer style={{
        background: "#102b46",
        color: "white",
        textAlign: "center",
        padding: 25,
        lineHeight: 1.8
      }}>
        <strong>MediSavoir</strong>
        <p>Comprendre sa santé. Préserver sa vie.</p>
        <small>© 2026 MediSavoir</small>
        <p style={{fontSize: 12, color: "#b9d4dc"}}>
          Cette plateforme informe et éduque. Elle ne remplace
          pas une consultation médicale.
        </p>
      </footer>
    </main>
  );
}
