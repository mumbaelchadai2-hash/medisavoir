"use client";
import Link from "next/link";

export default function Oncologie() {
  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto", fontFamily: "sans-serif", lineHeight: "1.8" }}>
      <Link href="/" style={{ color: "#7c3aed", fontWeight: "bold", textDecoration: "none" }}>← Retour à l'accueil</Link>
      <h1>🎗️ Oncologie - Cours Complet</h1>
      <p style={{ color: "#555" }}>Tous les modules dans une seule page. Tu descends pour lire la suite, comme un livre.</p>

      <div style={{ background: "#fdf2f8", padding: "20px", borderRadius: "12px", marginTop: "20px" }}>
        <h1>Module 1 : Introduction Générale au Cancer - Cours Complet</h1>

        <h2>1. Définition</h2>
        <p>Le cancer n'est pas une seule maladie, c'est plus de 200 maladies différentes. Le point commun : une cellule normale de notre corps se transforme, perd le contrôle et se multiplie sans arrêt, sans mourir. Ces cellules anormales forment une masse qu'on appelle tumeur. Une tumeur bénigne reste à sa place et ne se propage pas. Une tumeur maligne, c'est le cancer, elle envahit les tissus voisins et peut envoyer des cellules à distance, dans d'autres organes, ce qu'on appelle les métastases. Le cancer peut toucher n'importe quel organe : sein, poumon, colon, prostate, sang, peau.</p>

        <h2>2. Comment Une Cellule Devient Cancéreuse ?</h2>
        <p>Dans notre corps, chaque jour, des milliards de cellules naissent, travaillent et meurent. C'est régulé par des gènes. Parfois, à cause du tabac, de l'alcool, du soleil, d'un virus, ou du hasard, un gène est abîmé, c'est une mutation. La cellule ne respecte plus les ordres d'arrêt, elle se multiplie sans fin, elle ne meurt plus, elle fabrique ses propres vaisseaux sanguins pour se nourrir, et elle échappe au système immunitaire. Il faut en général plusieurs mutations et plusieurs années, 10 à 20 ans, pour qu'un cancer se développe. C'est pour cela que le dépistage précoce est si important : on peut attraper le cancer avant qu'il ne soit trop gros.</p>

        <h2>3. Épidémiologie - Le Cancer Dans Le Monde</h2>
        <p>Le cancer est la 2ème cause de décès dans le monde, après les maladies cardiovasculaires. Chaque année, environ 20 millions de nouveaux cas et 10 millions de décès. Les cancers les plus fréquents : sein, poumon, colorectal, prostate, estomac, foie. En Afrique, les cancers du sein, du col de l'utérus, de la prostate et du foie sont parmi les plus fréquents. Mais il y a une bonne nouvelle : 30 à 50% des cancers peuvent être évités par la prévention, et beaucoup de cancers dépistés tôt peuvent être guéris.</p>

        <h2>4. Les Facteurs de Risque</h2>
        <p><b>Modifiables - On peut agir :</b> Tabac (responsable de 30% des cancers, surtout poumon, bouche, gorge, vessie), alcool, alimentation pauvre en fruits et légumes et riche en viande rouge transformée, surpoids et manque d'activité physique, exposition au soleil sans protection, infections (HPV pour le col de l'utérus, hépatite B et C pour le foie, Helicobacter pylori pour l'estomac).<br /><b>Non modifiables :</b> Âge (le risque augmente avec l'âge), hérédité (5 à 10% des cancers sont familiaux, comme certains cancers du sein avec les gènes BRCA1 et BRCA2), sexe.</p>

        <h2>5. Les Signes d'Alerte - Quand Consulter Vite</h2>
        <p>Il ne faut pas attendre. Consulte rapidement si tu as : une boule qui apparaît et qui ne disparaît pas, surtout au sein, au cou, à l'aisselle ou à l'aine, une perte de poids inexpliquée, une fatigue persistante, une toux qui dure plus de 3 semaines, du sang dans les crachats, dans les selles ou dans les urines, un changement d'un grain de beauté (qui grandit, change de couleur, saigne), une plaie qui ne cicatrise pas, des difficultés à avaler, des saignements vaginaux anormaux. Un seul de ces signes ne veut pas dire cancer, mais il faut vérifier. Plus on consulte tôt, plus on a de chances de guérir.</p>

        <h2>6. Comment On Fait Le Diagnostic ?</h2>
        <p><b>1) Examen clinique :</b> Interrogatoire et palpation.<br /><b>2) Imagerie :</b> Échographie, mammographie pour le sein, radiographie et scanner pour le poumon, coloscopie pour le colon, IRM.<br /><b>3) Biopsie :</b> C'est l'examen clé. On prélève un petit morceau de la tumeur et on le regarde au microscope pour confirmer si c'est un cancer, de quel type, et à quel degré d'agressivité.<br /><b>4) Bilan d'extension :</b> Scanner, scintigraphie osseuse, pour savoir si le cancer s'est propagé.<br /><b>5) Stadification TNM :</b> T = taille de la tumeur, N = atteinte des ganglions, M = métastases. Stade I = petit et localisé, stade IV = métastases à distance. Le stade détermine le traitement et le pronostic.</p>

        <h2>7. Les Grands Traitements</h2>
        <p><b>Chirurgie :</b> Enlever la tumeur. C'est le traitement principal quand le cancer est localisé.<br /><b>Chimiothérapie :</b> Médicaments qui tuent les cellules qui se multiplient vite, dans tout le corps. Elle a des effets secondaires : chute des cheveux, nausées, fatigue, baisse des globules blancs, mais ils sont temporaires et on peut les gérer.<br /><b>Radiothérapie :</b> Rayons qui détruisent la tumeur à un endroit précis.<br /><b>Hormonothérapie :</b> Pour les cancers sensibles aux hormones, comme certains cancers du sein et de la prostate.<br /><b>Thérapies ciblées et immunothérapie :</b> Nouveaux traitements qui ciblent spécifiquement la cellule cancéreuse ou qui réveillent le système immunitaire pour qu'il attaque le cancer. Ils sont de plus en plus efficaces.<br /><b>Soins de support :</b> Gestion de la douleur, nutrition, soutien psychologique, kiné. Ils font partie du traitement, pas à côté.</p>

        <h2>8. Prévention et Dépistage</h2>
        <p><b>Prévention :</b> Ne pas fumer, limiter l'alcool, manger beaucoup de fruits et légumes, bouger 30 min par jour, se protéger du soleil, se vacciner contre HPV et hépatite B.<br /><b>Dépistage :</b> Cancer du sein : auto-palpation chaque mois + mammographie à partir de 40-50 ans. Cancer du col de l'utérus : frottis régulier. Cancer colorectal : test dans les selles à partir de 50 ans. Cancer de la prostate : PSA + toucher rectal à partir de 50 ans, 45 ans si antécédents familiaux. Le dépistage permet de trouver le cancer avant qu'il ne donne des symptômes, quand il est encore guérissable.</p>

        <h2>9. Vivre Avec Le Cancer - Le Soutien</h2>
        <p>Le cancer n'est pas seulement une maladie du corps, c'est aussi une épreuve pour le moral, la famille, le travail, les finances. Il est normal d'avoir peur, d'être en colère, d'être triste. Il faut en parler, ne pas rester seul, demander de l'aide psychologique, rejoindre des associations de patients. La famille doit aussi être accompagnée. Aujourd'hui, beaucoup de personnes guérissent du cancer et vivent longtemps après. Le cancer n'est plus une condamnation, surtout quand il est dépisté tôt.</p>

        <h2>10. Points Clés à Retenir</h2>
        <p>1. Cancer = cellule qui se multiplie sans contrôle, qui envahit et peut métastaser.<br />2. 30 à 50% des cancers peuvent être évités : tabac, alcool, alimentation, soleil, vaccins.<br />3. Signes d'alerte = boule, perte de poids, sang, toux persistante, grain de beauté qui change.<br />4. Diagnostic = biopsie, c'est elle qui confirme.<br />5. Dépistage précoce = guérison possible.</p>
      </div>
        <div style={{ background: "#fdf2f8", padding: "20px", borderRadius: "12px", marginTop: "20px" }}>
        <h1>Module 2 : Cancer du Sein - Cours Complet</h1>

        <h2>1. Définition</h2>
        <p>Le cancer du sein est le cancer le plus fréquent chez la femme dans le monde. Il se développe à partir des cellules du sein, le plus souvent dans les canaux qui transportent le lait, c'est le carcinome canalaire, ou dans les lobules qui fabriquent le lait, c'est le carcinome lobulaire. Il peut aussi toucher les hommes, mais c'est beaucoup plus rare, moins de 1% des cas. Le cancer du sein n'est pas une seule maladie, il y a plusieurs types, avec des traitements et des pronostics différents. Dépisté tôt, il se guérit dans plus de 90% des cas.</p>

        <h2>2. Épidémiologie</h2>
        <p>Chaque année, plus de 2 millions de nouveaux cas dans le monde. Le risque augmente avec l'âge, surtout après 50 ans, mais il peut toucher des femmes jeunes, même avant 30 ans. En Afrique, les femmes sont souvent diagnostiquées plus jeunes et à un stade plus avancé, parce que le dépistage est moins fait et la consultation est plus tardive. C'est pour cela que l'auto-palpation et la consultation rapide sont vitales.</p>

        <h2>3. Facteurs de Risque</h2>
        <p><b>Non modifiables :</b> Être une femme, âge, antécédent familial de cancer du sein ou de l'ovaire, gènes BRCA1 et BRCA2 (5 à 10% des cas), règles précoces, ménopause tardive, première grossesse tardive, ne jamais avoir allaité.<br /><b>Modifiables :</b> Surpoids après la ménopause, alcool, manque d'activité physique, traitement hormonal de la ménopause prolongé.<br /><b>Facteurs protecteurs :</b> Allaitement, activité physique régulière, alimentation équilibrée.</p>

        <h2>4. Clinique - Comment Reconnaître ?</h2>
        <p><b>La boule :</b> C'est le signe le plus fréquent. Une boule dure, indolore, qui ne bouge pas beaucoup, dans le sein ou sous l'aisselle. Mais attention, une boule douloureuse ou mobile peut aussi être un cancer, et une boule bénigne peut être dure. Seul l'examen médical peut trancher.<br /><b>Autres signes :</b> Changement de la forme ou de la taille du sein, peau qui devient comme une peau d'orange, rougeur, rétraction du mamelon (qui rentre vers l'intérieur), écoulement du mamelon, surtout avec du sang, ganglion dur sous l'aisselle, plaie du sein qui ne cicatrise pas.<br /><b>Ce qui n'est PAS un cancer :</b> Une douleur du sein seule, sans boule, surtout avant les règles, est le plus souvent bénigne. Mais si la douleur est localisée à un seul endroit et persiste, il faut consulter.</p>

        <h2>5. L'Auto-Palpation - Un Geste Qui Sauve</h2>
        <p>À faire une fois par mois, 2 à 3 jours après les règles, devant un miroir. 1) Regarder : les deux seins, bras le long du corps, puis bras levés. Chercher une asymétrie, une rétraction, une rougeur. 2) Palper : avec la pulpe des doigts, en petits cercles, tout le sein, de l'extérieur vers le mamelon, sans oublier l'aisselle. 3) Presser le mamelon pour voir s'il y a un écoulement. Si tu sens une boule, ne panique pas, mais consulte rapidement dans la semaine. 8 boules sur 10 sont bénignes, mais il faut vérifier.</p>

        <h2>6. Diagnostic</h2>
        <p><b>Mammographie :</b> Radiographie du sein, examen de référence pour le dépistage. Elle peut voir des microcalcifications, signes très précoces.<br /><b>Échographie :</b> Très utile chez la femme jeune, pour distinguer une boule liquide (kyste bénin) d'une boule solide.<br /><b>Biopsie :</b> Prélèvement avec une aiguille, sous anesthésie locale, pour analyser les cellules au microscope. C'est elle qui confirme le cancer.<br /><b>Bilan d'extension :</b> Scanner, scintigraphie osseuse, pour voir si le cancer s'est propagé.<br /><b>Biologie :</b> Récepteurs hormonaux (RE, RP) et HER2. Ils déterminent le traitement : si le cancer est hormonodépendant, on donnera une hormonothérapie. Si HER2 positif, on donnera une thérapie ciblée.</p>

        <h2>7. Traitement</h2>
        <p><b>Chirurgie :</b> Tumorectomie (on enlève seulement la tumeur) ou mastectomie (on enlève tout le sein) selon la taille et l'emplacement. On enlève aussi souvent le ganglion sentinelle sous l'aisselle pour voir si le cancer s'est propagé.<br /><b>Radiothérapie :</b> Après la chirurgie conservatrice, pour détruire les cellules restantes.<br /><b>Chimiothérapie :</b> Avant ou après la chirurgie, pour réduire la tumeur ou tuer les cellules à distance.<br /><b>Hormonothérapie :</b> Si récepteurs hormonaux positifs, comprimés pendant 5 à 10 ans (tamoxifène, inhibiteurs de l'aromatase).<br /><b>Thérapie ciblée :</b> Si HER2 positif, trastuzumab.<br /><b>Reconstruction :</b> Après mastectomie, une reconstruction mammaire est possible, il faut en parler avec le chirurgien.</p>

        <h2>8. Évolution et Pronostic</h2>
        <p>Le pronostic dépend du stade au moment du diagnostic. Stade I (petit, localisé) : plus de 95% de survie à 5 ans. Stade IV (métastases) : traitement chronique, mais on peut vivre des années avec une bonne qualité de vie grâce aux nouveaux traitements. Le suivi après traitement est à vie : examen clinique, mammographie, bilan.</p>

        <h2>9. Cas Clinique</h2>
        <p><b>Cas :</b> Femme de 48 ans, découvre une boule dure, indolore, de 2 cm dans le sein droit, en faisant son auto-palpation. Pas d'écoulement. Ganglion sous l'aisselle.<br /><b>Diagnostic :</b> Mammographie + échographie + biopsie : carcinome canalaire, récepteurs hormonaux positifs, HER2 négatif.<br /><b>Prise en charge :</b> Chirurgie conservatrice + ganglion sentinelle, puis radiothérapie + hormonothérapie pendant 5 ans. Pronostic favorable car dépisté tôt.</p>

        <h2>10. Points Clés à Retenir</h2>
        <p>1. Cancer du sein = cancer le plus fréquent chez la femme, guérissable si dépisté tôt.<br />2. Auto-palpation chaque mois + mammographie à partir de 40-50 ans.<br />3. Boule dure, indolore = consulter dans la semaine.<br />4. Biopsie = examen qui confirme.<br />5. Traitement = chirurgie + radio + chimio + hormonothérapie selon le type.</p>
      </div>
        <div style={{ background: "#f0f9ff", padding: "20px", borderRadius: "12px", marginTop: "20px" }}>
        <h1>Module 3 : Cancer du Poumon - Cours Complet</h1>

        <h2>1. Définition</h2>
        <p>Le cancer du poumon est le cancer qui tue le plus dans le monde, devant le cancer du sein et le cancer colorectal. Il se développe à partir des cellules des bronches et des poumons. Il y a 2 grands types : le cancer bronchique non à petites cellules (85% des cas, adénocarcinome, carcinome épidermoïde, carcinome à grandes cellules) et le cancer bronchique à petites cellules (15%, très agressif, lié au tabac). Le cancer du poumon est souvent diagnostiqué tard, car il ne donne pas de symptômes au début, d'où l'importance d'arrêter le tabac et de consulter vite devant une toux persistante.</p>

        <h2>2. Épidémiologie et Le Tabac - Le Facteur Numéro 1</h2>
        <p>Le tabac est responsable de 85 à 90% des cancers du poumon. Un fumeur a 20 fois plus de risque qu'un non-fumeur. Le risque augmente avec le nombre de cigarettes par jour et le nombre d'années de tabagisme. Le tabagisme passif, c'est-à-dire respirer la fumée des autres, augmente aussi le risque. Autres facteurs : amiante, pollution, radon, antécédents familiaux. Mais la bonne nouvelle est que si on arrête de fumer, le risque diminue progressivement, et après 10 à 15 ans sans tabac, il se rapproche de celui d'un non-fumeur. Il n'est jamais trop tard pour arrêter.</p>

        <h2>3. Clinique - Comment Reconnaître ?</h2>
        <p><b>Signes respiratoires :</b> Toux qui dure plus de 3 semaines, qui change ou qui s'aggrave chez un fumeur, crachats avec du sang (hémoptysie), essoufflement, douleur dans la poitrine, infections respiratoires qui reviennent.<br /><b>Signes généraux :</b> Perte de poids, perte d'appétit, fatigue persistante, fièvre légère.<br /><b>Signes d'envahissement :</b> Voix qui devient rauque, difficulté à avaler, gonflement du visage et du cou, douleur à l'épaule, ganglions au cou.<br /><b>Signes de métastases :</b> Maux de tête, vertiges, troubles de la vision (métastases cérébrales), douleurs osseuses (métastases osseuses), jaunisse (métastases au foie).<br /><b>Règle d'or :</b> Toute toux qui dure plus de 3 semaines chez un fumeur de plus de 40 ans = radiographie des poumons obligatoire.</p>

        <h2>4. Diagnostic</h2>
        <p><b>Radiographie des poumons :</b> Premier examen, elle peut montrer une opacité.<br /><b>Scanner thoracique :</b> Examen clé, il précise la taille, la localisation, les ganglions et les métastases.<br /><b>Biopsie :</b> Bronchoscopie (caméra dans les bronches) ou ponction à travers la paroi, pour prélever et analyser les cellules. C'est elle qui confirme le type de cancer.<br /><b>Bilan d'extension :</b> Scanner du cerveau, de l'abdomen, scintigraphie osseuse ou PET-scan, pour chercher les métastases.<br /><b>Biologie moléculaire :</b> Recherche de mutations (EGFR, ALK, ROS1) qui permettent de donner des thérapies ciblées très efficaces.</p>

        <h2>5. Traitement</h2>
        <p><b>Stade localisé :</b> Chirurgie pour enlever le lobe du poumon (lobectomie) + chimiothérapie après, si possible. C'est le seul traitement qui peut guérir.<br /><b>Stade localement avancé :</b> Chimiothérapie + radiothérapie en même temps.<br /><b>Stade métastatique :</b> Chimiothérapie, thérapies ciblées si mutation (comprimés qui bloquent la croissance de la tumeur), immunothérapie qui réveille le système immunitaire pour attaquer le cancer. L'immunothérapie a transformé le pronostic du cancer du poumon métastatique ces dernières années.<br /><b>Soins palliatifs :</b> Gestion de la douleur, de l'essoufflement, de la toux, soutien psychologique. Ils doivent commencer tôt, en même temps que le traitement anti-cancer.</p>

        <h2>6. Prévention - Le Message Le Plus Important</h2>
        <p>Ne jamais commencer à fumer, et si on fume, arrêter le plus tôt possible. Éviter le tabagisme passif, surtout pour les enfants. Se protéger de l'amiante au travail. Dépistage par scanner low-dose pour les gros fumeurs de plus de 50 ans, dans certains pays, pour détecter le cancer très tôt.</p>

        <h2>7. Cas Clinique</h2>
        <p><b>Cas :</b> Homme de 60 ans, fumeur depuis 30 ans (1 paquet par jour), toux depuis 2 mois, crachats avec du sang, perte de 7 kg, fatigue. Radio : opacité du poumon droit. Scanner + biopsie : adénocarcinome, sans métastases.<br /><b>Diagnostic :</b> Cancer du poumon localisé.<br /><b>Prise en charge :</b> Arrêt du tabac en urgence, chirurgie (lobectomie) + chimiothérapie, suivi rapproché. Pronostic favorable car dépisté avant les métastases.</p>

        <h2>8. Points Clés à Retenir</h2>
        <p>1. Cancer du poumon = cancer qui tue le plus, 85-90% lié au tabac.<br />2. Toux plus de 3 semaines chez un fumeur = radio obligatoire.<br />3. Diagnostic = scanner + biopsie.<br />4. Traitement = chirurgie si localisé, chimio + immunothérapie + thérapies ciblées si avancé.<br />5. Arrêter de fumer = le meilleur traitement, à tout âge.</p>
      </div>
       <div style={{ background: "#fefce8", padding: "20px", borderRadius: "12px", marginTop: "20px" }}>
        <h1>Module 4 : Cancer Colorectal - Cours Complet</h1>

        <h2>1. Définition</h2>
        <p>Le cancer colorectal est un cancer du côlon ou du rectum, la dernière partie de l'intestin. Il se développe le plus souvent à partir d'une petite excroissance bénigne dans l'intestin, qu'on appelle un polype adénomateux. Ce polype grandit lentement, pendant 5 à 10 ans, puis peut se transformer en cancer. C'est une très bonne nouvelle : si on enlève le polype à temps, pendant une coloscopie, on empêche le cancer d'apparaître. C'est pour cela que le dépistage est si efficace pour ce cancer. C'est le 3ème cancer le plus fréquent dans le monde.</p>

        <h2>2. Épidémiologie et Facteurs de Risque</h2>
        <p>Le risque augmente après 50 ans, mais il touche aussi des personnes plus jeunes. Facteurs modifiables : alimentation riche en viande rouge et charcuterie, pauvre en fibres, fruits et légumes, surpoids, manque d'activité physique, tabac, alcool. Facteurs non modifiables : antécédent familial de cancer colorectal, maladie inflammatoire chronique de l'intestin (maladie de Crohn, rectocolite hémorragique), syndrome de Lynch (forme héréditaire). Avoir un parent qui a eu un cancer colorectal avant 60 ans double le risque.</p>

        <h2>3. Clinique - Comment Reconnaître ?</h2>
        <p><b>Signes digestifs :</b> Sang dans les selles, rouge ou noir, selles qui changent (diarrhée ou constipation qui dure, alternance), douleurs abdominales, ballonnements, sensation que l'intestin ne se vide pas complètement.<br /><b>Signes généraux :</b> Perte de poids inexpliquée, fatigue, pâleur, anémie (le cancer saigne lentement et provoque une anémie), fièvre légère.<br /><b>Signes d'urgence :</b> Occlusion intestinale (ventre gonflé, vomissements, plus de selles ni de gaz), perforation (douleur abdominale brutale, ventre dur).<br /><b>Règle d'or :</b> Du sang dans les selles après 40 ans n'est jamais normal, ce n'est pas toujours des hémorroïdes. Il faut consulter et faire une coloscopie.</p>

        <h2>4. Dépistage - La Clé</h2>
        <p><b>Test dans les selles (FIT) :</b> À partir de 50 ans, tous les 2 ans. On cherche du sang invisible dans les selles. C'est simple, gratuit dans beaucoup de pays, à faire à la maison. Si le test est positif, il faut faire une coloscopie.<br /><b>Coloscopie :</b> Examen avec une caméra qui explore tout le côlon. On peut voir les polypes et les enlever pendant l'examen. C'est l'examen de référence.<br /><b>Qui doit se faire dépister plus tôt ?</b> Personne avec un parent qui a eu un cancer colorectal, personne avec une maladie inflammatoire de l'intestin, personne avec du sang dans les selles. Ne pas attendre 50 ans dans ces cas.</p>

        <h2>5. Diagnostic</h2>
        <p><b>Coloscopie + biopsie :</b> On prélève un morceau et on l'analyse au microscope. C'est elle qui confirme le cancer.<br /><b>Bilan d'extension :</b> Scanner de l'abdomen et du thorax, IRM pour le rectum, pour voir les métastases, surtout au foie et aux poumons.<br /><b>Biologie :</b> Anémie, marqueur CEA qui sert au suivi, pas au diagnostic.<br /><b>Stadification :</b> Stade I : tumeur localisée, stade II : tumeur plus profonde, stade III : ganglions atteints, stade IV : métastases.</p>

        <h2>6. Traitement</h2>
        <p><b>Chirurgie :</b> Traitement principal. On enlève la partie du côlon avec la tumeur + les ganglions. Parfois, on fait une colostomie temporaire ou définitive, surtout pour le rectum.<br /><b>Chimiothérapie :</b> Après la chirurgie si ganglions atteints, ou avant pour le rectum, pour réduire la tumeur. Dans les stades métastatiques, chimiothérapie + thérapies ciblées.<br /><b>Radiothérapie :</b> Surtout pour le cancer du rectum, avant ou après la chirurgie.<br /><b>Surveillance :</b> Coloscopie régulière, scanner, dosage du CEA, pour détecter une récidive tôt.</p>

        <h2>7. Prévention</h2>
        <p>Manger beaucoup de fibres (fruits, légumes, céréales complètes), limiter la viande rouge et la charcuterie, bouger 30 min par jour, maintenir un poids normal, ne pas fumer, limiter l'alcool, faire le test de dépistage à partir de 50 ans. Enlever les polypes pendant la coloscopie empêche le cancer.</p>

        <h2>8. Cas Clinique</h2>
        <p><b>Cas :</b> Homme de 58 ans, sang rouge dans les selles depuis 2 mois, constipation, perte de 5 kg, fatigue. Il pensait que c'était des hémorroïdes. Coloscopie : tumeur du côlon gauche, biopsie : adénocarcinome. Scanner : pas de métastases.<br /><b>Diagnostic :</b> Cancer du côlon gauche localisé.<br /><b>Prise en charge :</b> Chirurgie + chimiothérapie adjuvante, suivi par coloscopie. Le diagnostic aurait pu être plus précoce avec un test de dépistage.</p>

        <h2>9. Points Clés à Retenir</h2>
        <p>1. Cancer colorectal = polype qui se transforme en 5-10 ans, on peut l'empêcher en l'enlevant.<br />2. Sang dans les selles = jamais normal, il faut une coloscopie.<br />3. Dépistage = test dans les selles à partir de 50 ans, tous les 2 ans.<br />4. Traitement = chirurgie + chimio selon le stade.<br />5. Prévention = fibres, moins de viande rouge, bouger, pas de tabac.</p>
      </div>
        <div style={{ background: "#eff6ff", padding: "20px", borderRadius: "12px", marginTop: "20px" }}>
        <h1>Module 5 : Cancer de la Prostate - Cours Complet</h1>

        <h2>1. Définition</h2>
        <p>La prostate est une petite glande, de la taille d'une noix, située sous la vessie, chez l'homme. Elle fabrique une partie du liquide séminal qui transporte les spermatozoïdes. Le cancer de la prostate est le cancer le plus fréquent chez l'homme après 50 ans. Il se développe le plus souvent très lentement, pendant des années, sans donner de symptômes. C'est à la fois une bonne et une mauvaise nouvelle : beaucoup d'hommes vivent avec un petit cancer de la prostate sans le savoir et sans en mourir, mais certains cancers sont agressifs et se propagent aux os et aux ganglions. C'est pour cela que le dépistage et le suivi doivent être adaptés à chaque homme.</p>

        <h2>2. Épidémiologie et Facteurs de Risque</h2>
        <p>Le risque augmente fortement avec l'âge : rare avant 40 ans, fréquent après 65 ans. Les hommes d'origine africaine ont un risque plus élevé et des cancers souvent plus agressifs et plus précoces. Antécédent familial : si le père ou le frère a eu un cancer de la prostate, le risque est doublé. Autres facteurs : alimentation riche en graisses animales, obésité, manque d'activité physique. Il n'y a pas de lien avec l'activité sexuelle.</p>

        <h2>3. Clinique - Comment Reconnaître ?</h2>
        <p><b>Au début, souvent aucun symptôme.</b> C'est pour cela que le dépistage est important.<br /><b>Signes urinaires :</b> Difficulté à uriner, jet faible, envie d'uriner souvent, surtout la nuit, sensation que la vessie ne se vide pas, sang dans les urines ou le sperme. Attention, ces signes sont le plus souvent dus à une hypertrophie bénigne de la prostate (HBP), qui n'est pas un cancer, mais il faut vérifier.<br /><b>Signes avancés :</b> Douleurs osseuses, surtout au dos, au bassin, aux côtes (métastases osseuses), fatigue, perte de poids, douleurs dans les jambes, troubles de l'érection.<br /><b>Règle d'or :</b> Tout homme de plus de 50 ans, ou 45 ans si antécédents familiaux ou origine africaine, doit parler du dépistage avec son médecin, même sans symptômes.</p>

        <h2>4. Diagnostic</h2>
        <p><b>Toucher rectal :</b> Le médecin palpe la prostate avec le doigt, à travers le rectum. C'est rapide, peu douloureux, et il peut sentir une zone dure, un nodule.<br /><b>PSA :</b> Prise de sang qui dose l'antigène prostatique spécifique. Un PSA élevé peut indiquer un cancer, mais aussi une HBP, une infection ou une prostatite. Ce n'est pas un diagnostic, c'est un signal d'alerte. Un PSA normal n'exclut pas un cancer.<br /><b>IRM de la prostate :</b> Elle précise les zones suspectes.<br /><b>Biopsie :</b> Prélèvement de petits morceaux de la prostate avec une aiguille, sous anesthésie locale, guidée par l'échographie ou l'IRM. C'est elle qui confirme le cancer et qui donne le score de Gleason, qui mesure l'agressivité : Gleason 6 = peu agressif, Gleason 8-10 = très agressif.<br /><b>Bilan d'extension :</b> Scanner, scintigraphie osseuse, pour chercher les métastases aux os et aux ganglions.</p>

        <h2>5. Traitement - Selon l'Âge, le Stade et l'Agressivité</h2>
        <p><b>Surveillance active :</b> Pour les petits cancers peu agressifs chez un homme âgé, on ne traite pas tout de suite, on surveille avec PSA, IRM et biopsies régulières. On ne traite que si le cancer progresse. Cela évite les effets secondaires inutiles.<br /><b>Chirurgie (prostatectomie) :</b> Enlever toute la prostate, pour les cancers localisés chez un homme en bonne santé. Risques : incontinence urinaire temporaire, troubles de l'érection.<br /><b>Radiothérapie :</b> Rayons qui détruisent la tumeur, alternative à la chirurgie.<br /><b>Hormonothérapie :</b> Bloquer la testostérone, qui nourrit le cancer. C'est le traitement principal pour les cancers avancés ou métastatiques. Effets secondaires : bouffées de chaleur, fatigue, perte de libido, ostéoporose.<br /><b>Chimiothérapie :</b> Pour les cancers résistants à l'hormonothérapie.<br /><b>Soins de support :</b> Gestion de la douleur osseuse, kiné, soutien psychologique, accompagnement pour la vie sexuelle.</p>

        <h2>6. Prévention et Dépistage</h2>
        <p>Le dépistage est une décision partagée avec le médecin : toucher rectal + PSA, à partir de 50 ans, 45 ans si risque élevé. Manger équilibré, beaucoup de légumes, tomates, poissons, limiter les graisses animales, bouger, maintenir un poids normal. Il n'y a pas de vaccin ni de médicament miracle pour prévenir, mais le dépistage précoce permet de guérir.</p>

        <h2>7. Cas Clinique</h2>
        <p><b>Cas :</b> Homme de 62 ans, d'origine africaine, père décédé d'un cancer de la prostate. Il urine 4 fois par nuit, jet faible. Toucher rectal : nodule dur. PSA à 12 ng/mL (normal inférieur à 4). Biopsie : adénocarcinome, Gleason 7. Scanner : pas de métastases.<br /><b>Diagnostic :</b> Cancer de la prostate localisé, moyennement agressif.<br /><b>Prise en charge :</b> Prostatectomie ou radiothérapie, suivi PSA régulier. Le dépistage a permis de le trouver à temps.</p>

        <h2>8. Points Clés à Retenir</h2>
        <p>1. Cancer de la prostate = cancer le plus fréquent chez l'homme après 50 ans, souvent lent.<br />2. Dépistage = toucher rectal + PSA à partir de 50 ans, 45 ans si risque élevé.<br />3. PSA élevé ne veut pas dire cancer, biopsie = confirmation.<br />4. Score de Gleason = agressivité du cancer.<br />5. Traitement = surveillance, chirurgie, radio, hormonothérapie selon le stade.</p>
      </div>
        <div style={{ background: "#fef2f2", padding: "20px", borderRadius: "12px", marginTop: "20px" }}>
        <h1>Module 6 : Leucémies et Cancers du Sang - Cours Complet</h1>

        <h2>1. Définition</h2>
        <p>Contrairement aux cancers solides qui forment une boule, les cancers du sang ne forment pas de tumeur. Ils se développent dans la moelle osseuse, l'usine qui fabrique le sang, à l'intérieur des os. Normalement, la moelle fabrique des globules rouges qui transportent l'oxygène, des globules blancs qui nous défendent, et des plaquettes qui arrêtent les saignements. Dans un cancer du sang, une cellule de la moelle devient anormale, se multiplie sans contrôle et envahit le sang et la moelle, empêchant la fabrication des bonnes cellules. Il y a 3 grandes familles : les leucémies, les lymphomes et le myélome.</p>

        <h2>2. Les 3 Familles</h2>
        <p><b>1) Leucémies :</b> Multiplication anormale de globules blancs immatures dans le sang et la moelle. Leucémie aiguë : brutale, très rapide, urgence, surtout chez l'enfant et l'adulte jeune. Leucémie chronique : lente, pendant des années, surtout chez l'adulte âgé.<br /><b>2) Lymphomes :</b> Cancer des ganglions et du système lymphatique. Le plus fréquent est le lymphome non hodgkinien. On le reconnaît à des ganglions gonflés, indolores, au cou, aux aisselles ou à l'aine.<br /><b>3) Myélome multiple :</b> Cancer des plasmocytes, qui fabriquent les anticorps. Il touche les os, les reins, et provoque une anémie. Surtout après 60 ans.</p>

        <h2>3. Clinique - Comment Reconnaître ?</h2>
        <p><b>Signes communs à tous les cancers du sang :</b> Fatigue intense, pâleur, essoufflement à l'effort (anémie, manque de globules rouges), infections qui reviennent, fièvre qui ne passe pas (manque de bons globules blancs), saignements du nez, des gencives, bleus qui apparaissent sans coup (manque de plaquettes), perte de poids, sueurs nocturnes.<br /><b>Signes de la leucémie aiguë :</b> Début brutal en quelques jours ou semaines, fièvre, pâleur, saignements, douleurs osseuses, surtout chez l'enfant.<br /><b>Signes du lymphome :</b> Ganglions gonflés, indolores, qui ne disparaissent pas après 2-3 semaines, qui grandissent, fièvre, sueurs nocturnes, perte de poids.<br /><b>Signes du myélome :</b> Douleurs osseuses, surtout au dos, fractures sans traumatisme, insuffisance rénale, infections à répétition.<br /><b>Règle d'or :</b> Fatigue + pâleur + fièvre + bleus + ganglions qui persistent = prise de sang urgente, numération formule sanguine.</p>

        <h2>4. Diagnostic</h2>
        <p><b>Numération formule sanguine (NFS) :</b> Prise de sang simple, qui montre l'anémie, le nombre de globules blancs et de plaquettes. C'est l'examen qui donne l'alerte.<br /><b>Frottis sanguin :</b> On regarde les cellules au microscope pour voir des cellules anormales.<br /><b>Myélogramme :</b> Prélèvement de moelle osseuse, sous anesthésie locale, au niveau du sternum ou du bassin, pour confirmer la leucémie et son type.<br /><b>Biopsie de ganglion :</b> Pour le lymphome, on enlève un ganglion entier et on l'analyse.<br /><b>Biologie :</b> Immunophénotypage, caryotype, recherche de mutations, pour choisir le traitement le plus efficace.</p>

        <h2>5. Traitement</h2>
        <p><b>Chimiothérapie :</b> Traitement principal. Plusieurs cycles de médicaments qui tuent les cellules cancéreuses. Elle nécessite souvent une hospitalisation, avec protection contre les infections, transfusions de sang et de plaquettes.<br /><b>Thérapies ciblées :</b> Médicaments qui bloquent une anomalie précise. Exemple : l'imatinib pour la leucémie myéloïde chronique, qui a transformé cette maladie mortelle en maladie chronique, avec une vie quasi normale.<br /><b>Immunothérapie :</b> Anticorps qui ciblent les cellules cancéreuses.<br /><b>Greffe de moelle osseuse :</b> Pour les leucémies aiguës graves, on détruit la moelle malade par une forte chimiothérapie, puis on la remplace par la moelle d'un donneur compatible. C'est un traitement lourd, mais qui peut guérir.<br /><b>Soins de support :</b> Transfusions, antibiotiques, gestion de la douleur, nutrition, soutien psychologique, surtout chez l'enfant.</p>

        <h2>6. Leucémie de l'Enfant - Un Message d'Espoir</h2>
        <p>La leucémie aiguë lymphoblastique est le cancer le plus fréquent chez l'enfant. C'est une maladie très angoissante pour les parents, mais aujourd'hui, avec la chimiothérapie moderne, plus de 85% des enfants guérissent. Il faut consulter vite devant une fatigue, une pâleur, des bleus, de la fièvre qui dure, des douleurs osseuses chez un enfant. Ne pas dire que c'est juste de la fatigue ou une infection, faire une prise de sang.</p>

        <h2>7. Cas Clinique</h2>
        <p><b>Cas :</b> Enfant de 6 ans, fatigue depuis 3 semaines, pâleur, fièvre à 39°C qui ne passe pas avec les antibiotiques, bleus sur les jambes sans coup, douleurs dans les jambes. NFS : anémie, plaquettes très basses, globules blancs très élevés avec des blastes.<br /><b>Diagnostic :</b> Leucémie aiguë lymphoblastique.<br /><b>Prise en charge :</b> Hospitalisation urgente en hématologie, myélogramme pour confirmer, chimiothérapie, transfusions, protection contre les infections, soutien psychologique pour la famille. Pronostic favorable avec un traitement bien suivi.</p>

        <h2>8. Points Clés à Retenir</h2>
        <p>1. Cancers du sang = pas de boule, maladie de la moelle osseuse.<br />2. Signes = fatigue + pâleur + fièvre + saignements + ganglions persistants.<br />3. Diagnostic = NFS + myélogramme ou biopsie de ganglion.<br />4. Traitement = chimiothérapie + thérapies ciblées + greffe si besoin.<br />5. Leucémie de l'enfant = 85% de guérison aujourd'hui, il faut consulter vite.</p>
      </div>

      <div style={{ background: "#fef3c7", padding: "14px", borderRadius: "12px", marginTop: "20px" }}>
        <b>⚠️ Note :</b> Cours éducatif, ne remplace pas une consultation médicale. En cas de doute, consulte rapidement.
      </div>
    </div>
  );
}
