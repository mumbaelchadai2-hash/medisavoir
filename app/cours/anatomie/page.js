"use client";
import { useState, useEffect } from "react";

const PAGES = [
{ t: "Page 1 - Bienvenue", c: "Bienvenue dans le Livre Anatomie Tome 1. Ce tome contient 50 pages. Tu vas apprendre le squelette et les muscles en detail, page par page. Chaque page = une idee. Appuie sur Suivant." },
{ t: "Page 2 - Anatomie", c: "L anatomie est la science qui etudie la structure du corps humain. Elle repond a la question : de quoi le corps est-il fait et ou se trouve chaque chose ? C est la base de toute la medecine." },
{ t: "Page 3 - Les 3 niveaux", c: "Niveau 1 : la cellule. Niveau 2 : le tissu, un groupe de cellules. Il y a 4 tissus : epithelial, conjonctif, musculaire, nerveux. Niveau 3 : l organe, comme le coeur, le poumon, le foie." },
{ t: "Page 4 - Position anatomique", c: "On decrit toujours le corps debout, face vers nous, bras le long du corps, paumes vers l avant. Quand on dit droit ou gauche, c est le droit et le gauche du patient." },
{ t: "Page 5 - Les plans", c: "Plan sagittal : coupe droite-gauche. Plan frontal : coupe devant-derriere. Plan transversal : coupe horizontale, haut et bas. Les scanners utilisent ces plans." },
{ t: "Page 6 - Squelette", c: "Le squelette adulte a 206 os. Le bebe en a 300, certains se soudent. Roles : soutenir le corps, proteger les organes, fabriquer le sang dans la moelle osseuse." },
{ t: "Page 7 - Crane", c: "Le crane a 22 os. 8 os forment la boite cranienne qui protege le cerveau. 14 os forment la face. La mandibule est le seul os mobile de la tete." },
{ t: "Page 8 - Sutures", c: "Les os du crane sont relies par des sutures fixes. Chez le bebe, ce sont les fontanelles. Elles permettent au cerveau de grandir. Elles se ferment vers 2 ans." },
{ t: "Page 9 - Colonne", c: "La colonne a 33 vertebres : 7 cervicales, 12 thoraciques, 5 lombaires, 5 sacrees, 4 coccygiennes. Elle protege la moelle epiniere. Entre chaque vertebre, un disque amortit." },
{ t: "Page 10 - Cervicales", c: "Les 7 cervicales sont au cou. La 1ere Atlas porte la tete. La 2eme Axis permet de tourner la tete. C est la zone la plus fragile." },
{ t: "Page 11 - Lombaires", c: "Les 5 lombaires sont les plus grosses, elles portent tout le poids. C est ici que le mal de dos apparait : le lumbago. Pour bien porter, plie les genoux, dos droit." },
{ t: "Page 12 - Cage thoracique", c: "12 paires de cotes + le sternum. Elle protege le coeur et les poumons. Les 7 premieres sont vraies, les 3 suivantes fausses, les 2 dernieres flottantes." },
{ t: "Page 13 - Sternum", c: "Le sternum est au milieu de la poitrine. C est sur le sternum qu on fait le massage cardiaque : 100 fois par minute." },
{ t: "Page 14 - Epaule", c: "Epaule = clavicule + omoplate + humerus. La clavicule est l os le plus souvent casse chez l enfant. L epaule est la plus mobile mais aussi la plus instable." },
{ t: "Page 15 - Bras", c: "Bras = humerus. Avant-bras = radius cote pouce + ulna cote petit doigt. Fracture la plus frequente : fracture de Pouteau-Colles du radius." },
{ t: "Page 16 - Main", c: "La main a 27 os : 8 carpe, 5 metacarpiens, 14 phalanges. Chaque doigt a 3 phalanges sauf le pouce qui en a 2." },
{ t: "Page 17 - Bassin", c: "Bassin = 2 os coxaux + sacrum. Il protege vessie, intestin, organes genitaux. Chez la femme, il est plus large pour l accouchement." },
{ t: "Page 18 - Jambe", c: "Cuisse = femur, l os le plus long et le plus solide. Jambe = tibia + perone. Genou = plus grosse articulation. Rotule devant le genou." },
{ t: "Page 19 - Pied", c: "Pied = 26 os. Voute plantaire qui amortit. Calcanéum = os du talon. Entorse la plus frequente : cheville." },
{ t: "Page 20 - Articulations", c: "3 types : fixes comme le crane, semi-mobiles comme les vertebres, mobiles comme le genou. Arthrose = usure du cartilage. Arthrite = inflammation." },
{ t: "Page 21 - Cartilage", c: "Le cartilage est blanc, lisse, sans vaisseaux. Il recouvre les os dans les articulations. Il ne se repare presque pas. Quand il est use, c est l arthrose." },
{ t: "Page 22 - Ligaments", c: "Les ligaments relient un os a un autre os. Quand un ligament se dechire, c est une entorse. Rupture du ligament croise tres frequente chez les footballeurs." },
{ t: "Page 23 - Moelle osseuse", c: "La moelle rouge fabrique le sang : globules rouges, blancs, plaquettes. Elle fabrique 200 milliards de globules rouges par jour." },
{ t: "Page 24 - Croissance", c: "Les os grandissent grace au cartilage de croissance. Il se ferme a la puberte. Vitamine D essentielle. Manque = rachitisme chez l enfant." },
{ t: "Page 25 - Muscles", c: "Plus de 600 muscles. 40 pourcent du poids du corps. 3 fonctions : bouger, maintenir la posture, produire de la chaleur." },
{ t: "Page 26 - 3 types de muscles", c: "Type 1 : squelettique, tu le controles. Type 2 : lisse, dans l intestin, tu ne le controles pas. Type 3 : cardiaque, dans le coeur, il bat seul." },
{ t: "Page 27 - Comment ca bouge", c: "Un muscle ne peut que tirer. Il est attache a 2 os par un tendon. Quand il se contracte, il rapproche les 2 os. Les muscles travaillent par paires." },
{ t: "Page 28 - Tendons", c: "Le tendon relie le muscle a l os. Le plus connu : tendon d Achille. La tendinite est l inflammation du tendon, tres douloureuse." },
{ t: "Page 29 - Muscles tete", c: "Masseter = muscle le plus puissant, pour macher. Les muscles de la face permettent de sourire. Paralysie faciale = un cote du visage bloque." },
{ t: "Page 30 - Muscles cou", c: "Sterno-cleido-mastoidien permet de tourner la tete. Torticolis = contracture de ce muscle, cou bloque d un cote." },
{ t: "Page 31 - Muscles dos", c: "Trapeze du cou au milieu du dos. Grand dorsal = plus large. Mal de dos souvent du a des muscles trop faibles." },
{ t: "Page 32 - Muscles thorax", c: "Diaphragme = muscle principal de la respiration. Quand il se contracte, l air entre. Hoquet = contraction brusque du diaphragme." },
{ t: "Page 33 - Abdominaux", c: "Grand droit devant, obliques sur les cotes, transverse en profondeur. Un transverse faible donne mal de dos." },
{ t: "Page 34 - Epaule muscles", c: "Coiffe des rotateurs = 4 muscles qui stabilisent l epaule. Deltoide = forme ronde. Tendinite tres frequente apres 40 ans." },
{ t: "Page 35 - Bras muscles", c: "Biceps devant, il plie le coude. Triceps derriere, il tend le coude. Flexion = biceps. Pompe = triceps." },
{ t: "Page 36 - Avant-bras", c: "Flechisseurs ferment la main, extenseurs l ouvrent. C est pour ca qu on peut ecrire, taper, saisir." },
{ t: "Page 37 - Main muscles", c: "Le pouce permet l opposition, c est ce qui rend l homme unique. Sans pouce, on ne peut pas ecrire ni boutonner." },
{ t: "Page 38 - Bassin muscles", c: "Grand fessier = plus grand et plus puissant, pour monter les escaliers. Psoas relie colonne et cuisse." },
{ t: "Page 39 - Cuisse muscles", c: "Devant : quadriceps qui tend le genou. Derriere : ischio-jambiers qui plient, ils se dechirent souvent, c est le claquage." },
{ t: "Page 40 - Jambe muscles", c: "Mollet permet de se mettre sur la pointe des pieds. Crampe = contraction douloureuse du mollet. Etirement + eau." },
{ t: "Page 41 - Pied muscles", c: "Muscles du pied maintiennent la voute. Epine calcaneenne = douleur au talon le matin." },
{ t: "Page 42 - Coeur muscle", c: "Le muscle cardiaque ne se fatigue jamais. Il bat 100 000 fois par jour. Artere bouchee = infarctus." },
{ t: "Page 43 - Energie", c: "Le muscle a besoin d ATP, fabrique avec glucose et oxygene. Effort intense = acide lactique = courbatures." },
{ t: "Page 44 - Crampe", c: "Crampe = contraction brutale involontaire. Causes : deshydratation, manque de magnesium, effort. Traitement : etirer, boire, masser." },
{ t: "Page 45 - Claquage", c: "Claquage = dechirure d un muscle. Effort brusque sans echauffement. Traitement : glace, repos, pas de massage les premiers jours." },
{ t: "Page 46 - Atrophie", c: "Muscle non utilise = il fond, c est l atrophie. Apres un platre, il faut de la kine. Entrainement = hypertrophie." },
{ t: "Page 47 - Cas 1", c: "Karim, 25 ans, douleur brutale derriere la cuisse en sprintant. C est un claquage des ischio-jambiers. Glace, repos, consulter." },
{ t: "Page 48 - Cas 2", c: "Salma, 60 ans, tombe sur la main, poignet deforme. Fracture de Pouteau-Colles du radius. Immobiliser, glace, urgences, radio." },
{ t: "Page 49 - Revision", c: "Retiens : 206 os, 600 muscles. Crane 22 os, colonne 33 vertebres, cage 12 paires de cotes. Femur plus long. Biceps plie, Triceps tend." },
{ t: "Page 50 - Fin Tome 1", c: "Bravo ! Tu as fini les 50 pages du Tome 1. Tu connais le squelette et les muscles. Prochain tome : Coeur, Poumons et Sang." },
];

