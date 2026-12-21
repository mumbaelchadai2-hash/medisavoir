"use client";
import Link from "next/link";

export default function Infectiologie() {
  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto", fontFamily: "sans-serif", lineHeight: "1.8" }}>
      <Link href="/" style={{ color: "#7c3aed", fontWeight: "bold", textDecoration: "none" }}>← Retour à l'accueil</Link>
      <h1>🦠 Infectiologie - Cours Complet</h1>
      <p style={{ color: "#555" }}>Tous les modules dans une seule page. Tu descends pour lire la suite, comme un livre.</p>

      <div style={{ background: "#f5f3ff", padding: "20px", borderRadius: "12px", marginTop: "20px" }}>
        <h1>Module 1 : Introduction Générale aux Maladies Infectieuses - Cours Complet</h1>

        <h2>1. Définition</h2>
        <p>Une maladie infectieuse est une maladie provoquée par un micro-organisme qui pénètre dans le corps, s'y multiplie et provoque des troubles. Ces micro-organismes sont appelés agents pathogènes. Il ne faut pas confondre infection et colonisation : on peut porter un microbe sans être malade, c'est la colonisation. On parle d'infection quand le microbe provoque des symptômes. Et on parle de maladie infectieuse contagieuse quand elle peut se transmettre d'une personne à l'autre.</p>

        <h2>2. Les 4 Types de Microbes</h2>
        <p><b>2.1 Les bactéries :</b> Ce sont des organismes unicellulaires visibles au microscope. Elles peuvent vivre seules. Exemples : staphylocoque, streptocoque, E. coli, bacille de Koch (tuberculose). Certaines sont utiles, comme celles de l'intestin. D'autres provoquent des infections. Elles se traitent par antibiotiques.<br /><b>2.2 Les virus :</b> Beaucoup plus petits que les bactéries, ils ne peuvent pas vivre seuls, ils doivent entrer dans une cellule pour se multiplier. Exemples : grippe, VIH, hépatite, rougeole, COVID. Les antibiotiques ne marchent PAS sur les virus. Ils se traitent par antiviraux ou par prévention (vaccination).<br /><b>2.3 Les champignons :</b> Exemples : Candida (mycose buccale, vaginale), dermatophytes (teigne, pied d'athlète). Ils se traitent par antifongiques.<br /><b>2.4 Les parasites :</b> Organismes plus complexes. Exemples : Plasmodium (paludisme, transmis par le moustique), amibes, vers intestinaux. Ils se traitent par antiparasitaires.</p>

        <h2>3. Comment On Attrape Une Infection ? Les Modes de Transmission</h2>
        <p><b>Transmission respiratoire :</b> Par les gouttelettes quand on tousse, éternue, parle. Exemple : grippe, tuberculose, COVID, rougeole. C'est la transmission la plus rapide.<br /><b>Transmission par contact :</b> Contact direct peau à peau, ou indirect par les objets, les mains sales. Exemple : gale, herpès, infections de la peau.<br /><b>Transmission féco-orale :</b> Par l'eau ou les aliments souillés par des selles. Exemple : choléra, fièvre typhoïde, hépatite A, amibiase. C'est pour cela que le lavage des mains et l'eau propre sont vitaux.<br /><b>Transmission par les vecteurs :</b> Par les moustiques (paludisme, dengue), les tiques, les mouches.<br /><b>Transmission sanguine et sexuelle :</b> Par le sang, les rapports sexuels, de la mère à l'enfant. Exemple : VIH, hépatite B et C, syphilis.</p>

        <h2>4. La Défense du Corps - L'Immunité</h2>
        <p>Le corps a 3 lignes de défense. 1) Les barrières : la peau, les muqueuses, l'acidité de l'estomac, les cils du nez. 2) L'immunité innée : les globules blancs qui mangent les microbes, la fièvre qui ralentit leur multiplication. 3) L'immunité adaptative : les lymphocytes qui fabriquent des anticorps spécifiques contre un microbe précis, et qui gardent une mémoire. C'est cette mémoire qui permet aux vaccins de marcher : on montre un microbe affaibli au corps, il fabrique des anticorps, et si le vrai microbe arrive plus tard, il est déjà prêt.</p>

        <h2>5. Les Signes Généraux d'Une Infection</h2>
        <p>Fièvre, frissons, sueurs, fatigue, courbatures, maux de tête, perte d'appétit. Ces signes sont la preuve que le corps se défend. Mais certains signes sont des signes d'alerte et imposent de consulter en urgence : fièvre très élevée plus de 39,5°C qui ne baisse pas, difficulté à respirer, confusion, somnolence, convulsions, taches rouges sur la peau qui ne s'effacent pas, déshydratation (bouche sèche, pas d'urines), fièvre chez un bébé de moins de 3 mois, fièvre qui dure plus de 3 jours.</p>

        <h2>6. La Démarche Diagnostique</h2>
        <p><b>Interrogatoire :</b> Début, fièvre, voyage, contact avec un malade, vaccination, eau et aliments, piqûres de moustiques, rapports sexuels.<br /><b>Examen :</b> Température, gorge, oreilles, poumons, ventre, peau, ganglions.<br /><b>Examens :</b> Prise de sang (NFS, CRP), goutte épaisse et frottis si suspicion de paludisme, test rapide paludisme, ECBU pour les urines, coproculture pour les selles, radiographie des poumons si toux, test VIH, test hépatite.</p>

        <h2>7. Principes du Traitement</h2>
        <p>1) Bactérie = antibiotique, virus = antiviral, champignon = antifongique, parasite = antiparasitaire. On ne donne pas d'antibiotique pour une grippe, c'est inutile et dangereux, cela crée des résistances.<br />2) Il faut toujours finir son traitement, même si on se sent mieux, sinon le microbe revient plus fort.<br />3) Boire beaucoup d'eau, se reposer, faire baisser la fièvre avec paracétamol si besoin.<br />4) Isoler le malade si la maladie est contagieuse, porter un masque, se laver les mains.</p>

        <h2>8. La Prévention - Le Plus Important</h2>
        <p>Lavage des mains au savon, eau propre et aliments bien cuits, vaccination à jour (le vaccin est le moyen le plus efficace pour éviter beaucoup d'infections graves), moustiquaire imprégnée, préservatif, ne pas partager les rasoirs et seringues, bien aérer les pièces.</p>

        <h2>9. Cas Clinique</h2>
        <p><b>Cas :</b> Enfant de 6 ans, fièvre à 39°C depuis 2 jours, toux, nez qui coule, gorge rouge, pas de difficulté à respirer, mange un peu moins.<br /><b>Question :</b> Bactérie ou virus ?<br /><b>Réponse :</b> Tableau en faveur d'une infection virale respiratoire. Pas besoin d'antibiotique. Traitement : paracétamol, beaucoup d'eau, repos, surveillance. Si fièvre plus de 3 jours ou difficulté à respirer, reconsulter.</p>

        <h2>10. Points Clés à Retenir</h2>
        <p>1. 4 microbes : bactérie, virus, champignon, parasite. Antibiotique = seulement pour les bactéries.<br />2. Fièvre = le corps se défend, ce n'est pas toujours grave.<br />3. Transmission = respiratoire, contact, eau/aliments, moustiques, sang/sexe.<br />4. Prévention = mains, eau propre, vaccins, moustiquaire.</p>
      </div>
        <div style={{ background: "#eff6ff", padding: "20px", borderRadius: "12px", marginTop: "20px" }}>
        <h1>Module 2 : Infections Respiratoires - Cours Complet</h1>

        <h2>1. Définition</h2>
        <p>Les infections respiratoires sont les infections les plus fréquentes dans le monde. Elles touchent le nez, la gorge, les oreilles, les bronches et les poumons. On les divise en 2 groupes : les infections respiratoires hautes (nez, gorge, oreilles, sinus) qui sont le plus souvent bénignes et virales, et les infections respiratoires basses (bronches, poumons) qui peuvent être graves, comme la pneumonie et la tuberculose. Elles se transmettent par les gouttelettes quand on tousse, éternue ou parle, et par les mains sales.</p>

        <h2>2. Le Rhume</h2>
        <p><b>C'est quoi ?</b> Infection virale du nez et de la gorge, le plus souvent par rhinovirus.<br /><b>Signes :</b> Nez bouché ou qui coule, éternuements, mal de gorge léger, toux légère, pas de fièvre ou petite fièvre. La personne se sent fatiguée mais peut travailler.<br /><b>Traitement :</b> Pas d'antibiotique, c'est un virus. Repos, beaucoup d'eau, paracétamol si mal de tête, lavage du nez à l'eau salée. Guérison en 5 à 7 jours.<br /><b>À retenir :</b> Un rhume qui dure plus de 10 jours, avec fièvre élevée ou douleur du visage, doit faire penser à une sinusite.</p>

        <h2>3. La Grippe</h2>
        <p><b>C'est quoi ?</b> Infection virale par le virus Influenza, beaucoup plus forte que le rhume.<br /><b>Signes :</b> Début brutal, fièvre élevée 39-40°C, frissons, courbatures intenses, fatigue extrême, maux de tête, toux sèche. La personne est clouée au lit.<br /><b>Complications :</b> Pneumonie, surtout chez les personnes âgées, les bébés, les femmes enceintes, les diabétiques, les asthmatiques.<br /><b>Traitement :</b> Repos, beaucoup d'eau, paracétamol, antiviral (oseltamivir) si pris dans les 48 premières heures et personne à risque. Pas d'antibiotique sauf si surinfection bactérienne.<br /><b>Prévention :</b> Vaccin contre la grippe chaque année, surtout pour les personnes à risque. Se laver les mains, porter un masque si on est malade.</p>

        <h2>4. L'Angine</h2>
        <p><b>C'est quoi ?</b> Infection de la gorge, le plus souvent virale (80%), parfois bactérienne par streptocoque.<br /><b>Signes :</b> Mal de gorge intense, difficulté à avaler, amygdales rouges et gonflées, parfois points blancs, fièvre, ganglions du cou.<br /><b>Comment savoir si c'est bactérien ?</b> Test rapide de la gorge (TDR). Si le test est positif pour le streptocoque, il faut un antibiotique (amoxicilline) pour éviter les complications comme le rhumatisme articulaire aigu.<br /><b>Traitement :</b> Si viral : paracétamol, eau chaude au miel, repos. Si bactérien : antibiotique + paracétamol. Il faut finir l'antibiotique même si on se sent mieux.</p>

        <h2>5. La Bronchite Aiguë</h2>
        <p><b>C'est quoi ?</b> Inflammation des bronches, le plus souvent virale.<br /><b>Signes :</b> Toux grasse ou sèche, crachats, sensation de brûlure dans la poitrine, fièvre légère, essoufflement léger. La toux peut durer 2 à 3 semaines.<br /><b>Traitement :</b> Pas d'antibiotique en général. Beaucoup d'eau, repos, paracétamol, éviter la cigarette. Consulter si essoufflement important, crachats avec du sang, fièvre qui dure plus de 3 jours.</p>

        <h2>6. La Pneumonie - La Plus Grave</h2>
        <p><b>C'est quoi ?</b> Infection du poumon lui-même, des alvéoles. Elle peut être bactérienne (pneumocoque), virale ou atypique.<br /><b>Signes d'alerte :</b> Fièvre élevée, frissons, toux avec crachats jaunes ou verts, douleur dans la poitrine quand on respire, essoufflement, respiration rapide, lèvres bleues, confusion chez la personne âgée.<br /><b>Diagnostic :</b> Examen des poumons (crépitants), radiographie des poumons qui montre une opacité, prise de sang (CRP élevée, globules blancs élevés), recherche du germe dans les crachats.<br /><b>Traitement :</b> Antibiotique si bactérienne, hospitalisation si essoufflement, oxygène si besoin, beaucoup d'eau. Il ne faut jamais attendre si la personne a du mal à respirer.<br /><b>Prévention :</b> Vaccin anti-pneumocoque pour les personnes âgées et à risque, vaccin grippe, arrêt du tabac.</p>

        <h2>7. La Sinusite et L'Otite</h2>
        <p><b>Sinusite :</b> Douleur du visage, nez bouché avec écoulement jaune, mal de tête qui augmente quand on se penche, fièvre. Souvent après un rhume. Traitement : lavage du nez, paracétamol, antibiotique seulement si fièvre plus de 3 jours ou douleur intense.<br /><b>Otite :</b> Surtout chez l'enfant. Douleur de l'oreille, fièvre, enfant qui se touche l'oreille, pleure. Traitement : paracétamol, surveillance 48h, antibiotique si fièvre persistante ou enfant de moins de 2 ans.</p>

        <h2>8. Quand Consulter en Urgence ?</h2>
        <p>Difficulté à respirer, respiration rapide, lèvres bleues, confusion, somnolence, fièvre plus de 40°C qui ne baisse pas, crachats avec du sang, douleur thoracique intense, fièvre chez un bébé de moins de 3 mois, déshydratation.</p>

        <h2>9. Cas Clinique</h2>
        <p><b>Cas :</b> Homme de 70 ans, diabétique, fièvre à 39,5°C depuis 2 jours, toux avec crachats jaunes, essoufflement, douleur à droite quand il respire. Radio : opacité du poumon droit.<br /><b>Diagnostic :</b> Pneumonie bactérienne.<br /><b>Prise en charge :</b> Hospitalisation, antibiotique rapide, oxygène, surveillance, bilan diabète. Ne pas rester à la maison.</p>

        <h2>10. Points Clés à Retenir</h2>
        <p>1. Rhume, grippe, bronchite = le plus souvent virus, pas d'antibiotique.<br />2. Angine = test rapide pour savoir si antibiotique.<br />3. Pneumonie = essoufflement + fièvre + crachats, urgence.<br />4. Vaccins grippe et pneumocoque sauvent des vies chez les personnes à risque.<br />5. Laver les mains et porter un masque quand on est malade protège les autres.</p>
      </div>
        <div style={{ background: "#fefce8", padding: "20px", borderRadius: "12px", marginTop: "20px" }}>
        <h1>Module 3 : Infections Digestives - Cours Complet</h1>

        <h2>1. Définition</h2>
        <p>Les infections digestives sont des infections du tube digestif : bouche, estomac, intestin. Elles se manifestent le plus souvent par diarrhée, vomissements, douleurs abdominales et fièvre. Elles sont très fréquentes, surtout dans les pays où l'eau et l'assainissement sont insuffisants. Elles se transmettent par la voie féco-orale : les microbes présents dans les selles contaminent l'eau, les aliments ou les mains, puis entrent par la bouche. C'est pour cela que le lavage des mains et l'eau propre sont les meilleures protections.</p>

        <h2>2. La Gastro-entérite Aiguë</h2>
        <p><b>C'est quoi ?</b> Inflammation de l'estomac et de l'intestin, le plus souvent virale (rotavirus, norovirus), parfois bactérienne.<br /><b>Signes :</b> Diarrhée brutale, vomissements, crampes abdominales, fièvre légère, fatigue. La personne perd beaucoup d'eau.<br /><b>Danger principal :</b> La déshydratation, surtout chez le bébé, l'enfant et la personne âgée. Signes de déshydratation : bouche sèche, yeux enfoncés, pas d'urines, fontanelle creuse chez le bébé, somnolence, peau qui reste plissée quand on la pince.<br /><b>Traitement :</b> Le plus important = réhydrater. Solution de réhydratation orale (SRO) à boire par petites gorgées, souvent. Continuer à manger (riz, banane, pain). Pas d'antibiotique si c'est viral. Pas de médicament qui bloque la diarrhée chez l'enfant sans avis médical.<br /><b>Consulter en urgence si :</b> Sang dans les selles, vomissements qui empêchent de boire, pas d'urines depuis 6 heures, somnolence, fièvre très élevée, bébé de moins de 6 mois.</p>

        <h2>3. Le Choléra</h2>
        <p><b>C'est quoi ?</b> Infection bactérienne grave par Vibrio cholerae, transmise par l'eau contaminée.<br /><b>Signes :</b> Diarrhée liquide très abondante, en eau de riz, vomissements, crampes, déshydratation rapide et massive en quelques heures. C'est une urgence vitale.<br /><b>Traitement :</b> Réhydratation massive et rapide, en centre de traitement du choléra, antibiotique (doxycycline) en complément. Sans réhydratation, le décès peut survenir en quelques heures.<br /><b>Prévention :</b> Eau propre, bouillie ou chlorée, aliments bien cuits, lavage des mains, toilettes propres.</p>

        <h2>4. La Fièvre Typhoïde</h2>
        <p><b>C'est quoi ?</b> Infection bactérienne par Salmonella Typhi, transmise par eau et aliments souillés.<br /><b>Signes :</b> Fièvre qui monte progressivement et dure, maux de tête, douleurs abdominales, constipation puis diarrhée, langue blanche, rate gonflée, parfois petites taches roses sur le ventre. C'est une fièvre prolongée, pas une simple gastro.<br /><b>Diagnostic :</b> Hémoculture (prise de sang) pour trouver la bactérie.<br /><b>Traitement :</b> Antibiotique adapté (ciprofloxacine ou ceftriaxone), repos, beaucoup d'eau. Ne pas se soigner seul, car la bactérie est de plus en plus résistante.<br /><b>Prévention :</b> Vaccin anti-typhoïde, eau propre, aliments bien cuits, lavage des mains.</p>

        <h2>5. L'Hépatite A</h2>
        <p><b>C'est quoi ?</b> Infection virale du foie, transmise par eau et aliments souillés.<br /><b>Signes :</b> Fatigue intense, fièvre, nausées, douleurs du ventre à droite, urines foncées, selles claires, yeux et peau jaunes (ictère).<br /><b>Traitement :</b> Pas de traitement spécifique, le foie guérit tout seul en quelques semaines. Repos, pas d'alcool, pas de médicaments qui fatiguent le foie.<br /><b>Prévention :</b> Vaccin hépatite A, eau propre, lavage des mains.</p>

        <h2>6. L'Amibiase et Les Parasites Intestinaux</h2>
        <p><b>Amibiase :</b> Parasite Entamoeba histolytica. Diarrhée avec du sang et des glaires, douleurs abdominales, fièvre. Diagnostic par examen des selles. Traitement par métronidazole.<br /><b>Vers intestinaux :</b> Oxyures (démangeaisons à l'anus la nuit, surtout chez l'enfant), ascaris (vers longs, douleurs abdominales), ténia (vers plat, transmis par la viande mal cuite). Traitement par antiparasitaires (albendazole, mébendazole). Prévention : lavage des mains, ongles courts, viande bien cuite, déparasitage régulier des enfants.</p>

        <h2>7. L'Intoxication Alimentaire</h2>
        <p>Après avoir mangé un aliment contaminé, surtout viande, oeufs, lait non conservés au frais. Début brutal, quelques heures après le repas, vomissements, diarrhée, crampes, fièvre. Souvent plusieurs personnes malades après le même repas. Traitement : réhydratation, repos. Consulter si sang, fièvre élevée, déshydratation.</p>

        <h2>8. Cas Clinique</h2>
        <p><b>Cas :</b> Enfant de 3 ans, diarrhée 6 fois depuis ce matin, vomissements 2 fois, fièvre 38,5°C, bouche sèche, pleure sans larmes.<br /><b>Diagnostic :</b> Gastro-entérite avec début de déshydratation.<br /><b>Prise en charge :</b> SRO par petites gorgées toutes les 5 minutes, continuer à allaiter ou à manger, surveillance des urines. Aller aux urgences si pas d'urines, somnolence, vomissements qui empêchent de boire.</p>

        <h2>9. Points Clés à Retenir</h2>
        <p>1. Diarrhée = danger principal = déshydratation, surtout chez l'enfant.<br />2. Traitement de base = SRO, pas l'antibiotique systématique.<br />3. Sang dans les selles + fièvre = consulter vite.<br />4. Prévention = mains, eau propre, aliments bien cuits, vaccins.<br />5. Choléra = diarrhée eau de riz + déshydratation massive = urgence vitale.</p>
      </div>
        <div style={{ background: "#ecfdf5", padding: "20px", borderRadius: "12px", marginTop: "20px" }}>
        <h1>Module 4 : Paludisme - Cours Complet</h1>

        <h2>1. Définition</h2>
        <p>Le paludisme est une maladie parasitaire transmise par la piqûre du moustique Anophèle femelle, infecté par un parasite appelé Plasmodium. C'est la maladie parasitaire la plus meurtrière au monde, surtout en Afrique subsaharienne. Le paludisme n'est pas contagieux d'une personne à l'autre directement, il faut le moustique pour le transmettre. Le Plasmodium falciparum est le plus dangereux, c'est lui qui provoque le paludisme grave et les décès.</p>

        <h2>2. Cycle du Parasite</h2>
        <p>1) Le moustique pique une personne malade et prend le parasite dans son sang. 2) Le parasite se développe dans le moustique. 3) Le moustique pique une personne saine et lui injecte le parasite. 4) Le parasite va d'abord dans le foie, où il se multiplie silencieusement pendant 7 à 15 jours. 5) Puis il passe dans le sang, entre dans les globules rouges, les détruit et se multiplie. C'est la destruction des globules rouges qui provoque la fièvre, l'anémie et les accès de paludisme.</p>

        <h2>3. Clinique - L'Accès Palustre Simple</h2>
        <p><b>Début :</b> 7 à 15 jours après la piqûre, parfois plus longtemps.<br /><b>Signes classiques :</b> Fièvre élevée, frissons intenses avec tremblements, sueurs abondantes, maux de tête, douleurs musculaires, fatigue, nausées. La fièvre revient par accès, tous les 2 jours pour falciparum.<br /><b>Chez l'enfant :</b> La fièvre peut être le seul signe, avec refus de manger, vomissements, somnolence. Chez l'enfant, toute fièvre en zone d'endémie doit faire penser au paludisme en premier.<br /><b>Examen :</b> Rate parfois gonflée, pâleur si anémie, ictère léger.</p>

        <h2>4. Le Paludisme Grave - Urgence Vitale</h2>
        <p>C'est le paludisme à falciparum qui se complique. Signes de gravité : troubles de la conscience, coma, convulsions, difficulté à respirer, anémie sévère, ictère, urines très foncées ou plus d'urines, hypoglycémie, collapsus. C'est une urgence absolue. Le patient doit être hospitalisé en urgence et recevoir de la quinine ou de l'artésunate en perfusion, plus une surveillance intensive. Le paludisme grave peut tuer en 24 heures si on attend.</p>

        <h2>5. Diagnostic</h2>
        <p><b>Goutte épaisse et frottis mince :</b> Examen de référence. On prend une goutte de sang, on regarde au microscope pour voir le parasite et compter sa densité.<br /><b>Test de diagnostic rapide (TDR) :</b> Très utile sur le terrain. En 15 minutes, il dit si c'est positif pour falciparum. Il faut toujours faire un test avant de traiter.<br /><b>Prise de sang :</b> Anémie, plaquettes basses, glycémie.<br /><b>Règle d'or :</b> Toute fièvre en zone de paludisme = faire un test de paludisme avant de donner un antibiotique ou de dire que c'est une simple grippe.</p>

        <h2>6. Traitement</h2>
        <p><b>Accès simple :</b> Combinaison à base d'artémisinine (ACT), par exemple artéméther-luméfantrine, pendant 3 jours. Il faut prendre les 6 doses complètes, même si la fièvre tombe dès le 1er jour. Paracétamol pour la fièvre, beaucoup d'eau, repos.<br /><b>Paludisme grave :</b> Hospitalisation, artésunate en perfusion, puis relais par ACT, surveillance de la glycémie, de l'anémie, de la conscience.<br /><b>Ce qu'il ne faut pas faire :</b> Ne pas donner de la quinine en comprimé à la maison pour un paludisme grave, ne pas attendre 3 jours de fièvre avant de tester, ne pas arrêter le traitement au bout d'un jour parce qu'on se sent mieux.</p>

        <h2>7. Prévention - La Meilleure Arme</h2>
        <p><b>1) Éviter les piqûres :</b> Moustiquaire imprégnée d'insecticide, dormir sous moustiquaire toutes les nuits, vêtements longs le soir, répulsifs, moustiquaires aux fenêtres.<br /><b>2) Détruire les gîtes :</b> Vider les eaux stagnantes autour de la maison, où les moustiques pondent.<br /><b>3) Traitement préventif :</b> Chez la femme enceinte (TPI), chez l'enfant dans certaines zones (chimio-prévention saisonnière).<br /><b>4) Vaccin :</b> Le vaccin RTS,S existe maintenant pour les enfants en zone de forte transmission, il réduit les formes graves, mais il ne remplace pas la moustiquaire.</p>

        <h2>8. Paludisme et Grossesse</h2>
        <p>La femme enceinte est plus vulnérable. Le paludisme pendant la grossesse provoque anémie sévère, accouchement prématuré, bébé de petit poids, décès. C'est pour cela que la femme enceinte doit dormir sous moustiquaire, faire ses consultations prénatales et prendre son traitement préventif.</p>

        <h2>9. Cas Clinique</h2>
        <p><b>Cas :</b> Enfant de 5 ans, fièvre à 40°C depuis 1 jour, frissons, vomissements, refuse de manger, en zone de paludisme. TDR positif pour falciparum.<br /><b>Diagnostic :</b> Accès palustre simple.<br /><b>Prise en charge :</b> ACT pendant 3 jours, 6 doses complètes, paracétamol, beaucoup d'eau, surveillance. Revenir en urgence si convulsions, somnolence ou refus de boire.</p>

        <h2>10. Points Clés à Retenir</h2>
        <p>1. Toute fièvre en zone de paludisme = test de paludisme d'abord.<br />2. Paludisme grave = coma, convulsions, anémie, pas d'urines = urgence vitale.<br />3. Traitement simple = ACT 3 jours, 6 doses complètes, ne pas arrêter.<br />4. Prévention = moustiquaire toutes les nuits, c'est ce qui sauve le plus de vies.<br />5. Femme enceinte et enfant = les plus à risque.</p>
      </div>
        <div style={{ background: "#fdf2f8", padding: "20px", borderRadius: "12px", marginTop: "20px" }}>
        <h1>Module 5 : VIH / SIDA - Cours Complet</h1>

        <h2>1. Définition</h2>
        <p>Le VIH, Virus de l'Immunodéficience Humaine, est un virus qui attaque le système immunitaire, en particulier les lymphocytes CD4, qui sont les soldats qui nous défendent contre les infections. Quand le VIH détruit trop de CD4, le corps ne peut plus se défendre, et des infections opportunistes apparaissent. C'est ce stade avancé qu'on appelle le SIDA, Syndrome d'Immunodéficience Acquise. Avoir le VIH ne veut pas dire avoir le SIDA. Avec un traitement bien suivi, une personne vivant avec le VIH peut vivre longtemps, en bonne santé, et ne jamais développer le SIDA.</p>

        <h2>2. Transmission - Comment On Attrape et Comment On N'Attrape PAS</h2>
        <p><b>On attrape par :</b> 1) Rapports sexuels sans préservatif, vaginal, anal, oral. C'est la voie la plus fréquente. 2) Sang : partage de seringues, transfusion de sang non testé, objets tranchants souillés. 3) De la mère à l'enfant : pendant la grossesse, l'accouchement et l'allaitement, si la mère n'est pas traitée.<br /><b>On N'attrape PAS par :</b> Se serrer la main, s'embrasser sur la joue, partager un repas, boire dans le même verre, utiliser les mêmes toilettes, les piqûres de moustiques, la toux, les larmes, la sueur. Il n'y a aucune raison d'avoir peur ou de rejeter une personne vivant avec le VIH.</p>

        <h2>3. Clinique - Les 3 Phases</h2>
        <p><b>Phase 1 - Primo-infection :</b> 2 à 4 semaines après la contamination. Fièvre, mal de gorge, ganglions, éruption cutanée, fatigue, diarrhée. Ces signes ressemblent à une grippe et passent tout seuls. Beaucoup de personnes ne s'en rendent pas compte.<br /><b>Phase 2 - Phase silencieuse :</b> Pendant plusieurs années, la personne se sent bien, sans symptômes, mais le virus détruit lentement les CD4. C'est la phase la plus dangereuse, car la personne ne sait pas qu'elle est malade et peut transmettre sans le savoir.<br /><b>Phase 3 - SIDA :</b> Quand les CD4 tombent en dessous de 200, le corps ne se défend plus. Apparaissent : tuberculose, pneumocystose (pneumonie grave), toxoplasmose cérébrale, candidose buccale et oesophagienne, diarrhée chronique, perte de poids importante, zona, cancers comme le sarcome de Kaposi.</p>

        <h2>4. Diagnostic - Le Dépistage</h2>
        <p><b>Test rapide :</b> Une goutte de sang au bout du doigt, résultat en 15-20 minutes, dans un centre de dépistage, à l'hôpital, ou en autotest. C'est confidentiel et gratuit dans beaucoup de pays.<br /><b>Prise de sang :</b> ELISA, puis Western Blot pour confirmer. Charge virale pour mesurer la quantité de virus dans le sang. Taux de CD4 pour mesurer l'état de l'immunité.<br /><b>Fenêtre sérologique :</b> Après une exposition, il faut attendre 3 mois pour que le test soit fiable. Un test négatif à 1 mois ne suffit pas, il faut le refaire à 3 mois.<br /><b>Qui doit se faire dépister ?</b> Toute personne qui a eu un rapport sans préservatif, une personne enceinte, une personne qui a la tuberculose, un couple avant le mariage, toute personne qui veut connaître son statut. Se faire dépister, c'est se protéger et protéger les autres.</p>

        <h2>5. Traitement - Les ARV</h2>
        <p><b>Les antirétroviraux (ARV) :</b> C'est une combinaison de 3 médicaments qui bloquent la multiplication du virus. Il faut les prendre tous les jours, à vie, sans jamais arrêter, même si on se sent bien. Si on arrête, le virus remonte et devient résistant.<br /><b>Objectif :</b> Charge virale indétectable = le virus est tellement bas qu'on ne le détecte plus dans le sang. Quand la charge virale est indétectable, la personne ne transmet plus le virus par voie sexuelle. C'est le principe U=U : Indétectable = Intransmissible.<br /><b>Effets secondaires :</b> Nausées au début, fatigue, parfois troubles du métabolisme. Il faut en parler au médecin, ne jamais arrêter seul.<br /><b>Suivi :</b> Consultation régulière, contrôle des CD4 et de la charge virale, dépistage de la tuberculose, soutien psychologique.</p>

        <h2>6. Prévention</h2>
        <p>Préservatif à chaque rapport, masculin ou féminin. Dépistage régulier et traitement des autres infections sexuellement transmissibles. PrEP : traitement préventif pour les personnes à très haut risque, à prendre avant l'exposition. PEP : traitement d'urgence après une exposition à risque, à prendre dans les 72 heures, pendant 28 jours, aux urgences. Ne pas partager les seringues. Pour la mère : traitement ARV pendant la grossesse, accouchement sécurisé, et suivi du bébé, pour que le bébé naisse sans VIH.</p>

        <h2>7. Lutte Contre La Stigmatisation</h2>
        <p>Le VIH n'est pas une punition, ce n'est pas une honte. C'est une maladie chronique, comme le diabète ou l'hypertension, qui se traite. Une personne vivant avec le VIH, traitée, avec une charge virale indétectable, peut travailler, se marier, avoir des enfants en bonne santé, et vivre longtemps. Le rejet et la peur font plus de mal que le virus lui-même, car ils empêchent les gens de se faire dépister et de se traiter.</p>

        <h2>8. Cas Clinique</h2>
        <p><b>Cas :</b> Jeune homme de 28 ans, perte de poids de 8 kg en 3 mois, diarrhée chronique, muguet dans la bouche, tuberculose pulmonaire. Test VIH positif, CD4 à 150.<br /><b>Diagnostic :</b> SIDA avec infections opportunistes.<br /><b>Prise en charge :</b> Traitement de la tuberculose d'abord, puis ARV, soutien nutritionnel, accompagnement psychologique, dépistage du partenaire, préservatif. Avec un bon suivi, ses CD4 vont remonter et sa charge virale devenir indétectable.</p>

        <h2>9. Points Clés à Retenir</h2>
        <p>1. VIH = virus qui détruit les CD4, SIDA = stade avancé.<br />2. Transmission = sexe, sang, mère-enfant. Pas par la main, le repas, le moustique.<br />3. Dépistage = test rapide en 15 min, à refaire à 3 mois après exposition.<br />4. ARV = tous les jours, à vie, sans arrêter. Indétectable = Intransmissible.<br />5. Prévention = préservatif, dépistage, PrEP, PEP dans les 72h.</p>
      </div>
        <div style={{ background: "#f0fdfa", padding: "20px", borderRadius: "12px", marginTop: "20px" }}>
        <h1>Module 6 : Tuberculose - Cours Complet</h1>

        <h2>1. Définition</h2>
        <p>La tuberculose est une maladie infectieuse chronique provoquée par une bactérie appelée Mycobacterium tuberculosis, ou bacille de Koch (BK). Elle touche le plus souvent les poumons, c'est la tuberculose pulmonaire, mais elle peut toucher d'autres organes : ganglions, os, méninges, reins, intestin. C'est la maladie infectieuse qui tue le plus de personnes dans le monde, devant le VIH, avec plus de 1 million de décès par an. Elle est étroitement liée à la pauvreté, à la malnutrition, au VIH et aux conditions de vie surpeuplées. C'est une maladie qui se guérit, si le traitement est bien suivi jusqu'au bout.</p>

        <h2>2. Transmission</h2>
        <p>La tuberculose pulmonaire se transmet par l'air. Quand une personne malade tousse, éternue ou parle, elle projette des gouttelettes contenant le bacille. Une autre personne les respire et peut être infectée. Il faut un contact prolongé et rapproché, par exemple vivre dans la même maison, pour être contaminé. La tuberculose n'est pas transmise par les couverts, les vêtements ou les toilettes. Une personne qui a une tuberculose extra-pulmonaire (ganglion, os) n'est pas contagieuse. Après 2 à 3 semaines de traitement bien suivi, la personne n'est plus contagieuse.</p>

        <h2>3. Infection Latente et Maladie Active</h2>
        <p>Quand le bacille entre dans le corps, 2 cas sont possibles. <b>Infection latente :</b> Le corps se défend, le bacille dort dans le poumon, la personne n'a aucun symptôme, n'est pas malade et n'est pas contagieuse. 1 personne sur 4 dans le monde a une infection latente. Dans 90% des cas, elle ne développera jamais la maladie. <b>Maladie active :</b> Dans 10% des cas, surtout si l'immunité baisse (VIH, diabète, malnutrition, corticothérapie), le bacille se réveille et provoque la maladie. C'est à ce moment que la personne devient malade et contagieuse.</p>

        <h2>4. Clinique - Comment Reconnaître ?</h2>
        <p><b>Signes généraux :</b> Fièvre le soir, sueurs nocturnes qui mouillent les draps, perte de poids, perte d'appétit, fatigue persistante.<br /><b>Signes pulmonaires :</b> Toux qui dure plus de 2 à 3 semaines, crachats, parfois crachats avec du sang (hémoptysie), douleur dans la poitrine, essoufflement.<br /><b>Signes extra-pulmonaires :</b> Ganglions du cou gonflés et durs, mal de dos chronique (tuberculose osseuse), maux de tête + fièvre + raideur du cou (méningite tuberculeuse, urgence).<br /><b>Règle d'or :</b> Toute toux qui dure plus de 2 semaines + perte de poids + sueurs nocturnes = penser à la tuberculose et faire un examen des crachats.</p>

        <h2>5. Diagnostic</h2>
        <p><b>Examen des crachats :</b> C'est l'examen clé. Recherche du bacille dans les crachats au microscope (BAAR) ou test GeneXpert, qui donne le résultat en 2 heures et dit aussi si la bactérie est résistante à la rifampicine.<br /><b>Radiographie des poumons :</b> Elle montre des opacités, des cavernes, surtout au sommet des poumons.<br /><b>Test cutané (IDR) et test sanguin (Quantiferon) :</b> Ils disent si la personne a été en contact avec le bacille, mais ils ne disent pas si la maladie est active.<br /><b>Dépistage du VIH :</b> Obligatoire chez tout tuberculeux, car VIH et tuberculose sont très liés. Le VIH favorise la tuberculose, et la tuberculose est la première cause de décès chez les personnes vivant avec le VIH.</p>

        <h2>6. Traitement - 6 Mois, Sans Arrêter</h2>
        <p><b>Le traitement standard dure 6 mois :</b> 2 mois avec 4 médicaments (rifampicine, isoniazide, pyrazinamide, éthambutol), puis 4 mois avec 2 médicaments (rifampicine, isoniazide). C'est long, mais c'est indispensable.<br /><b>Pourquoi 6 mois ?</b> Le bacille de Koch est très résistant et se multiplie lentement. Si on arrête à 2 mois parce qu'on se sent mieux, la maladie revient, plus forte et résistante. C'est la tuberculose multirésistante, beaucoup plus difficile et plus longue à traiter (18 à 24 mois).<br /><b>DOT :</b> Le traitement est observé directement : un soignant regarde le patient avaler ses médicaments, pour être sûr qu'il ne les oublie pas.<br /><b>Effets secondaires :</b> Urines rouges (normal avec la rifampicine), nausées, jaunisse (il faut consulter vite), troubles de la vision (éthambutol). Il faut en parler au médecin, ne jamais arrêter seul.</p>

        <h2>7. Prévention</h2>
        <p>Vaccin BCG à la naissance pour les enfants, pour éviter les formes graves (méningite, tuberculose disséminée). Dépistage et traitement des contacts : quand une personne a la tuberculose, toute sa famille doit être dépistée. Aération des pièces, porter un masque quand on tousse, se couvrir la bouche, bien manger, traiter le VIH et le diabète. Améliorer les conditions de vie : moins de promiscuité, moins de malnutrition.</p>

        <h2>8. Tuberculose et VIH</h2>
        <p>Le VIH multiplie par 20 le risque de développer une tuberculose active. Chez une personne vivant avec le VIH, la tuberculose peut être plus difficile à diagnostiquer, car la radio peut être normale. Il faut traiter les deux maladies ensemble, avec un suivi très rapproché. Le traitement antirétroviral doit être débuté rapidement après le traitement antituberculeux.</p>

        <h2>9. Cas Clinique</h2>
        <p><b>Cas :</b> Homme de 35 ans, toux depuis 1 mois, crachats avec du sang, perte de 6 kg, sueurs nocturnes, fièvre le soir. Il vit avec 6 personnes dans une petite maison. Examen des crachats : BAAR positif, GeneXpert positif.<br /><b>Diagnostic :</b> Tuberculose pulmonaire bacillifère.<br /><b>Prise en charge :</b> Traitement antituberculeux 6 mois en DOT, dépistage VIH, dépistage de toute la famille, isolement les 2 premières semaines, conseils d'hygiène, contrôle des crachats à 2 mois.</p>

        <h2>10. Points Clés à Retenir</h2>
        <p>1. Toux plus de 2 semaines + perte de poids + sueurs nocturnes = penser tuberculose.<br />2. Diagnostic = crachats BAAR / GeneXpert + radio.<br />3. Traitement = 6 mois complets, ne jamais arrêter, sinon résistance.<br />4. Tuberculose = maladie qui se guérit si traitement bien suivi.<br />5. Dépister le VIH chez tout tuberculeux, et dépister la famille.</p>
      </div>

      <div style={{ background: "#fef3c7", padding: "14px", borderRadius: "12px", marginTop: "20px" }}>
        <b>⚠️ Note :</b> Cours éducatif, ne remplace pas une consultation médicale.
      </div>
    </div>
  );
}
