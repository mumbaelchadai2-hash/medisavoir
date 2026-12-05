"use client";

import { useState } from "react";

const COURS = [
  {
    id: 1,
    image: "/osteologie.jpg",
    titre: { fr: "Vue d'ensemble du corps", en: "Overview of the Body" },
    explication: {
      fr: "Imagine ton corps comme une grande ville. Pour que la ville fonctionne, il faut 4 grands services qui travaillent ensemble : la digestion, la respiration, la circulation et le mouvement. Si un service s'arrête, toute la ville est en panne. C'est exactement comme ça dans ton corps : les 4 systèmes sont reliés et ils travaillent en équipe, tout le temps, même quand tu dors.",
      en: "Imagine your body like a big city. For the city to work, you need 4 big services working together: digestion, breathing, circulation and movement. If one service stops, the whole city stops. It is exactly the same in your body: the 4 systems are connected and work as a team, all the time, even when you sleep."
    },
    points: [
      { fr: "1. La digestion : C'est la cuisine de la ville. Elle prend la nourriture, la découpe en petits morceaux et la transforme en énergie. Sans elle, tu n'as pas de carburant pour bouger et réfléchir.", en: "1. Digestion: It is the kitchen of the city. It takes food, cuts it into small pieces and turns it into energy. Without it, you have no fuel to move and think." },
      { fr: "2. La respiration : C'est comme ouvrir les fenêtres pour faire entrer l'air frais. Tu inspires l'oxygène qui va dans le sang, et tu expires le dioxyde de carbone, le déchet. Tu fais ça environ 20 000 fois par jour sans y penser !", en: "2. Breathing: It is like opening windows to let fresh air in. You breathe in oxygen that goes into the blood, and you breathe out carbon dioxide, the waste. You do this about 20,000 times a day without thinking!" },
      { fr: "3. La circulation : C'est le réseau de routes et de camions de livraison. Le cœur est la pompe qui pousse le sang partout : jusqu'au bout de tes doigts, jusqu'à ton cerveau. Le sang livre l'oxygène et la nourriture à chaque cellule.", en: "3. Circulation: It is the network of roads and delivery trucks. The heart is the pump that pushes blood everywhere: to your fingertips, to your brain. Blood delivers oxygen and food to every cell." },
      { fr: "4. Le mouvement : Ce sont les bâtiments et les grues de la ville. Tes os sont la charpente qui te tient debout, tes muscles sont les moteurs qui te font bouger, et tes articulations sont les charnières qui te permettent de plier le bras, marcher, courir.", en: "4. Movement: These are the buildings and cranes of the city. Your bones are the frame that holds you up, your muscles are the engines that make you move, and your joints are the hinges that let you bend your arm, walk, run." }
    ],
    exemple: {
      fr: "Exemple de la vie : Quand tu cours pour attraper le bus, tu sens tout en même temps : tu respires plus vite, ton cœur bat plus vite, tes jambes bougent, et tu as besoin d'énergie. C'est les 4 systèmes qui travaillent ensemble.",
      en: "Real life example: When you run to catch the bus, you feel everything at once: you breathe faster, your heart beats faster, your legs move, and you need energy. That is the 4 systems working together."
    },
    aRetenir: {
      fr: "À retenir : Ton corps = 1 ville, 4 services qui travaillent en équipe. Digestion = cuisine, Respiration = air, Circulation = livraison, Mouvement = charpente.",
      en: "To remember: Your body = 1 city, 4 services working as a team. Digestion = kitchen, Breathing = air, Circulation = delivery, Movement = frame."
    }
  },
  {
    id: 2,
    image: "/planches/coeur.jpg",
    titre: { fr: "Appareil circulatoire", en: "Circulatory System" },
    explication: {
      fr: "Imagine le cœur comme une pompe à vélo. Quand tu appuies dessus, l'air part dans le pneu. Eh bien ton cœur fait pareil : à chaque fois qu'il se serre, il pousse le sang dans tout ton corps. Il bat environ 100 000 fois par jour ! Il ne se repose jamais. Le sang, c'est comme un petit camion de livraison : il apporte l'oxygène et la nourriture à chaque partie du corps, et il ramène les déchets.",
      en: "Imagine the heart like a bicycle pump. When you push it, air goes into the tyre. Your heart does the same: every time it squeezes, it pushes blood through your whole body. It beats about 100,000 times a day! It never rests. Blood is like a small delivery truck: it brings oxygen and food to every part of the body, and it takes waste away."
    },
    points: [
      { fr: "1. Le cœur a 4 pièces : 2 en haut qu'on appelle les oreillettes, et 2 en bas qu'on appelle les ventricules. C'est comme une maison avec 4 chambres. Le côté droit reçoit le sang sale, le côté gauche envoie le sang propre.", en: "1. The heart has 4 rooms: 2 on top called atria, and 2 at the bottom called ventricles. It is like a house with 4 rooms. The right side receives dirty blood, the left side sends clean blood." },
      { fr: "2. Les artères : Ce sont les grandes autoroutes qui partent du cœur vers le corps. Elles transportent le sang plein d'oxygène. Quand tu touches ton poignet, tu sens ton pouls : c'est le sang qui passe dans l'artère à chaque battement.", en: "2. Arteries: They are the big highways that go from the heart to the body. They carry blood full of oxygen. When you touch your wrist, you feel your pulse: it is blood passing in the artery with each beat." },
      { fr: "3. Les veines : Ce sont les petites routes qui ramènent le sang vers le cœur. Elles ramènent le sang qui a déjà donné son oxygène. C'est pour ça qu'elles paraissent bleues sous la peau.", en: "3. Veins: They are the small roads that bring blood back to the heart. They bring back blood that has already given its oxygen. That is why they look blue under the skin." },
      { fr: "4. Le sang : Il est rouge, il est chaud, et il est partout. Dans une goutte de sang, il y a des globules rouges qui transportent l'oxygène, des globules blancs qui te défendent contre les microbes, et des plaquettes qui bouchent les blessures.", en: "4. Blood: It is red, it is warm, and it is everywhere. In one drop of blood, there are red cells that carry oxygen, white cells that defend you against germs, and platelets that close wounds." }
    ],
    exemple: {
      fr: "Exemple de la vie : Quand tu te coupes le doigt en cuisinant, tu saignes. Après quelques minutes, le sang s'arrête et une petite croûte se forme. Ce sont les plaquettes qui ont fait leur travail : elles ont bouché le trou comme du ciment.",
      en: "Real life example: When you cut your finger while cooking, you bleed. After a few minutes, the blood stops and a small scab forms. Those are platelets doing their job: they closed the hole like cement."
    },
    aRetenir: {
      fr: "À retenir : Cœur = pompe à vélo. Artères = autoroutes qui partent du cœur. Veines = routes qui reviennent au cœur. Sang = camion de livraison.",
      en: "To remember: Heart = bicycle pump. Arteries = highways leaving the heart. Veins = roads coming back to the heart. Blood = delivery truck."
    }
  },
  {
    id: 3,
    image: "/planches/digestif.jpg",
    titre: { fr: "Appareil digestif", en: "Digestive System" },
    explication: {
      fr: "Imagine que tu manges une banane. Ton corps ne peut pas utiliser une banane entière. Il doit la démonter en tout petits morceaux, comme si tu démontais un Lego en petites briques, pour que les briques puissent passer dans le sang. C'est ça la digestion : un long voyage de 9 mètres à l'intérieur de toi, de la bouche jusqu'à la sortie, qui dure entre 24 et 72 heures.",
      en: "Imagine you eat a banana. Your body cannot use a whole banana. It has to take it apart into tiny pieces, like taking a Lego apart into small bricks, so the bricks can go into the blood. That is digestion: a long 9-metre journey inside you, from the mouth to the exit, lasting between 24 and 72 hours."
    },
    points: [
      { fr: "1. La bouche : C'est la porte d'entrée. Tes dents coupent comme des ciseaux, ta langue mélange, et ta salive commence déjà à ramollir la nourriture. C'est pour ça qu'il faut bien mâcher, sinon l'estomac doit travailler 2 fois plus.", en: "1. The mouth: It is the entrance door. Your teeth cut like scissors, your tongue mixes, and your saliva already starts to soften food. That is why you must chew well, otherwise the stomach has to work twice as hard." },
      { fr: "2. L'estomac : C'est comme une machine à laver. Il mélange la nourriture avec des sucs très acides qui tuent les microbes et dissolvent les morceaux. La nourriture y reste 2 à 4 heures et devient une sorte de soupe.", en: "2. The stomach: It is like a washing machine. It mixes food with very acidic juices that kill germs and dissolve pieces. Food stays there 2 to 4 hours and becomes a kind of soup." },
      { fr: "3. L'intestin grêle : C'est là que se passe le plus important. C'est un tube très long, de 6 mètres, replié sur lui-même. Ses parois absorbent les bonnes choses, les vitamines, le sucre, et les envoient dans le sang. Le reste continue son chemin.", en: "3. The small intestine: This is where the most important part happens. It is a very long tube, 6 metres, folded on itself. Its walls absorb the good things, vitamins, sugar, and send them into the blood. The rest continues on its way." },
      { fr: "4. Le gros intestin : C'est la fin du voyage. Il récupère l'eau pour ne pas la gaspiller, et il forme ce qui reste. C'est pour ça que quand tu ne bois pas assez d'eau, tu es constipé.", en: "4. The large intestine: It is the end of the journey. It takes back water so it is not wasted, and it forms what is left. That is why when you do not drink enough water, you get constipated." }
    ],
    exemple: {
      fr: "Exemple de la vie : Pourquoi tu as mal au ventre quand tu manges trop vite avant le sport ? Parce que ton corps doit choisir : envoyer le sang aux muscles pour courir, ou à l'estomac pour digérer. Il ne peut pas faire les 2 à 100%. Alors ton ventre te dit : attends un peu !",
      en: "Real life example: Why does your stomach hurt when you eat too fast before sport? Because your body must choose: send blood to muscles to run, or to the stomach to digest. It cannot do both at 100%. So your belly tells you: wait a bit!"
    },
    aRetenir: {
      fr: "À retenir : Digestion = démonter un Lego. Bouche = ciseaux, Estomac = machine à laver, Intestin grêle = absorption, Gros intestin = récupération de l'eau.",
      en: "To remember: Digestion = taking apart Lego. Mouth = scissors, Stomach = washing machine, Small intestine = absorption, Large intestine = water recovery."
    }
  },
  {
    id: 4,
    image: "/planches/locomoteur.jpg",
    titre: { fr: "Appareil locomoteur", en: "Locomotor System" },
    explication: {
      fr: "Imagine une marionnette. Toute seule, elle ne bouge pas. Il faut des fils pour la tirer. Ton corps, c'est pareil : tes os sont les bâtons rigides qui te tiennent debout, tes muscles sont les fils qui tirent, et tes articulations sont les nœuds qui permettent de plier. Sans os, tu serais comme une méduse, tout mou. Sans muscles, tu serais comme une statue, tu ne pourrais pas bouger.",
      en: "Imagine a puppet. On its own, it does not move. You need strings to pull it. Your body is the same: your bones are the rigid sticks that hold you up, your muscles are the strings that pull, and your joints are the knots that let you bend. Without bones, you would be like a jellyfish, all soft. Without muscles, you would be like a statue, you could not move."
    },
    points: [
      { fr: "1. Le squelette : Tu as 206 os à l'âge adulte. Quand tu es bébé, tu en as 300, mais certains se soudent en grandissant. Les os te protègent aussi : le crâne protège le cerveau comme un casque, les côtes protègent le cœur et les poumons comme une cage.", en: "1. The skeleton: You have 206 bones as an adult. When you are a baby, you have 300, but some join together as you grow. Bones also protect you: the skull protects the brain like a helmet, the ribs protect the heart and lungs like a cage." },
      { fr: "2. Les muscles : Tu as plus de 600 muscles ! Quand tu veux plier le bras, un muscle se raccourcit pour tirer, et l'autre muscle se détend. C'est un travail d'équipe : l'un tire, l'autre lâche. C'est pour ça que le bras peut se plier et se déplier.", en: "2. Muscles: You have more than 600 muscles! When you want to bend your arm, one muscle shortens to pull, and the other muscle relaxes. It is teamwork: one pulls, the other lets go. That is why the arm can bend and straighten." },
      { fr: "3. Les articulations : Ce sont les charnières. Le genou, le coude, l'épaule... Sans elles, tes os seraient soudés et tu ne pourrais pas marcher. A l'intérieur, il y a un petit liquide qui fait comme de l'huile dans une porte, pour que ça ne grince pas.", en: "3. Joints: They are the hinges. The knee, the elbow, the shoulder... Without them, your bones would be welded and you could not walk. Inside, there is a small liquid that works like oil in a door, so it does not squeak." },
      { fr: "4. Les tendons et les ligaments : Les tendons attachent le muscle à l'os, comme une corde. Les ligaments attachent os à os, comme un élastique qui tient les pièces ensemble. Quand tu te fais une entorse, c'est un ligament qui est trop tiré.", en: "4. Tendons and ligaments: Tendons attach muscle to bone, like a rope. Ligaments attach bone to bone, like an elastic that holds pieces together. When you sprain something, it is a ligament that was pulled too much." }
    ],
    exemple: {
      fr: "Exemple de la vie : Quand tu restes trop longtemps assis devant le téléphone, ton cou fait mal et ton dos est raide. C'est parce que tes muscles sont restés dans la même position trop longtemps, sans bouger. Dès que tu te lèves et que tu t'étires, tu sens que ça va mieux. Tes muscles avaient juste besoin de bouger.",
      en: "Real life example: When you stay too long sitting with your phone, your neck hurts and your back is stiff. It is because your muscles stayed in the same position too long, without moving. As soon as you stand up and stretch, you feel better. Your muscles just needed to move."
    },
    aRetenir: {
      fr: "À retenir : Locomoteur = marionnette. Os = bâtons rigides, Muscles = fils qui tirent, Articulations = nœuds qui plient, Tendons = cordes.",
      en: "To remember: Locomotor = puppet. Bones = rigid sticks, Muscles = strings that pull, Joints = knots that bend, Tendons = ropes."
    }
  }
];