export default function Livre() {
  const [page, setPage] = useState(0);
  useEffect(() => { const s = localStorage.getItem("anatomie-t1"); if (s) setPage(parseInt(s)); }, []);
  useEffect(() => { localStorage.setItem("anatomie-t1", page.toString()); }, [page]);
  const p = PAGES[page];
  return (
    <div style={{ background: "#f8f9fa", minHeight: "100vh", padding: 16, fontFamily: "Arial" }}>
      <div style={{ maxWidth: 620, margin: "0 auto" }}>
        <a href="/cours" style={{ color: "#0d6efd", fontWeight: "bold", textDecoration: "none" }}>← Tous les livres</a>
        <div style={{ background: "white", borderRadius: 16, padding: 22, marginTop: 12, minHeight: 380 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#888" }}><span>Anatomie - Tome 1</span><span>Page {page + 1} / 50</span></div>
          <div style={{ background: "#eee", height: 6, borderRadius: 10, margin: "12px 0" }}><div style={{ width: `${((page + 1) / 50) * 100}%`, background: "#0d6efd", height: 6, borderRadius: 10 }}></div></div>
          <h2 style={{ fontSize: 22, fontWeight: 800 }}>{p.t}</h2>
          <p style={{ lineHeight: 1.8, fontSize: 16, marginTop: 12 }}>{p.c}</p>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
          <button disabled={page === 0} onClick={() => setPage(page - 1)} style={{ flex: 1, padding: 14, borderRadius: 12, border: "none", background: page === 0 ? "#ddd" : "#6c757d", color: "white", fontWeight: "bold" }}>← Precedent</button>
          {page < 49 ? <button onClick={() => setPage(page + 1)} style={{ flex: 1, padding: 14, borderRadius: 12, border: "none", background: "#0d6efd", color: "white", fontWeight: "bold" }}>Suivant →</button> : <a href="/cours" style={{ flex: 1, padding: 14, borderRadius: 12, background: "#198754", color: "white", fontWeight: "bold", textAlign: "center", textDecoration: "none" }}>Terminer ✓</a>}
        </div>
      </div>
    </div>
  );
}