export default function AnatomiePage() {
  const [lang, setLang] = useState("fr");

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: "0 auto", fontFamily: "sans-serif", lineHeight: 1.7 }}>
      <h1>{lang === "fr" ? "Anatomie" : "Anatomy"}</h1>
      <p style={{ color: "#555" }}>{lang === "fr" ? "Cours pour débutants - expliqué avec des mots simples" : "Beginner course - explained with simple words"}</p>

      <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
        <button onClick={() => setLang("fr")} style={{ padding: "8px 16px", borderRadius: 20, border: "1px solid #ddd", background: lang === "fr" ? "#111" : "#fff", color: lang === "fr" ? "#fff" : "#111" }}>Français</button>
        <button onClick={() => setLang("en")} style={{ padding: "8px 16px", borderRadius: 20, border: "1px solid #ddd", background: lang === "en" ? "#111" : "#fff", color: lang === "en" ? "#fff" : "#111" }}>English</button>
      </div>

      {COURS.map((c) => (
        <div key={c.id} style={{ border: "1px solid #ddd", borderRadius: 16, padding: 20, marginBottom: 24, background: "#fff" }}>
          <img src={c.image} alt={c.titre[lang]} style={{ width: "100%", borderRadius: 12, marginBottom: 12 }} />
          <h2 style={{ marginTop: 0 }}>{c.titre[lang]}</h2>
          <p>{c.explication[lang]}</p>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {c.points.map((p, i) => (
              <div key={i} style={{ background: "#f7f7f7", padding: 14, borderRadius: 10 }}>{p[lang]}</div>
            ))}
          </div>

          <div style={{ background: "#eef6ff", padding: 14, borderRadius: 10, marginTop: 16 }}>
            <strong>💡 {lang === "fr" ? "Exemple" : "Example"}</strong>
            <p style={{ margin: "6px 0 0 0" }}>{c.exemple[lang]}</p>
          </div>

          <div style={{ background: "#fff7e6", padding: 14, borderRadius: 10, marginTop: 12 }}>
            <strong>⭐ {lang === "fr" ? "À retenir" : "To remember"}</strong>
            <p style={{ margin: "6px 0 0 0" }}>{c.aRetenir[lang]}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
