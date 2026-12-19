"use client";
import { useState } from "react";

const TEXT = {
  fr: { titre: "MediSavoir", sous: "Apprends à réagir comme un médecin", choisir: "Choisis ton mode :", simu: "🩺 Simulateur de Médecin", simuDesc: "30 cas - Tu es le médecin", urgence: "🚨 Guide d'Urgence", urgenceDesc: "30 gestes qui sauvent", scanner: "📸 Scanner Médicament", scannerDesc: "12 médicaments - Cherche par nom", conseil: "💡 Conseil du Jour", conseilDesc: "1 conseil santé chaque jour", retour: "← Retour", score: "Score", question: "Cas", suivant: "Cas suivant →", voirScore: "Voir mon résultat →", recommencer: "🔄 Recommencer", accueil: "🏠 Accueil", bravo: "✅ Bravo !", faux: "❌ La bonne réponse est :", termine: "Terminé !", excellent: "Excellent, tu réagis comme un vrai médecin ! 🔥", bien: "Bien, continue ! 💪", recommence: "Recommence, tu vas y arriver ! 📚", lire: "Voir le geste →", geste: "Geste à faire :" },
  en: { titre: "MediSavoir", sous: "Learn to react like a doctor", choisir: "Choose your mode :", simu: "🩺 Doctor Simulator", simuDesc: "30 cases - You are the doctor", urgence: "🚨 Emergency Guide", urgenceDesc: "30 life-saving actions", scanner: "📸 Medicine Scanner", scannerDesc: "12 medicines - Search by name", conseil: "💡 Tip of the Day", conseilDesc: "1 health tip every day", retour: "← Back", score: "Score", question: "Case", suivant: "Next case →", voirScore: "See my result →", recommencer: "🔄 Restart", accueil: "🏠 Home", bravo: "✅ Bravo !", faux: "❌ The right answer is :", termine: "Finished !", excellent: "Excellent, you react like a real doctor ! 🔥", bien: "Good, keep training ! 💪", recommence: "Try again ! 📚", lire: "See what to do →", geste: "What to do :" }
};

const CAS_FR = [
  { t: "Enfant fièvre 39°", s: "Enfant 5 ans, 39° fièvre, toux 3 jours, mal à la tête. Que fais-tu en premier ?", o: ["Donner antibiotique", "Poser des questions, vérifier gorge, vérifier palu", "Renvoyer à la maison"], r: 1, e: "Toujours examiner avant de donner un médicament." },
  { t: "Homme s'évanouit", s: "Un homme tombe dans la rue, il ne répond pas. Que fais-tu ?", o: ["Lui donner de l'eau", "Vérifier respiration, position latérale, appeler à l'aide", "Le secouer très fort"], r: 1, e: "Respiration d'abord, puis position latérale." },
  { t: "Brûlure main", s: "Quelqu'un se brûle la main avec eau chaude. Que fais-tu ?", o: ["Mettre du beurre", "Mettre sous eau froide 10 min", "Percer la cloque"], r: 1, e: "Eau froide 10 min, jamais de beurre." },
  { t: "Douleur poitrine", s: "Homme 55 ans, douleur forte à la poitrine, sueur, bras gauche douloureux. Que fais-tu ?", o: ["Lui dire de se reposer", "Appeler urgence vite, le faire asseoir, ne pas le laisser conduire", "Lui donner de l'eau"], r: 1, e: "Suspicion crise cardiaque = urgence immédiate." },
  { t: "Enfant diarrhée", s: "Enfant 3 ans, diarrhée 5 fois aujourd'hui, il est fatigué. Que fais-tu ?", o: ["Ne rien donner", "Donner SRO / eau, surveiller déshydratation, aller au centre", "Donner antibiotique"], r: 1, e: "Déshydratation = danger n°1 chez l'enfant." },
  { t: "Femme enceinte chute", s: "Femme enceinte 7 mois tombe, mal au ventre. Que fais-tu ?", o: ["Attendre", "Aller vite à l'hôpital, vérifier saignement et mouvements bébé", "Lui donner un médicament"], r: 1, e: "Toute chute enceinte = hôpital vite." },
  { t: "Morsure serpent", s: "Homme mordu par serpent au pied. Que fais-tu ?", o: ["Sucer le venin", "Immobiliser, ne pas serrer, aller vite à l'hôpital", "Couper la plaie"], r: 1, e: "Ne jamais sucer ni couper. Immobiliser." },
  { t: "Étouffement", s: "Enfant s'étouffe avec un morceau de viande, il ne peut pas parler. Que fais-tu ?", o: ["Lui donner de l'eau", "Tapoter dos 5 fois, manoeuvre Heimlich", "Attendre"], r: 1, e: "Tape dos + Heimlich, ne pas donner d'eau." },
  { t: "Diabétique tremble", s: "Diabétique tremble, sue, confus. Que fais-tu ?", o: ["Lui donner insuline", "Lui donner du sucre rapide, jus ou bonbon", "Le laisser dormir"], r: 1, e: "Hypoglycémie = sucre rapide." },
  { t: "Coupure profonde", s: "Coupure profonde au bras, saigne beaucoup. Que fais-tu ?", o: ["Mettre du piment", "Compresser avec tissu propre, surélever, aller à l'hôpital", "Laisser saigner"], r: 1, e: "Compression + hôpital." },
  { t: "AVC suspect", s: "Femme 60 ans, bouche déformée, bras ne bouge plus, parle bizarre. Que fais-tu ?", o: ["Attendre que ça passe", "Appeler urgence vite, noter l'heure de début", "Lui donner de l'aspirine"], r: 1, e: "AVC = chaque minute compte." },
  { t: "Convulsion enfant", s: "Enfant 2 ans convulse avec fièvre. Que fais-tu ?", o: ["Mettre quelque chose dans sa bouche", "Le mettre sur le côté, ne rien mettre dans la bouche, appeler aide", "Le tenir très fort"], r: 1, e: "Sur le côté, rien dans la bouche." },
  { t: "Allergie grave", s: "Après piqûre abeille, visage gonfle, difficulté à respirer. Que fais-tu ?", o: ["Attendre", "Aller vite à l'hôpital, urgence allergique", "Mettre de la glace seulement"], r: 1, e: "Allergie grave = urgence." },
  { t: "Palu suspect", s: "Fièvre, frissons, maux de tête après voyage. Que fais-tu ?", o: ["Prendre antibiotique", "Faire test palu, aller au centre de santé", "Boire seulement"], r: 1, e: "Test palu obligatoire." },
  { t: "Fracture jambe", s: "Accident moto, jambe déformée, très douloureuse. Que fais-tu ?", o: ["Remettre l'os toi-même", "Immobiliser, ne pas bouger, appeler aide", "Lui faire marcher"], r: 1, e: "Immobiliser, ne pas remettre." },
  { t: "Bébé ne respire pas", s: "Bébé vient de naître, ne crie pas, ne respire pas bien. Que fais-tu ?", o: ["Attendre", "Stimuler, sécher, appeler sage-femme vite", "Lui donner de l'eau"], r: 1, e: "Stimulation + aide urgente." },
  { t: "Intoxication javel", s: "Enfant a bu de l'eau de javel. Que fais-tu ?", o: ["Faire vomir", "Ne pas faire vomir, donner un peu d'eau, aller vite à l'hôpital", "Donner du lait"], r: 1, e: "Ne jamais faire vomir pour javel." },
  { t: "Tension haute", s: "Femme 50 ans, mal à la tête forte, vision floue, tension 18/11. Que fais-tu ?", o: ["Lui dire de dormir", "Aller vite à l'hôpital, ne pas attendre", "Donner du café"], r: 1, e: "Tension très haute + symptômes = urgence." },
  { t: "Plaie infectée", s: "Plaie rouge, gonflée, pus, fièvre. Que fais-tu ?", o: ["Mettre des herbes", "Nettoyer, aller au centre, peut-être antibiotique par médecin", "Ignorer"], r: 1, e: "Infection + fièvre = voir médecin." },
  { t: "Asthme crise", s: "Enfant asthmatique, respiration sifflante, difficulté à parler. Que fais-tu ?", o: ["Le faire courir", "L'asseoir, donner son inhalateur, appeler aide si pas mieux", "Lui donner de l'eau chaude"], r: 1, e: "Position assise + inhalateur." },
  { t: "Saignement nez", s: "Garçon saigne du nez depuis 10 min. Que fais-tu ?", o: ["Pencher tête en arrière", "Pencher tête en avant, pincer nez 10 min", "Mettre du coton très profond"], r: 1, e: "Tête en avant, pincer." },
  { t: "Chute personne âgée", s: "Mamie 80 ans tombe, mal à la hanche, ne peut pas se lever. Que fais-tu ?", o: ["La lever de force", "Ne pas la lever, immobiliser, appeler aide", "Lui donner un médicament"], r: 1, e: "Ne pas lever si fracture suspecte." },
  { t: "Déshydratation", s: "Enfant vomit + diarrhée, bouche sèche, ne pleure pas de larmes. Que fais-tu ?", o: ["Attendre", "Donner SRO petit à petit, aller au centre vite", "Ne rien donner"], r: 1, e: "SRO + centre vite." },
  { t: "Corps étranger oeil", s: "Poussière / métal dans l'oeil, douleur. Que fais-tu ?", o: ["Frotter fort", "Rincer à l'eau propre, ne pas frotter, aller à l'hôpital", "Mettre des gouttes au hasard"], r: 1, e: "Rincer, ne pas frotter." },
  { t: "Douleur ventre appendicite", s: "Garçon 12 ans, douleur ventre bas droit, fièvre, vomit. Que fais-tu ?", o: ["Donner un laxatif", "Aller vite à l'hôpital, ne pas donner à manger", "Attendre demain"], r: 1, e: "Appendicite suspecte = urgence, à jeun." },
  { t: "Brûlure grave", s: "Brûlure grande sur tout le bras, cloques. Que fais-tu ?", o: ["Mettre du dentifrice", "Eau froide, couvrir tissu propre, hôpital vite", "Percer les cloques"], r: 1, e: "Grande brûlure = hôpital." },
  { t: "Toux sang", s: "Homme tousse et crache du sang. Que fais-tu ?", o: ["Ignorer", "Aller vite à l'hôpital, ne pas attendre", "Boire du thé"], r: 1, e: "Cracher du sang = urgence." },
  { t: "Accouchement à la maison", s: "Femme accouche à la maison, bébé sort. Que fais-tu ?", o: ["Tirer le bébé", "Laisser sortir, sécher bébé, appeler aide, ne pas tirer cordon", "Couper cordon avec ciseaux sales"], r: 1, e: "Ne pas tirer, appeler aide, hygiène." },
  { t: "Piqûre scorpion", s: "Enfant piqué par scorpion, douleur forte. Que fais-tu ?", o: ["Sucer", "Nettoyer, glace, aller vite à l'hôpital", "Attendre"], r: 1, e: "Hôpital vite pour enfant." },
  { t: "Perte connaissance diabète", s: "Diabétique inconscient, tu ne sais pas si sucre haut ou bas. Que fais-tu ?", o: ["Lui donner du sucre dans la bouche", "Ne rien mettre dans sa bouche, position latérale, appeler urgence", "Lui donner insuline"], r: 1, e: "Inconscient = rien dans la bouche." },
];const CAS_EN = [
  { t: "Child fever 39°", s: "Child 5 years, 39° fever, cough 3 days, headache. What do you do first?", o: ["Give antibiotic", "Ask questions, check throat, check malaria", "Send home"], r: 1, e: "Always examine before medicine." },
  { t: "Man faints", s: "A man falls in street, doesn't answer. What do you do?", o: ["Give water", "Check breathing, recovery position, call help", "Shake him hard"], r: 1, e: "Breathing first, then recovery position." },
  { t: "Hand burn", s: "Someone burns hand with hot water. What do you do?", o: ["Put butter", "Put under cold water 10 min", "Pierce blister"], r: 1, e: "Cold water 10 min, never butter." },
  { t: "Chest pain", s: "Man 55, strong chest pain, sweating, left arm pain. What do you do?", o: ["Tell him to rest", "Call emergency fast, make him sit, don't let him drive", "Give water"], r: 1, e: "Heart attack suspicion = emergency." },
  { t: "Child diarrhea", s: "Child 3, diarrhea 5 times today, tired. What do you do?", o: ["Give nothing", "Give ORS / water, watch dehydration, go to health center", "Give antibiotic"], r: 1, e: "Dehydration = n°1 danger in child." },
  { t: "Pregnant woman falls", s: "Pregnant woman 7 months falls, belly pain. What do you do?", o: ["Wait", "Go fast to hospital, check bleeding and baby movements", "Give medicine"], r: 1, e: "Any fall when pregnant = hospital fast." },
  { t: "Snake bite", s: "Man bitten by snake on foot. What do you do?", o: ["Suck venom", "Immobilize, don't tie tight, go fast to hospital", "Cut wound"], r: 1, e: "Never suck or cut. Immobilize." },
  { t: "Choking", s: "Child choking with meat, can't speak. What do you do?", o: ["Give water", "Back blows 5 times, Heimlich maneuver", "Wait"], r: 1, e: "Back blows + Heimlich, no water." },
  { t: "Diabetic shaking", s: "Diabetic shaking, sweating, confused. What do you do?", o: ["Give insulin", "Give fast sugar, juice or candy", "Let him sleep"], r: 1, e: "Low sugar = fast sugar." },
  { t: "Deep cut", s: "Deep cut on arm, bleeding a lot. What do you do?", o: ["Put chili", "Press with clean cloth, elevate, go to hospital", "Let it bleed"], r: 1, e: "Compression + hospital." },
  { t: "Stroke suspicion", s: "Woman 60, mouth deformed, arm doesn't move, strange speech. What do you do?", o: ["Wait", "Call emergency fast, note start time", "Give aspirin"], r: 1, e: "Stroke = every minute counts." },
  { t: "Child convulsion", s: "Child 2 convulsing with fever. What do you do?", o: ["Put something in mouth", "Put on side, nothing in mouth, call help", "Hold very hard"], r: 1, e: "On side, nothing in mouth." },
  { t: "Severe allergy", s: "After bee sting, face swells, difficulty breathing. What do you do?", o: ["Wait", "Go fast to hospital, allergic emergency", "Ice only"], r: 1, e: "Severe allergy = emergency." },
  { t: "Malaria suspicion", s: "Fever, chills, headache after travel. What do you do?", o: ["Take antibiotic", "Do malaria test, go to health center", "Drink only"], r: 1, e: "Malaria test mandatory." },
  { t: "Leg fracture", s: "Moto accident, leg deformed, very painful. What do you do?", o: ["Put bone back yourself", "Immobilize, don't move, call help", "Make him walk"], r: 1, e: "Immobilize, don't put back." },
  { t: "Baby not breathing", s: "Newborn baby, doesn't cry, doesn't breathe well. What do you do?", o: ["Wait", "Stimulate, dry, call midwife fast", "Give water"], r: 1, e: "Stimulation + urgent help." },
  { t: "Bleach poisoning", s: "Child drank bleach. What do you do?", o: ["Make vomit", "Don't make vomit, give little water, go fast to hospital", "Give milk"], r: 1, e: "Never make vomit for bleach." },
  { t: "High blood pressure", s: "Woman 50, strong headache, blurry vision, BP 18/11. What do you do?", o: ["Tell her to sleep", "Go fast to hospital, don't wait", "Give coffee"], r: 1, e: "Very high BP + symptoms = emergency." },
  { t: "Infected wound", s: "Wound red, swollen, pus, fever. What do you do?", o: ["Put herbs", "Clean, go to center, maybe antibiotic by doctor", "Ignore"], r: 1, e: "Infection + fever = see doctor." },
  { t: "Asthma attack", s: "Asthmatic child, wheezing, difficulty speaking. What do you do?", o: ["Make him run", "Sit him, give inhaler, call help if not better", "Give hot water"], r: 1, e: "Sitting + inhaler." },
  { t: "Nosebleed", s: "Boy nosebleeds for 10 min. What do you do?", o: ["Lean head back", "Lean head forward, pinch nose 10 min", "Put cotton very deep"], r: 1, e: "Head forward, pinch." },
  { t: "Old woman falls", s: "80-year-old woman falls, hip pain, can't stand. What do you do?", o: ["Lift her by force", "Don't lift, immobilize, call help", "Give medicine"], r: 1, e: "Don't lift if fracture suspected." },
  { t: "Dehydration", s: "Child vomits + diarrhea, dry mouth, no tears. What do you do?", o: ["Wait", "Give ORS little by little, go to center fast", "Give nothing"], r: 1, e: "ORS + center fast." },
  { t: "Eye foreign body", s: "Dust / metal in eye, pain. What do you do?", o: ["Rub hard", "Rinse with clean water, don't rub, go to hospital", "Put random drops"], r: 1, e: "Rinse, don't rub." },
  { t: "Appendicitis pain", s: "Boy 12, pain lower right belly, fever, vomits. What do you do?", o: ["Give laxative", "Go fast to hospital, don't give food", "Wait tomorrow"], r: 1, e: "Appendicitis = emergency, fasting." },
  { t: "Severe burn", s: "Big burn on whole arm, blisters. What do you do?", o: ["Put toothpaste", "Cold water, cover clean cloth, hospital fast", "Pierce blisters"], r: 1, e: "Big burn = hospital." },
  { t: "Coughing blood", s: "Man coughs and spits blood. What do you do?", o: ["Ignore", "Go fast to hospital, don't wait", "Drink tea"], r: 1, e: "Spitting blood = emergency." },
  { t: "Home delivery", s: "Woman delivers at home, baby comes out. What do you do?", o: ["Pull baby", "Let it come, dry baby, call help, don't pull cord", "Cut cord with dirty scissors"], r: 1, e: "Don't pull, call help, hygiene." },
  { t: "Scorpion sting", s: "Child stung by scorpion, strong pain. What do you do?", o: ["Suck", "Clean, ice, go fast to hospital", "Wait"], r: 1, e: "Hospital fast for child." },
  { t: "Diabetic unconscious", s: "Diabetic unconscious, you don't know if sugar high or low. What do you do?", o: ["Give sugar in mouth", "Nothing in mouth, recovery position, call emergency", "Give insulin"], r: 1, e: "Unconscious = nothing in mouth." },
];const URG_FR = [
  { t: "🔥 Brûlure", g: "Eau froide 10 min. Pas de beurre, pas de dentifrice. Ne perce pas. Hôpital si grande." },
  { t: "🤢 Javel avalée", g: "Ne fais PAS vomir. Pas de lait. Un peu d'eau. Va VITE à l'hôpital avec le produit." },
  { t: "😵 Évanouissement", g: "Vérifie respiration. Mets sur le côté. Appelle à l'aide. Pas d'eau si inconscient." },
  { t: "🩸 Saignement nez", g: "Assieds-toi, tête en AVANT. Pince nez 10 min. Pas de tête en arrière." },
  { t: "🐍 Morsure serpent", g: "Immobilise, ne serre pas, ne suce pas. Va vite à l'hôpital." },
  { t: "😮‍💨 Étouffement", g: "5 tapes dos, puis Heimlich. Pas d'eau. Appelle à l'aide." },
  { t: "🤕 Coupure", g: "Compresse avec tissu propre, surélève. Si saigne beaucoup, hôpital." },
  { t: "🤮 Diarrhée enfant", g: "Donne SRO petit à petit. Surveille déshydratation. Centre si sang ou fièvre." },
  { t: "🤒 Fièvre forte", g: "Paracétamol selon dose, eau, tissu humide. Hôpital si >39° + convulsions." },
  { t: "💔 Douleur poitrine", g: "Fais asseoir, ne le laisse pas conduire. Appelle urgence vite." },
  { t: "🧠 AVC", g: "Note l'heure. Appelle urgence vite. Ne donne rien à manger." },
  { t: "⚡ Convulsion", g: "Mets sur le côté. Rien dans la bouche. Ne tiens pas fort. Appelle aide." },
  { t: "🐝 Allergie grave", g: "Visage gonfle + respiration difficile = hôpital VITE." },
  { t: "🦴 Fracture", g: "Immobilise, ne remets pas l'os. Appelle aide. Ne fais pas marcher." },
  { t: "👁️ Corps dans l'oeil", g: "Rince à l'eau propre. Ne frotte pas. Hôpital si douleur persiste." },
  { t: "🤰 Accouchement", g: "Laisse sortir, sèche bébé, appelle aide. Ne tire pas le cordon." },
  { t: "🍺 Intoxication alcool", g: "Mets sur le côté. Ne laisse pas seul. Appelle aide si inconscient." },
  { t: "🥜 Allergie alimentaire", g: "Si respiration difficile, hôpital vite. Sinon antihistaminique." },
  { t: "🦂 Piqûre scorpion", g: "Nettoie, glace, hôpital vite surtout pour enfant." },
  { t: "🩸 Hémorragie", g: "Compresse forte, surélève. Appelle urgence. Ne retire pas le tissu." },
  { t: "🤢 Vomissement sang", g: "Ne donne rien à manger. Mets sur le côté. Hôpital vite." },
  { t: "😷 Asthme", g: "Assieds, donne inhalateur. Si pas mieux en 10 min, hôpital." },
  { t: "👶 Bébé fièvre", g: "Si bébé <3 mois + fièvre = hôpital vite. Ne donne pas d'aspirine." },
  { t: "🔪 Plaie infectée", g: "Nettoie, couvre. Si rouge + pus + fièvre, va au centre." },
  { t: "💧 Déshydratation", g: "SRO petit à petit. Si pas d'urine, bouche sèche, hôpital." },
  { t: "🦷 Dent cassée", g: "Garde la dent dans du lait. Va chez dentiste vite." },
  { t: "👂 Corps dans oreille", g: "Ne mets pas de coton-tige. Va au centre pour retirer." },
  { t: "🌡️ Coup de chaleur", g: "Mets à l'ombre, eau fraîche, tissu humide. Hôpital si confusion." },
  { t: "🫁 Toux sang", g: "Ne donne rien. Va vite à l'hôpital." },
  { t: "🦵 Entorse", g: "Glace, repos, surélève. Si très gonflé, va au centre." },
];

const URG_EN = [
  { t: "🔥 Burn", g: "Cold water 10 min. No butter, no toothpaste. Don't pierce. Hospital if big." },
  { t: "🤢 Bleach swallowed", g: "Do NOT make vomit. No milk. Little water. Go FAST to hospital with product." },
  { t: "😵 Fainting", g: "Check breathing. Put on side. Call help. No water if unconscious." },
  { t: "🩸 Nosebleed", g: "Sit, head FORWARD. Pinch nose 10 min. No head back." },
  { t: "🐍 Snake bite", g: "Immobilize, don't tie, don't suck. Go fast to hospital." },
  { t: "😮‍💨 Choking", g: "5 back blows, then Heimlich. No water. Call help." },
  { t: "🤕 Cut", g: "Press with clean cloth, elevate. If bleeding a lot, hospital." },
  { t: "🤮 Child diarrhea", g: "Give ORS little by little. Watch dehydration. Center if blood or fever." },
  { t: "🤒 High fever", g: "Paracetamol by dose, water, wet cloth. Hospital if >39° + convulsion." },
  { t: "💔 Chest pain", g: "Make him sit, don't let him drive. Call emergency fast." },
  { t: "🧠 Stroke", g: "Note time. Call emergency fast. Give nothing to eat." },
  { t: "⚡ Convulsion", g: "Put on side. Nothing in mouth. Don't hold hard. Call help." },
  { t: "🐝 Severe allergy", g: "Face swells + breathing difficulty = hospital FAST." },
  { t: "🦴 Fracture", g: "Immobilize, don't put bone back. Call help. Don't make walk." },
  { t: "👁️ Eye foreign body", g: "Rinse with clean water. Don't rub. Hospital if pain stays." },
  { t: "🤰 Delivery", g: "Let it come, dry baby, call help. Don't pull cord." },
  { t: "🍺 Alcohol poisoning", g: "Put on side. Don't leave alone. Call help if unconscious." },
  { t: "🥜 Food allergy", g: "If breathing difficulty, hospital fast. Else antihistamine." },
  { t: "🦂 Scorpion sting", g: "Clean, ice, hospital fast especially for child." },
  { t: "🩸 Hemorrhage", g: "Strong compression, elevate. Call emergency. Don't remove cloth." },
  { t: "🤢 Vomiting blood", g: "Give nothing to eat. Put on side. Hospital fast." },
  { t: "😷 Asthma", g: "Sit, give inhaler. If not better in 10 min, hospital." },
  { t: "👶 Baby fever", g: "If baby <3 months + fever = hospital fast. No aspirin." },
  { t: "🔪 Infected wound", g: "Clean, cover. If red + pus + fever, go to center." },
  { t: "💧 Dehydration", g: "ORS little by little. If no urine, dry mouth, hospital." },
  { t: "🦷 Broken tooth", g: "Keep tooth in milk. Go to dentist fast." },
  { t: "👂 Body in ear", g: "Don't put cotton bud. Go to center to remove." },
  { t: "🌡️ Heat stroke", g: "Put in shade, cool water, wet cloth. Hospital if confused." },
  { t: "🫁 Coughing blood", g: "Give nothing. Go fast to hospital." },
  { t: "🦵 Sprain", g: "Ice, rest, elevate. If very swollen, go to center." },
];const MEDS = {
  fr: [
{ nom: "Paracétamol", pour: "Fièvre et douleur légère", dose: "Adulte : 500mg - 1000mg, max 3x par jour", attention: "Ne pas dépasser 4g/jour. Dangereux pour le foie" },
{ nom: "Doliprane", pour: "Fièvre, douleur - C'est du Paracétamol", dose: "Comme Paracétamol", attention: "Ne pas associer avec un autre paracétamol" },
{ nom: "Ibuprofène", pour: "Douleur, inflammation, fièvre", dose: "Adulte : 200-400mg, max 3x par jour", attention: "Prendre avec nourriture. Pas si ulcère, grossesse" },
{ nom: "Advil", pour: "Douleur, inflammation - C'est de l'Ibuprofène", dose: "Comme Ibuprofène", attention: "Ne pas dépasser 1200mg/jour sans avis" },
{ nom: "Aspirine", pour: "Douleur, fièvre, coeur", dose: "Sur avis médecin uniquement", attention: "Pas chez l'enfant. Risque saignement" },
{ nom: "Tramadol", pour: "Douleur forte", dose: "Sur ordonnance uniquement", attention: "Risque dépendance, somnolence" },
{ nom: "Codoliprane", pour: "Douleur forte - Paracétamol + Codéine", dose: "Sur ordonnance", attention: "Somnolence, constipation, ne pas conduire" },
{ nom: "Spasfon", pour: "Crampes, spasmes ventre", dose: "2 comprimés, 3x par jour", attention: "Si fièvre + douleur forte, voir médecin" },
{ nom: "Smecta", pour: "Diarrhée", dose: "1 sachet, 3x par jour", attention: "Boire beaucoup d'eau. Si sang, hôpital" },
{ nom: "Imodium", pour: "Diarrhée - stoppe la diarrhée", dose: "1 gélule après chaque selle, max 6/jour", attention: "Pas si fièvre + sang dans les selles" },
{ nom: "Oméprazole", pour: "Brûlure d'estomac, ulcère, reflux", dose: "1 par jour le matin avant de manger", attention: "Cure longue = avis médecin" },
{ nom: "Maalox", pour: "Brûlures d'estomac", dose: "1 sachet après repas", attention: "Ne pas prendre avec d'autres médicaments" },
{ nom: "Gaviscon", pour: "Reflux, brûlures d'estomac", dose: "1 sachet après repas et au coucher", attention: "Si pas mieux en 7 jours, voir médecin" },
{ nom: "Forlax", pour: "Constipation", dose: "1 sachet par jour", attention: "Boire beaucoup d'eau" },
{ nom: "Debridat", pour: "Douleurs ventre, transit", dose: "1 comprimé, 3x par jour", attention: "Sur avis médecin" },
{ nom: "Amoxicilline", pour: "Infection bactérienne - Angine, otite, infection urinaire", dose: "Sur ordonnance uniquement", attention: "Allergie pénicilline. Finir toute la boîte" },
{ nom: "Augmentin", pour: "Infection bactérienne forte", dose: "Sur ordonnance uniquement", attention: "Prendre avec nourriture. Finir la cure" },
{ nom: "Azithromycine", pour: "Infection respiratoire, angine", dose: "Sur ordonnance, 3 à 5 jours", attention: "Ne pas arrêter avant la fin" },
{ nom: "Ciprofloxacine", pour: "Infection urinaire, diarrhée bactérienne", dose: "Sur ordonnance uniquement", attention: "Pas chez l'enfant, pas avec lait" },
{ nom: "Metronidazole (Flagyl)", pour: "Infection, diarrhée, infection vaginale", dose: "Sur ordonnance", attention: "ZÉRO alcool pendant + 48h après" },
{ nom: "Doxycycline", pour: "Infection, paludisme, acné", dose: "Sur ordonnance", attention: "Pas de lait, pas de soleil, pas enceinte" },
{ nom: "SRO - Sel de Réhydratation", pour: "Diarrhée, déshydratation", dose: "1 sachet dans 1L d'eau", attention: "Boire petit à petit" },
{ nom: "Artemether / Coartem", pour: "Paludisme", dose: "Sur test palu positif uniquement", attention: "Suivre ordonnance complète" },
{ nom: "Vitamine C", pour: "Fatigue, renforcer immunité", dose: "1 par jour", attention: "Ne remplace pas une bonne alimentation" },
{ nom: "Fer", pour: "Anémie, manque de fer", dose: "1 par jour avec jus d'orange", attention: "Pendant 2-3 mois. Constipation possible" },
{ nom: "Cetirizine (Zyrtec)", pour: "Allergie, nez qui coule, éternuements", dose: "1 par jour", attention: "Peut donner sommeil" },
{ nom: "Loratadine", pour: "Allergie", dose: "1 par jour", attention: "Moins de somnolence que Cetirizine" },
{ nom: "Ventoline", pour: "Asthme, crise - ouvre les bronches", dose: "2 bouffées en cas de crise", attention: "Si pas mieux en 10 min, hôpital" },
{ nom: "Seretide", pour: "Asthme - traitement de fond", dose: "2 bouffées matin et soir", attention: "Ne pas arrêter brutalement. Rincer bouche" },
{ nom: "Toplexil", pour: "Toux sèche", dose: "1 cuillère, 3x par jour", attention: "Pas si toux grasse. Somnolence" },
{ nom: "Rhinathiol", pour: "Toux grasse - aide à cracher", dose: "1 cuillère, 3x par jour", attention: "Boire beaucoup d'eau" },
{ nom: "Pivalone", pour: "Nez bouché, rhume", dose: "1 pulvérisation, 2x par jour", attention: "Pas plus de 7 jours" },
{ nom: "Nasonex", pour: "Allergie nez, sinus", dose: "1 pulvérisation, 1x par jour", attention: "Usage régulier, pas en crise" },
{ nom: "Amlodipine", pour: "Tension haute", dose: "1 par jour", attention: "Ne pas arrêter brutalement" },
{ nom: "Bisoprolol", pour: "Tension, coeur qui bat vite", dose: "1 par jour le matin", attention: "Ne jamais arrêter d'un coup" },
{ nom: "Furosemide (Lasilix)", pour: "Tension, oedème - fait uriner", dose: "1 par jour le matin", attention: "Boire, surveiller potassium" },
{ nom: "Metformine", pour: "Diabète type 2", dose: "1 à 2 par jour avec repas", attention: "Ne jamais arrêter sans médecin" },
{ nom: "Gliclazide", pour: "Diabète type 2", dose: "1 par jour avant petit-déjeuner", attention: "Risque hypoglycémie, manger régulièrement" },
{ nom: "Atorvastatine", pour: "Cholestérol", dose: "1 par jour le soir", attention: "Si douleurs muscles, voir médecin" },
{ nom: "Kardegic", pour: "Coeur - fluidifie le sang", dose: "1 par jour", attention: "Ne pas arrêter sans avis, risque saignement" },
{ nom: "Plavix", pour: "Coeur - anti-coagulant", dose: "1 par jour", attention: "Signaler au dentiste / chirurgien" },
{ nom: "Biafine", pour: "Brûlure, coup de soleil", dose: "Couche épaisse, 2-3x par jour", attention: "Pas sur plaie ouverte profonde" },
{ nom: "Betadine", pour: "Désinfection plaie", dose: "Appliquer sur plaie propre", attention: "Pas si allergie à l'iode" },
{ nom: "Cicalfate", pour: "Plaie, irritation peau", dose: "2x par jour", attention: "Peau propre et sèche" },
{ nom: "Diprosone", pour: "Eczéma, inflammation peau", dose: "Fine couche, 1-2x par jour", attention: "Pas sur visage sans avis, pas plus de 7 jours" },
{ nom: "Vitamine D", pour: "Os, fatigue, immunité", dose: "1 ampoule par mois ou selon médecin", attention: "Ne pas surdoser" },
{ nom: "Magnésium", pour: "Fatigue, crampes, stress", dose: "1 par jour", attention: "Peut donner diarrhée" },
{ nom: "Paracétamol + Vitamine C", pour: "Rhume, grippe, fatigue", dose: "1 sachet, 3x par jour", attention: "Comme Paracétamol, max 4g/jour" },
{ nom: "Efferalgan", pour: "Fièvre, douleur - Paracétamol effervescent", dose: "Comme Paracétamol", attention: "Contient du sel, attention tension" },
{ nom: "Nurofen", pour: "Douleur, fièvre - Ibuprofène", dose: "Comme Ibuprofène", attention: "Prendre avec nourriture" },
{ nom: "Doliprane Bébé", pour: "Fièvre bébé - Paracétamol sirop", dose: "Selon poids, voir notice", attention: "Ne jamais dépasser dose poids" },
{ nom: "Advil Liquigel", pour: "Douleur rapide - Ibuprofène liquide", dose: "Comme Ibuprofène", attention: "Prendre avec nourriture" },
{ nom: "Volatarene", pour: "Douleur muscle, entorse - Gel", dose: "Appliquer 3x par jour", attention: "Pas sur plaie, pas au soleil" },
{ nom: "Diclofenac", pour: "Douleur, inflammation forte", dose: "Sur ordonnance", attention: "Risque estomac, coeur" },
{ nom: "Ketoprofene", pour: "Douleur, inflammation", dose: "Sur ordonnance", attention: "Pas avec aspirine" },
{ nom: "Morphine", pour: "Douleur très forte, hôpital", dose: "Hôpital uniquement", attention: "Très dangereux, dépendance" },
{ nom: "Lamaline", pour: "Douleur - Paracétamol + Opium", dose: "Sur ordonnance", attention: "Somnolence, constipation" },
{ nom: "Efferalgan Codeine", pour: "Douleur forte", dose: "Sur ordonnance", attention: "Ne pas conduire" },
{ nom: "Primpéran", pour: "Vomissements, nausées", dose: "1 comprimé, 3x par jour", attention: "Pas plus de 5 jours" },
{ nom: "Vogalene", pour: "Vomissements, nausées", dose: "1 comprimé, 2-3x par jour", attention: "Somnolence" },
{ nom: "Motilium", pour: "Nausées, reflux, digestion lente", dose: "1 comprimé, 3x par jour", attention: "Pas si problème coeur" },
{ nom: "Lanzor", pour: "Brûlure estomac, reflux", dose: "1 par jour le matin", attention: "Comme Oméprazole" },
{ nom: "Inexium", pour: "Reflux, ulcère", dose: "1 par jour", attention: "Cure longue = médecin" },
{ nom: "Mopral", pour: "Brûlure estomac", dose: "1 par jour", attention: "Comme Oméprazole" },
{ nom: "Renitidine", pour: "Brûlure estomac", dose: "1-2 par jour", attention: "Sur avis médecin" },
{ nom: "Dulcolax", pour: "Constipation - laxatif", dose: "1 comprimé le soir", attention: "Pas plus de 3 jours d'affilée" },
{ nom: "Microlax", pour: "Constipation - lavement rapide", dose: "1 tube", attention: "Pas d'usage régulier" },
{ nom: "Lactulose", pour: "Constipation douce", dose: "1 cuillère par jour", attention: "Boire beaucoup d'eau" },
{ nom: "Charbon actif", pour: "Intoxication, gaz, diarrhée", dose: "Selon notice, urgence", attention: "Hôpital si intoxication grave" },
{ nom: "Ultra-Levure", pour: "Diarrhée - probiotique", dose: "1 gélule, 2x par jour", attention: "Boire beaucoup d'eau" },
{ nom: "Pénicilline V", pour: "Angine, infection bouche", dose: "Sur ordonnance", attention: "Allergie pénicilline" },
{ nom: "Ceftriaxone (Rocéphine)", pour: "Infection grave - injection", dose: "Hôpital / infirmier", attention: "Sur ordonnance uniquement" },
{ nom: "Clamoxyl", pour: "Infection - Amoxicilline", dose: "Sur ordonnance", attention: "Comme Amoxicilline" },
{ nom: "Zithromax", pour: "Infection - Azithromycine", dose: "Sur ordonnance", attention: "Comme Azithromycine" },
{ nom: "Bactrim", pour: "Infection urinaire, infection", dose: "Sur ordonnance", attention: "Boire beaucoup d'eau, allergie" },
{ nom: "Furadantine", pour: "Infection urinaire", dose: "Sur ordonnance", attention: "Urines foncées, normal" },
{ nom: "Monuril", pour: "Infection urinaire femme - 1 dose", dose: "1 sachet unique", attention: "Si pas mieux en 2 jours, médecin" },
{ nom: "Tavanix", pour: "Infection grave", dose: "Sur ordonnance", attention: "Pas de sport, risque tendon" },
{ nom: "Aerius", pour: "Allergie", dose: "1 par jour", attention: "Moins de sommeil que Zyrtec" },
{ nom: "Xyzall", pour: "Allergie", dose: "1 par jour", attention: "Peut donner sommeil" },
{ nom: "Telfast", pour: "Allergie", dose: "1 par jour", attention: "Ne pas prendre avec jus de pamplemousse" },
{ nom: "Bronchodual", pour: "Asthme, crise", dose: "2 bouffées en crise", attention: "Comme Ventoline" },
{ nom: "Flixotide", pour: "Asthme - fond", dose: "2 bouffées matin et soir", attention: "Rincer bouche après" },
{ nom: "Singulair", pour: "Asthme, allergie", dose: "1 par jour le soir", attention: "Sur avis médecin" },
{ nom: "Rhinocort", pour: "Allergie nez", dose: "1 pulvérisation par jour", attention: "Usage régulier" },
{ nom: "Aldactone", pour: "Tension, oedème", dose: "1 par jour", attention: "Surveiller potassium" },
{ nom: "Aprovel", pour: "Tension haute", dose: "1 par jour", attention: "Pas enceinte" },
{ nom: "Coversyl", pour: "Tension, coeur", dose: "1 par jour", attention: "Toux sèche possible" },
{ nom: "Lercanidipine", pour: "Tension", dose: "1 par jour", attention: "Pas de pamplemousse" },
{ nom: "Lisinopril", pour: "Tension, coeur", dose: "1 par jour", attention: "Toux, vertiges" },
{ nom: "Atenolol", pour: "Tension, coeur", dose: "1 par jour", attention: "Ne jamais arrêter d'un coup" },
{ nom: "Lodoz", pour: "Tension", dose: "1 par jour", attention: "Ne jamais arrêter d'un coup" },
{ nom: "Januvia", pour: "Diabète type 2", dose: "1 par jour", attention: "Sur avis médecin" },
{ nom: "Glucophage", pour: "Diabète - Metformine", dose: "Comme Metformine", attention: "Avec repas" },
{ nom: "Diamicron", pour: "Diabète - Gliclazide", dose: "Comme Gliclazide", attention: "Manger régulièrement" },
{ nom: "Insuline", pour: "Diabète type 1", dose: "Sur ordonnance, selon glycémie", attention: "Vérifier glycémie, ne jamais oublier de manger" },
{ nom: "Simvastatine", pour: "Cholestérol", dose: "1 par jour le soir", attention: "Douleurs muscles = médecin" },
{ nom: "Crestor", pour: "Cholestérol", dose: "1 par jour", attention: "Comme Atorvastatine" },
{ nom: "Aspégic", pour: "Fièvre, douleur - Aspirine", dose: "Comme Aspirine", attention: "Pas chez l'enfant" },
{ nom: "Dafalgan", pour: "Fièvre, douleur - Paracétamol", dose: "Comme Paracétamol", attention: "Max 4g/jour" }, 
{ nom: "Amoxicilline + Acide Clavulanique", pour: "Infection - Augmentin générique", dose: "Sur ordonnance", attention: "Finir la cure" },
{ nom: "Oracilline", pour: "Angine, infection", dose: "Sur ordonnance", attention: "Allergie pénicilline" },
{ nom: "Josacine", pour: "Infection, angine - si allergie pénicilline", dose: "Sur ordonnance", attention: "Ne pas arrêter avant la fin" },
{ nom: "Rulid", pour: "Infection respiratoire", dose: "Sur ordonnance", attention: "Finir la cure" },
{ nom: "Pyostacine", pour: "Infection peau, angine", dose: "Sur ordonnance", attention: "Finir la cure" },
{ nom: "Zinnat", pour: "Infection, sinusite, otite", dose: "Sur ordonnance", attention: "Prendre avec nourriture" },
{ nom: "Oflocet", pour: "Infection urinaire, infection", dose: "Sur ordonnance", attention: "Pas de sport, pas de soleil" },
{ nom: "Ciflox", pour: "Infection urinaire", dose: "Sur ordonnance", attention: "Comme Ciprofloxacine" },
{ nom: "Fungizone", pour: "Mycose bouche, infection champignon", dose: "Sur ordonnance", attention: "Garder en bouche 2 min" },
{ nom: "Triflucan", pour: "Mycose", dose: "Sur ordonnance", attention: "Sur avis médecin" },
{ nom: "Lamisil", pour: "Mycose peau, pied d'athlète", dose: "1x par jour pendant 1-2 semaines", attention: "Pieds propres et secs" },
{ nom: "Pevaryl", pour: "Mycose peau", dose: "2x par jour", attention: "Continuer 2 semaines après guérison" },
{ nom: "Daktarin", pour: "Mycose bouche, peau", dose: "2-3x par jour", attention: "Ne pas avaler tout de suite" },
{ nom: "Meteospasmyl", pour: "Gaz, ballonnements, douleurs ventre", dose: "1 gélule, 2-3x par jour", attention: "Si fièvre, voir médecin" },
{ nom: "Phloroglucinol", pour: "Crampes - Spasfon générique", dose: "Comme Spasfon", attention: "Comme Spasfon" },
{ nom: "Librax", pour: "Douleurs ventre, stress digestif", dose: "Sur ordonnance", attention: "Somnolence" },
{ nom: "Colopeg", pour: "Préparation coloscopie, constipation forte", dose: "Sur ordonnance", attention: "Boire beaucoup d'eau" },
{ nom: "Movicol", pour: "Constipation", dose: "1 sachet par jour", attention: "Boire beaucoup d'eau" },
{ nom: "Transipeg", pour: "Constipation", dose: "1 sachet par jour", attention: "Boire beaucoup d'eau" },
{ nom: "Pansement Gastrique", pour: "Brûlure estomac - pansement", dose: "1 sachet après repas", attention: "Espacer des autres médicaments" },
{ nom: "Phosphalugel", pour: "Brûlure estomac, reflux", dose: "1 dose, 2-3x par jour", attention: "Pas avec autres médicaments" },
{ nom: "Rennie", pour: "Brûlure estomac rapide", dose: "1-2 comprimés à croquer", attention: "Ne pas dépasser 10/jour" },
{ nom: "Tums", pour: "Brûlure estomac", dose: "1-2 à croquer", attention: "Comme Rennie" },
{ nom: "Eucarbon", pour: "Constipation, gaz", dose: "1-2 comprimés", attention: "Ne pas mâcher" },
{ nom: "Duspatalin", pour: "Douleurs ventre, colon irritable", dose: "1 comprimé, 2x par jour", attention: "Prendre avant repas" },
{ nom: "Aldomet", pour: "Tension grossesse", dose: "Sur ordonnance", attention: "Surveillance médecin" },
{ nom: "Methyldopa", pour: "Tension", dose: "Sur ordonnance", attention: "Somnolence" },
{ nom: "Exforge", pour: "Tension - 2 médicaments en 1", dose: "1 par jour", attention: "Ne jamais arrêter d'un coup" },
{ nom: "Cozaar", pour: "Tension", dose: "1 par jour", attention: "Pas enceinte" },
{ nom: "Tareg", pour: "Tension, coeur", dose: "1 par jour", attention: "Pas enceinte" },
{ nom: "Zestril", pour: "Tension, coeur", dose: "1 par jour", attention: "Toux possible" },
{ nom: "Triatec", pour: "Tension, coeur après infarctus", dose: "1 par jour", attention: "Toux, vertiges" },
{ nom: "Cardensiel", pour: "Tension, coeur - Bêtabloquant", dose: "1 par jour", attention: "Ne jamais arrêter d'un coup" },
{ nom: "Sectral", pour: "Tension, coeur", dose: "1 par jour", attention: "Ne jamais arrêter d'un coup" },
{ nom: "Detensiel", pour: "Tension, coeur", dose: "1 par jour", attention: "Ne jamais arrêter d'un coup" },
{ nom: "Isoptine", pour: "Tension, coeur qui bat vite", dose: "Sur ordonnance", attention: "Ne jamais arrêter d'un coup" },
{ nom: "Tildiem", pour: "Tension, angine poitrine", dose: "1 par jour", attention: "Ne jamais arrêter d'un coup" },
{ nom: "Monocord", pour: "Angine poitrine, coeur", dose: "1 par jour", attention: "Maux de tête au début" },
{ nom: "Natispray", pour: "Crise angine poitrine - urgence", dose: "1 spray sous la langue", attention: "Si pas mieux en 5 min, appeler secours" },
{ nom: "Previscan", pour: "Fluidifie le sang - anti-coagulant", dose: "Sur ordonnance, selon INR", attention: "Prise de sang régulière, attention saignement" },
{ nom: "Sintrom", pour: "Fluidifie le sang", dose: "Sur ordonnance, selon INR", attention: "Prise de sang régulière" },
{ nom: "Eliquis", pour: "Fluidifie le sang - nouveau", dose: "2x par jour", attention: "Ne pas oublier de dose" },
{ nom: "Xarelto", pour: "Fluidifie le sang", dose: "1 par jour avec repas", attention: "Ne pas arrêter sans avis" },
{ nom: "Lovenox", pour: "Fluidifie le sang - injection", dose: "Injection, sur ordonnance", attention: "Infirmier, ne pas masser" },
{ nom: "Daflon", pour: "Jambes lourdes, varices, hémorroïdes", dose: "2 par jour", attention: "Marcher, éviter debout longtemps" },
{ nom: "Ginkor Fort", pour: "Jambes lourdes, hémorroïdes", dose: "2 par jour", attention: "Comme Daflon" },
{ nom: "Titanoreine", pour: "Hémorroïdes", dose: "Crème 2x par jour", attention: "Si sang, voir médecin" },
{ nom: "Proctolog", pour: "Hémorroïdes", dose: "Suppositoire 2x par jour", attention: "Si pas mieux en 7 jours, médecin" },
{ nom: "Doliprane Suppo", pour: "Fièvre - suppositoire", dose: "Selon poids", attention: "Comme Paracétamol" },
{ nom: "Efferalgan Vitamine C", pour: "Rhume, grippe", dose: "1 sachet, 3x par jour", attention: "Max 4g paracétamol/jour" },
{ nom: "Actifed", pour: "Rhume, nez bouché, allergie", dose: "1 comprimé, 3x par jour", attention: "Somnolence, pas plus de 5 jours" },
{ nom: "Fervex", pour: "Rhume, grippe, fièvre", dose: "1 sachet, 3x par jour", attention: "Max paracétamol, somnolence" },
{ nom: "Humex", pour: "Rhume, nez bouché", dose: "1 comprimé, 2-3x par jour", attention: "Pas plus de 5 jours" },
{ nom: "Doliprane Rhume", pour: "Rhume, fièvre, nez bouché", dose: "1 comprimé, 3x par jour", attention: "Somnolence" },
{ nom: "Bronchocalme", pour: "Toux sèche", dose: "1 cuillère, 3x par jour", attention: "Somnolence" },
{ nom: "Stodal", pour: "Toux sèche et grasse - homéopathie", dose: "1 cuillère, 3-5x par jour", attention: "Boire beaucoup d'eau" },
{ nom: "Helicidine", pour: "Toux sèche et grasse", dose: "1 cuillère, 3x par jour", attention: "Boire beaucoup d'eau" },
{ nom: "Tussipax", pour: "Toux", dose: "1 cuillère, 3x par jour", attention: "Somnolence" },
{ nom: "Mucomyst", pour: "Toux grasse - fluidifie", dose: "1 sachet, 3x par jour", attention: "Boire beaucoup d'eau" },
{ nom: "Fluimucil", pour: "Toux grasse", dose: "1 sachet, 2x par jour", attention: "Boire beaucoup d'eau" },
{ nom: "Maxilase", pour: "Mal de gorge, inflammation", dose: "1 comprimé, 3x par jour", attention: "Si fièvre + 2 jours, médecin" },
{ nom: "Strepsils", pour: "Mal de gorge", dose: "1 pastille, 4-6x par jour", attention: "Diabète = version sans sucre" },
{ nom: "Lysopaïne", pour: "Mal de gorge", dose: "1 pastille, 3-6x par jour", attention: "Ne pas dépasser 5 jours" },
{ nom: "Colludol", pour: "Mal de gorge - spray", dose: "2 pulvérisations, 3x par jour", attention: "Ne pas avaler" },
{ nom: "Hexaspray", pour: "Mal de gorge", dose: "2 pulvérisations, 3x par jour", attention: "Ne pas avaler" },
{ nom: "Doliprane Mal de Gorge", pour: "Mal de gorge, fièvre", dose: "Comme Paracétamol", attention: "Max 4g/jour" },
{ nom: "Euphon", pour: "Voix enrouée, mal de gorge", dose: "1 pastille, 4x par jour", attention: "Ne pas dépasser 5 jours" },
{ nom: "Lysomucil", pour: "Toux grasse", dose: "1 sachet, 3x par jour", attention: "Boire beaucoup d'eau" },
{ nom: "Surbronc", pour: "Toux grasse", dose: "1 cuillère, 3x par jour", attention: "Boire beaucoup d'eau" },
{ nom: "Terpine Gonin", pour: "Toux grasse", dose: "1 cuillère, 3x par jour", attention: "Contient alcool" },
{ nom: "Donormyl", pour: "Insomnie - pour dormir", dose: "1 comprimé le soir", attention: "Ne pas conduire, pas plus de 5 jours" },
{ nom: "Melatonine", pour: "Sommeil, jet lag", dose: "1 par jour le soir", attention: "Ne pas conduire après" },
{ nom: "Euphytose", pour: "Stress, sommeil léger", dose: "1-2 comprimés le soir", attention: "Somnolence" },
{ nom: "Spasmine", pour: "Stress, sommeil", dose: "1-2 par jour", attention: "Somnolence" },
{ nom: "Seroplex", pour: "Dépression, anxiété", dose: "Sur ordonnance", attention: "Ne jamais arrêter d'un coup" },
{ nom: "Deroxat", pour: "Dépression, anxiété", dose: "Sur ordonnance", attention: "Ne jamais arrêter d'un coup" },
{ nom: "Zoloft", pour: "Dépression, anxiété", dose: "Sur ordonnance", attention: "Ne jamais arrêter d'un coup" },
{ nom: "Lexomil", pour: "Anxiété, stress fort", dose: "Sur ordonnance", attention: "Dépendance, somnolence, ne pas conduire" },
{ nom: "Xanax", pour: "Anxiété, crise de panique", dose: "Sur ordonnance", attention: "Dépendance, ne jamais arrêter d'un coup" },
{ nom: "Temesta", pour: "Anxiété, sommeil", dose: "Sur ordonnance", attention: "Dépendance, somnolence" },
{ nom: "Stilnox", pour: "Insomnie sévère", dose: "Sur ordonnance, 1 le soir", attention: "Ne pas conduire, dépendance" },
{ nom: "Imovane", pour: "Insomnie", dose: "Sur ordonnance", attention: "Goût amer, somnolence" },
{ nom: "Dépakine", pour: "Épilepsie", dose: "Sur ordonnance", attention: "Ne jamais arrêter d'un coup, prise de sang" },
{ nom: "Tegretol", pour: "Épilepsie, douleur nerf", dose: "Sur ordonnance", attention: "Ne jamais arrêter d'un coup" },
{ nom: "Rivotril", pour: "Épilepsie, anxiété", dose: "Sur ordonnance", attention: "Dépendance, somnolence" },
{ nom: "Lyrica", pour: "Douleur nerf, épilepsie", dose: "Sur ordonnance", attention: "Somnolence, vertiges" },
{ nom: "Neurontin", pour: "Douleur nerf, épilepsie", dose: "Sur ordonnance", attention: "Somnolence" },
{ nom: "Dafalgan Codéine", pour: "Douleur forte", dose: "Sur ordonnance", attention: "Somnolence, constipation" },
{ nom: "Zantac", pour: "Brûlure estomac", dose: "Sur avis médecin", attention: "Comme Ranitidine" },
{ nom: "Cytotec", pour: "Ulcère, protection estomac", dose: "Sur ordonnance", attention: "Jamais enceinte" },
{ nom: "Ulcogant", pour: "Ulcère, reflux", dose: "1 sachet, 4x par jour", attention: "Espacer des autres médicaments" },
{ nom: "Gynéco - Polygynax", pour: "Infection vaginale", dose: "Sur ordonnance, 1 ovule le soir", attention: "Ne pas arrêter avant la fin" },
{ nom: "Miconazole Ovule", pour: "Mycose vaginale", dose: "1 ovule le soir, 3 jours", attention: "Ne pas arrêter avant la fin" },
{ nom: "Gynéco - Betadine Ovule", pour: "Infection vaginale", dose: "Sur ordonnance", attention: "Allergie iode" },
{ nom: "Pilule - Minidril", pour: "Contraception", dose: "1 par jour à heure fixe", attention: "Ne pas oublier, voir médecin" },
{ nom: "Pilule du Lendemain - Norlevo", pour: "Contraception d'urgence", dose: "1 comprimé le plus tôt possible", attention: "Dans les 72h max, ne remplace pas pilule" },
{ nom: "Acide Folique", pour: "Grossesse, anémie", dose: "1 par jour", attention: "Important avant et pendant grossesse" },
{ nom: "Tardyferon", pour: "Anémie grossesse - Fer", dose: "1 par jour", attention: "Constipation, avec jus d'orange" },
{ nom: "Calcium + Vitamine D", pour: "Os, grossesse, âge", dose: "1 par jour", attention: "Ne pas surdoser" },
{ nom: "Vitamine B12", pour: "Fatigue, anémie, végétalien", dose: "1 par jour", attention: "Sur avis médecin" }, 
],  
en: [
{ nom: "Paracetamol", pour: "Fever and mild pain", dose: "Adult: 500mg - 1000mg, max 3x per day", attention: "Do not exceed 4g/day. Dangerous for liver" },
{ nom: "Doliprane", pour: "Fever, pain - This is Paracetamol", dose: "Same as Paracetamol", attention: "Do not combine with another paracetamol" },
{ nom: "Ibuprofen", pour: "Pain, inflammation, fever", dose: "Adult: 200-400mg, max 3x per day", attention: "Take with food. Not if ulcer, pregnancy" },
{ nom: "Advil", pour: "Pain, inflammation - This is Ibuprofen", dose: "Same as Ibuprofen", attention: "Do not exceed 1200mg/day without advice" },
{ nom: "Aspirin", pour: "Pain, fever, heart", dose: "On doctor advice only", attention: "Not for children. Bleeding risk" },
{ nom: "Tramadol", pour: "Strong pain", dose: "On prescription only", attention: "Addiction risk, drowsiness" },
{ nom: "Codoliprane", pour: "Strong pain - Paracetamol + Codeine", dose: "On prescription", attention: "Drowsiness, constipation, do not drive" },
{ nom: "Spasfon", pour: "Cramps, belly spasms", dose: "2 tablets, 3x per day", attention: "If fever + strong pain, see doctor" },
{ nom: "Smecta", pour: "Diarrhea", dose: "1 sachet, 3x per day", attention: "Drink a lot of water. If blood, hospital" },
{ nom: "Imodium", pour: "Diarrhea - stops diarrhea", dose: "1 capsule after each stool, max 6/day", attention: "Not if fever + blood in stools" },
{ nom: "Omeprazole", pour: "Heartburn, ulcer, reflux", dose: "1 per day in the morning before eating", attention: "Long cure = doctor advice" },
{ nom: "Maalox", pour: "Heartburn", dose: "1 sachet after meal", attention: "Do not take with other medicines" },
{ nom: "Gaviscon", pour: "Reflux, heartburn", dose: "1 sachet after meal and at bedtime", attention: "If not better in 7 days, see doctor" },
{ nom: "Forlax", pour: "Constipation", dose: "1 sachet per day", attention: "Drink a lot of water" },
{ nom: "Debridat", pour: "Belly pain, transit", dose: "1 tablet, 3x per day", attention: "On doctor advice" },
{ nom: "Amoxicillin", pour: "Bacterial infection - Angina, ear, urinary", dose: "On prescription only", attention: "Penicillin allergy. Finish all the box" },
{ nom: "Augmentin", pour: "Strong bacterial infection", dose: "On prescription only", attention: "Take with food. Finish the cure" },
{ nom: "Azithromycin", pour: "Respiratory infection, angina", dose: "On prescription, 3 to 5 days", attention: "Do not stop before the end" },
{ nom: "Ciprofloxacin", pour: "Urinary infection, bacterial diarrhea", dose: "On prescription only", attention: "Not for children, not with milk" },
{ nom: "Metronidazole (Flagyl)", pour: "Infection, diarrhea, vaginal infection", dose: "On prescription", attention: "ZERO alcohol during + 48h after" },
{ nom: "Doxycycline", pour: "Infection, malaria, acne", dose: "On prescription", attention: "No milk, no sun, not pregnant" },
{ nom: "ORS - Rehydration Salt", pour: "Diarrhea, dehydration", dose: "1 sachet in 1L of water", attention: "Drink little by little" },
{ nom: "Artemether / Coartem", pour: "Malaria", dose: "On positive malaria test only", attention: "Follow full prescription" },
{ nom: "Vitamin C", pour: "Fatigue, boost immunity", dose: "1 per day", attention: "Does not replace good food" },
{ nom: "Iron", pour: "Anemia, lack of iron", dose: "1 per day with orange juice", attention: "For 2-3 months. Constipation possible" },
{ nom: "Cetirizine (Zyrtec)", pour: "Allergy, runny nose, sneezing", dose: "1 per day", attention: "May cause sleepiness" },
{ nom: "Loratadine", pour: "Allergy", dose: "1 per day", attention: "Less sleepiness than Cetirizine" },
{ nom: "Ventolin", pour: "Asthma, crisis - opens bronchi", dose: "2 puffs in case of crisis", attention: "If not better in 10 min, hospital" },
{ nom: "Seretide", pour: "Asthma - background treatment", dose: "2 puffs morning and evening", attention: "Do not stop suddenly. Rinse mouth" },
{ nom: "Toplexil", pour: "Dry cough", dose: "1 spoon, 3x per day", attention: "Not if wet cough. Drowsiness" },
{ nom: "Rhinathiol", pour: "Wet cough - helps cough up", dose: "1 spoon, 3x per day", attention: "Drink a lot of water" },
{ nom: "Pivalone", pour: "Blocked nose, cold", dose: "1 spray, 2x per day", attention: "Not more than 7 days" },
{ nom: "Nasonex", pour: "Nose allergy, sinus", dose: "1 spray, 1x per day", attention: "Regular use, not in crisis" },
{ nom: "Amlodipine", pour: "High blood pressure", dose: "1 per day", attention: "Do not stop suddenly" },
{ nom: "Bisoprolol", pour: "Blood pressure, fast heart", dose: "1 per day in the morning", attention: "Never stop suddenly" },
{ nom: "Furosemide (Lasix)", pour: "Blood pressure, edema - makes urinate", dose: "1 per day in the morning", attention: "Drink, watch potassium" },
{ nom: "Metformin", pour: "Diabetes type 2", dose: "1 to 2 per day with meal", attention: "Never stop without doctor" },
{ nom: "Gliclazide", pour: "Diabetes type 2", dose: "1 per day before breakfast", attention: "Hypoglycemia risk, eat regularly" },
{ nom: "Atorvastatin", pour: "Cholesterol", dose: "1 per day in the evening", attention: "If muscle pain, see doctor" },
{ nom: "Kardegic", pour: "Heart - thins blood", dose: "1 per day", attention: "Do not stop without advice, bleeding risk" },
{ nom: "Plavix", pour: "Heart - anti-clotting", dose: "1 per day", attention: "Tell dentist / surgeon" },
{ nom: "Biafine", pour: "Burn, sunburn", dose: "Thick layer, 2-3x per day", attention: "Not on deep open wound" },
{ nom: "Betadine", pour: "Wound disinfection", dose: "Apply on clean wound", attention: "Not if iodine allergy" },
{ nom: "Cicalfate", pour: "Wound, skin irritation", dose: "2x per day", attention: "Clean and dry skin" },
{ nom: "Diprosone", pour: "Eczema, skin inflammation", dose: "Thin layer, 1-2x per day", attention: "Not on face without advice, not more than 7 days" },
{ nom: "Vitamin D", pour: "Bones, fatigue, immunity", dose: "1 ampoule per month or as doctor says", attention: "Do not overdose" },
{ nom: "Magnesium", pour: "Fatigue, cramps, stress", dose: "1 per day", attention: "May cause diarrhea" },
{ nom: "Paracetamol + Vitamin C", pour: "Cold, flu, fatigue", dose: "1 sachet, 3x per day", attention: "Like Paracetamol, max 4g/day" },
{ nom: "Efferalgan", pour: "Fever, pain - Effervescent Paracetamol", dose: "Same as Paracetamol", attention: "Contains salt, careful with blood pressure" },
{ nom: "Nurofen", pour: "Pain, fever - Ibuprofen", dose: "Same as Ibuprofen", attention: "Take with food" },
{ nom: "Doliprane Baby", pour: "Baby fever - Paracetamol syrup", dose: "By weight, see leaflet", attention: "Never exceed weight dose" },
{ nom: "Advil Liquigel", pour: "Fast pain - Liquid Ibuprofen", dose: "Same as Ibuprofen", attention: "Take with food" },
{ nom: "Voltaren", pour: "Muscle pain, sprain - Gel", dose: "Apply 3x per day", attention: "Not on wound, not in sun" },
{ nom: "Diclofenac", pour: "Pain, strong inflammation", dose: "On prescription", attention: "Stomach, heart risk" },
{ nom: "Ketoprofen", pour: "Pain, inflammation", dose: "On prescription", attention: "Not with aspirin" },
{ nom: "Morphine", pour: "Very strong pain, hospital", dose: "Hospital only", attention: "Very dangerous, addiction" },
{ nom: "Lamaline", pour: "Pain - Paracetamol + Opium", dose: "On prescription", attention: "Drowsiness, constipation" },
{ nom: "Efferalgan Codeine", pour: "Strong pain", dose: "On prescription", attention: "Do not drive" },
{ nom: "Primperan", pour: "Vomiting, nausea", dose: "1 tablet, 3x per day", attention: "Not more than 5 days" },
{ nom: "Vogalene", pour: "Vomiting, nausea", dose: "1 tablet, 2-3x per day", attention: "Drowsiness" },
{ nom: "Motilium", pour: "Nausea, reflux, slow digestion", dose: "1 tablet, 3x per day", attention: "Not if heart problem" },
{ nom: "Lanzor", pour: "Heartburn, reflux", dose: "1 per day in the morning", attention: "Like Omeprazole" },
{ nom: "Inexium", pour: "Reflux, ulcer", dose: "1 per day", attention: "Long cure = doctor" },
{ nom: "Mopral", pour: "Heartburn", dose: "1 per day", attention: "Like Omeprazole" },
{ nom: "Ranitidine", pour: "Heartburn", dose: "1-2 per day", attention: "On doctor advice" },
{ nom: "Dulcolax", pour: "Constipation - laxative", dose: "1 tablet in the evening", attention: "Not more than 3 days in a row" },
{ nom: "Microlax", pour: "Constipation - fast enema", dose: "1 tube", attention: "No regular use" },
{ nom: "Lactulose", pour: "Gentle constipation", dose: "1 spoon per day", attention: "Drink a lot of water" },
{ nom: "Activated Charcoal", pour: "Poisoning, gas, diarrhea", dose: "By leaflet, emergency", attention: "Hospital if serious poisoning" },
{ nom: "Ultra-Levure", pour: "Diarrhea - probiotic", dose: "1 capsule, 2x per day", attention: "Drink a lot of water" },
{ nom: "Penicillin V", pour: "Angina, mouth infection", dose: "On prescription", attention: "Penicillin allergy" },
{ nom: "Ceftriaxone (Rocephin)", pour: "Serious infection - injection", dose: "Hospital / nurse", attention: "On prescription only" },
{ nom: "Clamoxyl", pour: "Infection - Amoxicillin", dose: "On prescription", attention: "Like Amoxicillin" },
{ nom: "Zithromax", pour: "Infection - Azithromycin", dose: "On prescription", attention: "Like Azithromycin" },
{ nom: "Bactrim", pour: "Urinary infection, infection", dose: "On prescription", attention: "Drink a lot of water, allergy" },
{ nom: "Furadantine", pour: "Urinary infection", dose: "On prescription", attention: "Dark urine, normal" },
{ nom: "Monuril", pour: "Urinary infection women - 1 dose", dose: "1 sachet only", attention: "If not better in 2 days, doctor" },
{ nom: "Tavanic", pour: "Serious infection", dose: "On prescription", attention: "No sport, tendon risk" },
{ nom: "Aerius", pour: "Allergy", dose: "1 per day", attention: "Less sleepiness than Zyrtec" },
{ nom: "Xyzall", pour: "Allergy", dose: "1 per day", attention: "May cause sleepiness" },
{ nom: "Telfast", pour: "Allergy", dose: "1 per day", attention: "Do not take with grapefruit juice" },
{ nom: "Bronchodual", pour: "Asthma, crisis", dose: "2 puffs in crisis", attention: "Like Ventolin" },
{ nom: "Flixotide", pour: "Asthma - background", dose: "2 puffs morning and evening", attention: "Rinse mouth after" },
{ nom: "Singulair", pour: "Asthma, allergy", dose: "1 per day in the evening", attention: "On doctor advice" },
{ nom: "Rhinocort", pour: "Nose allergy", dose: "1 spray per day", attention: "Regular use" },
{ nom: "Aldactone", pour: "Blood pressure, edema", dose: "1 per day", attention: "Watch potassium" },
{ nom: "Aprovel", pour: "High blood pressure", dose: "1 per day", attention: "Not pregnant" },
{ nom: "Coversyl", pour: "Blood pressure, heart", dose: "1 per day", attention: "Dry cough possible" },
{ nom: "Lercanidipine", pour: "Blood pressure", dose: "1 per day", attention: "No grapefruit" },
{ nom: "Lisinopril", pour: "Blood pressure, heart", dose: "1 per day", attention: "Cough, dizziness" },
{ nom: "Atenolol", pour: "Blood pressure, heart", dose: "1 per day", attention: "Never stop suddenly" },
{ nom: "Lodoz", pour: "Blood pressure", dose: "1 per day", attention: "Never stop suddenly" },
{ nom: "Januvia", pour: "Diabetes type 2", dose: "1 per day", attention: "On doctor advice" },
{ nom: "Glucophage", pour: "Diabetes - Metformin", dose: "Like Metformin", attention: "With meal" },
{ nom: "Diamicron", pour: "Diabetes - Gliclazide", dose: "Like Gliclazide", attention: "Eat regularly" },
{ nom: "Insulin", pour: "Diabetes type 1", dose: "On prescription, by blood sugar", attention: "Check blood sugar, never skip eating" },
{ nom: "Simvastatin", pour: "Cholesterol", dose: "1 per day in the evening", attention: "Muscle pain = doctor" },
{ nom: "Crestor", pour: "Cholesterol", dose: "1 per day", attention: "Like Atorvastatin" },
{ nom: "Aspegic", pour: "Fever, pain - Aspirin", dose: "Like Aspirin", attention: "Not for children" },
{ nom: "Dafalgan", pour: "Fever, pain - Paracetamol", dose: "Like Paracetamol", attention: "Max 4g/day" },
{ nom: "Amoxicillin + Clavulanic Acid", pour: "Infection - Generic Augmentin", dose: "On prescription", attention: "Finish the cure" },
{ nom: "Oracillin", pour: "Angina, infection", dose: "On prescription", attention: "Penicillin allergy" },
{ nom: "Josacine", pour: "Infection, angina - if penicillin allergy", dose: "On prescription", attention: "Do not stop before the end" },
{ nom: "Rulid", pour: "Respiratory infection", dose: "On prescription", attention: "Finish the cure" },
{ nom: "Pyostacine", pour: "Skin infection, angina", dose: "On prescription", attention: "Finish the cure" },
{ nom: "Zinnat", pour: "Infection, sinusitis, ear infection", dose: "On prescription", attention: "Take with food" },
{ nom: "Oflocet", pour: "Urinary infection, infection", dose: "On prescription", attention: "No sport, no sun" },
{ nom: "Ciflox", pour: "Urinary infection", dose: "On prescription", attention: "Like Ciprofloxacin" },
{ nom: "Fungizone", pour: "Mouth fungus, fungal infection", dose: "On prescription", attention: "Keep in mouth 2 min" },
{ nom: "Triflucan", pour: "Fungus", dose: "On prescription", attention: "On doctor advice" },
{ nom: "Lamisil", pour: "Skin fungus, athlete's foot", dose: "1x per day for 1-2 weeks", attention: "Clean and dry feet" },
{ nom: "Pevaryl", pour: "Skin fungus", dose: "2x per day", attention: "Continue 2 weeks after healing" },
{ nom: "Daktarin", pour: "Mouth fungus, skin", dose: "2-3x per day", attention: "Do not swallow immediately" },
{ nom: "Meteospasmyl", pour: "Gas, bloating, belly pain", dose: "1 capsule, 2-3x per day", attention: "If fever, see doctor" },
{ nom: "Phloroglucinol", pour: "Cramps - Generic Spasfon", dose: "Like Spasfon", attention: "Like Spasfon" },
{ nom: "Librax", pour: "Belly pain, digestive stress", dose: "On prescription", attention: "Drowsiness" },
{ nom: "Colopeg", pour: "Colonoscopy prep, strong constipation", dose: "On prescription", attention: "Drink a lot of water" },
{ nom: "Movicol", pour: "Constipation", dose: "1 sachet per day", attention: "Drink a lot of water" },
{ nom: "Transipeg", pour: "Constipation", dose: "1 sachet per day", attention: "Drink a lot of water" },
{ nom: "Gastric Dressing", pour: "Heartburn - dressing", dose: "1 sachet after meal", attention: "Space from other medicines" },
{ nom: "Phosphalugel", pour: "Heartburn, reflux", dose: "1 dose, 2-3x per day", attention: "Not with other medicines" },
{ nom: "Rennie", pour: "Fast heartburn", dose: "1-2 chewable tablets", attention: "Do not exceed 10/day" },
{ nom: "Tums", pour: "Heartburn", dose: "1-2 chewable", attention: "Like Rennie" },
{ nom: "Eucarbon", pour: "Constipation, gas", dose: "1-2 tablets", attention: "Do not chew" },
{ nom: "Duspatalin", pour: "Belly pain, irritable colon", dose: "1 tablet, 2x per day", attention: "Take before meal" },
{ nom: "Aldomet", pour: "Pregnancy blood pressure", dose: "On prescription", attention: "Doctor monitoring" },
{ nom: "Methyldopa", pour: "Blood pressure", dose: "On prescription", attention: "Drowsiness" },
{ nom: "Exforge", pour: "Blood pressure - 2 medicines in 1", dose: "1 per day", attention: "Never stop suddenly" },
{ nom: "Cozaar", pour: "Blood pressure", dose: "1 per day", attention: "Not pregnant" },
{ nom: "Tareg", pour: "Blood pressure, heart", dose: "1 per day", attention: "Not pregnant" },
{ nom: "Zestril", pour: "Blood pressure, heart", dose: "1 per day", attention: "Cough possible" },
{ nom: "Triatec", pour: "Blood pressure, heart after infarct", dose: "1 per day", attention: "Cough, dizziness" },
{ nom: "Cardensiel", pour: "Blood pressure, heart - Betablocker", dose: "1 per day", attention: "Never stop suddenly" },
{ nom: "Sectral", pour: "Blood pressure, heart", dose: "1 per day", attention: "Never stop suddenly" },
{ nom: "Detensiel", pour: "Blood pressure, heart", dose: "1 per day", attention: "Never stop suddenly" },
{ nom: "Isoptine", pour: "Blood pressure, fast heart", dose: "On prescription", attention: "Never stop suddenly" },
{ nom: "Tildiem", pour: "Blood pressure, chest pain", dose: "1 per day", attention: "Never stop suddenly" },
{ nom: "Monocord", pour: "Chest pain, heart", dose: "1 per day", attention: "Headache at start" },
{ nom: "Natispray", pour: "Chest pain crisis - emergency", dose: "1 spray under tongue", attention: "If not better in 5 min, call emergency" },
{ nom: "Previscan", pour: "Thins blood - anti-clotting", dose: "On prescription, by INR", attention: "Regular blood test, bleeding risk" },
{ nom: "Sintrom", pour: "Thins blood", dose: "On prescription, by INR", attention: "Regular blood test" },
{ nom: "Eliquis", pour: "Thins blood - new", dose: "2x per day", attention: "Do not miss dose" },
{ nom: "Xarelto", pour: "Thins blood", dose: "1 per day with meal", attention: "Do not stop without advice" },
{ nom: "Lovenox", pour: "Thins blood - injection", dose: "Injection, on prescription", attention: "Nurse, do not massage" },
{ nom: "Daflon", pour: "Heavy legs, varicose, hemorrhoids", dose: "2 per day", attention: "Walk, avoid standing long" },
{ nom: "Ginkor Fort", pour: "Heavy legs, hemorrhoids", dose: "2 per day", attention: "Like Daflon" },
{ nom: "Titanoreine", pour: "Hemorrhoids", dose: "Cream 2x per day", attention: "If blood, see doctor" },
{ nom: "Proctolog", pour: "Hemorrhoids", dose: "Suppository 2x per day", attention: "If not better in 7 days, doctor" },
{ nom: "Doliprane Suppo", pour: "Fever - suppository", dose: "By weight", attention: "Like Paracetamol" },
{ nom: "Efferalgan Vitamin C", pour: "Cold, flu", dose: "1 sachet, 3x per day", attention: "Max 4g paracetamol/day" },
{ nom: "Actifed", pour: "Cold, blocked nose, allergy", dose: "1 tablet, 3x per day", attention: "Drowsiness, not more than 5 days" },
{ nom: "Fervex", pour: "Cold, flu, fever", dose: "1 sachet, 3x per day", attention: "Max paracetamol, drowsiness" },
{ nom: "Humex", pour: "Cold, blocked nose", dose: "1 tablet, 2-3x per day", attention: "Not more than 5 days" },
{ nom: "Doliprane Cold", pour: "Cold, fever, blocked nose", dose: "1 tablet, 3x per day", attention: "Drowsiness" },
{ nom: "Bronchocalme", pour: "Dry cough", dose: "1 spoon, 3x per day", attention: "Drowsiness" },
{ nom: "Stodal", pour: "Dry and wet cough - homeopathy", dose: "1 spoon, 3-5x per day", attention: "Drink a lot of water" },
{ nom: "Helicidine", pour: "Dry and wet cough", dose: "1 spoon, 3x per day", attention: "Drink a lot of water" },
{ nom: "Tussipax", pour: "Cough", dose: "1 spoon, 3x per day", attention: "Drowsiness" },
{ nom: "Mucomyst", pour: "Wet cough - thins", dose: "1 sachet, 3x per day", attention: "Drink a lot of water" },
{ nom: "Fluimucil", pour: "Wet cough", dose: "1 sachet, 2x per day", attention: "Drink a lot of water" },
{ nom: "Maxilase", pour: "Sore throat, inflammation", dose: "1 tablet, 3x per day", attention: "If fever + 2 days, doctor" },
{ nom: "Strepsils", pour: "Sore throat", dose: "1 lozenge, 4-6x per day", attention: "Diabetes = sugar-free version" },
{ nom: "Lysopaine", pour: "Sore throat", dose: "1 lozenge, 3-6x per day", attention: "Do not exceed 5 days" },
{ nom: "Colludol", pour: "Sore throat - spray", dose: "2 sprays, 3x per day", attention: "Do not swallow" },
{ nom: "Hexaspray", pour: "Sore throat", dose: "2 sprays, 3x per day", attention: "Do not swallow" },
{ nom: "Doliprane Sore Throat", pour: "Sore throat, fever", dose: "Like Paracetamol", attention: "Max 4g/day" },
{ nom: "Euphon", pour: "Hoarse voice, sore throat", dose: "1 lozenge, 4x per day", attention: "Do not exceed 5 days" },
{ nom: "Lysomucil", pour: "Wet cough", dose: "1 sachet, 3x per day", attention: "Drink a lot of water" },
{ nom: "Surbronc", pour: "Wet cough", dose: "1 spoon, 3x per day", attention: "Drink a lot of water" },
{ nom: "Terpine Gonin", pour: "Wet cough", dose: "1 spoon, 3x per day", attention: "Contains alcohol" },
{ nom: "Donormyl", pour: "Insomnia - to sleep", dose: "1 tablet in the evening", attention: "Do not drive, not more than 5 days" },
{ nom: "Melatonin", pour: "Sleep, jet lag", dose: "1 per day in the evening", attention: "Do not drive after" },
{ nom: "Euphytose", pour: "Stress, light sleep", dose: "1-2 tablets in the evening", attention: "Drowsiness" },
{ nom: "Spasmine", pour: "Stress, sleep", dose: "1-2 per day", attention: "Drowsiness" },
{ nom: "Seroplex", pour: "Depression, anxiety", dose: "On prescription", attention: "Never stop suddenly" },
{ nom: "Deroxat", pour: "Depression, anxiety", dose: "On prescription", attention: "Never stop suddenly" },
{ nom: "Zoloft", pour: "Depression, anxiety", dose: "On prescription", attention: "Never stop suddenly" },
{ nom: "Lexomil", pour: "Anxiety, strong stress", dose: "On prescription", attention: "Addiction, drowsiness, do not drive" },
{ nom: "Xanax", pour: "Anxiety, panic attack", dose: "On prescription", attention: "Addiction, never stop suddenly" },
{ nom: "Temesta", pour: "Anxiety, sleep", dose: "On prescription", attention: "Addiction, drowsiness" },
{ nom: "Stilnox", pour: "Severe insomnia", dose: "On prescription, 1 in the evening", attention: "Do not drive, addiction" },
{ nom: "Imovane", pour: "Insomnia", dose: "On prescription", attention: "Bitter taste, drowsiness" },
{ nom: "Depakine", pour: "Epilepsy", dose: "On prescription", attention: "Never stop suddenly, blood test" },
{ nom: "Tegretol", pour: "Epilepsy, nerve pain", dose: "On prescription", attention: "Never stop suddenly" },
{ nom: "Rivotril", pour: "Epilepsy, anxiety", dose: "On prescription", attention: "Addiction, drowsiness" },
{ nom: "Lyrica", pour: "Nerve pain, epilepsy", dose: "On prescription", attention: "Drowsiness, dizziness" },
{ nom: "Neurontin", pour: "Nerve pain, epilepsy", dose: "On prescription", attention: "Drowsiness" },
{ nom: "Dafalgan Codeine", pour: "Strong pain", dose: "On prescription", attention: "Drowsiness, constipation" },
{ nom: "Zantac", pour: "Heartburn", dose: "On doctor advice", attention: "Like Ranitidine" },
{ nom: "Cytotec", pour: "Ulcer, stomach protection", dose: "On prescription", attention: "Never pregnant" },
{ nom: "Ulcogant", pour: "Ulcer, reflux", dose: "1 sachet, 4x per day", attention: "Space from other medicines" },
{ nom: "Gyn - Polygynax", pour: "Vaginal infection", dose: "On prescription, 1 ovule in the evening", attention: "Do not stop before the end" },
{ nom: "Miconazole Ovule", pour: "Vaginal fungus", dose: "1 ovule in the evening, 3 days", attention: "Do not stop before the end" },
{ nom: "Gyn - Betadine Ovule", pour: "Vaginal infection", dose: "On prescription", attention: "Iodine allergy" },
{ nom: "Pill - Minidril", pour: "Contraception", dose: "1 per day at fixed time", attention: "Do not forget, see doctor" },
{ nom: "Morning After Pill - Norlevo", pour: "Emergency contraception", dose: "1 tablet as soon as possible", attention: "Within 72h max, does not replace pill" },
{ nom: "Folic Acid", pour: "Pregnancy, anemia", dose: "1 per day", attention: "Important before and during pregnancy" },
{ nom: "Tardyferon", pour: "Pregnancy anemia - Iron", dose: "1 per day", attention: "Constipation, with orange juice" },
{ nom: "Calcium + Vitamin D", pour: "Bones, pregnancy, age", dose: "1 per day", attention: "Do not overdose" },
{ nom: "Vitamin B12", pour: "Fatigue, anemia, vegan", dose: "1 per day", attention: "On doctor advice" },
],  
};

const CONSEILS = {
  fr: [
    "💧 Bois 2 litres d'eau par jour. Ton corps en a besoin pour fonctionner.",
    "🚶 Marche 30 minutes par jour. C'est le meilleur médicament gratuit.",
    "🍬 Réduis le sucre : pas plus de 2 morceaux par jour. Tes dents et ton pancréas te diront merci.",
    "🧂 Mets moins de sel. Trop de sel = tension qui monte.",
    "😴 Dors 7 à 8 heures. Le manque de sommeil rend malade.",
    "🍎 Mange un fruit par jour. C'est mieux qu'une vitamine en comprimé.",
    "🚬 Ne fume pas. Chaque cigarette abîme tes poumons.",
    "🧼 Lave-toi les mains avant de manger. Ça évite 50% des diarrhées.",
    "🦟 Dors sous moustiquaire. C'est la meilleure protection contre le palu.",
    "🦷 Brosse-toi les dents 2 fois par jour, 2 minutes.",
    "🥦 Mange des légumes verts 3 fois par semaine. Ils donnent du fer.",
    "☀️ Prends un peu de soleil le matin, 15 min. C'est bon pour la vitamine D.",
    "📱 Ne reste pas assis plus de 2h sans bouger. Lève-toi, marche.",
    "🍔 Évite la nourriture trop grasse tous les jours. Ton coeur te dira merci.",
    "🧠 Prends 10 min pour respirer calmement. Le stress rend malade aussi.",
    "💊 Ne prends pas d'antibiotique sans ordonnance. Ça crée des résistances.",
    "🤒 Si tu as fièvre + frissons, fais un test palu, n'attends pas.",
    "👶 Fais vacciner ton enfant. Les vaccins sauvent des vies.",
    "🩸 Fais contrôler ta tension 1 fois par an après 30 ans.",
    "🍺 Ne bois pas d'alcool tous les jours. Ton foie a besoin de repos.",
    "🧴 Mets de la crème solaire si tu restes longtemps au soleil.",
    "🦶 Si tu es diabétique, regarde tes pieds tous les jours. Une petite plaie peut devenir grave.",
    "🥛 Bois du lait ou mange du yaourt pour tes os.",
    "🚽 Ne reste pas trop longtemps assis aux toilettes. Ça donne des hémorroïdes.",
    "🧑‍⚕️ Va voir un médecin si un symptôme dure plus de 3 jours.",
    "🍌 Mange une banane quand tu es fatigué. C'est du potassium naturel.",
    "🛌 Ne dors pas avec le ventilateur directement sur toi toute la nuit.",
    "🧃 Évite les sodas sucrés. Un soda = 7 morceaux de sucre.",
    "👀 Repose tes yeux : toutes les 20 min, regarde loin 20 secondes.",
    "❤️ Dis à tes proches que tu les aimes. La bonne humeur, c'est aussi de la santé.",
  ],
  en: [
    "💧 Drink 2 litres of water per day. Your body needs it to work.",
    "🚶 Walk 30 minutes per day. It's the best free medicine.",
    "🍬 Reduce sugar: no more than 2 cubes per day. Your teeth and pancreas will thank you.",
    "🧂 Put less salt. Too much salt = blood pressure rises.",
    "😴 Sleep 7 to 8 hours. Lack of sleep makes you sick.",
    "🍎 Eat one fruit per day. It's better than a vitamin pill.",
    "🚬 Don't smoke. Each cigarette damages your lungs.",
    "🧼 Wash your hands before eating. It prevents 50% of diarrhea.",
    "🦟 Sleep under mosquito net. Best protection against malaria.",
    "🦷 Brush your teeth 2 times per day, 2 minutes.",
    "🥦 Eat green vegetables 3 times per week. They give iron.",
    "☀️ Take a little sun in the morning, 15 min. Good for vitamin D.",
    "📱 Don't stay seated more than 2h without moving. Stand up, walk.",
    "🍔 Avoid too fatty food every day. Your heart will thank you.",
    "🧠 Take 10 min to breathe calmly. Stress makes sick too.",
    "💊 Don't take antibiotic without prescription. It creates resistance.",
    "🤒 If you have fever + chills, do malaria test, don't wait.",
    "👶 Vaccinate your child. Vaccines save lives.",
    "🩸 Check your blood pressure once a year after 30.",
    "🍺 Don't drink alcohol every day. Your liver needs rest.",
    "🧴 Put sunscreen if you stay long in sun.",
    "🦶 If you are diabetic, check your feet every day. Small wound can become serious.",
    "🥛 Drink milk or eat yogurt for your bones.",
    "🚽 Don't stay too long seated on toilet. It gives hemorrhoids.",
    "🧑‍⚕️ See a doctor if a symptom lasts more than 3 days.",
    "🍌 Eat a banana when tired. It's natural potassium.",
    "🛌 Don't sleep with fan directly on you all night.",
    "🧃 Avoid sweet sodas. One soda = 7 sugar cubes.",
    "👀 Rest your eyes: every 20 min, look far 20 seconds.",
    "❤️ Tell your loved ones you love them. Good mood is health too.",
  ]
};export default function Home() {
  const [lang, setLang] = useState("fr");
  const [page, setPage] = useState("home");
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [choix, setChoix] = useState(null);
  const [fini, setFini] = useState(false);
  const [search, setSearch] = useState("");
  const [medSel, setMedSel] = useState(null);
  const [urgSel, setUrgSel] = useState(null);
  const [conseilIdx, setConseilIdx] = useState(new Date().getDate() % 30);
  const [malSearch, setMalSearch] = useState("");
const [malSel, setMalSel] = useState(null);
  const T = TEXT[lang];
  const CAS = lang === "fr" ? CAS_FR : CAS_EN;
  const URG = lang === "fr" ? URG_FR : URG_EN;
  const cas = CAS[idx];

  const resetSimu = () => { setIdx(0); setScore(0); setChoix(null); setFini(false); };
  const go = (p) => { setPage(p); resetSimu(); setSearch(""); setMedSel(null); setUrgSel(null); };
  const repondre = (i) => { if (choix !== null) return; setChoix(i); if (i === cas.r) setScore(score + 1); };
  const next = () => { if (idx + 1 >= CAS.length) setFini(true); else { setIdx(idx + 1); setChoix(null); } };

  const btn = { width: "100%", padding: 16, marginTop: 10, borderRadius: 14, border: "none", fontSize: 16, fontWeight: "bold", cursor: "pointer", textAlign: "left", background: "#fff", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" };
  const card = { background: "#fff", padding: 18, borderRadius: 16, boxShadow: "0 2px 10px rgba(0,0,0,0.08)", marginTop: 12 };

  if (page === "maladies") {
  const listeM = TOUTES_MALADIES.filter(m => m.nom.toLowerCase().includes(malSearch.toLowerCase()));
  return (
    <div style={{ maxWidth: 480, margin: "0 auto", padding: 20, fontFamily: "sans-serif", background: "#f0f9ff", minHeight: "100vh" }}>
      <button onClick={() => go("home")} style={{ border: "none", background: "none", fontSize: 16, cursor: "pointer" }}>{T.retour}</button>
      <h1 style={{ textAlign: "center" }}>📚 100 Maladies</h1>
      <input value={malSearch} onChange={e => { setMalSearch(e.target.value); setMalSel(null); }} placeholder="🔍 Cherche : palu, diabète..." style={{ width: "100%", padding: 14, borderRadius: 12, border: "1px solid #ddd", fontSize: 16, boxSizing: "border-box" }} />
      {malSel ? (
        <div style={card}>
          <h2>{malSel.nom}</h2>
          <p><b>Symptômes :</b> {malSel.sym}</p>
          <p><b>Cause :</b> {malSel.cause}</p>
          <p><b>Traitement :</b> {malSel.trait}</p>
          <p style={{ background: "#fee2e2", padding: 12, borderRadius: 10 }}>🚨 {malSel.danger}</p>
          <p><b>Prévention :</b> {malSel.prev}</p>
          <button onClick={() => setMalSel(null)} style={{ ...btn, textAlign: "center", background: "#eee" }}>{T.retour}</button>
        </div>
      ) : listeM.map((m, i) => (
        <button key={i} onClick={() => setMalSel(m)} style={btn}>{m.nom}<span style={{ float: "right" }}>→</span></button>
      ))}
    </div>
  );
}
if (page === "conseil") return (
    <div style={{ maxWidth: 480, margin: "0 auto", padding: 20, fontFamily: "sans-serif", background: "#fffbeb", minHeight: "100vh" }}>
      <button onClick={() => go("home")} style={{ border: "none", background: "none", fontSize: 16, cursor: "pointer" }}>{T.retour}</button>
      <h1 style={{ textAlign: "center", fontSize: 28 }}>💡 {T.conseil}</h1>
      <p style={{ textAlign: "center", color: "#666" }}>{lang === "fr" ? "Conseil du jour" : "Tip of the day"} - {new Date().toLocaleDateString()}</p>
      <div style={{ background: "#fff", padding: 24, borderRadius: 20, fontSize: 20, lineHeight: 1.6, textAlign: "center", boxShadow: "0 4px 16px rgba(0,0,0,0.1)", marginTop: 20 }}>
        {CONSEILS[lang][conseilIdx]}
      </div>
      <button onClick={() => setConseilIdx((conseilIdx + 1) % 30)} style={{ ...btn, background: "#f59e0b", color: "#fff", textAlign: "center" }}>{lang === "fr" ? "🎲 Autre conseil" : "🎲 Another tip"}</button>
      <button onClick={() => setConseilIdx(new Date().getDate() % 30)} style={{ ...btn, textAlign: "center" }}>{lang === "fr" ? "📅 Revenir au conseil du jour" : "📅 Back to today's tip"}</button>
      <p style={{ textAlign: "center", color: "#888", fontSize: 12, marginTop: 20 }}>{lang === "fr" ? "Conseil général, ne remplace pas un médecin." : "General tip, does not replace a doctor."}</p>
    </div>
  );

  if (page === "medicaments" || page === "scanner") {
    const liste = MEDS[lang].filter(m => m.nom.toLowerCase().includes(search.toLowerCase()));
    return (
      <div style={{ maxWidth: 480, margin: "0 auto", padding: 20, fontFamily: "sans-serif", background: "#f0fdf4", minHeight: "100vh" }}>
        <button onClick={() => go("home")} style={{ border: "none", background: "none", fontSize: 16, cursor: "pointer" }}>{T.retour}</button>
        <h1 style={{ textAlign: "center" }}>📸 {T.scanner}</h1>
        <input value={search} onChange={e => { setSearch(e.target.value); setMedSel(null); }} placeholder={lang === "fr" ? "🔍 Tape : paracétamol, fer..." : "🔍 Type: paracetamol, iron..."} style={{ width: "100%", padding: 14, borderRadius: 12, border: "1px solid #ddd", fontSize: 16, boxSizing: "border-box" }} />
        {medSel ? (
          <div style={card}>
            <h2 style={{ margin: 0 }}>💊 {medSel.nom}</h2>
            <p><b>{lang === "fr" ? "Pour :" : "For:"}</b> {medSel.pour}</p>
            <p><b>{lang === "fr" ? "Dose :" : "Dose:"}</b> {medSel.dose}</p>
            <p style={{ background: "#fef3c7", padding: 12, borderRadius: 10 }}>⚠️ {medSel.attention}</p>
            <button onClick={() => setMedSel(null)} style={{ ...btn, textAlign: "center", background: "#eee" }}>{T.retour}</button>
          </div>
        ) : liste.map((m, i) => (
          <button key={i} onClick={() => setMedSel(m)} style={btn}>💊 <b>{m.nom}</b><br /><span style={{ fontWeight: "normal", fontSize: 13, color: "#666" }}>{m.pour}</span></button>
        ))}
        {liste.length === 0 && <p style={{ textAlign: "center", marginTop: 20 }}>{lang === "fr" ? "Aucun médicament trouvé." : "No medicine found."}</p>}
      </div>
    );
  }

  if (page === "urgence") return (
    <div style={{ maxWidth: 480, margin: "0 auto", padding: 20, fontFamily: "sans-serif", background: "#fef2f2", minHeight: "100vh" }}>
      <button onClick={() => go("home")} style={{ border: "none", background: "none", fontSize: 16, cursor: "pointer" }}>{T.retour}</button>
      <h1 style={{ textAlign: "center" }}>🚨 {T.urgence}</h1>
      {urgSel ? (
        <div style={card}>
          <h2>{urgSel.t}</h2>
          <p style={{ fontSize: 18, lineHeight: 1.6 }}><b>{T.geste}</b><br />{urgSel.g}</p>
          <button onClick={() => setUrgSel(null)} style={{ ...btn, textAlign: "center", background: "#eee" }}>{T.retour}</button>
        </div>
      ) : URG.map((u, i) => (
        <button key={i} onClick={() => setUrgSel(u)} style={btn}>{u.t}<span style={{ float: "right" }}>→</span></button>
      ))}
    </div>
  );

if (page === "physiologie") return (
  <div style={{ maxWidth: 480, margin: "0 auto", padding: 20, fontFamily: "sans-serif" }}>
    <button onClick={() => go("home")} style={{ border: "none", background: "none", fontSize: 16, cursor: "pointer" }}>← Accueil</button>
    <h1 style={{ textAlign: "center" }}>❤️ Physiologie - COURS COMPLET</h1>
    <p style={{ textAlign: "center", color: "#555" }}>Module 1 : Le Coeur - 6 leçons complètes</p>

    <div style={{ background: "white", padding: 15, borderRadius: 15, marginTop: 15 }}>
      <h2>Leçon 1 : Potentiel d'action cardiaque</h2>
      <p><b>Définition :</b> Signal électrique qui déclenche la contraction.</p>
      <p><b>Mécanisme :</b> Phase 0 : Entrée Na+ = dépolarisation. Phase 1 : Sortie K+. Phase 2 : Entrée Ca++ = plateau, contraction longue. Phase 3 : Sortie K+ = repolarisation. Phase 4 : Repos.</p>
      <p><b>Valeurs :</b> Durée ~250 ms, beaucoup plus long que le neurone.</p>
      <p><b>⭐ Examen :</b> Le plateau = Ca++, c'est la différence clé avec le neurone.</p>

      <h2 style={{ marginTop: 20 }}>Leçon 2 : Cycle cardiaque</h2>
      <p><b>Définition :</b> Remplissage + éjection à chaque battement.</p>
      <p><b>Mécanisme :</b> 1. Remplissage 70% passif + 30% contraction auriculaire. 2. Contraction isovolumétrique : valves fermées, pression monte. 3. Éjection : valve aortique s'ouvre. 4. Relaxation isovolumétrique.</p>
      <p><b>Valeurs :</b> VTD 120 mL, VTS 50 mL, VES 70 mL, FEVG 60%.</p>
      <p><b>⭐ Examen :</b> FEVG = VES / VTD. Normal 55-70%.</p>

      <h2 style={{ marginTop: 20 }}>Leçon 3 : ECG</h2>
      <p><b>Définition :</b> Enregistre l'activité électrique, pas la contraction.</p>
      <p><b>Mécanisme :</b> Onde P = auriculaire. QRS = ventriculaire. Onde T = repolarisation ventriculaire. PR = temps auriculo-ventriculaire. ST = phase plateau.</p>
      <p><b>Valeurs :</b> FC 60-100, PR 0.12-0.20s, QRS {"<"} 0.12s.</p>
      <p><b>⭐ Examen :</b> ST sus-décalé = Infarctus = Urgence.</p>

      <h2 style={{ marginTop: 20 }}>Leçon 4 : Débit cardiaque</h2>
      <p><b>Définition :</b> Volume pompé par minute.</p>
      <p><b>Mécanisme :</b> Débit = FC x VES = 70 x 70 = 5 L/min. Sympathique ↑ FC, Parasympathique ↓ FC. Loi de Frank-Starling : plus rempli, plus fort.</p>
      <p><b>⭐ Examen :</b> 5 L/min au repos, jusqu'à 25 L/min à l'effort.</p>

      <h2 style={{ marginTop: 20 }}>Leçon 5 : Tension artérielle</h2>
      <p><b>Définition :</b> Pression du sang sur les artères.</p>
      <p><b>Mécanisme :</b> PA = Débit x Résistances. Barorécepteurs (rapide), Rénine-Angiotensine (lent), ADH, Aldostérone.</p>
      <p><b>Valeurs :</b> Normale 120/80. Hypertension si {">"} 140/90.</p>

      <h2 style={{ marginTop: 20 }}>Leçon 6 : Cas clinique - Insuffisance cardiaque</h2>
      <p>Homme 68 ans, essoufflé à l'effort, jambes gonflées, fatigue. FEVG 35%.</p>
      <p><b>Explication :</b> Coeur ne pompe plus assez. VES ↓ donc Débit ↓. Sang stagne = oedèmes + essoufflement.</p>
      <p><b>⭐ Examen :</b> Insuffisance = Débit ↓ + Congestion ↑.</p>
    </div>
  

      <h1 style={{ textAlign: "center", marginTop: 30 }}>🫁 Module 2 : Respiratoire - 5 leçons complètes</h1>

      <div style={{ background: "white", padding: 15, borderRadius: 15, marginTop: 15 }}>
        <h2>Leçon 1 : Mécanique ventilatoire</h2>
        <p><b>Définition :</b> C'est comment l'air entre et sort des poumons.</p>
        <p><b>Mécanisme :</b> Inspiration = active. Diaphragme se contracte et descend + muscles intercostaux soulèvent les côtes = thorax s'agrandit = pression dans les poumons diminue = l'air entre. Expiration = passive au repos. Diaphragme se relâche = thorax diminue = pression augmente = l'air sort.</p>
        <p><b>Valeurs :</b> Fréquence respiratoire 12-20 / min. Volume courant 500 mL. Capacité vitale 4-5 L.</p>
        <p><b>⭐ Examen :</b> Inspiration = active, Expiration = passive. C'est toujours demandé.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 2 : Échanges gazeux dans l'alvéole</h2>
        <p><b>Définition :</b> Dans l'alvéole, O2 entre dans le sang, CO2 sort du sang.</p>
        <p><b>Mécanisme :</b> Par diffusion, du plus concentré vers le moins concentré. Dans l'alvéole : beaucoup d'O2, peu de CO2. Dans le sang veineux : peu d'O2, beaucoup de CO2. Donc O2 va alvéole → sang, CO2 va sang → alvéole. La barrière est très fine : 0.5 micromètre.</p>
        <p><b>Valeurs :</b> PO2 alvéolaire 100 mmHg, PCO2 40 mmHg. PO2 artérielle 95 mmHg, PCO2 40 mmHg.</p>
        <p><b>⭐ Examen :</b> Alvéole = échange O2 / CO2 par diffusion. Si barrière épaissie = O2 ne passe plus = hypoxie.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 3 : Transport de O2 et CO2 dans le sang</h2>
        <p><b>Définition :</b> Comment le sang transporte les gaz jusqu'aux organes.</p>
        <p><b>Mécanisme :</b> O2 : 98% accroché à l'hémoglobine dans les globules rouges, 2% dissous. 1 g d'hémoglobine transporte 1.34 mL d'O2. CO2 : 70% en bicarbonate HCO3-, 20% accroché à l'hémoglobine, 10% dissous. Courbe de dissociation : si pH baisse ou température monte, l'hémoglobine lâche plus vite O2 là où on en a besoin.</p>
        <p><b>Valeurs :</b> Hb homme 13-17 g/dL, femme 12-15 g/dL. SaO2 normale 97-99%.</p>
        <p><b>⭐ Examen :</b> Si Hb baisse = anémie = O2 transporté baisse même si poumons normaux.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 4 : Régulation de la respiration</h2>
        <p><b>Définition :</b> Le cerveau contrôle la respiration sans qu'on y pense.</p>
        <p><b>Mécanisme :</b> Centre respiratoire dans le bulbe. Le stimulus principal = CO2, pas O2. Si CO2 monte = on respire plus vite et plus profond pour éliminer CO2. Si CO2 baisse = on respire moins. Chémorécepteurs centraux sensibles au pH et CO2, périphériques sensibles à O2. À l'effort, CO2 monte = hyperventilation.</p>
        <p><b>Valeurs :</b> pH normal 7.38-7.42. pCO2 35-45 mmHg.</p>
        <p><b>⭐ Examen :</b> Le CO2 commande la respiration, pas l'O2. Hyperventilation = CO2 ↓ = pH ↑ = alcalose.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 5 : Cas clinique - Crise d'asthme</h2>
        <p>Fille 14 ans, crise la nuit, sifflement, toux, difficulté à expirer, SpO2 91%.</p>
        <p><b>Explication :</b> Asthme = inflammation + bronchoconstriction. Les bronches se rétrécissent, surtout à l'expiration. L'air entre mais a du mal à sortir = piégeage d'air. C'est l'application directe des Leçons 1 + 2. Sifflement = air qui passe dans une bronche rétrécie.</p>
        <p><b>⭐ Examen :</b> Asthme = trouble obstructif, difficulté à expirer. BPCO = pareil mais chronique et irréversible.</p>
      </div>
      <h1 style={{ textAlign: "center", marginTop: 30 }}>🫘 Module 3 : Rénal - 6 leçons complètes</h1>

      <div style={{ background: "white", padding: 15, borderRadius: 15, marginTop: 15 }}>
        <h2>Leçon 1 : Filtration glomérulaire</h2>
        <p><b>Définition :</b> Le rein filtre le sang pour fabriquer l'urine primitive.</p>
        <p><b>Mécanisme :</b> Le sang arrive par l'artériole afférente, passe dans le glomérule. La pression pousse l'eau + petites molécules à travers la barrière de filtration : endothélium + membrane basale + podocytes. Les grosses molécules comme les protéines et les globules rouges ne passent pas. 180 L filtrés par jour, mais on n'urine que 1.5 L, le reste est réabsorbé.</p>
        <p><b>Valeurs :</b> DFG normal 90-120 mL/min. Créatinine 6-12 mg/L. Urée 0.15-0.45 g/L.</p>
        <p><b>⭐ Examen :</b> Si protéines dans les urines = barrière de filtration cassée = glomérulopathie.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 2 : Réabsorption et Sécrétion tubulaire</h2>
        <p><b>Définition :</b> Le tubule récupère ce qui est utile et jette ce qui est toxique.</p>
        <p><b>Mécanisme :</b> Tube contourné proximal : réabsorbe 65% de l'eau, 100% du glucose, 100% des acides aminés, Na+, HCO3-. Anse de Henlé : réabsorbe Na+, K+, Cl-, crée le gradient de concentration. Tube distal : réabsorbe Na+ et Ca++ sous contrôle de l'aldostérone et PTH. Sécrétion : le tubule sécrète H+, K+, médicaments, créatinine.</p>
        <p><b>⭐ Examen :</b> Glucose dans les urines = seuil rénal dépassé, comme dans le diabète. Le rein ne réabsorbe plus tout le glucose.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 3 : Concentration de l'urine et ADH</h2>
        <p><b>Définition :</b> Le rein décide si l'urine sera concentrée ou diluée selon l'hydratation.</p>
        <p><b>Mécanisme :</b> Si tu es déshydraté : osmolalité du sang monte = ADH libérée par l'hypophyse = ADH ouvre les aquaporines dans le canal collecteur = l'eau est réabsorbée = urine concentrée, peu abondante, foncée. Si tu bois beaucoup : ADH baisse = aquaporines fermées = eau éliminée = urine diluée, abondante, claire.</p>
        <p><b>Valeurs :</b> Osmolalité plasmatique 285-295 mOsm/kg. Diurèse normale 1-2 L/jour.</p>
        <p><b>⭐ Examen :</b> Pas d'ADH = diabète insipide = urine 10 L/jour très claire. Trop d'ADH = SIADH = hyponatrémie.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 4 : Équilibre acido-basique</h2>
        <p><b>Définition :</b> Le rein + le poumon gardent le pH à 7.4.</p>
        <p><b>Mécanisme :</b> Poumon = rapide, en minutes : si pH baisse, on hyperventile pour éliminer CO2. Rein = lent, en heures-jours : il réabsorbe HCO3- et sécrète H+. Si acidose métabolique : HCO3- baisse, le rein en fabrique plus. Si alcalose : le rein élimine HCO3-.</p>
        <p><b>Valeurs :</b> pH 7.38-7.42. HCO3- 22-26 mmol/L. pCO2 35-45 mmHg.</p>
        <p><b>⭐ Examen :</b> pH bas + HCO3- bas = acidose métabolique. pH bas + pCO2 haut = acidose respiratoire.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 5 : Régulation de la tension - Système Rénine-Angiotensine</h2>
        <p><b>Définition :</b> Le rein contrôle la tension artérielle sur le long terme.</p>
        <p><b>Mécanisme :</b> Si tension baisse : le rein libère Rénine. Rénine transforme Angiotensinogène en Angiotensine I. L'enzyme de conversion transforme Angiotensine I en Angiotensine II. Angiotensine II = vasoconstriction puissante + stimule Aldostérone. Aldostérone = réabsorbe Na+ et eau = volume augmente = tension remonte.</p>
        <p><b>⭐ Examen :</b> IEC = bloque la conversion = tension baisse. C'est pour ça qu'on donne des IEC dans l'hypertension et l'insuffisance cardiaque.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 6 : Cas clinique - Insuffisance rénale aiguë</h2>
        <p>Homme 72 ans, déshydraté après diarrhée, urine très peu, créatinine 35 mg/L, urée 1.2 g/L, K+ 6.5 mmol/L.</p>
        <p><b>Explication :</b> Déshydratation = débit sanguin rénal baisse = filtration baisse = DFG chute = créatinine et urée montent, K+ monte car le rein ne l'élimine plus. C'est l'application directe des Leçons 1 + 5. Hyperkaliémie à 6.5 = urgence, risque d'arrêt cardiaque.</p>
        <p><b>⭐ Examen :</b> Insuffisance rénale = DFG ↓ + Créatinine ↑ + Urée ↑ + K+ ↑.</p>
      </div>
      <h1 style={{ textAlign: "center", marginTop: 30 }}>🩸 Module 4 : Sang - 4 leçons complètes</h1>

      <div style={{ background: "white", padding: 15, borderRadius: 15, marginTop: 15 }}>
        <h2>Leçon 1 : Composition du sang</h2>
        <p><b>Définition :</b> Le sang = liquide qui transporte tout dans le corps.</p>
        <p><b>Mécanisme :</b> 55% plasma + 45% éléments figurés. Plasma = 90% eau + protéines : Albumine (pression oncotique), Globulines (immunité), Fibrinogène (coagulation). Éléments figurés : Globules rouges 4-5 millions/mm3, Globules blancs 4000-10000/mm3, Plaquettes 150000-400000/mm3.</p>
        <p><b>Valeurs :</b> Volume total 5 L. Hématocrite homme 40-50%, femme 36-46%.</p>
        <p><b>⭐ Examen :</b> Hématocrite = % de globules rouges dans le sang. Si bas = anémie.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 2 : Globules rouges et Hémoglobine</h2>
        <p><b>Définition :</b> Les globules rouges transportent l'O2 grâce à l'hémoglobine.</p>
        <p><b>Mécanisme :</b> Fabriqués dans la moelle osseuse sous l'effet de l'EPO, hormone fabriquée par le rein quand O2 baisse. Durée de vie 120 jours. Détruits dans la rate. Hémoglobine = 4 chaînes + 4 hèmes + fer. 1 Hb transporte 4 O2. Dans les poumons, Hb capte O2. Dans les tissus, Hb lâche O2.</p>
        <p><b>Valeurs :</b> Hb homme 13-17 g/dL, femme 12-15 g/dL. Fer 70-150 µg/dL.</p>
        <p><b>⭐ Examen :</b> Insuffisance rénale = EPO ↓ = anémie. C'est le lien Rénal + Sang, très demandé.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 3 : Globules blancs et Immunité</h2>
        <p><b>Définition :</b> Les globules blancs défendent le corps.</p>
        <p><b>Mécanisme :</b> Neutrophiles 60% : première ligne, phagocytent les bactéries. Lymphocytes 30% : B = fabriquent les anticorps, T = tuent les cellules infectées. Monocytes : deviennent macrophages, nettoient. Éosinophiles : parasites et allergies. Basophiles : histamine et allergies.</p>
        <p><b>Valeurs :</b> Leucocytes 4000-10000/mm3. Neutrophiles 2000-7000.</p>
        <p><b>⭐ Examen :</b> Neutrophiles ↑ = infection bactérienne. Lymphocytes ↑ = infection virale. Éosinophiles ↑ = allergie ou parasite.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 4 : Hémostase et Coagulation - Cas clinique</h2>
        <p><b>Définition :</b> L'hémostase = arrêt du saignement.</p>
        <p><b>Mécanisme :</b> 3 temps : 1. Vasoconstriction : le vaisseau se resserre. 2. Hémostase primaire : plaquettes collent et forment le clou plaquettaire. 3. Coagulation : cascade de facteurs. Voie intrinsèque + extrinsèque → Facteur X → Thrombine → Fibrinogène devient Fibrine = caillot stable. Vitamine K nécessaire pour fabriquer facteurs II, VII, IX, X.</p>
        <p><b>Cas clinique :</b> Femme 70 ans sous AVK, saigne du nez, INR 6. Explication : AVK bloque la Vitamine K = facteurs de coagulation ↓ = sang ne coagule plus = INR ↑. Traitement = arrêter AVK + Vitamine K.</p>
        <p><b>⭐ Examen :</b> INR normal = 1. Sous AVK, cible 2-3. INR 6 = surdosage = risque hémorragie.</p>
      </div>
      <h1 style={{ textAlign: "center", marginTop: 30 }}>🧠 Module 5 : Système Nerveux - 5 leçons complètes</h1>

      <div style={{ background: "white", padding: 15, borderRadius: 15, marginTop: 15 }}>
        <h2>Leçon 1 : Le Neurone</h2>
        <p><b>Définition :</b> Le neurone = cellule qui transmet l'information.</p>
        <p><b>Mécanisme :</b> Corps cellulaire + Dendrites qui reçoivent + Axone qui envoie. Le signal est électrique dans l'axone, chimique dans la synapse. Myéline = gaine qui accélère le signal. Sans myéline, vitesse 1 m/s. Avec myéline, vitesse 100 m/s. Potentiel de repos -70 mV, maintenu par la pompe Na+/K+ : 3 Na+ sortent, 2 K+ entrent.</p>
        <p><b>Valeurs :</b> Potentiel de repos -70 mV. Seuil -55 mV. Pic +30 mV.</p>
        <p><b>⭐ Examen :</b> Myéline détruite = sclérose en plaques = signal lent = troubles moteurs.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 2 : Potentiel d'action</h2>
        <p><b>Définition :</b> Le signal électrique qui voyage le long de l'axone.</p>
        <p><b>Mécanisme :</b> Au repos : canaux Na+ fermés. Stimulus : si on atteint le seuil -55 mV, les canaux Na+ s'ouvrent = Na+ entre en masse = dépolarisation jusqu'à +30 mV. Puis canaux Na+ se ferment, canaux K+ s'ouvrent = K+ sort = repolarisation. Puis hyperpolarisation légère, puis retour à -70 mV. Loi du tout ou rien : soit le potentiel part en entier, soit il ne part pas.</p>
        <p><b>⭐ Examen :</b> Neurone = 1-2 ms, Coeur = 250 ms avec plateau Ca++. C'est la différence à connaître par coeur.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 3 : La Synapse</h2>
        <p><b>Définition :</b> La synapse = zone de communication entre 2 neurones.</p>
        <p><b>Mécanisme :</b> Le potentiel d'action arrive au bouton terminal = Ca++ entre = vésicules libèrent le neurotransmetteur dans la fente synaptique. Le neurotransmetteur se fixe sur le récepteur du neurone suivant. Excitateur : Glutamate = active. Inhibiteur : GABA = calme. Autres : Acétylcholine, Dopamine, Sérotonine, Noradrénaline. Après, le neurotransmetteur est recapté ou détruit.</p>
        <p><b>⭐ Examen :</b> Myasthénie = anticorps contre récepteur à l'acétylcholine = faiblesse musculaire. Parkinson = manque de Dopamine.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 4 : Système Nerveux Autonome</h2>
        <p><b>Définition :</b> Le système qui contrôle les organes sans qu'on y pense.</p>
        <p><b>Mécanisme :</b> Sympathique = alerte, stress, fuite. Il augmente FC, dilate bronches, dilate pupille, bloque digestion. Médiateur : Noradrénaline. Parasympathique = repos, digestion. Il diminue FC, rétrécit bronches, rétrécit pupille, stimule digestion. Médiateur : Acétylcholine, nerf vague. Les 2 travaillent en opposition permanente pour garder l'équilibre.</p>
        <p><b>⭐ Examen :</b> Sympathique = ↑ FC, Parasympathique = ↓ FC. Vague = parasympathique = bradycardie.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 5 : Cas clinique - AVC</h2>
        <p>Homme 65 ans, hypertendu, brutalement : bouche déviée, bras droit ne bouge plus, parole incompréhensible, il y a 1 heure.</p>
        <p><b>Explication :</b> AVC ischémique = caillot bouche une artère cérébrale = neurones ne reçoivent plus O2 = ils meurent en quelques minutes. Chaque minute compte. C'est l'application directe des Leçons 1 + 2 : sans O2, pas de potentiel d'action, pas de transmission. Traitement = thrombolyse en urgence avant 4h30, si pas de contre-indication.</p>
        <p><b>⭐ Examen :</b> AVC = déficit brutal + FAST : Face, Arm, Speech, Time. Time = appeler urgence immédiatement.</p>
      </div>
      <h1 style={{ textAlign: "center", marginTop: 30 }}>💊 Module 6 : Endocrine - 5 leçons complètes</h1>

      <div style={{ background: "white", padding: 15, borderRadius: 15, marginTop: 15 }}>
        <h2>Leçon 1 : Hormones - Généralités</h2>
        <p><b>Définition :</b> Une hormone = messager chimique qui voyage dans le sang.</p>
        <p><b>Mécanisme :</b> Glande endocrine fabrique l'hormone → elle part dans le sang → elle se fixe sur un récepteur spécifique dans l'organe cible → elle change le fonctionnement de l'organe. Régulation par rétrocontrôle négatif : si l'hormone est trop haute, la glande freine. Si trop basse, la glande accélère. Exemple : TSH stimule la thyroïde, si T3/T4 montent, TSH baisse.</p>
        <p><b>⭐ Examen :</b> Rétrocontrôle négatif = toujours demandé. Hormone haute + TSH basse = problème dans la glande elle-même.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 2 : Pancréas - Insuline et Glucagon</h2>
        <p><b>Définition :</b> Le pancréas contrôle la glycémie.</p>
        <p><b>Mécanisme :</b> Après un repas, glycémie monte = cellules Bêta du pancréas libèrent Insuline = Insuline fait entrer le glucose dans les cellules + stocke en glycogène = glycémie baisse. À jeun, glycémie baisse = cellules Alpha libèrent Glucagon = Glucagon casse le glycogène et fabrique du glucose = glycémie remonte. Les 2 travaillent en opposition.</p>
        <p><b>Valeurs :</b> Glycémie à jeun 0.70-1.10 g/L. HbA1c normale moins de 5.7%. Diabète si glycémie à jeun ≥ 1.26 g/L.</p>
        <p><b>⭐ Examen :</b> Diabète type 1 = pas d'insuline. Type 2 = insuline ne marche plus = insulino-résistance.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 3 : Thyroïde</h2>
        <p><b>Définition :</b> La thyroïde contrôle le métabolisme de tout le corps.</p>
        <p><b>Mécanisme :</b> Hypothalamus → TRH → Hypophyse → TSH → Thyroïde → T3 et T4. T3/T4 augmentent le métabolisme, la FC, la température, la consommation d'O2. Besoin d'iode pour fabriquer T3/T4. Hypothyroïdie = T3/T4 bas, TSH haute = fatigue, prise de poids, frilosité, constipation. Hyperthyroïdie = T3/T4 haut, TSH basse = perte de poids, tachycardie, tremblement, chaleur.</p>
        <p><b>Valeurs :</b> TSH 0.4-4 mUI/L. T4 12-22 pmol/L.</p>
        <p><b>⭐ Examen :</b> TSH haute + T4 basse = hypothyroïdie primaire. TSH basse + T4 haute = hyperthyroïdie.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 4 : Surrénales et Cortisol</h2>
        <p><b>Définition :</b> Les surrénales gèrent le stress et la tension.</p>
        <p><b>Mécanisme :</b> Corticosurrénale : Aldostérone = retient Na+ et eau = tension ↑. Cortisol = hormone du stress, augmente glycémie, anti-inflammatoire. Médullosurrénale : Adrénaline et Noradrénaline = augmentent FC, tension, glycémie en cas de stress. Maladie d'Addison = surrénales détruites = cortisol ↓ + aldostérone ↓ = hypotension, fatigue, peau bronzée. Syndrome de Cushing = trop de cortisol = obésité du visage, vergetures, hypertension.</p>
        <p><b>⭐ Examen :</b> Addison = hypotension + peau bronzée. Cushing = visage rond + hypertension + vergetures.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 5 : Cas clinique - Acidocétose diabétique</h2>
        <p>Garçon 12 ans, diabète type 1, vomissements, haleine fruitée, respiration rapide et profonde, glycémie 4.5 g/L, pH 7.10.</p>
        <p><b>Explication :</b> Pas d'insuline = glucose ne rentre pas dans les cellules = corps brûle les graisses = fabrique des corps cétoniques acides = pH chute = acidose. Respiration rapide = le poumon essaie de compenser en éliminant CO2. C'est l'application directe des Leçons 2 + Module 2 Respiratoire. Urgence vitale.</p>
        <p><b>⭐ Examen :</b> Acidocétose = Diabète type 1 + Glycémie très haute + pH bas + Corps cétoniques + Haleine fruitée.</p>
      </div>
      <h1 style={{ textAlign: "center", marginTop: 30 }}>🍽️ Module 7 : Digestif - 4 leçons complètes</h1>

      <div style={{ background: "white", padding: 15, borderRadius: 15, marginTop: 15 }}>
        <h2>Leçon 1 : Motilité - De la bouche à l'anus</h2>
        <p><b>Définition :</b> La motilité = mouvement qui fait avancer la nourriture.</p>
        <p><b>Mécanisme :</b> Mastication = bouche broie + salive avec amylase commence la digestion des glucides. Déglutition = pharynx + oesophage font descendre le bol alimentaire. Péristaltisme = vague de contraction qui pousse le bol du haut vers le bas, de l'oesophage au colon. Estomac = brasse et mélange avec HCl et pepsine. Intestin grêle = absorbe. Colon = réabsorbe l'eau et forme les selles.</p>
        <p><b>⭐ Examen :</b> Péristaltisme = de haut en bas. Si il s'arrête = occlusion = ventre ballonné + vomissements + arrêt des selles et des gaz.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 2 : Digestion et Absorption</h2>
        <p><b>Définition :</b> Digestion = couper en petits morceaux. Absorption = faire passer dans le sang.</p>
        <p><b>Mécanisme :</b> Glucides : Amylase salivaire + pancréatique → Maltose → Glucose, absorbé dans le jéjunum. Protéines : Pepsine dans l'estomac + Trypsine pancréatique → Acides aminés, absorbés dans le jéjunum. Lipides : Bile du foie émulsifie + Lipase pancréatique → Acides gras + Glycérol, absorbés dans l'iléon. Eau et vitamines : absorbées tout le long. Surface d'absorption énorme grâce aux villosités : 200 m2.</p>
        <p><b>⭐ Examen :</b> Sans bile = graisses non digérées = selles grasses = stéatorrhée. Sans lipase = pareil.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 3 : Foie et Bilirubine</h2>
        <p><b>Définition :</b> Le foie = usine du corps.</p>
        <p><b>Mécanisme :</b> Le foie fabrique : Albumine, Facteurs de coagulation, Bile, Glycogène. Il détoxifie : alcool, médicaments, ammoniac → urée. Bilirubine : Globules rouges vieux → Hème → Bilirubine libre → Foie la conjugue → Bilirubine conjuguée → Bile → Selles. Si le foie ne marche pas : bilirubine monte = jaunisse, ictère. Si albumine baisse = oedèmes. Si facteurs de coagulation baissent = saignement.</p>
        <p><b>Valeurs :</b> Bilirubine totale moins de 12 mg/L. Albumine 35-50 g/L. Transaminases ASAT/ALAT 10-40 UI/L.</p>
        <p><b>⭐ Examen :</b> Ictère + Bilirubine ↑ = foie ou obstruction biliaire. Cirrhose = Albumine ↓ + Facteurs ↓ + Oedèmes.</p>

        <h2 style={{ marginTop: 20 }}>Leçon 4 : Cas clinique - Reflux et Ulcère</h2>
        <p>Homme 45 ans, brûlure derrière le sternum après repas, remontée acide, pire allongé. Prend des AINS tous les jours.</p>
        <p><b>Explication :</b> Reflux gastro-oesophagien = sphincter oesophagien ne se ferme plus = acide de l'estomac remonte dans l'oesophage = brûlure. AINS = détruisent la muqueuse protectrice de l'estomac = risque d'ulcère. Estomac se protège par le mucus et le bicarbonate. Si protection cassée = HCl attaque la paroi = ulcère.</p>
        <p><b>⭐ Examen :</b> RGO = brûlure rétrosternale après repas. Ulcère = douleur épigastrique + AINS. Traitement = IPP, comme oméprazole, bloque la pompe à protons.</p>
      </div>
  </div>
);
if (page === "cours") {
return (
<div>
<h1 style={{ textAlign: "center" }}>📚 BIBLIOTHÈQUE MÉDICALE - Cours Complets</h1>
<p style={{ textAlign: "center" }}>Des vrais cours comme à la fac. Complet, détaillé, avec cas clinique et QCM.</p>

{/* ============ COURS N°1 : ANATOMIE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🦴 COURS N°1 : ANATOMIE</h1>
<p style={{ textAlign: "center" }}>Module : Anatomie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Définir l'anatomie et expliquer pourquoi c'est la base de la médecine</p>
<p>2. Décrire la position anatomique de référence</p>
<p>3. Utiliser les mots de direction : supérieur, inférieur, antérieur, postérieur, médial, latéral</p>
<p>4. Décrire les 3 plans du corps : sagittal, frontal, transversal</p>
<p>5. Diviser le corps en grandes régions et citer les organes de chaque région</p>
<p>6. Répondre à un cas clinique d'anatomie</p>

<h2>📖 INTRODUCTION</h2>
<p>On ne peut pas soigner un corps qu'on ne connaît pas. Un chirurgien qui opère sans anatomie, c'est un pilote qui vole sans carte. Un médecin qui écoute le coeur sans savoir où il est, qui palpe le ventre sans savoir ce qu'il y a dessous, il devine. L'anatomie, c'est la carte du corps humain. C'est la première matière qu'on apprend en médecine, et c'est celle qu'on utilise toute sa vie.</p>
<p>Dans ce cours, on va apprendre à se repérer dans le corps, comme on apprend à se repérer dans une ville : les directions, les quartiers, les rues principales.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>L'anatomie est la science qui étudie la structure du corps humain : les os, les muscles, les organes, les vaisseaux, les nerfs, et leurs rapports entre eux.</b> Le mot vient du grec : ana signifie à travers, tome signifie couper. Au début, on apprenait en disséquant des corps. Aujourd'hui, on apprend aussi avec les radios, les scanners, les IRM, les modèles en 3D.</p>
<p>Il y a plusieurs anatomies : l'anatomie descriptive décrit chaque organe séparément. L'anatomie topographique étudie une région entière, par exemple le cou, avec tous ses organes ensemble. L'anatomie clinique relie l'anatomie à la maladie, par exemple : si on a mal en bas à droite du ventre, quel organe est là ? C'est l'appendice.</p>

<h2>2. LA POSITION ANATOMIQUE DE RÉFÉRENCE</h2>
<p>Pour que tous les médecins parlent le même langage, on a décidé d'une position de référence, toujours la même :</p>
<p>La personne est debout, droite, la tête droite, les yeux qui regardent devant, les bras le long du corps, les paumes des mains tournées vers l'avant, les pieds joints, les orteils vers l'avant.</p>
<p>Toutes les descriptions se font dans cette position, même si le patient est couché sur un lit d'hôpital. C'est très important : quand on dit à droite, c'est la droite du patient, pas la droite de celui qui regarde.</p>

<h2>3. LES MOTS DE DIRECTION - LE VOCABULAIRE</h2>
<p><b>Supérieur et Inférieur :</b> Supérieur signifie plus haut, vers la tête. Inférieur signifie plus bas, vers les pieds. Exemple : le coeur est supérieur au foie. Le foie est supérieur aux reins.</p>
<p><b>Antérieur et Postérieur :</b> Antérieur signifie devant. Postérieur signifie derrière. Exemple : le sternum est antérieur au coeur. La colonne vertébrale est postérieure au coeur.</p>
<p><b>Médial et Latéral :</b> Médial signifie vers le milieu du corps. Latéral signifie vers le côté, loin du milieu. Exemple : le gros orteil est médial. Le petit orteil est latéral.</p>
<p><b>Proximal et Distal :</b> Pour les bras et les jambes. Proximal signifie proche du tronc. Distal signifie loin du tronc. Exemple : l'épaule est proximale. La main est distale. Le coude est proximal par rapport au poignet, et distal par rapport à l'épaule.</p>
<p><b>Superficiel et Profond :</b> Superficiel signifie proche de la peau. Profond signifie loin de la peau, à l'intérieur. Exemple : les veines qu'on voit sur la main sont superficielles. L'artère fémorale est profonde.</p>

<h2>4. LES 3 PLANS DU CORPS</h2>
<p>Un plan, c'est comme une coupe imaginaire qui traverse le corps. Il y en a 3, et on les utilise tous les jours au scanner et à l'IRM.</p>
<p><b>Le Plan Sagittal :</b> Il coupe le corps en gauche et droite. Le plan sagittal médian passe exactement au milieu, il sépare le corps en 2 moitiés égales, gauche et droite. C'est la coupe qu'on voit quand on regarde quelqu'un de profil.</p>
<p><b>Le Plan Frontal, aussi appelé Coronal :</b> Il coupe le corps en devant et derrière. Antérieur et postérieur. C'est la coupe qu'on voit quand on regarde quelqu'un de face.</p>
<p><b>Le Plan Transversal, aussi appelé Axial ou Horizontal :</b> Il coupe le corps en haut et bas. Supérieur et inférieur. C'est la coupe du scanner : on voit le corps en tranches, comme des tranches de pain.</p>
<p>Exemple clinique : au scanner abdominal, on est en coupe transversale. On voit le foie à droite du patient, donc à gauche de l'image, car on regarde le patient par les pieds.</p>

<h2>5. LES GRANDES RÉGIONS DU CORPS</h2>
<p><b>La Tête :</b> Crâne avec le cerveau, visage avec les yeux, le nez, la bouche, les oreilles.</p>
<p><b>Le Cou :</b> Entre la tête et le thorax. Il contient la trachée, l'oesophage, la thyroïde, les gros vaisseaux carotides et jugulaires.</p>
<p><b>Le Thorax :</b> Entre le cou et le diaphragme. Il contient le coeur au milieu, les 2 poumons à gauche et à droite, protégés par les côtes.</p>
<p><b>L'Abdomen :</b> Entre le diaphragme et le bassin. On le divise en 9 régions, ou plus simplement en 4 quadrants. En haut à droite : le foie et la vésicule. En haut à gauche : l'estomac et la rate. En bas à droite : l'appendice. En bas à gauche : le côlon sigmoïde. Au milieu : l'intestin grêle.</p>
<p><b>Le Bassin, aussi appelé Pelvis :</b> Il contient la vessie, le rectum, et les organes génitaux internes.</p>
<p><b>Les Membres Supérieurs :</b> Épaule, bras, coude, avant-bras, poignet, main.</p>
<p><b>Les Membres Inférieurs :</b> Hanche, cuisse, genou, jambe, cheville, pied.</p>

<h2>6. LES CAVITÉS DU CORPS</h2>
<p>Le corps a des cavités, des espaces fermés qui protègent les organes.</p>
<p><b>La Cavité Crânienne :</b> Dans le crâne, elle contient le cerveau.</p>
<p><b>La Cavité Vertébrale :</b> Dans la colonne vertébrale, elle contient la moelle épinière.</p>
<p><b>La Cavité Thoracique :</b> Dans le thorax, elle contient le coeur et les poumons, séparée de l'abdomen par le diaphragme.</p>
<p><b>La Cavité Abdominale :</b> Elle contient l'estomac, le foie, l'intestin, les reins.</p>
<p><b>La Cavité Pelvienne :</b> Elle contient la vessie et les organes génitaux.</p>

<h2>7. SIGNES CLINIQUES - À QUOI SERT L'ANATOMIE AU QUOTIDIEN</h2>
<p><b>Douleur en bas à droite du ventre :</b> On pense appendice, car anatomiquement, l'appendice est en fosse iliaque droite.</p>
<p><b>Douleur en haut à droite, après un repas gras :</b> On pense vésicule biliaire, car elle est sous le foie, en haut à droite.</p>
<p><b>On écoute le coeur :</b> On pose le stéthoscope à gauche du sternum, entre la 4ème et la 5ème côte, car c'est là que la pointe du coeur touche la paroi.</p>
<p><b>On fait une ponction lombaire :</b> On pique entre la 3ème et la 4ème vertèbre lombaire, car en dessous, il n'y a plus de moelle épinière, on ne risque pas de la blesser.</p>
<p>L'anatomie n'est pas une matière à apprendre par coeur pour l'examen. C'est l'outil qui permet de comprendre où on est, ce qu'on touche, ce qu'on risque de blesser.</p>

<h2>8. EXAMENS QUI MONTRENT L'ANATOMIE</h2>
<p><b>La Radiographie :</b> Elle montre surtout les os, en blanc, et l'air, en noir.</p>
<p><b>Le Scanner :</b> Il montre le corps en coupes transversales, tranche par tranche. Très précis pour le ventre, le thorax, le cerveau en urgence.</p>
<p><b>L'IRM :</b> Elle montre les tissus mous : cerveau, muscles, ligaments, moelle. Sans radiation.</p>
<p><b>L'Échographie :</b> Elle montre les organes en direct, avec des ultrasons, sans danger, idéale pour le ventre, le coeur, la grossesse.</p>
<p>Dans tous ces examens, on utilise le même vocabulaire : supérieur, inférieur, antérieur, postérieur, médial, latéral, sagittal, frontal, transversal.</p>

<h2>9. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Youssef, 14 ans, vient aux urgences pour une douleur du ventre depuis 12 heures. Au début, la douleur était autour du nombril, maintenant elle est en bas à droite. Il a de la fièvre à 38,5 degrés, il a vomi 2 fois, il marche plié en deux. À l'examen, quand on appuie en bas à droite du ventre, ça fait très mal, et le ventre se durcit.</p>
<p><b>Questions :</b></p>
<p>Q1 : Dans quelle région anatomique est la douleur maintenant ?</p>
<p>Q2 : Quel organe se trouve normalement dans cette région ?</p>
<p>Q3 : Quel est le diagnostic le plus probable ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : En fosse iliaque droite, c'est-à-dire en bas à droite de l'abdomen, en dessous et à droite du nombril.</b></p>
<p><b>R2 : L'appendice, qui est attaché au début du gros intestin, le caecum.</b></p>
<p><b>R3 : Appendicite aiguë.</b> Pourquoi ? Douleur qui commence autour du nombril puis migre en fosse iliaque droite, plus fièvre, plus vomissements, chez un adolescent, c'est le tableau classique. C'est l'anatomie qui nous guide vers le diagnostic, avant même les examens.</p>

<h2>10. POINTS CLÉS À RETENIR</h2>
<p>✅ L'anatomie est la carte du corps. Sans elle, on ne peut ni examiner, ni opérer, ni interpréter un scanner.</p>
<p>✅ Position anatomique : debout, paumes vers l'avant. La droite est toujours celle du patient.</p>
<p>✅ Supérieur vers la tête, inférieur vers les pieds. Antérieur devant, postérieur derrière. Médial vers le milieu, latéral vers le côté.</p>
<p>✅ 3 plans : sagittal gauche-droite, frontal devant-derrière, transversal haut-bas.</p>
<p>✅ En bas à droite du ventre se trouve l'appendice. En haut à droite se trouvent le foie et la vésicule.</p>
<p>✅ Le scanner est en coupe transversale. On regarde le patient par les pieds.</p>

<h2>11. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Dans la position anatomique, les paumes sont tournées : A) Vers l'arrière B) Vers l'avant C) Vers le sol. Réponse : B</p>
<p><b>Q2 :</b> Le plan qui coupe le corps en gauche et droite s'appelle : A) Frontal B) Transversal C) Sagittal. Réponse : C</p>
<p><b>Q3 :</b> Médial signifie : A) Vers le côté B) Vers le milieu C) Vers le haut. Réponse : B</p>
<p><b>Q4 :</b> L'appendice se trouve normalement : A) En haut à gauche B) En bas à droite C) Au milieu du thorax. Réponse : B</p>
<p><b>Q5 :</b> Le scanner montre le corps en coupe : A) Sagittale B) Frontale C) Transversale. Réponse : C</p>
</div>
{/* ============ ANATOMIE MODULE 2 : LES OS ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🦴 ANATOMIE - MODULE 2 : LES OS</h1>
<p style={{ textAlign: "center" }}>Module : Anatomie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer les 5 fonctions du squelette</p>
<p>2. Citer les 206 os et les diviser en squelette axial et squelette appendiculaire</p>
<p>3. Décrire la structure d'un os long : diaphyse, épiphyses, périoste, moelle</p>
<p>4. Différencier os long, os court, os plat, os irrégulier</p>
<p>5. Expliquer comment un os grandit et comment il se répare après une fracture</p>
<p>6. Répondre à un cas clinique de fracture</p>

<h2>📖 INTRODUCTION</h2>
<p>Sans os, on serait comme une méduse, incapable de tenir debout, de marcher, de protéger notre cerveau. Le squelette, c'est la charpente de la maison. Il y a 206 os chez l'adulte. À la naissance, on en a plus de 300, puis certains fusionnent en grandissant, par exemple dans le crâne et dans le bassin.</p>
<p>Mais l'os n'est pas une pierre morte. C'est un tissu vivant, qui grandit, qui se renouvelle, qui se répare tout seul après une fracture, qui fabrique le sang, qui stocke le calcium. Dans ce cours, on va apprendre à connaître cette charpente vivante.</p>

<h2>1. LES 5 FONCTIONS DU SQUELETTE</h2>
<p><b>1. Soutien :</b> Les os tiennent le corps debout, ils donnent la forme et la taille.</p>
<p><b>2. Protection :</b> Le crâne protège le cerveau. Les côtes protègent le coeur et les poumons. La colonne vertébrale protège la moelle épinière. Le bassin protège la vessie et les organes génitaux.</p>
<p><b>3. Mouvement :</b> Les muscles tirent sur les os comme des cordes sur des leviers. Sans os, les muscles ne pourraient rien bouger.</p>
<p><b>4. Fabrication du sang :</b> Dans la moelle osseuse rouge, à l'intérieur des os, on fabrique les globules rouges, les globules blancs et les plaquettes, 200 milliards de globules rouges par jour.</p>
<p><b>5. Réserve de minéraux :</b> Les os stockent 99 pour cent du calcium du corps, et du phosphore. Quand le sang manque de calcium, il en prend dans l'os. Quand il y en a trop, il le stocke dans l'os.</p>

<h2>2. LES 206 OS - LA DIVISION</h2>
<p>On divise le squelette en 2 grandes parties.</p>
<p><b>Le Squelette Axial, 80 os, l'axe du corps :</b> Le crâne, 22 os. Les osselets de l'oreille, 6 os. L'os hyoïde dans le cou, 1 os. La colonne vertébrale, 26 os. Le thorax, le sternum et les 24 côtes, 25 os.</p>
<p><b>Le Squelette Appendiculaire, 126 os, les membres :</b> Les épaules, les bras, les avant-bras, les mains, 64 os pour les 2 membres supérieurs. Le bassin, les cuisses, les jambes, les pieds, 62 os pour les 2 membres inférieurs.</p>
<p>Le plus grand os est le fémur, dans la cuisse, il fait un quart de notre taille. Le plus petit os est l'étrier, dans l'oreille, il fait 3 millimètres.</p>

<h2>3. LES 4 TYPES D'OS</h2>
<p><b>Les Os Longs :</b> Plus longs que larges, avec un corps et 2 extrémités. Exemples : fémur, tibia, humérus, radius. Ils servent de leviers pour le mouvement.</p>
<p><b>Les Os Courts :</b> Aussi longs que larges, en forme de cube. Exemples : les os du poignet, les os de la cheville. Ils permettent des petits mouvements précis.</p>
<p><b>Les Os Plats :</b> Minces et plats, comme des plaques. Exemples : les os du crâne, les côtes, le sternum, l'omoplate. Ils protègent les organes et donnent une grande surface pour les muscles.</p>
<p><b>Les Os Irréguliers :</b> De forme compliquée, qui ne rentre dans aucune autre catégorie. Exemples : les vertèbres, les os du bassin, certains os du visage.</p>

<h2>4. LA STRUCTURE D'UN OS LONG</h2>
<p>Prenons le fémur comme exemple, tous les os longs sont construits pareil.</p>
<p><b>La Diaphyse :</b> C'est le corps, au milieu, le tube. Elle est faite d'os compact, très dur, très dense. Au centre, il y a un canal, le canal médullaire, rempli de moelle jaune, qui est de la graisse.</p>
<p><b>Les Épiphyses :</b> Ce sont les 2 extrémités, les bouts. Elles sont faites d'os spongieux, comme une éponge, avec plein de petits trous remplis de moelle rouge. Elles sont recouvertes de cartilage articulaire, lisse, qui permet de glisser dans l'articulation sans frotter.</p>
<p><b>Le Périoste :</b> C'est la membrane qui entoure l'os, sauf sur le cartilage. Elle contient les vaisseaux et les nerfs. C'est elle qui fait mal quand on se cogne le tibia. C'est elle qui fabrique le nouvel os pour réparer une fracture.</p>
<p><b>La Moelle Osseuse :</b> Rouge, elle fabrique le sang, on la trouve dans les épiphyses, les côtes, le sternum, le bassin. Jaune, c'est de la graisse, on la trouve dans la diaphyse des os longs chez l'adulte.</p>
<p><b>La Composition de l'os :</b> Un tiers de collagène, une protéine souple, qui donne l'élasticité. Deux tiers de calcium et de phosphore, des minéraux durs, qui donnent la solidité. Sans collagène, l'os casse comme du verre. Sans calcium, l'os devient mou comme du caoutchouc.</p>

<h2>5. COMMENT UN OS GRANDIT</h2>
<p>Un enfant ne grandit pas parce que ses os s'étirent. Il grandit parce que du nouvel os se fabrique aux extrémités.</p>
<p>Entre la diaphyse et l'épiphyse, il y a le cartilage de croissance, aussi appelé plaque de croissance. C'est là que les cellules se multiplient, puis se transforment en os. Tant que ce cartilage est ouvert, on grandit.</p>
<p>À la fin de la puberté, vers 18 ans chez la fille et 21 ans chez le garçon, le cartilage se ferme, il devient de l'os, et on arrête de grandir. C'est pour ça qu'une fracture qui touche le cartilage de croissance chez un enfant est grave : elle peut arrêter la croissance de ce membre.</p>
<p>Pour bien grandir, il faut du calcium, de la vitamine D, des protéines, du sommeil, car l'hormone de croissance est fabriquée la nuit, et de l'activité physique.</p>

<h2>6. COMMENT UN OS SE RÉPARE APRÈS UNE FRACTURE</h2>
<p>Une fracture, c'est un os cassé. L'os a la capacité unique de se réparer sans cicatrice, en refabriquant de l'os neuf. Cela se fait en 4 étapes.</p>
<p><b>Étape 1, l'Hématome, jours 1 à 3 :</b> Le sang coule autour de la fracture, ça gonfle, ça fait mal, ça fait un bleu.</p>
<p><b>Étape 2, le Cal Mou, semaines 2 à 3 :</b> Le périoste fabrique du cartilage qui colle les 2 bouts, comme de la colle molle.</p>
<p><b>Étape 3, le Cal Dur, mois 1 à 3 :</b> Le cartilage se transforme en os dur. On peut enlever le plâtre, en général après 6 semaines pour un bras, plus longtemps pour une jambe.</p>
<p><b>Étape 4, le Remodelage, mois 3 à 12 :</b> L'os reprend sa forme normale, il enlève l'excès, il renforce là où il faut. Chez l'enfant, le remodelage est tellement bon qu'un os tordu peut se redresser tout seul.</p>
<p>C'est pour ça qu'on immobilise avec un plâtre : pour que les 2 bouts ne bougent pas pendant que le cal se forme. Si ça bouge trop, le cal ne se forme pas, c'est une pseudarthrose.</p>

<h2>7. SIGNES CLINIQUES - LES OS MALADES</h2>
<p><b>La Fracture :</b> Douleur très forte, gonflement, déformation, impossibilité de bouger, parfois craquement. Si l'os sort par la peau, c'est une fracture ouverte, c'est une urgence, risque d'infection.</p>
<p><b>L'Ostéoporose :</b> L'os perd du calcium, il devient poreux, fragile, comme une éponge. Elle touche surtout la femme après la ménopause. Elle ne fait pas mal, jusqu'au jour où on casse le poignet, la hanche ou une vertèbre pour une petite chute. On la prévient avec du calcium, de la vitamine D, et de la marche.</p>
<p><b>Le Rachitisme :</b> Chez l'enfant, manque de vitamine D, les os sont mous, les jambes se déforment en arc.</p>
<p><b>L'Ostéomyélite :</b> Infection de l'os, par une bactérie, avec fièvre et douleur osseuse. Urgence, antibiotiques.</p>

<h2>8. EXAMENS DES OS</h2>
<p><b>La Radiographie :</b> L'examen de base. Les os apparaissent en blanc. On voit la fracture, le déplacement. On fait toujours 2 vues, de face et de profil, car une fracture peut être cachée sur une seule vue.</p>
<p><b>Le Scanner :</b> Pour les fractures compliquées, le bassin, la colonne, le crâne.</p>
<p><b>L'IRM :</b> Pour la moelle, les ligaments, les tendons, les infections de l'os.</p>
<p><b>L'Ostéodensitométrie :</b> Elle mesure la densité de l'os pour diagnostiquer l'ostéoporose.</p>
<p><b>Le Bilan Sanguin :</b> Calcium, phosphore, vitamine D, phosphatases alcalines.</p>

<h2>9. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Madame Amina, 72 ans, tombe dans la rue sur sa main droite. Elle a une douleur très forte au poignet, qui est gonflé et déformé. Elle ne peut plus bouger sa main. Elle est ménopausée depuis 20 ans, elle ne prend pas de calcium, elle ne sort presque plus marcher. La radio montre une fracture de l'extrémité du radius, déplacée.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel type d'os est le radius ?</p>
<p>Q2 : Pourquoi une petite chute a-t-elle cassé son os ?</p>
<p>Q3 : Comment son os va-t-il se réparer, et en combien de temps ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Le radius est un os long de l'avant-bras, avec une diaphyse au milieu et 2 épiphyses aux extrémités.</b></p>
<p><b>R2 : Ostéoporose probable.</b> Pourquoi ? Femme âgée, ménopausée, pas de calcium, pas d'activité, fracture pour un traumatisme faible. Son os a perdu du calcium, il est devenu poreux et fragile.</p>
<p><b>R3 : En 4 étapes : hématome, cal mou, cal dur, remodelage.</b> On va remettre l'os en place, mettre un plâtre pour 6 semaines, puis rééducation. Après, il faudra traiter l'ostéoporose : calcium, vitamine D, marche, prévention des chutes, sinon elle cassera la hanche la prochaine fois.</p>

<h2>10. POINTS CLÉS À RETENIR</h2>
<p>✅ 206 os chez l'adulte, 80 axiaux et 126 appendiculaires.</p>
<p>✅ 5 fonctions : soutien, protection, mouvement, fabrication du sang, réserve de calcium.</p>
<p>✅ Os long : diaphyse au milieu, épiphyses aux bouts, périoste autour, moelle dedans.</p>
<p>✅ On grandit par le cartilage de croissance. Quand il se ferme, on arrête de grandir.</p>
<p>✅ Fracture : hématome, cal mou, cal dur, remodelage. Plâtre en général 6 semaines.</p>
<p>✅ Le plus grand os est le fémur. Le plus petit est l'étrier, dans l'oreille.</p>

<h2>11. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Combien d'os chez l'adulte : A) 106 B) 206 C) 306. Réponse : B</p>
<p><b>Q2 :</b> Le corps d'un os long s'appelle : A) Épiphyse B) Diaphyse C) Périoste. Réponse : B</p>
<p><b>Q3 :</b> La moelle rouge fabrique : A) Le calcium B) Le sang C) Le cartilage. Réponse : B</p>
<p><b>Q4 :</b> On grandit grâce : A) Au périoste B) Au cartilage de croissance C) À la moelle jaune. Réponse : B</p>
<p><b>Q5 :</b> Le plus grand os du corps est : A) Le tibia B) L'humérus C) Le fémur. Réponse : C</p>
</div>
  {/* ============ ANATOMIE MODULE 3 : LES ARTICULATIONS ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🦴 ANATOMIE - MODULE 3 : LES ARTICULATIONS</h1>
<p style={{ textAlign: "center" }}>Module : Anatomie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Définir une articulation et expliquer à quoi elle sert</p>
<p>2. Différencier les 3 types d'articulations : fibreuse, cartilagineuse, synoviale</p>
<p>3. Décrire une articulation synoviale : cartilage, capsule, liquide synovial, ligaments</p>
<p>4. Citer les grandes articulations et leurs mouvements</p>
<p>5. Différencier entorse, luxation et arthrose</p>
<p>6. Répondre à un cas clinique d'entorse de cheville</p>

<h2>📖 INTRODUCTION</h2>
<p>Les os sont durs et rigides. Si le corps n'était fait que d'os d'un seul bloc, on ne pourrait pas bouger, comme une statue. Ce sont les articulations qui permettent le mouvement : plier le coude, tourner la tête, marcher, saisir un objet. Il y a plus de 300 articulations dans le corps.</p>
<p>Mais une articulation, ce n'est pas juste un endroit où 2 os se touchent. C'est une mécanique de précision, avec du cartilage lisse comme de la glace, un liquide qui lubrifie comme de l'huile, des ligaments qui tiennent comme des cordes. Quand elle s'use, quand elle se déchire, quand elle sort de sa place, on ne peut plus bouger sans douleur. Dans ce cours, on va comprendre cette mécanique.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>Une articulation est la jonction entre 2 os, ou plus, qui permet un mouvement, ou qui les soude solidement.</b> Toutes les articulations ne bougent pas. Certaines sont faites pour ne jamais bouger, pour protéger. D'autres sont faites pour bouger dans tous les sens.</p>
<p>On les classe selon leur structure, et selon leur mobilité. Plus une articulation est mobile, moins elle est stable. Plus elle est stable, moins elle est mobile. C'est toujours un compromis. L'épaule bouge dans tous les sens, mais elle se luxe facilement. La hanche bouge moins, mais elle est très stable, elle porte tout le poids du corps.</p>

<h2>2. LES 3 TYPES D'ARTICULATIONS</h2>
<p><b>Les Articulations Fibreuses, immobiles :</b> Les os sont soudés par du tissu fibreux, il n'y a presque aucun mouvement. Exemple : les sutures du crâne. Chez le bébé, elles sont ouvertes pour laisser le cerveau grandir et pour passer à l'accouchement, c'est la fontanelle. Chez l'adulte, elles se ferment et protègent le cerveau comme un casque.</p>
<p><b>Les Articulations Cartilagineuses, peu mobiles :</b> Les os sont reliés par du cartilage, il y a un petit mouvement, mais pas beaucoup. Exemples : les disques entre les vertèbres, qui permettent de se pencher un peu, et la symphyse pubienne, entre les 2 os du bassin, qui s'écarte un peu à l'accouchement.</p>
<p><b>Les Articulations Synoviales, très mobiles :</b> C'est la majorité des articulations des membres : épaule, coude, poignet, hanche, genou, cheville. Elles ont une cavité remplie de liquide synovial, du cartilage, une capsule, des ligaments. C'est elles qu'on va détailler, car c'est elles qui font mal, qui se luxent, qui font de l'arthrose.</p>

<h2>3. L'ARTICULATION SYNOVIALE EN DÉTAIL</h2>
<p><b>Le Cartilage Articulaire :</b> Il recouvre les extrémités des os, il est blanc, lisse, élastique, de 2 à 4 millimètres d'épaisseur. Il n'a ni vaisseaux, ni nerfs. Il amortit les chocs et il permet de glisser sans frotter. Quand il s'use, c'est l'arthrose, l'os frotte sur l'os, ça fait très mal.</p>
<p><b>La Capsule Articulaire :</b> C'est un manchon fibreux qui entoure toute l'articulation, comme une poche fermée. Elle tient les os ensemble et elle contient le liquide.</p>
<p><b>La Membrane Synoviale :</b> Elle tapisse l'intérieur de la capsule. Elle fabrique le liquide synovial.</p>
<p><b>Le Liquide Synovial :</b> C'est un liquide clair, visqueux, comme du blanc d'oeuf. Il lubrifie l'articulation, comme l'huile dans un moteur, et il nourrit le cartilage, qui n'a pas de vaisseaux. Quand l'articulation est infectée ou inflammée, le liquide augmente, l'articulation gonfle.</p>
<p><b>Les Ligaments :</b> Ce sont des cordes très solides, de part et d'autre de l'articulation, qui relient un os à l'autre. Ils empêchent l'articulation d'aller trop loin. Quand on se tord la cheville, ce sont les ligaments qui se déchirent, c'est l'entorse.</p>
<p><b>Les Ménisques et les Bourrelets :</b> Dans le genou, il y a 2 ménisques, des croissants de cartilage qui améliorent le contact entre le fémur et le tibia et qui amortissent. Dans l'épaule et la hanche, il y a un bourrelet qui creuse la cavité pour mieux tenir la tête de l'os.</p>
<p><b>Les Bourses Séreuses :</b> Ce sont des petits coussins remplis de liquide, entre un tendon et un os, pour éviter les frottements. Quand elles s'enflamment, c'est une bursite, par exemple à l'épaule ou au coude.</p>

<h2>4. LES MOUVEMENTS</h2>
<p><b>Flexion et Extension :</b> Plier et déplier. Plier le coude, c'est une flexion. Le déplier, c'est une extension. Plier le genou, flexion. Le tendre, extension.</p>
<p><b>Abduction et Adduction :</b> Écarter du corps et rapprocher du corps. Lever le bras sur le côté, c'est une abduction. Le ramener contre le corps, c'est une adduction.</p>
<p><b>Rotation :</b> Tourner autour d'un axe. Tourner la tête à gauche et à droite. Tourner l'avant-bras pour mettre la paume en haut, c'est la supination, paume en bas, c'est la pronation.</p>
<p><b>Circumduction :</b> Décrire un cercle, comme quand on fait tourner le bras entier. C'est la combinaison de tous les mouvements.</p>

<h2>5. LES GRANDES ARTICULATIONS</h2>
<p><b>L'Épaule :</b> La plus mobile du corps, elle bouge dans tous les sens, mais c'est aussi celle qui se luxe le plus facilement. La tête de l'humérus est grosse, la cavité de l'omoplate est petite et plate, comme une balle de golf sur un tee.</p>
<p><b>Le Coude :</b> Une charnière, il ne fait que flexion et extension, comme une porte. Très stable.</p>
<p><b>Le Poignet :</b> Il permet flexion, extension, inclinaison à gauche et à droite. Très précis pour la main.</p>
<p><b>La Hanche :</b> Une boule dans une cavité profonde, elle bouge dans tous les sens, mais elle est très stable, elle porte tout le poids du corps quand on marche.</p>
<p><b>Le Genou :</b> La plus grosse articulation du corps. Une charnière modifiée, flexion et extension, avec 2 ligaments croisés au milieu qui empêchent le tibia d'avancer et de reculer, et 2 ménisques qui amortissent. C'est elle qui souffre le plus de l'arthrose et des blessures sportives.</p>
<p><b>La Cheville :</b> Une charnière entre le tibia, le péroné et l'astragale. C'est elle qui se tord le plus souvent, l'entorse de cheville est la blessure la plus fréquente en sport.</p>
<p><b>La Colonne Vertébrale :</b> 33 vertèbres, avec des disques entre elles. Chaque disque bouge un peu, l'ensemble permet de se pencher, de tourner, de se redresser.</p>

<h2>6. SIGNES CLINIQUES - QUAND UNE ARTICULATION EST MALADE</h2>
<p><b>L'Entorse :</b> Un ligament est étiré ou déchiré, mais l'articulation reste en place. Douleur, gonflement, bleu, mais on peut encore bouger un peu. Exemple classique : entorse de cheville en marchant sur un trottoir.</p>
<p><b>La Luxation :</b> Les os ne sont plus en face, l'articulation est sortie de sa place. Douleur très forte, déformation visible, impossibilité totale de bouger. Exemple : luxation d'épaule après une chute. C'est une urgence, il faut la remettre en place, sous anesthésie, après une radio pour vérifier qu'il n'y a pas de fracture.</p>
<p><b>L'Arthrose :</b> Le cartilage s'use avec l'âge, le surpoids, les traumatismes. Douleur quand on bouge, raideur le matin qui dure moins de 30 minutes, craquements, déformation. Elle touche surtout le genou, la hanche, les doigts. Il n'y a pas de fièvre.</p>
<p><b>L'Arthrite :</b> L'articulation est inflammée, rouge, chaude, gonflée, douloureuse même au repos, avec parfois de la fièvre. Causes : infection, goutte, polyarthrite rhumatoïde. Une articulation rouge, chaude, avec fièvre, c'est une urgence, il faut éliminer une infection.</p>
<p><b>L'Épanchement :</b> Du liquide en trop dans l'articulation, elle gonfle. Si c'est du sang après un traumatisme, on pense fracture ou déchirure de ligament croisé.</p>

<h2>7. EXAMENS DES ARTICULATIONS</h2>
<p><b>L'Examen Clinique :</b> On regarde la forme, on touche pour chercher un gonflement, une chaleur, on bouge doucement pour mesurer la mobilité, on compare avec l'autre côté.</p>
<p><b>La Radiographie :</b> Elle montre les os, l'espace entre les os. Si l'espace est pincé, rétréci, c'est que le cartilage a disparu, c'est l'arthrose. Elle montre aussi les luxations et les fractures.</p>
<p><b>L'IRM :</b> Elle montre ce que la radio ne voit pas : cartilage, ligaments, ménisques, tendons. C'est l'examen du genou sportif.</p>
<p><b>La Ponction Articulaire :</b> On pique dans l'articulation avec une aiguille pour prélever le liquide et l'analyser. Si le liquide est purulent, c'est une infection, urgence.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Karim, 20 ans, joue au football, il se tord la cheville droite en retombant d'un saut. Il a une douleur très forte sur le côté externe de la cheville, elle gonfle en quelques minutes, un bleu apparaît. Il peut encore poser le pied, mais il boite. La radio ne montre pas de fracture.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic le plus probable ?</p>
<p>Q2 : Quelle structure anatomique est blessée ?</p>
<p>Q3 : Quel est le traitement immédiat ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Entorse de cheville.</b> Pourquoi ? Traumatisme en torsion, douleur externe, gonflement rapide, bleu, mais pas de fracture à la radio, et il peut encore poser le pied.</p>
<p><b>R2 : Les ligaments latéraux de la cheville, surtout le ligament latéral externe, qui empêche le pied de partir vers l'intérieur.</b></p>
<p><b>R3 : Le protocole RICE, en anglais, ou GREC en français.</b> Glace 15 minutes, plusieurs fois par jour, pour diminuer le gonflement. Repos, ne pas courir, béquilles si besoin. Élévation, pied surélevé sur un coussin. Compression, bandage élastique. Plus paracétamol pour la douleur. Puis rééducation pour renforcer les muscles et éviter que la cheville se torde encore. Si douleur persiste, ou si la cheville reste instable, avis spécialisé.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Une articulation est la jonction entre 2 os. Plus elle est mobile, moins elle est stable.</p>
<p>✅ 3 types : fibreuse immobile, cartilagineuse peu mobile, synoviale très mobile.</p>
<p>✅ Articulation synoviale : cartilage, capsule, membrane synoviale, liquide synovial, ligaments.</p>
<p>✅ Entorse : ligament déchiré, articulation en place. Luxation : os déplacés, articulation sortie, urgence.</p>
<p>✅ Arthrose : cartilage usé, douleur à l'effort, pas de fièvre. Arthrite : articulation rouge, chaude, gonflée, parfois fièvre, urgence si infection.</p>
<p>✅ L'épaule est la plus mobile et la plus luxable. La hanche est mobile et très stable. Le genou est la plus grosse.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Les sutures du crâne sont des articulations : A) Synoviales B) Fibreuses C) Cartilagineuses. Réponse : B</p>
<p><b>Q2 :</b> Le liquide qui lubrifie l'articulation s'appelle : A) Liquide céphalo-rachidien B) Liquide synovial C) Plasma. Réponse : B</p>
<p><b>Q3 :</b> Une entorse est : A) Un os cassé B) Un ligament déchiré C) Un os déplacé. Réponse : B</p>
<p><b>Q4 :</b> L'articulation la plus mobile du corps est : A) La hanche B) Le genou C) L'épaule. Réponse : C</p>
<p><b>Q5 :</b> L'arthrose est : A) Une infection B) L'usure du cartilage C) Une luxation. Réponse : B</p>
</div>
 {/* ============ ANATOMIE MODULE 4 : LES MUSCLES ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>💪 ANATOMIE - MODULE 4 : LES MUSCLES</h1>
<p style={{ textAlign: "center" }}>Module : Anatomie | Niveau : 1ère Année | Durée : 50 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Différencier les 3 types de muscles : squelettique, cardiaque, lisse</p>
<p>2. Expliquer la structure d'un muscle : fibres, faisceaux, tendons, origine et insertion</p>
<p>3. Expliquer comment un muscle se contracte : actine, myosine, calcium, ATP</p>
<p>4. Citer les grands muscles du corps et leur action</p>
<p>5. Différencier agoniste, antagoniste et synergiste</p>
<p>6. Répondre à un cas clinique de déchirure musculaire</p>

<h2>📖 INTRODUCTION</h2>
<p>Les os sont la charpente, les articulations sont les charnières, mais sans muscles, rien ne bouge. Ce sont les muscles qui tirent sur les os pour marcher, courir, parler, sourire, respirer. Il y a plus de 600 muscles dans le corps, et ils représentent environ 40 pour cent de notre poids.</p>
<p>Mais les muscles ne font pas que bouger les bras et les jambes. Le coeur est un muscle qui bat 100 000 fois par jour sans jamais s'arrêter. Les muscles lisses des intestins font avancer la nourriture. Le diaphragme, un muscle, nous fait respirer 20 000 fois par jour. Dans ce cours, on va comprendre comment ces moteurs vivants fonctionnent.</p>

<h2>1. LES 3 TYPES DE MUSCLES</h2>
<p><b>Le Muscle Squelettique, strié volontaire :</b> Il est attaché aux os par des tendons. On le commande volontairement, on décide de plier le bras. Au microscope, il a des stries, des bandes claires et foncées. Exemples : biceps, quadriceps, mollet. Il se contracte vite et fort, mais il se fatigue.</p>
<p><b>Le Muscle Cardiaque, strié involontaire :</b> On ne le trouve que dans le coeur. Il est strié comme le muscle squelettique, mais on ne le commande pas, il bat tout seul, automatiquement, toute la vie. Il ne se fatigue jamais.</p>
<p><b>Le Muscle Lisse, involontaire :</b> On le trouve dans les parois des organes : estomac, intestins, vessie, vaisseaux sanguins, bronches. On ne le commande pas. Il se contracte lentement, mais longtemps, sans se fatiguer. C'est lui qui fait avancer la nourriture dans les intestins, par des vagues de contraction appelées péristaltisme.</p>

<h2>2. LA STRUCTURE D'UN MUSCLE SQUELETTIQUE</h2>
<p>Un muscle, c'est comme un câble électrique, avec des fils de plus en plus petits dedans.</p>
<p><b>Le Muscle entier</b> est entouré d'une enveloppe, l'épimysium. Dedans, il y a des <b>faisceaux</b>, des paquets de fibres. Dans chaque faisceau, il y a des <b>fibres musculaires</b>, ce sont les cellules musculaires, très longues, avec plusieurs noyaux. Dans chaque fibre, il y a des <b>myofibrilles</b>, et dans les myofibrilles, il y a les <b>sarcomères</b>, la plus petite unité qui se contracte.</p>
<p><b>Le Tendon :</b> Aux 2 extrémités du muscle, le tissu devient un tendon, une corde blanche très solide, faite de collagène, qui s'attache à l'os. Le tendon d'Achille, derrière la cheville, est le plus gros tendon du corps. Quand un muscle se contracte, il tire sur son tendon, qui tire sur l'os.</p>
<p><b>L'Origine et l'Insertion :</b> L'origine, c'est l'attache qui ne bouge pas, en général la plus proche du centre du corps. L'insertion, c'est l'attache qui bouge. Exemple, le biceps : origine sur l'omoplate, insertion sur le radius, dans l'avant-bras. Quand il se contracte, il tire le radius, et le coude se plie.</p>
<p><b>Le Ventre du muscle :</b> C'est la partie charnue, rouge, au milieu, qui se gonfle quand on contracte. Le biceps qui gonfle, c'est le ventre.</p>

<h2>3. COMMENT UN MUSCLE SE CONTRACTE</h2>
<p>Dans le sarcomère, il y a 2 types de filaments. Les filaments fins d'<b>actine</b>, et les filaments épais de <b>myosine</b>, qui ont des petites têtes, comme des rames.</p>
<p>Au repos, le muscle est relâché. Quand le cerveau décide de bouger, il envoie un signal électrique par un nerf moteur. Le signal arrive au muscle, à la jonction neuromusculaire. Là, le nerf libère un messager chimique, l'<b>acétylcholine</b>. Ce messager provoque la libération de <b>calcium</b> à l'intérieur de la fibre musculaire.</p>
<p>Le calcium débloque l'actine. Les têtes de myosine s'accrochent à l'actine, tirent, se décrochent, s'accrochent plus loin, tirent encore, comme une équipe qui tire une corde main après main. Les filaments glissent les uns sur les autres, le sarcomère raccourcit, la fibre raccourcit, le muscle entier raccourcit, et l'os est tiré.</p>
<p>Pour tirer, il faut de l'énergie, l'<b>ATP</b>. Sans ATP, les têtes de myosine ne peuvent pas se décrocher. C'est pour ça qu'après la mort, le corps devient rigide, c'est la rigidité cadavérique : il n'y a plus d'ATP pour relâcher les muscles.</p>
<p>Quand le signal s'arrête, le calcium est repompé, l'actine se rebloque, le muscle se relâche.</p>
<p>Résumé : Cerveau, nerf, acétylcholine, calcium, actine et myosine glissent avec de l'ATP, muscle raccourcit.</p>

<h2>4. AGONISTE, ANTAGONISTE, SYNERGISTE</h2>
<p>Un muscle ne peut que tirer, il ne peut pas pousser. Donc pour bouger dans les 2 sens, il faut des paires de muscles opposés.</p>
<p><b>L'Agoniste :</b> C'est le muscle principal qui fait le mouvement. Pour plier le coude, l'agoniste est le biceps.</p>
<p><b>L'Antagoniste :</b> C'est le muscle opposé, qui fait le mouvement inverse, et qui doit se relâcher pendant que l'agoniste se contracte. Pour plier le coude, l'antagoniste est le triceps, derrière le bras. Pour déplier le coude, les rôles s'inversent : triceps agoniste, biceps antagoniste.</p>
<p><b>Le Synergiste :</b> C'est un muscle qui aide l'agoniste, qui stabilise l'articulation. Pour plier le coude, le brachial aide le biceps.</p>

<h2>5. LES GRANDS MUSCLES DU CORPS</h2>
<p><b>Tête et cou :</b> Le masséter, pour mâcher, c'est un des muscles les plus forts par rapport à sa taille. Le sterno-cléido-mastoïdien, sur le côté du cou, pour tourner la tête. Les muscles de la face, pour les expressions, le sourire, fermer les yeux.</p>
<p><b>Tronc :</b> Le diaphragme, le muscle principal de la respiration, entre le thorax et l'abdomen. Les intercostaux, entre les côtes, pour respirer. Les abdominaux, devant, pour se pencher en avant et protéger les organes. Les muscles du dos, pour se tenir droit.</p>
<p><b>Membre supérieur :</b> Le deltoïde, sur l'épaule, pour lever le bras sur le côté, c'est là qu'on fait beaucoup de vaccins. Le biceps, devant le bras, flexion du coude. Le triceps, derrière le bras, extension du coude. Les muscles de l'avant-bras, pour bouger le poignet et les doigts.</p>
<p><b>Membre inférieur :</b> Le quadriceps, devant la cuisse, le plus gros muscle du corps, il déplie le genou, il nous tient debout. Les ischio-jambiers, derrière la cuisse, ils plient le genou. Le grand fessier, la fesse, le muscle le plus puissant, pour se lever d'une chaise, monter les escaliers, c'est là aussi qu'on peut faire des injections. Le triceps sural, le mollet, pour se mettre sur la pointe des pieds, marcher, courir, son tendon est le tendon d'Achille.</p>

<h2>6. SIGNES CLINIQUES - QUAND UN MUSCLE EST MALADE</h2>
<p><b>La Crampe :</b> Contraction involontaire, très forte, douloureuse, qui dure quelques secondes à quelques minutes. Souvent au mollet, la nuit, ou pendant le sport. Causes : fatigue, déshydratation, manque de sels minéraux. On étire doucement le muscle pour la faire passer.</p>
<p><b>La Contracture :</b> Le muscle reste contracté, dur, douloureux, mais sans déchirure. Après un effort inhabituel.</p>
<p><b>L'Élongation et le Claquage :</b> Des fibres musculaires sont déchirées. Douleur brutale pendant un sprint, comme un coup de poignard dans la cuisse, on doit s'arrêter. Bleu, gonflement. Plus la déchirure est grande, plus la guérison est longue, de quelques jours à plusieurs semaines.</p>
<p><b>La Tendinite :</b> Inflammation d'un tendon, par surutilisation, gestes répétés. Douleur quand on utilise le tendon. Exemples : coude du joueur de tennis, épaule, tendon d'Achille.</p>
<p><b>La Rupture du Tendon d'Achille :</b> Douleur brutale derrière la cheville, comme un coup de fouet, impossibilité de se mettre sur la pointe des pieds. Souvent chez l'homme de 40 ans qui reprend le sport. Urgence, souvent chirurgie.</p>
<p><b>L'Atrophie Musculaire :</b> Le muscle fond, diminue de volume, quand on ne l'utilise pas, par exemple sous un plâtre, ou quand le nerf est coupé. C'est pour ça qu'après un plâtre, il faut de la rééducation pour remuscler.</p>

<h2>7. EXAMENS DES MUSCLES</h2>
<p><b>L'Examen Clinique :</b> On regarde le volume, on touche le tonus, mou ou dur, on teste la force contre résistance, on compare les 2 côtés. On cote la force de 0, aucune contraction, à 5, force normale.</p>
<p><b>Le Bilan Sanguin :</b> Les CPK, créatine phosphokinase, augmentent quand le muscle est détruit, par exemple après un gros traumatisme ou un infarctus du myocarde.</p>
<p><b>L'Électromyogramme, EMG :</b> On enregistre l'activité électrique du muscle et du nerf, pour savoir si le problème vient du muscle ou du nerf.</p>
<p><b>L'Échographie et l'IRM :</b> Pour voir une déchirure musculaire, un hématome, une rupture de tendon.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Yassine, 25 ans, sprinte pendant un match de football, il ressent une douleur brutale derrière la cuisse droite, comme un coup de poignard. Il doit s'arrêter immédiatement, il boite. Le lendemain, un gros bleu apparaît derrière la cuisse, la zone est gonflée et douloureuse quand on touche et quand il essaie de plier le genou contre résistance.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel muscle est probablement blessé ?</p>
<p>Q2 : Quel est le diagnostic ?</p>
<p>Q3 : Quel est le traitement immédiat, et que ne faut-il pas faire ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Les ischio-jambiers, derrière la cuisse, qui plient le genou et qui sont très sollicités en sprint.</b></p>
<p><b>R2 : Claquage, déchirure musculaire.</b> Pourquoi ? Douleur brutale pendant un effort violent, arrêt immédiat, bleu le lendemain, douleur à la contraction contre résistance.</p>
<p><b>R3 : Glace, repos, compression, élévation, comme pour l'entorse. Arrêt du sport. Paracétamol.</b> Il ne faut pas masser fort, ne pas mettre de chaleur, ne pas reprendre le sport trop tôt, sinon la déchirure s'aggrave. Reprise progressive avec rééducation, étirements doux après quelques jours, renforcement. Guérison en 3 à 6 semaines selon la taille de la déchirure. Échographie si gros hématome ou doute.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ 3 types de muscles : squelettique volontaire, cardiaque involontaire, lisse involontaire.</p>
<p>✅ Un muscle tire sur un os par un tendon. Il ne peut que tirer, jamais pousser, donc il travaille en paires agoniste et antagoniste.</p>
<p>✅ Contraction : nerf, acétylcholine, calcium, actine et myosine glissent, avec de l'ATP.</p>
<p>✅ Le plus gros muscle est le quadriceps. Le plus puissant est le grand fessier. Le diaphragme fait respirer.</p>
<p>✅ Claquage : douleur brutale en sprint, bleu, arrêt. Glace et repos, pas de chaleur, pas de massage fort.</p>
<p>✅ Sans ATP, le muscle ne se relâche pas, c'est la rigidité cadavérique.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le muscle du coeur est : A) Lisse B) Squelettique C) Cardiaque. Réponse : C</p>
<p><b>Q2 :</b> Pour plier le coude, l'agoniste est : A) Triceps B) Biceps C) Deltoïde. Réponse : B</p>
<p><b>Q3 :</b> La contraction musculaire a besoin de : A) Calcium et ATP B) Fer C) Vitamine D. Réponse : A</p>
<p><b>Q4 :</b> Le muscle principal de la respiration est : A) Le quadriceps B) Le diaphragme C) Le masséter. Réponse : B</p>
<p><b>Q5 :</b> Un claquage est : A) Un os cassé B) Une déchirure musculaire C) Une luxation. Réponse : B</p>
</div> 
  {/* ============ ANATOMIE MODULE 5 : LE SYSTEME NERVEUX ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🧠 ANATOMIE - MODULE 5 : LE SYSTEME NERVEUX</h1>
<p style={{ textAlign: "center" }}>Module : Anatomie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Différencier système nerveux central et système nerveux périphérique</p>
<p>2. Décrire un neurone : corps cellulaire, dendrites, axone, myéline, synapse</p>
<p>3. Citer les parties du cerveau et leur fonction : lobes, cervelet, tronc cérébral</p>
<p>4. Expliquer le rôle de la moelle épinière et le réflexe</p>
<p>5. Différencier nerfs crâniens, nerfs rachidiens, système sympathique et parasympathique</p>
<p>6. Répondre à un cas clinique d'AVC</p>

<h2>📖 INTRODUCTION</h2>
<p>Le système nerveux, c'est le centre de commande du corps. Il reçoit les informations : je vois, j'entends, je touche du chaud. Il réfléchit, il décide, il mémorise. Et il envoie les ordres : bouge la main, parle, cours. Tout cela en quelques millisecondes, par des signaux électriques.</p>
<p>Il y a environ 86 milliards de neurones dans le cerveau. Chacun est connecté à des milliers d'autres. C'est le réseau le plus complexe que l'on connaisse. Quand il est blessé, par un AVC, un traumatisme, une infection, les conséquences peuvent être graves : paralysie, perte de parole, coma. Dans ce cours, on va apprendre son organisation.</p>

<h2>1. LA GRANDE DIVISION</h2>
<p><b>Le Système Nerveux Central, SNC :</b> C'est le centre de commande. Il comprend l'encéphale, dans le crâne, et la moelle épinière, dans la colonne vertébrale. Il est protégé par les os, par les méninges, et par le liquide céphalo-rachidien.</p>
<p><b>Le Système Nerveux Périphérique, SNP :</b> Ce sont les câbles qui relient le centre au reste du corps. Il comprend les nerfs crâniens, qui partent du cerveau, et les nerfs rachidiens, qui partent de la moelle épinière. Il y a des nerfs sensitifs, qui apportent l'information vers le centre, et des nerfs moteurs, qui envoient l'ordre vers les muscles.</p>
<p>Exemple : Tu touches une casserole chaude. Les récepteurs de la peau envoient un signal sensitif par un nerf, jusqu'à la moelle épinière. La moelle envoie immédiatement un ordre moteur : retire la main. Tu retires la main avant même d'avoir conscience de la douleur. C'est le réflexe. Ensuite, l'information monte au cerveau, et tu ressens la douleur.</p>

<h2>2. LE NEURONE, LA CELLULE NERVEUSE</h2>
<p>Le neurone est la cellule de base du système nerveux. Il est spécialisé pour recevoir, conduire et transmettre un signal électrique.</p>
<p><b>Le Corps Cellulaire :</b> Il contient le noyau, c'est le centre de vie de la cellule.</p>
<p><b>Les Dendrites :</b> Ce sont des prolongements courts, comme des branches d'arbre, qui reçoivent les signaux des autres neurones.</p>
<p><b>L'Axone :</b> C'est un prolongement long, parfois plus d'un mètre, du bas du dos jusqu'au pied. Il conduit le signal électrique, l'influx nerveux, loin du corps cellulaire.</p>
<p><b>La Gaine de Myéline :</b> C'est une enveloppe graisseuse autour de l'axone, comme l'isolant autour d'un fil électrique. Elle permet au signal d'aller très vite, jusqu'à 120 mètres par seconde. Dans la sclérose en plaques, la myéline est détruite, le signal passe mal, et on a des troubles de la vision, de la marche, de la sensibilité.</p>
<p><b>La Synapse :</b> C'est la jonction entre 2 neurones. Le signal électrique arrive au bout de l'axone, il provoque la libération d'un messager chimique, un neurotransmetteur, par exemple l'acétylcholine, la dopamine, la sérotonine. Ce messager traverse un petit espace et excite ou inhibe le neurone suivant. Beaucoup de médicaments agissent sur les synapses : les antidépresseurs sur la sérotonine, les médicaments de Parkinson sur la dopamine.</p>
<p>À côté des neurones, il y a les cellules gliales, qui les nourrissent, les protègent, fabriquent la myéline, nettoient les déchets. Elles sont aussi nombreuses que les neurones.</p>

<h2>3. L'ENCÉPHALE - LE CERVEAU ET SES VOISINS</h2>
<p>L'encéphale, c'est tout ce qui est dans le crâne. Il pèse environ 1 kilo 400 grammes chez l'adulte. Il consomme 20 pour cent de l'oxygène du corps, alors qu'il ne fait que 2 pour cent du poids. Il est très fragile : sans oxygène, les neurones commencent à mourir en 4 minutes.</p>
<p><b>Le Cerveau, ou Télencéphale :</b> La plus grosse partie, divisée en 2 hémisphères, gauche et droit, reliés par le corps calleux. La surface est plissée, avec des sillons, pour augmenter la surface. La couche externe, le cortex, de quelques millimètres, c'est la substance grise, là où sont les corps des neurones, là où on réfléchit. En dessous, la substance blanche, ce sont les axones myélinisés, les câbles.</p>
<p>Chaque hémisphère est divisé en lobes. Le <b>lobe frontal</b>, devant, pour la réflexion, la décision, la personnalité, le mouvement volontaire, et la parole. Le <b>lobe pariétal</b>, en haut, pour le toucher, la position du corps. Le <b>lobe temporal</b>, sur le côté, pour l'audition, la mémoire, la compréhension du langage. Le <b>lobe occipital</b>, derrière, pour la vision.</p>
<p>En général, l'hémisphère gauche commande le côté droit du corps, et l'hémisphère droit commande le côté gauche. C'est pour ça qu'un AVC à gauche paralyse le côté droit. Chez la plupart des gens, le langage est à gauche.</p>
<p><b>Le Diencéphale :</b> Au centre, avec le thalamus, le relais des informations sensitives, et l'hypothalamus, qui commande la température, la faim, la soif, le sommeil, et les hormones par l'hypophyse.</p>
<p><b>Le Tronc Cérébral :</b> En bas du cerveau, il relie le cerveau à la moelle épinière. Il contient les centres vitaux : respiration, rythme cardiaque, tension artérielle, conscience. Une lésion grave du tronc cérébral peut provoquer un coma et arrêter la respiration. C'est de là que partent la plupart des nerfs crâniens.</p>
<p><b>Le Cervelet :</b> Derrière, sous le cerveau, en forme de petit cerveau plissé. Il coordonne les mouvements, l'équilibre, la précision. Quand on boit de l'alcool, le cervelet fonctionne mal, on marche en titubant, on parle en articulant mal.</p>
<p><b>Les Méninges :</b> Ce sont 3 membranes qui entourent l'encéphale et la moelle : la dure-mère, l'arachnoïde, la pie-mère. Entre elles circule le liquide céphalo-rachidien, qui amortit les chocs, comme un coussin d'eau. Quand les méninges sont infectées, c'est la méningite : fièvre, maux de tête très forts, raideur de la nuque, urgence.</p>

<h2>4. LA MOELLE ÉPINIÈRE</h2>
<p>La moelle épinière est un cordon de tissu nerveux, d'environ 45 centimètres, qui descend dans la colonne vertébrale, du tronc cérébral jusqu'au bas du dos, au niveau de la première vertèbre lombaire. En dessous, il n'y a plus que des nerfs, la queue de cheval.</p>
<p>Elle a 2 rôles. D'abord, c'est une autoroute : les informations sensitives montent vers le cerveau, les ordres moteurs descendent vers les muscles. Ensuite, c'est un centre de réflexes : elle peut répondre toute seule, sans attendre le cerveau, comme pour retirer la main du chaud, ou le réflexe rotulien quand le médecin tape sous le genou avec un marteau et que la jambe se déplie.</p>
<p>Si la moelle est coupée par un traumatisme, par exemple un accident de voiture avec fracture de vertèbre, tout ce qui est en dessous ne fonctionne plus : paralysie et perte de sensibilité. Si c'est au niveau du cou, les 4 membres sont paralysés, c'est une tétraplégie. Si c'est au niveau du dos ou des lombaires, les jambes sont paralysées, c'est une paraplégie.</p>

<h2>5. LES NERFS PÉRIPHÉRIQUES</h2>
<p><b>Les Nerfs Crâniens :</b> Il y en a 12 paires, qui partent du cerveau et du tronc cérébral. Ils commandent l'odorat, la vision, les mouvements des yeux, la sensibilité du visage, la mastication, les expressions du visage, l'audition, l'équilibre, la déglutition, la voix, les mouvements de la langue. Le nerf vague, le dixième, descend jusqu'au coeur, aux poumons, à l'estomac.</p>
<p><b>Les Nerfs Rachidiens :</b> Il y en a 31 paires, qui sortent de la moelle épinière entre les vertèbres. Chacun a une racine sensitive et une racine motrice. Ils forment des réseaux, des plexus, pour les bras et pour les jambes. Le nerf sciatique, le plus gros nerf du corps, va du bas du dos jusqu'au pied. Quand un disque vertébral le comprime, c'est la sciatique : douleur qui descend dans la fesse, derrière la cuisse, jusqu'au pied.</p>

<h2>6. LE SYSTÈME NERVEUX AUTONOME</h2>
<p>C'est la partie qui commande ce qu'on ne décide pas : coeur, vaisseaux, digestion, pupilles, sueur. Il a 2 branches opposées, en équilibre.</p>
<p><b>Le Sympathique :</b> C'est l'accélérateur, le système de l'alerte et de l'effort. Il accélère le coeur, dilate les pupilles, dilate les bronches, envoie le sang vers les muscles, arrête la digestion. C'est lui qui agit quand on a peur, quand on court, quand on est stressé.</p>
<p><b>Le Parasympathique :</b> C'est le frein, le système du repos et de la digestion. Il ralentit le coeur, rétrécit les pupilles, stimule la salive, la digestion, l'élimination. C'est lui qui agit quand on est calme, après un repas, pendant le sommeil.</p>

<h2>7. SIGNES CLINIQUES - QUAND LE SYSTÈME NERVEUX EST MALADE</h2>
<p><b>L'AVC, Accident Vasculaire Cérébral :</b> Un vaisseau du cerveau se bouche, c'est l'infarctus cérébral, ou se rompt, c'est l'hémorragie cérébrale. Brutalement : paralysie d'un côté du corps, bouche tordue, difficulté à parler, perte de vision. C'est une urgence absolue, chaque minute compte, car des neurones meurent. On retient le mot FAST : Face, visage tombant, Arm, bras qui tombe, Speech, parole difficile, Time, appeler les secours immédiatement.</p>
<p><b>La Méningite :</b> Infection des méninges. Fièvre, maux de tête intenses, raideur de la nuque, vomissements, sensibilité à la lumière. Urgence, antibiotiques.</p>
<p><b>L'Épilepsie :</b> Décharge électrique anormale et synchronisée de neurones. Crise convulsive : perte de conscience, corps qui se raidit puis qui tremble, morsure de langue, perte d'urine. Après la crise, confusion et fatigue.</p>
<p><b>La Maladie de Parkinson :</b> Destruction des neurones qui fabriquent la dopamine. Tremblement au repos, rigidité, lenteur des mouvements.</p>
<p><b>La Maladie d'Alzheimer :</b> Dégénérescence progressive des neurones, surtout de la mémoire. Oublis, désorientation, perte d'autonomie.</p>

<h2>8. EXAMENS DU SYSTÈME NERVEUX</h2>
<p><b>L'Examen Neurologique :</b> Conscience, parole, force musculaire, sensibilité, réflexes, coordination, marche, nerfs crâniens, pupilles.</p>
<p><b>Le Scanner Cérébral :</b> Rapide, en urgence, pour voir une hémorragie, un traumatisme crânien, un AVC.</p>
<p><b>L'IRM Cérébrale :</b> Plus précise, pour les tumeurs, les AVC débutants, la sclérose en plaques, les infections.</p>
<p><b>La Ponction Lombaire :</b> On pique dans le bas du dos, entre les vertèbres, pour prélever le liquide céphalo-rachidien et chercher une méningite. On pique en dessous de la fin de la moelle épinière, pour ne pas la blesser.</p>
<p><b>L'Électroencéphalogramme, EEG :</b> Il enregistre l'activité électrique du cerveau, pour l'épilepsie.</p>

<h2>9. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Monsieur Benali, 68 ans, hypertendu, diabétique, fumeur, est en train de prendre son petit-déjeuner quand brutalement, il ne peut plus bouger le bras droit et la jambe droite, sa bouche est tordue à gauche, et il ne trouve plus ses mots. Sa femme appelle les secours immédiatement. Aux urgences, 45 minutes après le début, le scanner ne montre pas d'hémorragie.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic le plus probable ?</p>
<p>Q2 : De quel côté du cerveau est la lésion, et pourquoi a-t-il des troubles de la parole ?</p>
<p>Q3 : Pourquoi faut-il agir très vite ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : AVC ischémique, infarctus cérébral.</b> Pourquoi ? Déficit neurologique brutal, d'un seul côté, chez un homme avec des facteurs de risque vasculaire : hypertension, diabète, tabac, âge. Le scanner sans hémorragie oriente vers un vaisseau bouché, pas rompu.</p>
<p><b>R2 : La lésion est dans l'hémisphère gauche.</b> Pourquoi ? L'hémisphère gauche commande le côté droit du corps, qui est paralysé. Et chez la plupart des gens, le langage est à gauche, donc il a une aphasie, difficulté à parler.</p>
<p><b>R3 : Parce que les neurones meurent en quelques minutes sans oxygène.</b> Si on débouche le vaisseau très tôt, par un médicament qui dissout le caillot, la thrombolyse, ou par un geste mécanique, on peut sauver du cerveau et éviter une paralysie définitive. Chaque minute perdue, ce sont des millions de neurones perdus. C'est pour ça qu'on dit : le temps, c'est du cerveau.</p>

<h2>10. POINTS CLÉS À RETENIR</h2>
<p>✅ Système central : encéphale et moelle épinière. Système périphérique : nerfs crâniens et rachidiens.</p>
<p>✅ Neurone : dendrites qui reçoivent, corps cellulaire, axone qui conduit, myéline qui accélère, synapse qui transmet par un messager chimique.</p>
<p>✅ Lobes : frontal décision et mouvement, pariétal toucher, temporal audition et mémoire, occipital vision. Cervelet équilibre et coordination. Tronc cérébral centres vitaux.</p>
<p>✅ L'hémisphère gauche commande le côté droit, et inversement. Le langage est en général à gauche.</p>
<p>✅ Sympathique accélère et alerte. Parasympathique freine, repose et digère.</p>
<p>✅ AVC : déficit brutal d'un côté, bouche tordue, parole difficile. Urgence absolue, chaque minute compte.</p>

<h2>11. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le système nerveux central comprend : A) Les nerfs B) L'encéphale et la moelle épinière C) Les muscles. Réponse : B</p>
<p><b>Q2 :</b> La gaine qui accélère l'influx nerveux est : A) La myéline B) Le cartilage C) Le tendon. Réponse : A</p>
<p><b>Q3 :</b> Le lobe de la vision est : A) Frontal B) Temporal C) Occipital. Réponse : C</p>
<p><b>Q4 :</b> L'équilibre et la coordination sont assurés par : A) Le cervelet B) Le thalamus C) La moelle. Réponse : A</p>
<p><b>Q5 :</b> Un AVC à gauche paralyse : A) Le côté gauche B) Le côté droit C) Les deux côtés. Réponse : B</p>
</div>
  {/* ============ ANATOMIE MODULE 6 : LE SYSTEME CARDIOVASCULAIRE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>❤️ ANATOMIE - MODULE 6 : LE SYSTEME CARDIOVASCULAIRE</h1>
<p style={{ textAlign: "center" }}>Module : Anatomie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire le coeur : 4 cavités, 4 valves, paroi, péricarde</p>
<p>2. Expliquer la circulation du sang : petite circulation et grande circulation</p>
<p>3. Différencier artères, veines et capillaires</p>
<p>4. Expliquer le cycle cardiaque, la systole et la diastole, et les bruits du coeur</p>
<p>5. Citer les artères coronaires et expliquer l'infarctus du myocarde</p>
<p>6. Répondre à un cas clinique d'infarctus</p>

<h2>📖 INTRODUCTION</h2>
<p>Le coeur est une pompe musculaire de la taille d'un poing, qui bat environ 100 000 fois par jour, 3 milliards de fois dans une vie, sans jamais s'arrêter pour se reposer. À chaque battement, il envoie du sang dans tout le corps, par un réseau de vaisseaux qui, mis bout à bout, ferait plus de 100 000 kilomètres.</p>
<p>Ce sang apporte l'oxygène et les nutriments à chaque cellule, et il repart avec les déchets, comme le dioxyde de carbone. Sans circulation, les cellules meurent en quelques minutes, surtout celles du cerveau et du coeur lui-même. Dans ce cours, on va suivre le trajet d'une goutte de sang dans tout le corps.</p>

<h2>1. LE COEUR - POSITION ET STRUCTURE</h2>
<p>Le coeur est dans le thorax, entre les 2 poumons, derrière le sternum, un peu décalé vers la gauche. C'est pour ça qu'on sent ses battements à gauche. Sa pointe, l'apex, est en bas, à gauche. Sa base, d'où partent les gros vaisseaux, est en haut.</p>
<p>Il est entouré d'une poche protectrice, le <b>péricarde</b>, avec un peu de liquide dedans pour glisser sans frotter. Quand le péricarde s'enflamme, c'est la péricardite, douleur thoracique qui augmente quand on respire et quand on est allongé.</p>
<p>La paroi du coeur a 3 couches. L'<b>endocarde</b>, dedans, lisse, en contact avec le sang. Le <b>myocarde</b>, au milieu, c'est le muscle cardiaque, épais, surtout à gauche. L'<b>épicarde</b>, dehors.</p>

<h2>2. LES 4 CAVITÉS ET LES 4 VALVES</h2>
<p>Le coeur est divisé en 2 côtés par une cloison, le septum. Le côté droit reçoit le sang pauvre en oxygène et l'envoie aux poumons. Le côté gauche reçoit le sang riche en oxygène des poumons et l'envoie à tout le corps. Les 2 côtés ne communiquent pas normalement.</p>
<p>Chaque côté a 2 cavités. En haut, les <b>oreillettes</b>, ou atriums, qui reçoivent le sang. En bas, les <b>ventricules</b>, qui éjectent le sang avec force. Le ventricule gauche a une paroi beaucoup plus épaisse que le ventricule droit, car il doit pousser le sang dans tout le corps, contre une forte pression, alors que le ventricule droit ne pousse que jusqu'aux poumons, tout près.</p>
<p>Entre les cavités, il y a des <b>valves</b>, des portes à sens unique qui empêchent le sang de revenir en arrière.</p>
<p>Entre l'oreillette droite et le ventricule droit : la valve <b>tricuspide</b>. Entre le ventricule droit et l'artère pulmonaire : la valve <b>pulmonaire</b>. Entre l'oreillette gauche et le ventricule gauche : la valve <b>mitrale</b>. Entre le ventricule gauche et l'aorte : la valve <b>aortique</b>.</p>
<p>Quand les valves se ferment, elles font les bruits du coeur qu'on entend au stéthoscope : boum, tac, boum, tac. Le premier bruit, c'est la fermeture des valves tricuspide et mitrale. Le deuxième bruit, c'est la fermeture des valves pulmonaire et aortique. Si une valve fuit ou est rétrécie, on entend un souffle.</p>

<h2>3. LA CIRCULATION DU SANG - LE TRAJET COMPLET</h2>
<p>Suivons une goutte de sang qui revient du corps, pauvre en oxygène, bleue sur les schémas.</p>
<p>Elle arrive dans l'<b>oreillette droite</b> par les veines caves, supérieure et inférieure. Elle passe par la valve tricuspide dans le <b>ventricule droit</b>. Le ventricule droit se contracte, elle passe par la valve pulmonaire dans l'<b>artère pulmonaire</b>, qui va aux poumons. C'est la seule artère du corps qui transporte du sang pauvre en oxygène.</p>
<p>Dans les poumons, au niveau des alvéoles, le sang lâche le dioxyde de carbone et prend l'oxygène. Il devient rouge vif.</p>
<p>Il revient par les <b>veines pulmonaires</b> dans l'<b>oreillette gauche</b>. Ce sont les seules veines du corps qui transportent du sang riche en oxygène. Il passe par la valve mitrale dans le <b>ventricule gauche</b>. Le ventricule gauche se contracte très fort, le sang passe par la valve aortique dans l'<b>aorte</b>, la plus grosse artère du corps, et de là, dans toutes les artères vers tous les organes.</p>
<p>On distingue donc 2 circulations en série. La <b>petite circulation</b>, ou circulation pulmonaire : coeur droit, poumons, coeur gauche. Son rôle : oxygéner le sang. La <b>grande circulation</b>, ou circulation systémique : coeur gauche, tout le corps, coeur droit. Son rôle : nourrir les cellules et ramasser les déchets.</p>

<h2>4. LES VAISSEAUX SANGUINS</h2>
<p><b>Les Artères :</b> Elles partent du coeur et emmènent le sang vers les organes. Leur paroi est épaisse, élastique, musculaire, pour résister à la pression des battements. On sent le pouls sur les artères : au poignet, l'artère radiale, au cou, l'artère carotide, à l'aine, l'artère fémorale. Si une artère est coupée, le sang jaillit en jets, au rythme du coeur, c'est une hémorragie grave.</p>
<p><b>Les Veines :</b> Elles ramènent le sang des organes vers le coeur. Leur paroi est plus fine, la pression y est basse. Dans les jambes, elles ont des valves qui empêchent le sang de redescendre sous l'effet de la gravité, et les muscles du mollet, en se contractant quand on marche, les compriment et poussent le sang vers le haut. Quand les valves fonctionnent mal, ce sont les varices. Quand un caillot se forme dans une veine profonde de la jambe, c'est une phlébite, ou thrombose veineuse profonde, qui peut partir aux poumons et faire une embolie pulmonaire.</p>
<p><b>Les Capillaires :</b> Ce sont les plus petits vaisseaux, plus fins qu'un cheveu, avec une paroi d'une seule couche de cellules. C'est là que se font les échanges : l'oxygène et les nutriments sortent vers les cellules, les déchets entrent dans le sang. Il y en a des milliards, dans tous les tissus.</p>
<p>Les grandes artères à connaître : l'aorte, qui donne les carotides vers le cerveau, les artères des bras, puis qui descend et donne les artères des reins, de l'intestin, puis se divise en artères iliaques vers les jambes. Les grandes veines : les veines caves vers le coeur, la veine porte qui amène le sang de l'intestin au foie.</p>

<h2>5. LE CYCLE CARDIAQUE ET L'ACTIVITÉ ÉLECTRIQUE</h2>
<p>Le coeur ne se contracte pas au hasard. Il a son propre système électrique. Le signal part d'un petit groupe de cellules dans l'oreillette droite, le <b>noeud sinusal</b>, le pacemaker naturel. Il se propage aux oreillettes, qui se contractent, puis il est retardé un instant au <b>noeud auriculo-ventriculaire</b>, pour laisser le temps aux ventricules de se remplir, puis il descend très vite dans les ventricules, qui se contractent ensemble.</p>
<p>C'est cette activité électrique qu'on enregistre sur l'<b>électrocardiogramme, ECG</b>. L'onde P, c'est la contraction des oreillettes. Le complexe QRS, c'est la contraction des ventricules. L'onde T, c'est leur relâchement.</p>
<p>Le cycle cardiaque a 2 temps. La <b>systole</b> : les ventricules se contractent et éjectent le sang. La <b>diastole</b> : les ventricules se relâchent et se remplissent. La tension artérielle, c'est la pression du sang dans les artères. On la donne en 2 chiffres, par exemple 12 sur 8. Le 12, c'est la systolique, pendant la contraction. Le 8, c'est la diastolique, pendant le relâchement.</p>
<p>Au repos, le coeur bat environ 60 à 80 fois par minute, et éjecte environ 70 millilitres à chaque battement, soit environ 5 litres par minute, tout le volume de sang du corps chaque minute. À l'effort, il peut monter à 180 battements et éjecter 25 litres par minute.</p>

<h2>6. LES ARTÈRES CORONAIRES</h2>
<p>Le coeur, lui aussi, a besoin d'oxygène pour son muscle. Il ne le prend pas dans le sang qui passe dans ses cavités. Il a ses propres artères, les <b>artères coronaires</b>, qui courent à sa surface comme une couronne, d'où leur nom. Il y en a 2 principales, la coronaire gauche et la coronaire droite, qui se divisent en branches.</p>
<p>Avec l'âge, le tabac, le diabète, l'hypertension, le cholestérol, des plaques de graisse se déposent dans ces artères, c'est l'<b>athérosclérose</b>. L'artère se rétrécit. À l'effort, le coeur demande plus d'oxygène, mais l'artère rétrécie ne peut pas en fournir assez, ça fait une douleur dans la poitrine à l'effort qui passe au repos, c'est l'<b>angine de poitrine</b>.</p>
<p>Si la plaque se rompt et qu'un caillot bouche complètement l'artère, une partie du muscle cardiaque ne reçoit plus d'oxygène et meurt, c'est l'<b>infarctus du myocarde</b>, la crise cardiaque. Douleur très forte dans la poitrine, qui serre, qui irradie dans le bras gauche, la mâchoire, avec sueurs, nausées, essoufflement, qui ne passe pas au repos. Urgence absolue.</p>

<h2>7. SIGNES CLINIQUES - QUAND LE COEUR EST MALADE</h2>
<p><b>L'Infarctus du Myocarde :</b> Douleur thoracique brutale, intense, en étau, irradiant au bras gauche et à la mâchoire, sueurs froides, angoisse. Urgence, appeler les secours, ECG, troponine dans le sang, déboucher l'artère le plus vite possible.</p>
<p><b>L'Insuffisance Cardiaque :</b> Le coeur est trop faible pour pomper assez. Essoufflement à l'effort puis au repos, jambes gonflées, fatigue, impossibilité de dormir à plat, on doit mettre plusieurs oreillers.</p>
<p><b>Les Troubles du Rythme :</b> Le coeur bat trop vite, trop lentement, ou irrégulièrement. Palpitations, malaise, perte de connaissance. La fibrillation auriculaire est le plus fréquent, le coeur bat irrégulièrement, et des caillots peuvent se former et partir au cerveau, faire un AVC.</p>
<p><b>L'Hypertension Artérielle :</b> Tension trop élevée de façon durable. Le plus souvent sans symptôme, c'est le tueur silencieux. Elle abîme le coeur, le cerveau, les reins, les yeux. On la dépiste en mesurant la tension.</p>
<p><b>Les Valvulopathies :</b> Une valve est rétrécie ou fuit. Souffle au stéthoscope, essoufflement, fatigue. Souvent après un rhumatisme articulaire aigu dans l'enfance, ou par usure avec l'âge.</p>

<h2>8. EXAMENS DU COEUR ET DES VAISSEAUX</h2>
<p><b>L'Examen Clinique :</b> Pouls, tension artérielle, auscultation au stéthoscope pour les bruits et les souffles, recherche d'oedèmes aux jambes, couleur de la peau.</p>
<p><b>L'ECG :</b> Enregistrement électrique, pour le rythme, l'infarctus, l'hypertrophie.</p>
<p><b>Le Bilan Sanguin :</b> Troponine, qui augmente quand le muscle cardiaque meurt, dans l'infarctus. Cholestérol, glycémie.</p>
<p><b>L'Échographie Cardiaque :</b> Ultrasons, on voit le coeur battre en direct, les cavités, les valves, la force de contraction.</p>
<p><b>La Coronarographie :</b> On injecte un produit de contraste dans les artères coronaires pour voir les rétrécissements, et on peut poser un stent, un petit ressort qui maintient l'artère ouverte.</p>
<p><b>Le Doppler :</b> Pour les veines et les artères des jambes, chercher une phlébite ou une artère bouchée.</p>

<h2>9. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Monsieur Trabelsi, 58 ans, fumeur, diabétique, hypertendu, ressent brutalement, au repos, une douleur très forte au milieu de la poitrine, comme un étau qui serre, qui descend dans le bras gauche et monte dans la mâchoire. Il est pâle, en sueurs froides, essoufflé, nauséeux. La douleur dure depuis 30 minutes et ne passe pas. L'ECG montre un sus-décalage du segment ST.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic le plus probable ?</p>
<p>Q2 : Quelle structure anatomique est bouchée ?</p>
<p>Q3 : Que faut-il faire en urgence, et pourquoi chaque minute compte ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Infarctus du myocarde.</b> Pourquoi ? Douleur thoracique brutale, intense, en étau, irradiant au bras gauche et à la mâchoire, sueurs, nausées, chez un homme avec des facteurs de risque cardiovasculaire, et ECG typique.</p>
<p><b>R2 : Une artère coronaire, bouchée par un caillot sur une plaque d'athérosclérose.</b> La partie du myocarde qu'elle nourrit ne reçoit plus d'oxygène.</p>
<p><b>R3 : Appeler les secours immédiatement, ne pas conduire soi-même, aspirine si pas d'allergie, ECG, puis déboucher l'artère le plus vite possible, par coronarographie avec stent, ou par médicament thrombolytique.</b> Pourquoi vite ? Parce que le muscle cardiaque meurt progressivement sans oxygène. Plus on débouche tôt, plus on sauve de muscle, plus on évite l'insuffisance cardiaque et la mort subite par trouble du rythme. Le temps, c'est du muscle.</p>

<h2>10. POINTS CLÉS À RETENIR</h2>
<p>✅ Coeur : 4 cavités, oreillettes en haut, ventricules en bas, 4 valves à sens unique. Ventricule gauche le plus épais.</p>
<p>✅ Petite circulation : coeur droit, poumons, coeur gauche. Grande circulation : coeur gauche, corps, coeur droit.</p>
<p>✅ Artères partent du coeur, paroi épaisse, pouls. Veines reviennent au coeur, paroi fine, valves dans les jambes. Capillaires : échanges.</p>
<p>✅ Exception : artère pulmonaire pauvre en oxygène, veines pulmonaires riches en oxygène.</p>
<p>✅ Systole contraction, diastole relâchement. Tension 12 sur 8 : systolique sur diastolique. Noeud sinusal : pacemaker naturel.</p>
<p>✅ Infarctus : artère coronaire bouchée, douleur en étau irradiant au bras gauche, urgence absolue.</p>

<h2>11. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le ventricule le plus épais est : A) Le droit B) Le gauche C) Ils sont égaux. Réponse : B</p>
<p><b>Q2 :</b> La valve entre oreillette gauche et ventricule gauche est : A) Tricuspide B) Mitrale C) Aortique. Réponse : B</p>
<p><b>Q3 :</b> L'artère qui transporte du sang pauvre en oxygène est : A) L'aorte B) La carotide C) L'artère pulmonaire. Réponse : C</p>
<p><b>Q4 :</b> Le pacemaker naturel du coeur est : A) Le noeud sinusal B) Le cervelet C) La valve mitrale. Réponse : A</p>
<p><b>Q5 :</b> L'infarctus est dû à : A) Une veine bouchée B) Une artère coronaire bouchée C) Une valve qui fuit. Réponse : B</p>
</div>
 {/* ============ ANATOMIE MODULE 7 : LE SYSTEME RESPIRATOIRE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🫁 ANATOMIE - MODULE 7 : LE SYSTEME RESPIRATOIRE</h1>
<p style={{ textAlign: "center" }}>Module : Anatomie | Niveau : 1ère Année | Durée : 50 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire le trajet de l'air : nez, pharynx, larynx, trachée, bronches, alvéoles</p>
<p>2. Expliquer les échanges gazeux au niveau des alvéoles</p>
<p>3. Expliquer la mécanique respiratoire : diaphragme, inspiration, expiration</p>
<p>4. Différencier poumon droit et poumon gauche, plèvre, médiastin</p>
<p>5. Expliquer le contrôle de la respiration par le cerveau et le dioxyde de carbone</p>
<p>6. Répondre à un cas clinique d'asthme et de pneumonie</p>

<h2>📖 INTRODUCTION</h2>
<p>On peut vivre des semaines sans manger, des jours sans boire, mais seulement quelques minutes sans respirer. Chaque cellule du corps a besoin d'oxygène pour fabriquer de l'énergie, et doit se débarrasser du dioxyde de carbone, un déchet acide et toxique s'il s'accumule.</p>
<p>Le système respiratoire, c'est l'échangeur. Il fait entrer l'air, il le réchauffe, il le filtre, il l'humidifie, il l'amène jusqu'à des millions de petits sacs, les alvéoles, où l'oxygène passe dans le sang et où le dioxyde de carbone en sort. On respire environ 20 000 fois par jour, sans y penser. Dans ce cours, on va suivre le trajet d'une bouffée d'air.</p>

<h2>1. LES VOIES AÉRIENNES SUPÉRIEURES</h2>
<p><b>Le Nez et les Fosses Nasales :</b> L'air entre par le nez, c'est mieux que par la bouche. Dans le nez, il est filtré par les poils et le mucus qui retiennent les poussières et les microbes, réchauffé par les vaisseaux sanguins, et humidifié. C'est aussi là qu'on sent les odeurs. Quand on a un rhume, la muqueuse gonfle, le nez se bouche, on respire par la bouche, et on perd l'odorat et le goût.</p>
<p><b>Le Pharynx :</b> C'est le carrefour derrière le nez et la bouche. L'air et les aliments s'y croisent. L'air va vers le larynx, devant. Les aliments vont vers l'oesophage, derrière. C'est là que sont les amygdales, qui défendent contre les infections. Quand elles s'infectent, c'est l'angine.</p>
<p><b>Le Larynx :</b> C'est la boîte vocale, dans le cou, on sent son cartilage, la pomme d'Adam. Il contient les cordes vocales, qui vibrent quand l'air passe, pour produire la voix. À l'entrée du larynx, il y a l'épiglotte, un clapet qui se ferme quand on avale, pour empêcher les aliments d'aller dans les poumons. Quand on avale de travers, on tousse très fort, c'est le réflexe qui expulse ce qui est entré dans les voies aériennes. Si un gros morceau bloque complètement, c'est l'étouffement, urgence, manoeuvre de Heimlich.</p>

<h2>2. LES VOIES AÉRIENNES INFÉRIEURES</h2>
<p><b>La Trachée :</b> C'est un tube d'environ 12 centimètres, devant l'oesophage, renforcé par des anneaux de cartilage en forme de C, qui l'empêchent de s'écraser. À l'intérieur, il y a des cils microscopiques qui battent vers le haut, comme un tapis roulant, pour faire remonter le mucus et les poussières vers la gorge, où on les avale. Le tabac paralyse ces cils, donc les fumeurs toussent le matin pour évacuer le mucus accumulé.</p>
<p><b>Les Bronches :</b> La trachée se divise en 2 bronches principales, droite et gauche, une pour chaque poumon. La bronche droite est plus verticale et plus large, donc quand on avale de travers un petit objet, c'est souvent elle qu'il prend. Ensuite, les bronches se divisent en bronches de plus en plus petites, comme les branches d'un arbre, c'est l'arbre bronchique, jusqu'aux bronchioles, très fines, sans cartilage.</p>
<p>La paroi des bronches contient du muscle lisse. Quand ce muscle se contracte trop, les bronches se rétrécissent, l'air passe mal, on siffle, c'est la crise d'asthme.</p>
<p><b>Les Alvéoles :</b> Au bout des bronchioles, il y a des grappes de petits sacs, les alvéoles, comme des grappes de raisin. Il y en a environ 300 millions, et leur surface totale, dépliée, ferait la taille d'un terrain de tennis. Leur paroi est extrêmement fine, une seule couche de cellules, collée aux capillaires sanguins. C'est là, et seulement là, que se font les échanges gazeux.</p>
<p>Les alvéoles sont tapissées d'une substance, le surfactant, qui les empêche de se coller et de s'écraser quand on expire. Chez le bébé prématuré, le surfactant n'est pas encore fabriqué, les poumons s'écrasent, c'est la détresse respiratoire du nouveau-né.</p>

<h2>3. LES POUMONS ET LA PLÈVRE</h2>
<p>Il y a 2 poumons, dans le thorax, de chaque côté du coeur. Le <b>poumon droit</b> a 3 lobes : supérieur, moyen, inférieur. Le <b>poumon gauche</b> a 2 lobes : supérieur et inférieur, car il doit laisser la place au coeur, qui est décalé à gauche. Entre les 2 poumons, au centre, il y a le médiastin, qui contient le coeur, les gros vaisseaux, la trachée, l'oesophage.</p>
<p>Chaque poumon est entouré d'une double membrane, la <b>plèvre</b>. Un feuillet collé au poumon, un feuillet collé à la paroi du thorax, et entre les deux, un espace virtuel avec un peu de liquide pour glisser. La pression dans cet espace est négative, elle maintient le poumon collé à la paroi et déplié. Si de l'air entre dans cet espace, par exemple après un coup de couteau ou la rupture d'une bulle, le poumon s'écrase sur lui-même, c'est le pneumothorax : douleur thoracique brutale, essoufflement, urgence.</p>
<p>Si du liquide s'accumule entre les feuillets, c'est un épanchement pleural, le poumon est comprimé, on est essoufflé.</p>

<h2>4. LES ÉCHANGES GAZEUX</h2>
<p>Dans l'alvéole, l'air inspiré est riche en oxygène et pauvre en dioxyde de carbone. Dans le capillaire qui l'entoure, le sang qui arrive du coeur droit est pauvre en oxygène et riche en dioxyde de carbone.</p>
<p>Les gaz diffusent toujours du plus concentré vers le moins concentré, sans effort, à travers la paroi fine. Donc l'oxygène passe de l'alvéole vers le sang, et le dioxyde de carbone passe du sang vers l'alvéole, pour être expiré.</p>
<p>Dans le sang, l'oxygène se fixe surtout sur l'hémoglobine, dans les globules rouges. Chaque molécule d'hémoglobine peut transporter 4 molécules d'oxygène. C'est pour ça que quand on manque de globules rouges, l'anémie, on est essoufflé et fatigué : on transporte moins d'oxygène. Le monoxyde de carbone, le gaz des chauffages défectueux et des pots d'échappement, se fixe sur l'hémoglobine 200 fois plus fort que l'oxygène, il prend sa place, et on s'asphyxie sans s'en rendre compte, car il est inodore. C'est un poison très dangereux.</p>
<p>Au niveau des tissus, c'est l'inverse : l'oxygène quitte le sang pour aller dans les cellules, le dioxyde de carbone des cellules entre dans le sang.</p>

<h2>5. LA MÉCANIQUE RESPIRATOIRE</h2>
<p>Les poumons n'ont pas de muscle pour se gonfler tout seuls. C'est le thorax qui change de volume, et les poumons suivent, collés par la plèvre.</p>
<p><b>L'Inspiration :</b> C'est un mouvement actif. Le diaphragme, le grand muscle en forme de dôme entre le thorax et l'abdomen, se contracte et s'aplatit, il descend. Les muscles intercostaux soulèvent les côtes. Le volume du thorax augmente, la pression dans les poumons baisse, l'air entre, comme avec un soufflet qu'on ouvre.</p>
<p><b>L'Expiration :</b> Au repos, c'est un mouvement passif. Le diaphragme se relâche, il remonte en dôme, les côtes redescendent, le volume du thorax diminue, la pression augmente, l'air sort. À l'effort, on peut forcer l'expiration avec les muscles abdominaux.</p>
<p>Au repos, on respire environ 12 à 20 fois par minute, et on fait entrer environ 500 millilitres d'air à chaque fois. On peut forcer une grande inspiration et une grande expiration, le volume maximal mobilisable s'appelle la capacité vitale, environ 4 à 5 litres. Même après une expiration forcée, il reste toujours un peu d'air dans les poumons, le volume résiduel, pour que les alvéoles ne s'écrasent jamais complètement.</p>
<p>La respiration est commandée automatiquement par le tronc cérébral. Le principal signal qui fait respirer plus fort, ce n'est pas le manque d'oxygène, c'est l'augmentation du dioxyde de carbone dans le sang, qui rend le sang acide. Quand on court, on produit plus de dioxyde de carbone, le cerveau le détecte, et on respire plus vite et plus fort. On peut aussi commander volontairement sa respiration, retenir son souffle, parler, chanter, mais pas indéfiniment, car le dioxyde de carbone finit par forcer la reprise.</p>

<h2>6. SIGNES CLINIQUES - QUAND LA RESPIRATION EST MALADE</h2>
<p><b>L'Asthme :</b> Maladie inflammatoire chronique des bronches, qui deviennent hypersensibles. En crise, le muscle bronchique se contracte, la muqueuse gonfle, le mucus augmente, les bronches se rétrécissent. Essoufflement, sifflements, surtout à l'expiration, toux, oppression thoracique. Souvent déclenché par les allergies, le froid, l'effort, les infections. Le traitement de crise, c'est un bronchodilatateur inhalé, la Ventoline, qui relâche le muscle bronchique.</p>
<p><b>La Pneumonie :</b> Infection du poumon, souvent bactérienne. Les alvéoles se remplissent de pus et de liquide, les échanges ne se font plus. Fièvre, toux avec crachats, douleur thoracique quand on respire, essoufflement. On entend des crépitants au stéthoscope. Traitement : antibiotiques.</p>
<p><b>La Bronchite Chronique et l'Emphysème, BPCO :</b> Surtout chez le fumeur. Les bronches sont enflammées en permanence, toux et crachats tous les matins, et les alvéoles sont détruites, les poumons perdent leur élasticité. Essoufflement progressif, d'abord à l'effort, puis au repos. Irréversible, le plus important est d'arrêter de fumer.</p>
<p><b>La Tuberculose :</b> Infection bactérienne chronique du poumon, encore fréquente. Toux qui dure plus de 3 semaines, fièvre le soir, sueurs nocturnes, perte de poids, parfois crachats avec du sang. Contagieuse par l'air. Traitement antibiotique long, plusieurs mois.</p>
<p><b>L'Embolie Pulmonaire :</b> Un caillot, souvent venu d'une phlébite de la jambe, part dans le sang et bouche une artère pulmonaire. Essoufflement brutal, douleur thoracique, coeur qui bat vite, parfois crachats de sang. Urgence.</p>
<p><b>Le Cancer du Poumon :</b> Surtout lié au tabac. Toux qui change, crachats de sang, perte de poids, douleur thoracique. Souvent diagnostiqué tard.</p>

<h2>7. EXAMENS DU SYSTÈME RESPIRATOIRE</h2>
<p><b>L'Examen Clinique :</b> Fréquence respiratoire, couleur des lèvres, bleues si manque d'oxygène, c'est la cyanose, auscultation au stéthoscope : murmure normal, sifflements dans l'asthme, crépitants dans la pneumonie, silence dans le pneumothorax.</p>
<p><b>La Saturation en Oxygène :</b> Le petit appareil au bout du doigt, qui donne le pourcentage d'hémoglobine chargée en oxygène. Normal : 95 à 100 pour cent. En dessous de 90, c'est grave.</p>
<p><b>La Radiographie Thoracique :</b> Elle montre les poumons en noir, car ils sont pleins d'air, le coeur en blanc au milieu. Une pneumonie apparaît en blanc dans le poumon. Un pneumothorax apparaît en noir sans vaisseaux, avec le poumon écrasé.</p>
<p><b>Le Scanner Thoracique :</b> Plus précis, pour les cancers, les embolies pulmonaires, les maladies diffuses.</p>
<p><b>Les Épreuves Fonctionnelles Respiratoires, EFR :</b> On souffle dans un appareil qui mesure les volumes et les débits. Dans l'asthme et la BPCO, l'air sort lentement, c'est un trouble obstructif.</p>
<p><b>Les Gaz du Sang :</b> Prise de sang artériel, on mesure l'oxygène, le dioxyde de carbone, et l'acidité du sang.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Sara, 17 ans, asthmatique connue, allergique aux acariens, se réveille la nuit avec un essoufflement, une oppression dans la poitrine, une toux sèche, et des sifflements qu'on entend même sans stéthoscope. Elle a du mal à finir ses phrases. Sa saturation est à 93 pour cent. Elle prend sa Ventoline, et en 15 minutes, elle respire mieux, les sifflements diminuent.</p>
<p><b>Questions :</b></p>
<p>Q1 : Que se passe-t-il dans ses bronches pendant la crise ?</p>
<p>Q2 : Pourquoi siffle-t-elle surtout à l'expiration ?</p>
<p>Q3 : Comment agit la Ventoline, et que faut-il faire si elle ne suffit pas ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Bronchoconstriction.</b> Le muscle lisse des bronches se contracte, la muqueuse gonfle à cause de l'inflammation allergique, et le mucus augmente. Le diamètre des bronches diminue beaucoup, l'air passe difficilement.</p>
<p><b>R2 : Parce qu'à l'expiration, la pression dans le thorax augmente et comprime encore plus les bronches déjà rétrécies.</b> L'air a du mal à sortir, il reste piégé, les poumons se gonflent, et l'air forcé dans un tube étroit fait un sifflement.</p>
<p><b>R3 : La Ventoline est un bronchodilatateur, elle relâche le muscle lisse bronchique, les bronches se rouvrent.</b> Si après plusieurs bouffées elle reste essoufflée, ne peut pas parler, a les lèvres bleues, ou si la saturation baisse, c'est une crise grave, il faut appeler les secours, oxygène, corticoïdes, surveillance. À long terme, il faut un traitement de fond inhalé tous les jours pour diminuer l'inflammation, et éviter les allergènes.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Trajet de l'air : nez, pharynx, larynx, trachée, bronches, bronchioles, alvéoles. Échanges seulement dans les alvéoles.</p>
<p>✅ Poumon droit 3 lobes, poumon gauche 2 lobes, car le coeur est à gauche. Plèvre : double membrane, pression négative, pneumothorax si air entre.</p>
<p>✅ Inspiration active par le diaphragme qui descend. Expiration passive au repos. Le signal principal pour respirer plus est le dioxyde de carbone.</p>
<p>✅ Oxygène transporté par l'hémoglobine des globules rouges. Saturation normale 95 à 100 pour cent.</p>
<p>✅ Asthme : bronches rétrécies, sifflements à l'expiration, Ventoline. Pneumonie : alvéoles pleines de pus, fièvre, crépitants, antibiotiques.</p>
<p>✅ Tabac : paralyse les cils, détruit les alvéoles, cause BPCO et cancer du poumon.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Les échanges gazeux se font dans : A) Les bronches B) Les alvéoles C) La trachée. Réponse : B</p>
<p><b>Q2 :</b> Le muscle principal de l'inspiration est : A) Le biceps B) Le diaphragme C) Le masséter. Réponse : B</p>
<p><b>Q3 :</b> Le poumon droit a : A) 2 lobes B) 3 lobes C) 4 lobes. Réponse : B</p>
<p><b>Q4 :</b> Dans l'asthme, les bronches sont : A) Dilatées B) Rétrécies C) Bouchées par un caillot. Réponse : B</p>
<p><b>Q5 :</b> La saturation normale en oxygène est : A) 70 à 80 pour cent B) 85 à 90 pour cent C) 95 à 100 pour cent. Réponse : C</p>
</div> 
  {/* ============ ANATOMIE MODULE 8 : LE SYSTEME DIGESTIF ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🍽️ ANATOMIE - MODULE 8 : LE SYSTEME DIGESTIF</h1>
<p style={{ textAlign: "center" }}>Module : Anatomie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire le trajet des aliments : bouche, oesophage, estomac, intestin grêle, gros intestin</p>
<p>2. Expliquer le rôle des glandes annexes : foie, vésicule biliaire, pancréas, glandes salivaires</p>
<p>3. Expliquer la digestion mécanique et chimique, et l'absorption dans l'intestin grêle</p>
<p>4. Décrire la structure de la paroi digestive et le péristaltisme</p>
<p>5. Citer les fonctions du foie</p>
<p>6. Répondre à un cas clinique d'appendicite et d'ulcère</p>

<h2>📖 INTRODUCTION</h2>
<p>Le système digestif est un long tube, d'environ 9 mètres, qui traverse le corps de la bouche à l'anus, avec des glandes branchées dessus. Son rôle : transformer les aliments, trop gros pour passer dans le sang, en toutes petites molécules : glucose, acides aminés, acides gras, vitamines, minéraux, eau, que les cellules peuvent utiliser.</p>
<p>C'est une usine de démontage. On coupe, on broie, on dissout avec des acides et des enzymes, on absorbe ce qui est utile, et on élimine le reste. Tout le tube est tapissé d'une muqueuse qui se renouvelle très vite, et il est commandé par son propre système nerveux, avec des centaines de millions de neurones, on l'appelle parfois le deuxième cerveau. Dans ce cours, on va suivre le trajet d'un repas.</p>

<h2>1. LA BOUCHE ET LA DÉGLUTITION</h2>
<p>La digestion commence dans la bouche. Les <b>dents</b> coupent et broient, c'est la digestion mécanique. La <b>langue</b> mélange, goûte, et pousse la bouchée vers le fond. Les <b>glandes salivaires</b> fabriquent environ 1 litre de salive par jour. La salive humidifie, lubrifie, et contient une enzyme, l'amylase, qui commence à digérer l'amidon, par exemple le pain et les pâtes. C'est pour ça que du pain mâché longtemps devient sucré.</p>
<p>La bouchée, devenue une pâte molle, le bol alimentaire, est avalée, c'est la <b>déglutition</b>. Le voile du palais se lève pour fermer le nez, l'épiglotte se rabat pour fermer le larynx et protéger les poumons, et le bol passe dans le pharynx puis dans l'oesophage. Cette première partie est volontaire, ensuite c'est automatique.</p>

<h2>2. L'OESOPHAGE</h2>
<p>L'oesophage est un tube musculaire d'environ 25 centimètres, derrière la trachée, qui traverse le thorax et le diaphragme pour arriver à l'estomac. Il ne digère rien, il transporte. Il pousse le bol par des vagues de contraction, le <b>péristaltisme</b> : le muscle se contracte derrière le bol et se relâche devant, comme quand on presse un tube de dentifrice. C'est pour ça qu'on peut avaler même la tête en bas.</p>
<p>À l'entrée de l'estomac, il y a un sphincter, un muscle en anneau qui se ferme pour empêcher l'acide de l'estomac de remonter. Quand il fonctionne mal, l'acide remonte dans l'oesophage, ça brûle derrière le sternum, c'est le reflux gastro-oesophagien, les brûlures d'estomac.</p>

<h2>3. L'ESTOMAC</h2>
<p>L'estomac est une poche en forme de J, dans le haut de l'abdomen, à gauche. Vide, il est petit. Après un repas, il peut contenir plus d'un litre. Sa paroi musculaire est épaisse, elle malaxe les aliments comme une machine à laver.</p>
<p>Sa muqueuse fabrique le <b>suc gastrique</b>, environ 2 litres par jour, très acide, avec de l'acide chlorhydrique, qui tue la plupart des microbes et qui déplie les protéines, et une enzyme, la pepsine, qui commence à digérer les protéines. Pour ne pas se digérer lui-même, l'estomac est protégé par une couche de mucus épais et alcalin. Quand cette protection est dépassée, l'acide creuse un trou dans la paroi, c'est l'<b>ulcère</b>.</p>
<p>Après 2 à 4 heures de malaxage, les aliments sont devenus une soupe acide, le chyme, qui passe petit à petit, par le pylore, le sphincter de sortie, dans l'intestin grêle. Les graisses ralentissent la vidange de l'estomac, c'est pour ça qu'un repas gras tient plus longtemps au corps.</p>

<h2>4. L'INTESTIN GRÊLE - LE LIEU DE L'ABSORPTION</h2>
<p>L'intestin grêle est le plus long segment, environ 6 mètres, replié dans l'abdomen. Il a 3 parties : le <b>duodénum</b>, court, en forme de C, où arrivent la bile et le suc pancréatique, le <b>jéjunum</b>, au milieu, et l'<b>iléon</b>, à la fin, qui se jette dans le gros intestin.</p>
<p>C'est ici que se termine la digestion et que se fait presque toute l'absorption. La surface interne est immense, grâce à 3 niveaux de replis : les plis de la paroi, les <b>villosités</b>, des millions de petits doigts, et les <b>microvillosités</b> sur chaque cellule. Dépliée, la surface d'absorption ferait la taille d'un terrain de tennis, comme les alvéoles pour les poumons.</p>
<p>Dans le duodénum, le chyme acide est neutralisé par le suc pancréatique alcalin. Les enzymes du pancréas et de l'intestin finissent de couper : les protéines en acides aminés, les glucides en glucose, les graisses en acides gras, avec l'aide de la bile qui émulsionne les graisses en petites gouttelettes, comme du liquide vaisselle sur l'huile.</p>
<p>Ensuite, les petites molécules traversent la paroi des villosités et passent dans le sang des capillaires, ou dans la lymphe pour les graisses. Le sang chargé de nutriments part par la veine porte vers le foie, qui contrôle, stocke, transforme, détoxifie, avant de le laisser aller au reste du corps.</p>
<p>Dans la maladie coeliaque, intolérance au gluten, les villosités sont détruites, l'absorption ne se fait plus, on a diarrhée, perte de poids, carences.</p>

<h2>5. LE GROS INTESTIN</h2>
<p>Le gros intestin, ou côlon, fait environ 1 mètre 50, il encadre l'intestin grêle comme un cadre. Il a plusieurs parties : le caecum en bas à droite, avec l'<b>appendice</b>, un petit doigt de gant, puis le côlon ascendant à droite, le côlon transverse en haut, le côlon descendant à gauche, le côlon sigmoïde en bas, puis le rectum et l'anus.</p>
<p>Son rôle principal n'est plus de digérer, mais d'absorber l'eau et les sels minéraux qui restent, environ 1 litre et demi par jour, pour former des selles solides. Il héberge des milliards de bactéries, le microbiote, qui fermentent les fibres que nous ne digérons pas, fabriquent certaines vitamines, comme la vitamine K, et nous protègent contre les microbes dangereux. Quand on prend des antibiotiques, on tue aussi ces bonnes bactéries, et on peut avoir la diarrhée.</p>
<p>Les selles sont stockées dans le rectum. Quand il se remplit, on ressent le besoin. L'anus a 2 sphincters, un involontaire et un volontaire, qu'on contrôle, sauf chez le bébé et dans certaines maladies neurologiques.</p>
<p>Si le côlon absorbe trop d'eau, les selles sont dures, c'est la constipation. S'il n'absorbe pas assez, ou s'il sécrète de l'eau à cause d'une infection, c'est la diarrhée, qui peut déshydrater gravement, surtout les bébés.</p>

<h2>6. LES GLANDES ANNEXES</h2>
<p><b>Le Foie :</b> C'est le plus gros organe interne, environ 1 kilo et demi, sous les côtes, à droite. C'est l'usine chimique du corps. Il fabrique la bile. Il stocke le glucose sous forme de glycogène, et le relâche quand on a faim. Il fabrique les protéines du sang, comme l'albumine et les facteurs de coagulation. Il détoxifie : alcool, médicaments, poisons, il les transforme pour les éliminer. Il détruit les vieux globules rouges et recycle le fer. Il stocke les vitamines et le fer. Le foie peut se régénérer : si on en enlève un morceau, il repousse.</p>
<p><b>La Vésicule Biliaire :</b> C'est une petite poche sous le foie, qui stocke et concentre la bile entre les repas. Quand on mange des graisses, elle se contracte et envoie la bile dans le duodénum. La bile n'est pas une enzyme, c'est un détergent qui émulsionne les graisses pour que les enzymes puissent les attaquer. Quand des calculs, des pierres, se forment dans la vésicule et bloquent la sortie, ça fait une douleur très forte sous les côtes à droite après un repas gras, c'est la colique hépatique.</p>
<p><b>Le Pancréas :</b> C'est une glande allongée derrière l'estomac, avec 2 fonctions. Fonction exocrine : il fabrique le suc pancréatique, plein d'enzymes pour digérer protéines, glucides et graisses, et du bicarbonate pour neutraliser l'acide. Fonction endocrine : il fabrique des hormones dans le sang, l'insuline, qui fait baisser le sucre, et le glucagon, qui le fait monter. Quand les cellules qui fabriquent l'insuline sont détruites, c'est le diabète de type 1.</p>

<h2>7. LA PAROI DIGESTIVE</h2>
<p>Dans tout le tube, la paroi a la même organisation en 4 couches. La <b>muqueuse</b>, dedans, en contact avec les aliments, qui sécrète et absorbe. La <b>sous-muqueuse</b>, avec les vaisseaux et les nerfs. La <b>musculeuse</b>, 2 couches de muscle lisse, une circulaire et une longitudinale, qui font le péristaltisme. Et la <b>séreuse</b>, dehors, qui lubrifie pour glisser contre les autres organes. L'ensemble des organes abdominaux est enveloppé par une membrane, le péritoine. Quand il s'infecte, par exemple après une perforation d'appendice ou d'ulcère, c'est la péritonite, ventre dur comme du bois, douleur atroce, urgence chirurgicale.</p>

<h2>8. SIGNES CLINIQUES - QUAND LA DIGESTION EST MALADE</h2>
<p><b>L'Appendicite :</b> Inflammation de l'appendice. Douleur qui commence autour du nombril puis se fixe en bas à droite, nausées, fièvre modérée, perte d'appétit. Urgence chirurgicale, on enlève l'appendice, sinon il se perfore et fait une péritonite.</p>
<p><b>L'Ulcère Gastrique ou Duodénal :</b> Trou dans la muqueuse, creusé par l'acide. Souvent dû à une bactérie, Helicobacter pylori, ou aux anti-inflammatoires comme l'ibuprofène. Douleur en haut du ventre, comme une brûlure ou une crampe, liée aux repas. Peut saigner, vomissements de sang, selles noires, ou se perforer, urgence.</p>
<p><b>La Gastro-entérite :</b> Infection de l'estomac et de l'intestin, virus ou bactérie. Diarrhée, vomissements, crampes, fièvre. Le danger est la déshydratation, surtout chez le bébé et la personne âgée. Traitement : réhydratation, eau, sels.</p>
<p><b>L'Hépatite :</b> Inflammation du foie, souvent virale. Fatigue, nausées, jaunisse, peau et yeux jaunes car le foie n'élimine plus la bilirubine, urines foncées, selles décolorées.</p>
<p><b>La Cirrhose :</b> Le foie est détruit et remplacé par de la fibrose, souvent par l'alcool ou les hépatites chroniques. Il ne fonctionne plus, ventre gonflé d'eau, jaunisse, hémorragies, confusion.</p>
<p><b>Le Cancer Colorectal :</b> Cancer du gros intestin, fréquent après 50 ans. Changement du transit, sang dans les selles, perte de poids, anémie. Dépistage par recherche de sang dans les selles et coloscopie.</p>

<h2>9. EXAMENS DU SYSTÈME DIGESTIF</h2>
<p><b>L'Examen Clinique :</b> On regarde la bouche, on palpe l'abdomen doucement, on cherche une douleur précise, une défense, un ventre dur, on écoute les bruits intestinaux, on examine les selles, sang, couleur.</p>
<p><b>Le Bilan Sanguin :</b> Enzymes du foie, bilirubine, enzymes du pancréas, amylase et lipase, augmentées dans la pancréatite, hémoglobine pour l'anémie.</p>
<p><b>L'Échographie Abdominale :</b> Pour le foie, la vésicule et ses calculs, le pancréas, les reins. Sans radiation.</p>
<p><b>La Fibroscopie, ou Gastroscopie :</b> Un tube souple avec une caméra par la bouche, pour voir l'oesophage, l'estomac, le duodénum, chercher un ulcère, faire des biopsies.</p>
<p><b>La Coloscopie :</b> Un tube par l'anus, pour voir tout le gros intestin, enlever des polypes avant qu'ils deviennent des cancers, faire des biopsies.</p>
<p><b>Le Scanner Abdominal :</b> Pour les douleurs abdominales graves, appendicite douteuse, cancers, occlusions.</p>

<h2>10. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Amine, 19 ans, a mal au ventre depuis hier soir. Au début, la douleur était autour du nombril, avec des nausées, il n'a pas mangé. Ce matin, la douleur s'est déplacée en bas à droite du ventre, elle est forte, il marche plié en avant, il a 38 degrés 2 de fièvre. Quand on appuie en bas à droite et qu'on relâche brutalement, ça fait encore plus mal.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic le plus probable ?</p>
<p>Q2 : Où se trouve anatomiquement l'organe malade ?</p>
<p>Q3 : Que faut-il faire, et quel est le risque si on attend ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Appendicite aiguë.</b> Pourquoi ? Douleur qui migre du nombril vers la fosse iliaque droite, nausées, perte d'appétit, fièvre modérée, douleur à la décompression, chez un jeune. C'est le tableau classique.</p>
<p><b>R2 : L'appendice est un petit prolongement du caecum, au début du gros intestin, en bas à droite de l'abdomen, dans la fosse iliaque droite.</b></p>
<p><b>R3 : Urgence chirurgicale, bilan sanguin, échographie ou scanner si doute, antibiotiques, et appendicectomie, on enlève l'appendice, le plus souvent par coelioscopie.</b> Si on attend, l'appendice peut se perforer, le pus se répand dans tout l'abdomen, c'est la péritonite, qui peut tuer. Il ne faut pas donner de laxatif, et il faut rester à jeun en attendant la chirurgie.</p>

<h2>11. POINTS CLÉS À RETENIR</h2>
<p>✅ Trajet : bouche, pharynx, oesophage, estomac, intestin grêle, gros intestin, rectum, anus. Péristaltisme pour avancer.</p>
<p>✅ Estomac : acide et pepsine, malaxage. Intestin grêle : digestion finale et absorption, villosités, surface immense. Gros intestin : absorption de l'eau, microbiote, formation des selles.</p>
<p>✅ Foie : bile, stockage du glucose, protéines du sang, détoxification. Vésicule : stocke la bile. Pancréas : enzymes digestives et insuline.</p>
<p>✅ Veine porte : le sang de l'intestin va d'abord au foie, qui contrôle avant le reste du corps.</p>
<p>✅ Appendicite : douleur en bas à droite, fièvre, nausées, urgence chirurgicale. Ulcère : acide, Helicobacter, anti-inflammatoires.</p>
<p>✅ Jaunisse : foie qui n'élimine plus la bilirubine, peau et yeux jaunes.</p>

<h2>12. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> L'absorption des nutriments se fait surtout dans : A) L'estomac B) L'intestin grêle C) Le gros intestin. Réponse : B</p>
<p><b>Q2 :</b> La bile est fabriquée par : A) La vésicule B) Le pancréas C) Le foie. Réponse : C</p>
<p><b>Q3 :</b> L'insuline est fabriquée par : A) Le foie B) Le pancréas C) L'estomac. Réponse : B</p>
<p><b>Q4 :</b> L'appendice se trouve : A) En haut à gauche B) En bas à droite C) Au centre. Réponse : B</p>
<p><b>Q5 :</b> Le gros intestin sert surtout à : A) Digérer les protéines B) Absorber l'eau C) Fabriquer l'insuline. Réponse : B</p>
</div>
 {/* ============ ANATOMIE MODULE 9 : LE SYSTEME URINAIRE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>💧 ANATOMIE - MODULE 9 : LE SYSTEME URINAIRE</h1>
<p style={{ textAlign: "center" }}>Module : Anatomie | Niveau : 1ère Année | Durée : 50 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Citer les organes urinaires : reins, uretères, vessie, urètre</p>
<p>2. Décrire un néphron et expliquer filtration, réabsorption et sécrétion</p>
<p>3. Expliquer comment le rein régule l'eau, les sels, l'acidité et la tension artérielle</p>
<p>4. Décrire la miction et son contrôle volontaire et involontaire</p>
<p>5. Expliquer les hormones du rein : érythropoïétine, rénine, vitamine D active</p>
<p>6. Répondre à un cas clinique de colique néphrétique et d'infection urinaire</p>

<h2>📖 INTRODUCTION</h2>
<p>Chaque jour, nos cellules produisent des déchets, surtout l'urée, qui vient de la destruction des protéines. Si ces déchets restent dans le sang, ils empoisonnent le corps. En même temps, on boit, on mange du sel, on transpire, on perd de l'eau, et pourtant la composition du sang reste presque parfaitement stable. C'est le travail des reins.</p>
<p>Les reins filtrent environ 180 litres de sang par jour, presque tout le sang du corps, des dizaines de fois, et ils n'en gardent que 1 litre et demi d'urine. Ils récupèrent presque toute l'eau, le glucose, les sels utiles, et ils jettent les déchets. Ils commandent aussi la tension artérielle, la fabrication des globules rouges, et l'équilibre du calcium. Dans ce cours, on va comprendre cette station d'épuration intelligente.</p>

<h2>1. LES ORGANES DU SYSTÈME URINAIRE</h2>
<p><b>Les Reins :</b> Il y en a 2, en forme de haricot, de la taille d'un poing, dans le dos, de chaque côté de la colonne vertébrale, sous les dernières côtes. Le rein droit est un peu plus bas que le gauche, car le foie prend de la place à droite. On peut vivre avec un seul rein, l'autre grossit pour compenser, c'est pour ça qu'on peut donner un rein.</p>
<p>Si on coupe un rein en deux, on voit 2 zones. Le <b>cortex</b>, dehors, où se fait la filtration. La <b>médulla</b>, dedans, en forme de pyramides, où l'urine se concentre. Au centre, le <b>bassinet</b>, un entonnoir qui recueille l'urine et la verse dans l'uretère.</p>
<p><b>Les Uretères :</b> Ce sont 2 tubes musculaires d'environ 25 centimètres, qui descendent des reins à la vessie. Ils poussent l'urine par péristaltisme, par petites vagues, goutte après goutte. Ils ont 3 endroits étroits où un calcul peut se coincer.</p>
<p><b>La Vessie :</b> C'est une poche musculaire dans le bassin, derrière le pubis. Elle stocke l'urine entre les mictions. Elle peut contenir environ 400 à 500 millilitres avant qu'on ait très envie. Sa paroi contient un muscle, le détrusor, qui se contracte pour vider.</p>
<p><b>L'Urètre :</b> C'est le tube de sortie, de la vessie vers l'extérieur. Chez la femme, il est court, environ 4 centimètres, donc les bactéries remontent facilement, les infections urinaires sont fréquentes. Chez l'homme, il est long, environ 20 centimètres, il traverse la prostate puis le pénis, et il sert aussi au passage du sperme.</p>

<h2>2. LE NÉPHRON - L'UNITÉ DE FILTRATION</h2>
<p>Chaque rein contient environ 1 million de <b>néphrons</b>, des unités microscopiques qui fabriquent l'urine. Un néphron, c'est un filtre suivi d'un long tube qui récupère ce qui est utile.</p>
<p><b>Le Glomérule :</b> C'est une pelote de capillaires sanguins, entourée d'une capsule, la capsule de Bowman. Le sang arrive sous pression par une artériole, l'eau et les petites molécules traversent la paroi du filtre et passent dans la capsule, c'est la <b>filtration</b>. Les grosses molécules restent dans le sang : les globules rouges, les globules blancs, les protéines comme l'albumine. Si on trouve du sang ou des protéines dans l'urine, c'est que le filtre est abîmé.</p>
<p>On filtre environ 180 litres par jour de ce liquide, l'urine primitive. Si on perdait tout ça, on mourrait en quelques heures. Donc le tube du néphron va presque tout récupérer.</p>
<p><b>Le Tube Contourné Proximal :</b> Juste après le filtre, il réabsorbe la majorité : environ deux tiers de l'eau et du sel, tout le glucose, tous les acides aminés, en les remettant dans le sang. Si le glucose est trop élevé dans le sang, comme dans le diabète non contrôlé, le tube est dépassé, le glucose passe dans l'urine, et il entraîne de l'eau, on urine beaucoup et on a très soif.</p>
<p><b>L'Anse de Henle :</b> C'est une boucle qui descend dans la médulla puis remonte. Elle crée une concentration élevée de sel dans la médulla, qui permettra plus loin de concentrer l'urine et d'économiser l'eau. C'est là qu'agissent certains diurétiques, des médicaments qui font uriner pour traiter l'hypertension et l'insuffisance cardiaque.</p>
<p><b>Le Tube Contourné Distal et le Tube Collecteur :</b> C'est le réglage fin, sous contrôle des hormones. On ajuste le sodium, le potassium, l'eau, l'acidité, selon les besoins du corps. L'urine finale, environ 1 litre et demi par jour, part dans le bassinet.</p>
<p>Donc le néphron fait 3 choses : <b>filtration</b> au glomérule, <b>réabsorption</b> de ce qui est utile dans le tube, et <b>sécrétion</b> de certains déchets et médicaments du sang vers le tube, pour les éliminer plus vite.</p>

<h2>3. CE QUE LE REIN RÉGULE</h2>
<p><b>L'Eau :</b> Quand on manque d'eau, quand on a soif, quand le sang est concentré, l'hypophyse libère une hormone, l'ADH, hormone antidiurétique. Elle dit au tube collecteur de réabsorber plus d'eau, l'urine devient petite en volume et foncée, concentrée. Quand on boit beaucoup, l'ADH baisse, on réabsorbe moins d'eau, l'urine devient abondante et claire. L'alcool bloque l'ADH, c'est pour ça qu'on urine beaucoup quand on boit de l'alcool, et qu'on est déshydraté le lendemain.</p>
<p><b>Les Sels, surtout le Sodium et le Potassium :</b> Le sodium commande le volume d'eau dans le corps et la tension artérielle. Une hormone des glandes surrénales, l'aldostérone, dit au rein de garder le sodium, et donc l'eau, et de jeter le potassium. Le potassium est très important pour le coeur : trop ou trop peu, et le coeur peut battre de façon dangereuse. Le rein est le principal régulateur du potassium.</p>
<p><b>L'Acidité :</b> Le corps produit des acides en permanence. Le rein les élimine dans l'urine et récupère les bicarbonates, qui sont alcalins, pour garder le pH du sang stable, autour de 7,4. Si le rein ne fonctionne plus, le sang devient acide.</p>
<p><b>La Tension Artérielle :</b> Quand la tension baisse ou quand le rein reçoit moins de sang, il libère une enzyme, la <b>rénine</b>, qui déclenche une cascade, le système rénine-angiotensine-aldostérone, qui resserre les vaisseaux et fait garder le sel et l'eau, donc la tension remonte. Beaucoup de médicaments contre l'hypertension bloquent ce système.</p>
<p><b>Les Globules Rouges :</b> Quand le rein détecte un manque d'oxygène, il libère l'<b>érythropoïétine</b>, l'EPO, qui dit à la moelle osseuse de fabriquer plus de globules rouges. Dans l'insuffisance rénale, on manque d'EPO, donc on devient anémique.</p>
<p><b>Le Calcium et les Os :</b> Le rein active la vitamine D, qui permet d'absorber le calcium dans l'intestin. Sans rein, les os deviennent fragiles.</p>

<h2>4. L'URINE NORMALE ET LA MICTION</h2>
<p>L'urine normale est jaune clair, transparente, sans sang, sans protéines, sans glucose, sans bactéries. Elle contient de l'eau, de l'urée, des sels, de la créatinine, un déchet des muscles qu'on dose dans le sang pour évaluer le fonctionnement du rein. Quand la créatinine monte dans le sang, c'est que le rein filtre mal.</p>
<p>La <b>miction</b>, c'est l'action d'uriner. Quand la vessie se remplit, des récepteurs d'étirement envoient un signal à la moelle épinière. Chez le bébé, le réflexe se déclenche tout seul, la vessie se contracte. Chez l'adulte, le cerveau peut inhiber ce réflexe jusqu'au moment approprié, c'est le contrôle volontaire, appris dans l'enfance. Quand on décide d'uriner, le cerveau lève l'inhibition, le détrusor se contracte, les sphincters se relâchent, l'urine sort.</p>
<p>Chez l'homme âgé, la prostate grossit et comprime l'urètre, le jet devient faible, on se lève la nuit, on a du mal à vider complètement. C'est l'hypertrophie bénigne de la prostate.</p>

<h2>5. SIGNES CLINIQUES - QUAND LE SYSTÈME URINAIRE EST MALADE</h2>
<p><b>L'Infection Urinaire, Cystite :</b> Bactéries, souvent Escherichia coli de l'intestin, qui remontent par l'urètre dans la vessie. Brûlures en urinant, envies fréquentes pour de petites quantités, urines troubles, parfois sang. Très fréquente chez la femme, car l'urètre est court. Traitement : antibiotiques, boire beaucoup d'eau.</p>
<p><b>La Pyélonéphrite :</b> L'infection remonte jusqu'au rein. Fièvre élevée, frissons, douleur dans le dos, sur le côté, nausées, plus les signes de cystite. Plus grave, antibiotiques, parfois hospitalisation.</p>
<p><b>La Colique Néphrétique :</b> Un calcul, une pierre formée de cristaux, souvent de calcium, se coince dans l'uretère et bloque l'urine. Douleur brutale, atroce, dans le dos, qui descend vers l'aine, on ne trouve aucune position qui soulage, on est agité, nausées, parfois sang dans l'urine. Traitement : anti-douleurs puissants, anti-inflammatoires, boire, et le calcul finit souvent par passer tout seul s'il est petit. S'il est gros ou s'il y a infection et fièvre, urgence, il faut déboucher.</p>
<p><b>L'Insuffisance Rénale Aiguë :</b> Le rein s'arrête brutalement en quelques jours, par déshydratation, chute de tension, médicament toxique, ou blocage des uretères. On urine très peu ou plus du tout, les déchets s'accumulent, le potassium monte, danger pour le coeur. Souvent réversible si on traite vite la cause.</p>
<p><b>L'Insuffisance Rénale Chronique :</b> Le rein se détruit lentement, sur des années, surtout par le diabète et l'hypertension. Au début, aucun symptôme. Puis fatigue, nausées, démangeaisons, essoufflement, anémie, jambes gonflées. Au stade final, il faut une dialyse, une machine qui filtre le sang à la place du rein, plusieurs fois par semaine, ou une greffe de rein.</p>
<p><b>Le Syndrome Néphrotique :</b> Le filtre glomérulaire est abîmé et laisse passer les protéines en grande quantité dans l'urine. On perd l'albumine, l'eau sort des vaisseaux, le corps gonfle, oedèmes, surtout le matin aux paupières.</p>

<h2>6. EXAMENS DU SYSTÈME URINAIRE</h2>
<p><b>L'Analyse d'Urine :</b> Bandelette qui cherche sang, protéines, glucose, leucocytes, nitrites pour l'infection. Examen cytobactériologique des urines, ECBU, pour identifier la bactérie et l'antibiotique efficace.</p>
<p><b>Le Bilan Sanguin :</b> Créatinine et urée, qui montent quand le rein filtre mal. On calcule le débit de filtration glomérulaire. Potassium, sodium, calcium, bicarbonates.</p>
<p><b>L'Échographie Rénale et Vésicale :</b> Taille des reins, dilatation si blocage, calculs, résidu après miction. Sans radiation, examen de base.</p>
<p><b>Le Scanner :</b> Très précis pour les calculs, même petits, dans la colique néphrétique.</p>
<p><b>La Biopsie Rénale :</b> On prélève un petit morceau de rein avec une aiguille, pour voir au microscope la maladie du glomérule.</p>

<h2>7. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Leila, 32 ans, se réveille à 3 heures du matin avec une douleur brutale, très forte, dans le dos à droite, qui descend vers l'aine droite. Elle est agitée, elle ne trouve pas de position, elle a des nausées, elle a vomi une fois. Elle urine, l'urine est rosée. Elle n'a pas de fièvre. Elle a déjà eu un calcul il y a 2 ans.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic le plus probable ?</p>
<p>Q2 : Où est probablement coincé le calcul, et pourquoi l'urine est-elle rosée ?</p>
<p>Q3 : Quel est le traitement immédiat, et quel signe rendrait la situation urgente ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Colique néphrétique droite.</b> Pourquoi ? Douleur brutale, intense, lombaire irradiant vers l'aine, agitation sans position antalgique, nausées, sang dans l'urine, antécédent de calcul, pas de fièvre.</p>
<p><b>R2 : Dans l'uretère droit, probablement à un de ses rétrécissements.</b> Le calcul bloque l'urine, le rein se met sous pression, l'uretère se contracte fort pour essayer de le pousser, d'où la douleur atroce. L'urine est rosée car le calcul, rugueux, blesse la paroi de l'uretère et fait saigner un peu, c'est l'hématurie.</p>
<p><b>R3 : Anti-douleurs, anti-inflammatoires si pas de contre-indication, anti-nauséeux, boire normalement sans forcer, filtrer les urines pour récupérer le calcul et l'analyser, bilan sanguin, scanner sans injection pour voir la taille et la position du calcul.</b> Le signe d'urgence serait la fièvre avec frissons : cela voudrait dire que l'urine bloquée est infectée, pyélonéphrite obstructive, risque de septicémie, il faut déboucher en urgence par une sonde. Autre urgence : si elle n'urine plus du tout, ou si la douleur ne passe pas malgré le traitement.</p>

<h2>8. POINTS CLÉS À RETENIR</h2>
<p>✅ Reins, uretères, vessie, urètre. Urètre court chez la femme, donc infections fréquentes. Long chez l'homme, traverse la prostate.</p>
<p>✅ Néphron : glomérule qui filtre 180 litres par jour, tube qui réabsorbe presque tout, urine finale 1 litre et demi. Sang ou protéines dans l'urine : filtre abîmé.</p>
<p>✅ ADH garde l'eau, urine concentrée. Aldostérone garde le sodium. Rénine augmente la tension. EPO fabrique les globules rouges. Vitamine D activée par le rein.</p>
<p>✅ Créatinine qui monte dans le sang : le rein filtre mal. Diabète et hypertension : causes principales d'insuffisance rénale chronique.</p>
<p>✅ Cystite : brûlures, envies fréquentes, pas de fièvre. Pyélonéphrite : fièvre, douleur du dos, infection du rein. Colique néphrétique : douleur atroce du dos vers l'aine, agitation, sang dans l'urine.</p>
<p>✅ Colique néphrétique avec fièvre : urgence, urine bloquée et infectée.</p>

<h2>9. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> L'unité de filtration du rein est : A) L'alvéole B) Le néphron C) Le villus. Réponse : B</p>
<p><b>Q2 :</b> Le rein filtre environ par jour : A) 2 litres B) 20 litres C) 180 litres. Réponse : C</p>
<p><b>Q3 :</b> L'hormone qui fait garder l'eau est : A) L'insuline B) L'ADH C) L'EPO. Réponse : B</p>
<p><b>Q4 :</b> L'EPO sert à fabriquer : A) Les globules rouges B) La bile C) L'urine. Réponse : A</p>
<p><b>Q5 :</b> Une douleur atroce du dos vers l'aine avec agitation évoque : A) Une cystite B) Une colique néphrétique C) Une appendicite. Réponse : B</p>
</div> 
  {/* ============ ANATOMIE MODULE 10 : LE SYSTEME ENDOCRINIEN ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🧪 ANATOMIE - MODULE 10 : LE SYSTEME ENDOCRINIEN</h1>
<p style={{ textAlign: "center" }}>Module : Anatomie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Définir une hormone et différencier glande endocrine et glande exocrine</p>
<p>2. Expliquer le rétrocontrôle négatif, avec l'exemple de la thyroïde</p>
<p>3. Citer les glandes : hypophyse, thyroïde, parathyroïdes, surrénales, pancréas, gonades</p>
<p>4. Expliquer le rôle de l'insuline et du glucagon, et le diabète</p>
<p>5. Expliquer les hormones du stress, de la croissance, du calcium et du métabolisme</p>
<p>6. Répondre à un cas clinique d'hyperthyroïdie et de diabète</p>

<h2>📖 INTRODUCTION</h2>
<p>Le corps a 2 systèmes de commande. Le système nerveux, rapide, électrique, en millisecondes, pour bouger, sentir, réagir. Et le système endocrinien, lent, chimique, en minutes, heures, jours, années, pour grandir, se reproduire, réguler le sucre, le calcium, le métabolisme, s'adapter au stress.</p>
<p>Les messagers de ce système sont les <b>hormones</b>, fabriquées par des glandes, libérées dans le sang, qui voyagent partout, mais n'agissent que sur les cellules qui ont le récepteur adapté, comme une clé qui n'ouvre qu'une serrure. Une quantité minuscule d'hormone, quelques microgrammes, peut changer tout le corps. Trop ou trop peu, et on est malade : diabète, troubles de la thyroïde, troubles de la croissance. Dans ce cours, on va visiter toutes les glandes.</p>

<h2>1. DÉFINITIONS COMPLÈTES</h2>
<p><b>Une glande endocrine</b> fabrique une hormone et la libère directement dans le sang, sans canal. Exemples : thyroïde, hypophyse, surrénales. Endo veut dire dedans.</p>
<p><b>Une glande exocrine</b> libère son produit par un canal, vers l'extérieur ou dans un organe creux. Exemples : glandes salivaires dans la bouche, glandes sudoripares sur la peau, partie exocrine du pancréas dans l'intestin. Exo veut dire dehors.</p>
<p>Certains organes sont mixtes. Le pancréas est endocrine avec l'insuline dans le sang, et exocrine avec les enzymes digestives dans l'intestin. Les testicules et les ovaires fabriquent des hormones et des cellules reproductrices.</p>
<p><b>Le rétrocontrôle négatif :</b> C'est le thermostat du corps. Exemple de la thyroïde. L'hypothalamus, dans le cerveau, libère une hormone qui dit à l'hypophyse de libérer la TSH. La TSH dit à la thyroïde de fabriquer les hormones thyroïdiennes T3 et T4. Quand T3 et T4 sont assez élevées dans le sang, elles disent à l'hypothalamus et à l'hypophyse de s'arrêter. Quand elles baissent, le frein se lève, la TSH monte. Donc si la thyroïde fonctionne mal et fabrique trop peu de T4, la TSH sera élevée, car l'hypophyse crie plus fort. Si la thyroïde fabrique trop de T4, la TSH sera basse, car l'hypophyse se tait. C'est comme ça qu'on interprète les bilans hormonaux.</p>

<h2>2. L'HYPOTHALAMUS ET L'HYPOPHYSE - LES CHEFS</h2>
<p>L'<b>hypothalamus</b> est une petite zone du cerveau, le lien entre système nerveux et système endocrinien. Il reçoit les informations : température, faim, soif, stress, lumière, et il commande l'hypophyse.</p>
<p>L'<b>hypophyse</b>, ou glande pituitaire, est une petite glande de la taille d'un petit pois, sous le cerveau, dans une cavité osseuse, la selle turcique. Malgré sa taille, c'est la glande maîtresse, elle commande presque toutes les autres.</p>
<p>Elle a 2 parties. L'<b>hypophyse antérieure</b> fabrique : l'hormone de croissance, GH, qui fait grandir les os et les muscles. La prolactine, qui fait fabriquer le lait après l'accouchement. La TSH, pour la thyroïde. L'ACTH, pour les surrénales. La FSH et la LH, pour les ovaires et les testicules, puberté, ovulation, spermatozoïdes.</p>
<p>L'<b>hypophyse postérieure</b> ne fabrique pas, elle stocke et libère 2 hormones fabriquées par l'hypothalamus : l'ADH, qui fait garder l'eau par le rein, on l'a vue au Module 9, et l'ocytocine, qui fait contracter l'utérus à l'accouchement et éjecter le lait.</p>
<p>Si l'hypophyse fabrique trop d'hormone de croissance chez l'enfant, c'est le gigantisme. Chez l'adulte, les os ne peuvent plus grandir en longueur, mais les mains, les pieds, la mâchoire grossissent, c'est l'acromégalie. Si elle n'en fabrique pas assez chez l'enfant, c'est un retard de croissance.</p>

<h2>3. LA THYROÏDE - LE MÉTABOLISME</h2>
<p>La thyroïde est une glande en forme de papillon, devant le cou, sous la pomme d'Adam, collée à la trachée. Elle fabrique les hormones <b>T3 et T4</b>, à partir d'iode, qu'on trouve dans le sel iodé et les produits de la mer. Ces hormones règlent la vitesse du métabolisme de toutes les cellules : production de chaleur, consommation d'oxygène, rythme cardiaque, transit intestinal, activité cérébrale.</p>
<p>Quand elle fonctionne trop, <b>hyperthyroïdie</b> : tout s'accélère. Perte de poids malgré un gros appétit, coeur qui bat vite, palpitations, tremblements des mains, chaleur, sueurs, diarrhée, nervosité, insomnie, parfois yeux qui ressortent. La cause la plus fréquente est la maladie de Basedow, auto-immune.</p>
<p>Quand elle ne fonctionne pas assez, <b>hypothyroïdie</b> : tout ralentit. Prise de poids, fatigue, frilosité, constipation, peau sèche, cheveux qui tombent, voix rauque, dépression, coeur lent. Chez le bébé, si on ne la traite pas, le développement du cerveau est gravement atteint, c'est pour ça qu'on dépiste à la naissance par une prise de sang au talon.</p>
<p>Quand la thyroïde grossit, c'est un <b>goitre</b>, visible et palpable dans le cou. Il peut être dû à un manque d'iode, ou à une maladie auto-immune, ou à des nodules.</p>
<p>Derrière la thyroïde, il y a 4 petites glandes, les <b>parathyroïdes</b>, de la taille d'un grain de riz. Elles fabriquent la parathormone, PTH, qui augmente le calcium dans le sang, en le prenant dans les os, en le gardant dans le rein, et en activant la vitamine D. Si le calcium baisse trop, les muscles se contractent en spasmes, c'est la tétanie. Si le calcium monte trop, on a soif, on urine beaucoup, on a des calculs rénaux, des douleurs osseuses.</p>

<h2>4. LES GLANDES SURRÉNALES - LE STRESS</h2>
<p>Il y a 2 glandes surrénales, comme des petits chapeaux sur les reins. Chacune a 2 parties très différentes.</p>
<p><b>La médulla surrénale</b>, au centre, fabrique l'<b>adrénaline</b> et la noradrénaline, les hormones de l'alerte immédiate, sous commande du système nerveux sympathique. En quelques secondes : coeur qui bat vite et fort, tension qui monte, bronches qui se dilatent, pupilles dilatées, sucre libéré dans le sang, sang envoyé vers les muscles. C'est la réaction de fuite ou de combat, quand on a peur, quand on court pour échapper à un danger.</p>
<p><b>Le cortex surrénal</b>, autour, fabrique 3 types d'hormones stéroïdes, à partir du cholestérol. Le <b>cortisol</b>, hormone du stress prolongé, commandée par l'ACTH de l'hypophyse. Il augmente le sucre dans le sang, diminue l'inflammation et les défenses immunitaires, aide à s'adapter au stress, à l'infection, au jeûne. Il suit un rythme jour-nuit, élevé le matin pour se réveiller, bas le soir. Les médicaments corticoïdes, comme la prednisone, imitent le cortisol, très efficaces contre l'inflammation, mais avec des effets secondaires si on les prend longtemps : prise de poids, diabète, hypertension, os fragiles, infections.</p>
<p>L'<b>aldostérone</b>, on l'a vue, garde le sodium et l'eau, jette le potassium, augmente la tension. Et les <b>androgènes surrénaliens</b>, des hormones mâles faibles, en petite quantité chez l'homme et la femme.</p>
<p>Si les surrénales ne fonctionnent plus, maladie d'Addison : fatigue, perte de poids, tension basse, peau qui bronze même sans soleil, envie de sel. Si elles fabriquent trop de cortisol, syndrome de Cushing : visage rond comme une lune, ventre gros avec des vergetures violettes, membres fins, hypertension, diabète.</p>

<h2>5. LE PANCRÉAS ENDOCRINE - LE SUCRE</h2>
<p>Dans le pancréas, il y a des îlots de cellules, les îlots de Langerhans. Les cellules bêta fabriquent l'<b>insuline</b>. Les cellules alpha fabriquent le <b>glucagon</b>. Ce sont 2 hormones opposées qui règlent le sucre dans le sang, la glycémie, normalement autour de 1 gramme par litre à jeun.</p>
<p>Après un repas, le sucre monte, le pancréas libère l'insuline. L'insuline est la clé qui ouvre les cellules pour faire entrer le glucose, surtout muscles et tissu graisseux, et qui dit au foie de stocker le glucose en glycogène. La glycémie baisse. C'est la seule hormone qui fait baisser le sucre.</p>
<p>Entre les repas, quand le sucre baisse, le glucagon dit au foie de déstocker le glycogène et de libérer du glucose dans le sang. La glycémie remonte. D'autres hormones font aussi monter le sucre : adrénaline, cortisol, hormone de croissance.</p>
<p><b>Le Diabète :</b> C'est une glycémie trop élevée de façon chronique. Diabète de type 1 : les cellules bêta sont détruites par le système immunitaire, souvent chez l'enfant et le jeune, il n'y a plus d'insuline du tout, il faut des injections d'insuline à vie, sinon acidocétose mortelle. Diabète de type 2 : les cellules deviennent résistantes à l'insuline, souvent avec surpoids, sédentarité, âge, hérédité, le pancréas s'épuise progressivement. C'est le plus fréquent, 90 pour cent des diabètes. Traitement : alimentation, activité physique, médicaments, parfois insuline.</p>
<p>Les symptômes du diabète non contrôlé : soif intense, urines abondantes et fréquentes, y compris la nuit, faim, perte de poids, fatigue, infections qui traînent, vision floue. À long terme, le sucre abîme les petits vaisseaux et les nerfs : yeux, cécité, reins, insuffisance rénale, nerfs des pieds, perte de sensibilité, ulcères, et les gros vaisseaux : infarctus, AVC, artérite des jambes. C'est pour ça qu'un bon contrôle est essentiel.</p>
<p>À l'inverse, l'<b>hypoglycémie</b>, sucre trop bas, surtout chez le diabétique traité par insuline : sueurs, tremblements, faim, palpitations, confusion, voire coma. Il faut donner du sucre vite, si la personne est consciente.</p>

<h2>6. LES GONADES - LES HORMONES SEXUELLES</h2>
<p>Les <b>testicules</b> fabriquent la <b>testostérone</b>, sous commande de la LH de l'hypophyse. Elle provoque la puberté chez le garçon : voix qui mue, barbe, muscles, production de spermatozoïdes, libido.</p>
<p>Les <b>ovaires</b> fabriquent les <b>oestrogènes</b> et la <b>progestérone</b>, sous commande de la FSH et de la LH, de façon cyclique, le cycle menstruel. Les oestrogènes provoquent la puberté chez la fille : seins, hanches, règles, et préparent l'utérus. La progestérone, après l'ovulation, prépare l'utérus à une grossesse. Si pas de grossesse, les hormones chutent, la muqueuse utérine tombe, ce sont les règles. À la ménopause, les ovaires s'arrêtent, les oestrogènes chutent, bouffées de chaleur, os fragiles, ostéoporose.</p>
<p>La glande <b>pinéale</b>, dans le cerveau, fabrique la <b>mélatonine</b> la nuit, dans le noir, qui règle le sommeil et le rythme jour-nuit. La lumière la bloque. C'est pour ça que les écrans le soir retardent l'endormissement.</p>

<h2>7. EXAMENS DU SYSTÈME ENDOCRINIEN</h2>
<p><b>Le Bilan Hormonal Sanguin :</b> On dose l'hormone et son hormone de commande, par exemple T4 et TSH, cortisol et ACTH, glycémie et insuline. On tient compte de l'heure, car beaucoup d'hormones varient dans la journée, cortisol le matin, et du cycle chez la femme.</p>
<p><b>La Glycémie et l'Hémoglobine Glyquée :</b> La glycémie à jeun, normale en dessous de 1,10 gramme par litre, diabète au-dessus de 1,26 à 2 reprises. L'HbA1c reflète la moyenne du sucre sur les 3 derniers mois, elle sert à suivre le diabète.</p>
<p><b>L'Échographie Thyroïdienne :</b> Taille, nodules, goitre.</p>
<p><b>Le Scanner et l'IRM :</b> Pour l'hypophyse, les surrénales, le pancréas, chercher une tumeur qui fabrique trop d'hormone.</p>
<p><b>Les Tests Dynamiques :</b> On stimule ou on freine une glande et on mesure la réponse, pour voir si le rétrocontrôle fonctionne.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Nadia, 28 ans, a perdu 6 kilos en 2 mois alors qu'elle mange plus que d'habitude. Elle a toujours chaud, elle transpire, ses mains tremblent, son coeur bat vite, elle a des palpitations, elle dort mal, elle est nerveuse, elle a la diarrhée. Son cou a un peu grossi, et ses yeux semblent ressortir. Le bilan montre T4 élevée et TSH très basse.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Explique le résultat de la TSH par le rétrocontrôle.</p>
<p>Q3 : Quelle est la cause la plus probable, et quels sont les risques si on ne traite pas ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Hyperthyroïdie.</b> Pourquoi ? Tout le métabolisme est accéléré : perte de poids malgré hyperphagie, chaleur, sueurs, tremblements, tachycardie, palpitations, nervosité, insomnie, diarrhée, goitre, exophtalmie, yeux qui ressortent.</p>
<p><b>R2 : La T4 est élevée, donc par rétrocontrôle négatif, elle freine l'hypophyse, qui arrête de fabriquer la TSH, donc la TSH est basse.</b> Cela prouve que le problème vient de la thyroïde elle-même, qui fabrique trop, et pas de l'hypophyse.</p>
<p><b>R3 : Maladie de Basedow, auto-immune, la cause la plus fréquente chez la femme jeune.</b> Le système immunitaire fabrique des anticorps qui stimulent la thyroïde en permanence, comme la TSH, et qui attaquent aussi les tissus derrière les yeux. Sans traitement, risque de troubles du rythme cardiaque, fibrillation auriculaire, insuffisance cardiaque, ostéoporose, et crise thyrotoxique grave. Traitement : médicaments antithyroïdiens qui bloquent la fabrication des hormones, bêtabloquants pour le coeur et les tremblements, puis selon l'évolution, iode radioactif ou chirurgie.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Hormone : messager chimique dans le sang, agit sur les cellules avec le récepteur adapté. Glande endocrine dans le sang, exocrine par un canal.</p>
<p>✅ Rétrocontrôle négatif : l'hormone finale freine sa commande. Thyroïde : T4 élevée, TSH basse. T4 basse, TSH élevée.</p>
<p>✅ Hypophyse, glande maîtresse : croissance, prolactine, TSH, ACTH, FSH, LH. ADH et ocytocine stockées.</p>
<p>✅ Thyroïde T3 T4, métabolisme, besoin d'iode. Hyper : tout accélère, perte de poids, tremblements. Hypo : tout ralentit, prise de poids, frilosité.</p>
<p>✅ Surrénales : adrénaline alerte immédiate, cortisol stress prolongé, aldostérone sel et tension.</p>
<p>✅ Insuline fait baisser le sucre, seule. Glucagon le fait monter. Diabète type 1 pas d'insuline, type 2 résistance à l'insuline.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> La glande maîtresse est : A) La thyroïde B) L'hypophyse C) Le pancréas. Réponse : B</p>
<p><b>Q2 :</b> Dans l'hyperthyroïdie, la TSH est : A) Élevée B) Basse C) Normale. Réponse : B</p>
<p><b>Q3 :</b> L'hormone qui fait baisser le sucre est : A) Le glucagon B) L'adrénaline C) L'insuline. Réponse : C</p>
<p><b>Q4 :</b> L'adrénaline est fabriquée par : A) La médulla surrénale B) La thyroïde C) L'ovaire. Réponse : A</p>
<p><b>Q5 :</b> Le diabète de type 2 est surtout dû à : A) Un manque total d'insuline B) Une résistance à l'insuline C) Trop d'insuline. Réponse : B</p>
</div>
  {/* ============ ANATOMIE MODULE 11 : LE SYSTEME REPRODUCTEUR ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>👶 ANATOMIE - MODULE 11 : LE SYSTEME REPRODUCTEUR</h1>
<p style={{ textAlign: "center" }}>Module : Anatomie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire l'appareil reproducteur masculin : testicules, voies, prostate, pénis</p>
<p>2. Décrire l'appareil reproducteur féminin : ovaires, trompes, utérus, vagin</p>
<p>3. Expliquer le cycle menstruel et l'ovulation, avec FSH, LH, oestrogènes, progestérone</p>
<p>4. Expliquer la fécondation, l'implantation et les grandes étapes de la grossesse</p>
<p>5. Expliquer la puberté, la ménopause et l'andropause</p>
<p>6. Répondre à un cas clinique de grossesse extra-utérine</p>

<h2>📖 INTRODUCTION</h2>
<p>Tous les systèmes que nous avons vus servent à maintenir l'individu en vie. Le système reproducteur est le seul qui ne sert pas à la survie de l'individu, mais à la survie de l'espèce : fabriquer des cellules reproductrices, les gamètes, permettre leur rencontre, la fécondation, et chez la femme, porter et nourrir le bébé pendant 9 mois, puis l'allaiter.</p>
<p>Il est différent chez l'homme et chez la femme, il est commandé par les hormones de l'hypophyse, FSH et LH, et il change au cours de la vie : silencieux dans l'enfance, il s'éveille à la puberté, il fonctionne pendant l'âge adulte, puis il s'arrête chez la femme à la ménopause. Dans ce cours, on va décrire les deux appareils et le cycle.</p>

<h2>1. L'APPAREIL REPRODUCTEUR MASCULIN</h2>
<p><b>Les Testicules :</b> Il y en a 2, dans le scrotum, la poche de peau à l'extérieur du corps. Ils sont à l'extérieur car la fabrication des spermatozoïdes a besoin d'une température un peu plus basse que celle du corps, environ 34 degrés au lieu de 37. Quand il fait froid, le scrotum se resserre et les remonte. Quand il fait chaud, il se relâche et les descend.</p>
<p>Les testicules ont 2 fonctions. Fabriquer les <b>spermatozoïdes</b>, les gamètes mâles, dans des tubes très fins et très longs, les tubes séminifères. On en fabrique environ 100 millions par jour, de la puberté jusqu'à la vieillesse. Un spermatozoïde a une tête qui contient l'ADN, et une queue, le flagelle, qui le fait nager. Et fabriquer la <b>testostérone</b>, l'hormone mâle, par des cellules entre les tubes.</p>
<p><b>Les Voies Spermatiques :</b> Les spermatozoïdes passent dans l'épididyme, un tube pelotonné sur le testicule, où ils mûrissent et sont stockés. Puis dans le canal déférent, qui remonte dans l'abdomen, passe derrière la vessie, et se jette dans l'urètre. C'est ce canal qu'on coupe dans la vasectomie, la contraception masculine définitive.</p>
<p><b>Les Glandes Annexes :</b> Les vésicules séminales et la <b>prostate</b> fabriquent le liquide séminal, qui nourrit et transporte les spermatozoïdes. Le sperme, c'est les spermatozoïdes plus ce liquide. La prostate est une glande de la taille d'une noix, sous la vessie, autour de l'urètre. Avec l'âge, elle grossit souvent et gêne pour uriner. Elle peut aussi être le siège d'un cancer fréquent chez l'homme âgé.</p>
<p><b>Le Pénis :</b> Il contient l'urètre, pour uriner et pour éjaculer, et des tissus érectiles, pleins de vaisseaux, qui se remplissent de sang lors de l'excitation, c'est l'érection, commandée par le système nerveux parasympathique. L'éjaculation est commandée par le sympathique.</p>

<h2>2. L'APPAREIL REPRODUCTEUR FÉMININ</h2>
<p><b>Les Ovaires :</b> Il y en a 2, dans le bassin, de la taille d'une amande. Contrairement à l'homme, la femme naît avec tous ses ovocytes, environ 1 million, et elle n'en fabrique pas de nouveaux. À la puberté, il en reste environ 300 000. Chaque mois, un seul arrive à maturité et est expulsé, c'est l'ovulation, environ 400 ovulations dans une vie.</p>
<p>Les ovaires fabriquent aussi les hormones féminines : les <b>oestrogènes</b> et la <b>progestérone</b>.</p>
<p><b>Les Trompes de Fallope, ou Trompes Utérines :</b> Ce sont 2 tubes d'environ 10 centimètres, qui relient les ovaires à l'utérus. Leur extrémité, en forme d'entonnoir avec des franges, capte l'ovocyte au moment de l'ovulation. C'est dans la trompe, dans son tiers externe, que se fait normalement la fécondation. Ensuite, l'oeuf fécondé voyage pendant quelques jours vers l'utérus, poussé par les cils et les contractions de la trompe. Si la trompe est bouchée, par une infection par exemple, l'ovocyte et les spermatozoïdes ne peuvent pas se rencontrer, c'est une cause d'infertilité. Si l'oeuf s'implante dans la trompe au lieu de l'utérus, c'est la grossesse extra-utérine, dangereuse.</p>
<p><b>L'Utérus :</b> C'est un organe musculaire creux, en forme de poire renversée, dans le bassin, entre la vessie devant et le rectum derrière. Il a 3 parties : le corps, en haut, le fond, et le col, en bas, qui s'ouvre dans le vagin. Sa paroi a 3 couches : l'endomètre, dedans, la muqueuse qui se prépare chaque mois à recevoir un oeuf, et qui tombe lors des règles si pas de grossesse. Le myomètre, au milieu, un muscle très épais, qui se contractera très fort à l'accouchement. Et la séreuse, dehors.</p>
<p>Pendant la grossesse, l'utérus grandit énormément, d'environ 7 centimètres et 50 grammes, à plus de 30 centimètres et 1 kilo, sans compter le bébé.</p>
<p><b>Le Vagin :</b> C'est un canal musculaire élastique, de l'utérus vers l'extérieur, pour les rapports, l'écoulement des règles, et la sortie du bébé à l'accouchement. Son milieu est acide, grâce à des bactéries normales, les lactobacilles, qui protègent contre les infections.</p>
<p><b>La Vulve :</b> C'est l'ensemble des organes génitaux externes : grandes lèvres, petites lèvres, clitoris, organe très sensible, équivalent du pénis pour l'érection, et l'orifice du vagin et de l'urètre, séparés.</p>
<p><b>Les Seins, ou Glandes Mammaires :</b> Ce sont des glandes exocrines modifiées, qui fabriquent le lait après l'accouchement, sous l'action de la prolactine, et l'éjectent sous l'action de l'ocytocine quand le bébé tète. Ils se développent à la puberté sous l'action des oestrogènes. Le cancer du sein est le cancer le plus fréquent chez la femme, d'où l'importance du dépistage par mammographie.</p>

<h2>3. LE CYCLE MENSTRUEL</h2>
<p>Le cycle menstruel dure en moyenne 28 jours, mais il peut varier de 21 à 35 jours normalement. Le premier jour des règles est le jour 1 du cycle. Il est commandé par l'hypothalamus, l'hypophyse avec FSH et LH, et les ovaires avec oestrogènes et progestérone, par rétrocontrôles.</p>
<p><b>Phase Folliculaire, jours 1 à 14 :</b> La FSH stimule plusieurs follicules dans l'ovaire, des petites poches contenant chacune un ovocyte. Un seul devient dominant et grandit. Il fabrique de plus en plus d'oestrogènes. Les oestrogènes font épaissir l'endomètre, qui se prépare, et rendent la glaire du col de l'utérus transparente et filante, pour laisser passer les spermatozoïdes.</p>
<p><b>L'Ovulation, vers le jour 14 :</b> Quand les oestrogènes sont très élevés, au lieu de freiner l'hypophyse, ils la stimulent brutalement, c'est le seul moment de rétrocontrôle positif. L'hypophyse libère une grande quantité de LH, le pic de LH. Environ 36 heures après, le follicule se rompt et expulse l'ovocyte, qui est capté par la trompe. L'ovocyte ne vit que 24 heures. Les spermatozoïdes peuvent vivre jusqu'à 5 jours dans les voies génitales. C'est pour ça que la période fertile est de quelques jours avant l'ovulation jusqu'au lendemain.</p>
<p>Certaines femmes sentent une petite douleur d'un côté au moment de l'ovulation. La température du corps augmente d'environ un demi-degré après l'ovulation, à cause de la progestérone.</p>
<p><b>Phase Lutéale, jours 15 à 28 :</b> Le follicule rompu devient le corps jaune, qui fabrique de la progestérone et des oestrogènes. La progestérone rend l'endomètre épais, riche en vaisseaux et en glandes, prêt à nourrir un oeuf, et rend la glaire épaisse, fermée. Elle augmente aussi la température.</p>
<p>Si l'ovocyte n'est pas fécondé, le corps jaune dégénère au bout d'environ 14 jours, les oestrogènes et la progestérone chutent brutalement, l'endomètre n'est plus soutenu, il se détache et saigne, ce sont les règles, et un nouveau cycle commence.</p>
<p>Si l'ovocyte est fécondé et s'implante, l'oeuf fabrique une hormone, la bêta-hCG, celle qu'on dose dans le test de grossesse, qui maintient le corps jaune en vie, donc la progestérone reste élevée, l'endomètre reste, il n'y a pas de règles. C'est le premier signe de grossesse.</p>

<h2>4. FÉCONDATION, GROSSESSE ET ACCOUCHEMENT</h2>
<p>Lors d'un rapport, des centaines de millions de spermatozoïdes sont déposés dans le vagin. La plupart meurent, l'acidité, les défenses, le trajet. Quelques centaines arrivent jusqu'à la trompe. Un seul pénètre dans l'ovocyte, et immédiatement, la membrane de l'ovocyte se bloque pour empêcher les autres d'entrer.</p>
<p>La <b>fécondation</b> unit les 23 chromosomes du spermatozoïde et les 23 de l'ovocyte, pour former une cellule à 46 chromosomes, le zygote, avec un nouveau patrimoine génétique, moitié père, moitié mère. Le sexe est déterminé par le spermatozoïde : X donne une fille, XX, Y donne un garçon, XY.</p>
<p>L'oeuf se divise en voyageant dans la trompe, 2, 4, 8, 16 cellules, puis il arrive dans l'utérus vers le 5ème jour, et s'implante dans l'endomètre vers le 7ème jour, c'est la nidation. Il fabrique le placenta, l'organe d'échange entre la mère et le bébé : oxygène et nutriments de la mère vers le bébé, déchets du bébé vers la mère, sans que les sangs se mélangent directement. Le placenta fabrique aussi des hormones qui maintiennent la grossesse.</p>
<p>La grossesse dure environ 9 mois, 40 semaines d'aménorrhée, comptées à partir du premier jour des dernières règles. Les 3 premiers mois, l'embryon forme tous ses organes, c'est la période la plus sensible aux médicaments, à l'alcool, aux infections comme la rubéole. Ensuite, le foetus grandit, mûrit, surtout les poumons à la fin.</p>
<p>L'accouchement est déclenché par des contractions de plus en plus fortes et régulières du myomètre, sous l'action de l'ocytocine, le col de l'utérus se dilate jusqu'à 10 centimètres, le bébé descend et sort par le vagin, puis le placenta est expulsé, c'est la délivrance. Si l'accouchement par voie basse est impossible ou dangereux, on fait une césarienne, une opération par l'abdomen.</p>

<h2>5. PUBERTÉ, MÉNOPAUSE, VIEILLISSEMENT</h2>
<p>La <b>puberté</b> est le réveil du système, sous commande de l'hypothalamus et de l'hypophyse. Chez la fille, vers 10 à 13 ans : seins, poils, croissance rapide, premières règles. Chez le garçon, vers 12 à 15 ans : testicules qui grossissent, poils, voix qui mue, muscles, premières éjaculations. Les hormones sexuelles ferment aussi les cartilages de croissance, donc on arrête de grandir après la puberté.</p>
<p>La <b>ménopause</b>, vers 50 ans, est l'arrêt définitif des ovaires : plus d'ovocytes fonctionnels, plus d'oestrogènes ni de progestérone, plus de règles. Bouffées de chaleur, sueurs nocturnes, sécheresse vaginale, troubles du sommeil et de l'humeur, et à long terme, ostéoporose et risque cardiovasculaire augmenté. Ce n'est pas une maladie, c'est une étape naturelle, mais on peut traiter les symptômes gênants.</p>
<p>Chez l'homme, il n'y a pas d'arrêt brutal. La testostérone baisse lentement avec l'âge, c'est parfois appelé andropause, avec fatigue, baisse de libido, perte de muscle, mais la fabrication de spermatozoïdes continue souvent jusqu'à un âge avancé.</p>

<h2>6. SIGNES CLINIQUES - QUAND LE SYSTÈME REPRODUCTEUR EST MALADE</h2>
<p><b>La Grossesse Extra-Utérine :</b> L'oeuf s'implante hors de l'utérus, le plus souvent dans la trompe. Retard de règles, test de grossesse positif, douleur d'un côté du bas-ventre, petits saignements noirs. La trompe ne peut pas grandir comme l'utérus, elle risque de se rompre et de saigner gravement dans l'abdomen. Urgence.</p>
<p><b>Les Infections Sexuellement Transmissibles, IST :</b> Chlamydia, gonocoque, syphilis, VIH, hépatites, papillomavirus. Elles peuvent être sans symptôme, mais abîmer les trompes et rendre stérile, ou provoquer un cancer du col de l'utérus pour le papillomavirus, contre lequel il existe un vaccin. Le préservatif protège.</p>
<p><b>L'Endométriose :</b> Du tissu d'endomètre se trouve hors de l'utérus, sur les ovaires, le péritoine. Douleurs très fortes pendant les règles, douleurs pendant les rapports, infertilité. Fréquente, souvent diagnostiquée tard.</p>
<p><b>Les Fibromes Utérins :</b> Tumeurs bénignes du muscle utérin, fréquentes après 35 ans. Règles très abondantes, anémie, sensation de pesanteur, parfois aucun symptôme.</p>
<p><b>Le Cancer du Col de l'Utérus :</b> Dû au papillomavirus, dépisté par le frottis, qui cherche des cellules anormales avant le cancer. Vaccin préventif chez les jeunes.</p>
<p><b>Le Cancer de la Prostate :</b> Fréquent chez l'homme âgé, souvent lent. Difficultés à uriner, ou aucun symptôme au début. Dépistage discuté par dosage du PSA et toucher rectal.</p>
<p><b>L'Infertilité :</b> Pas de grossesse après 1 an de rapports réguliers sans contraception. Causes chez la femme, chez l'homme, chez les deux, ou inexpliquée. Examens : spermogramme, ovulation, trompes, hormones. Traitements : stimulation, insémination, fécondation in vitro.</p>

<h2>7. EXAMENS DU SYSTÈME REPRODUCTEUR</h2>
<p><b>L'Examen Clinique :</b> Seins, abdomen, examen gynécologique avec spéculum pour voir le col, toucher vaginal, chez l'homme examen des testicules, toucher rectal pour la prostate.</p>
<p><b>Le Test de Grossesse :</b> Dosage de la bêta-hCG dans l'urine ou le sang.</p>
<p><b>L'Échographie Pelvienne :</b> Ovaires, utérus, grossesse, localisation de l'oeuf, fibromes, kystes.</p>
<p><b>Le Frottis Cervico-Vaginal :</b> Dépistage du cancer du col.</p>
<p><b>Le Spermogramme :</b> Nombre, mobilité et forme des spermatozoïdes.</p>
<p><b>Le Bilan Hormonal :</b> FSH, LH, oestrogènes, progestérone, testostérone, prolactine, selon le jour du cycle.</p>
<p><b>La Mammographie :</b> Radiographie des seins, dépistage du cancer du sein.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Meryem, 30 ans, a 10 jours de retard de règles. Son test de grossesse est positif. Depuis 2 jours, elle a une douleur dans le bas-ventre à droite, et de petits saignements noirs. Ce matin, la douleur devient très forte, elle est pâle, elle a des vertiges, son pouls est rapide. L'échographie ne montre pas de grossesse dans l'utérus, mais du liquide dans l'abdomen.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic le plus probable ?</p>
<p>Q2 : Où l'oeuf s'est-il probablement implanté, et pourquoi est-ce dangereux ?</p>
<p>Q3 : Que faut-il faire en urgence ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Grossesse extra-utérine rompue.</b> Pourquoi ? Retard de règles, test positif, douleur pelvienne d'un côté, saignements noirs, puis signes d'hémorragie interne : pâleur, vertiges, pouls rapide, liquide, probablement du sang, dans l'abdomen, et pas de grossesse visible dans l'utérus.</p>
<p><b>R2 : Dans la trompe droite, le lieu le plus fréquent.</b> La trompe est un tube fin, elle ne peut pas se distendre comme l'utérus pour laisser l'oeuf grandir. En grandissant, l'oeuf rompt la paroi de la trompe et ses vaisseaux, provoquant une hémorragie interne grave, qui peut tuer si on ne l'arrête pas.</p>
<p><b>R3 : Urgence chirurgicale absolue.</b> Appeler les secours, ne pas manger ni boire, voie veineuse, bilan sanguin, groupe sanguin, puis chirurgie en urgence, le plus souvent par coelioscopie, pour arrêter le saignement et enlever la trompe abîmée ou l'oeuf, et transfuser si nécessaire. Si la grossesse extra-utérine est diagnostiquée tôt, avant rupture, on peut parfois la traiter par un médicament, le méthotrexate, sans chirurgie, avec surveillance étroite.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Homme : testicules dans le scrotum au frais, spermatozoïdes et testostérone, prostate, canal déférent. Femme : ovaires, ovocytes et hormones, trompes lieu de fécondation, utérus lieu d'implantation et de grossesse.</p>
<p>✅ Cycle de 28 jours : FSH fait grandir le follicule, oestrogènes préparent l'endomètre, pic de LH déclenche l'ovulation vers le jour 14, corps jaune fabrique la progestérone, chute des hormones égale règles.</p>
<p>✅ Fécondation dans la trompe, 23 plus 23 égale 46 chromosomes, implantation dans l'utérus vers le 7ème jour, bêta-hCG égale test de grossesse positif.</p>
<p>✅ Puberté : réveil par FSH et LH. Ménopause vers 50 ans : arrêt des ovaires, chute des oestrogènes, ostéoporose.</p>
<p>✅ Grossesse extra-utérine : retard, douleur d'un côté, saignements noirs, test positif, pas de grossesse dans l'utérus. Rupture égale hémorragie interne, urgence chirurgicale.</p>
<p>✅ Frottis et vaccin contre le papillomavirus préviennent le cancer du col. Mammographie dépiste le cancer du sein.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> La fécondation se fait normalement dans : A) L'utérus B) La trompe C) L'ovaire. Réponse : B</p>
<p><b>Q2 :</b> L'ovulation est déclenchée par le pic de : A) FSH B) LH C) Progestérone. Réponse : B</p>
<p><b>Q3 :</b> L'hormone du test de grossesse est : A) La testostérone B) La bêta-hCG C) L'insuline. Réponse : B</p>
<p><b>Q4 :</b> Les testicules sont dans le scrotum car : A) Il y fait plus froid B) Il y fait plus chaud C) Pour uriner. Réponse : A</p>
<p><b>Q5 :</b> Les règles sont dues à : A) Une montée des hormones B) Une chute des oestrogènes et de la progestérone C) L'ovulation. Réponse : B</p>
</div>
  {/* ============ ANATOMIE MODULE 12 : SANG ET IMMUNITE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🛡️ ANATOMIE - MODULE 12 : LE SANG ET LE SYSTEME IMMUNITAIRE</h1>
<p style={{ textAlign: "center" }}>Module : Anatomie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire la composition du sang : plasma, globules rouges, globules blancs, plaquettes</p>
<p>2. Expliquer les groupes sanguins ABO et Rhésus, et les règles de transfusion</p>
<p>3. Différencier immunité innée et immunité acquise, anticorps et lymphocytes</p>
<p>4. Décrire les organes lymphoïdes : moelle, thymus, rate, ganglions, amygdales</p>
<p>5. Expliquer la coagulation et l'hémostase</p>
<p>6. Répondre à un cas clinique d'anémie et d'allergie grave</p>

<h2>📖 INTRODUCTION</h2>
<p>Le sang est un tissu liquide qui circule partout, environ 5 litres chez l'adulte. Il transporte l'oxygène, les nutriments, les hormones, la chaleur, et il ramasse les déchets. Mais il est aussi une armée en patrouille : des milliards de cellules de défense qui cherchent les microbes, les cellules cancéreuses, les corps étrangers, et les détruisent.</p>
<p>À côté des vaisseaux sanguins, il y a un deuxième réseau, le système lymphatique, qui récupère le liquide en trop dans les tissus et le filtre dans les ganglions, où les défenses sont concentrées. Quand on a une infection à la gorge, les ganglions du cou gonflent, c'est l'armée qui se mobilise. Dans ce cours, on va découvrir le sang et ses soldats.</p>

<h2>1. LA COMPOSITION DU SANG</h2>
<p>Si on centrifuge du sang dans un tube, il se sépare en 2 parties. En haut, un liquide jaune clair, le <b>plasma</b>, environ 55 pour cent. En bas, les cellules, environ 45 pour cent, surtout les globules rouges. Ce pourcentage de globules rouges s'appelle l'hématocrite.</p>
<p><b>Le Plasma :</b> C'est de l'eau à 90 pour cent, avec des protéines, surtout l'albumine, qui maintient l'eau dans les vaisseaux, les facteurs de coagulation, les anticorps, plus le glucose, les sels, les hormones, les déchets comme l'urée. Le sérum, c'est le plasma sans les facteurs de coagulation.</p>
<p><b>Les Globules Rouges, ou Hématies :</b> Ce sont les plus nombreux, environ 5 millions par millimètre cube. Ce sont des disques biconcaves, sans noyau, souples, qui se plient pour passer dans les capillaires plus fins qu'eux. Ils contiennent l'<b>hémoglobine</b>, la protéine rouge avec du fer, qui transporte l'oxygène des poumons vers les tissus, et ramène une partie du dioxyde de carbone. Ils sont fabriqués dans la moelle osseuse rouge, sous l'action de l'EPO du rein, ils vivent environ 120 jours, puis ils sont détruits dans la rate, et le fer est recyclé.</p>
<p>Quand on manque de globules rouges ou d'hémoglobine, c'est l'<b>anémie</b> : fatigue, pâleur, essoufflement à l'effort, coeur qui bat vite, vertiges. Causes : manque de fer, le plus fréquent, saignement, manque de vitamine B12 ou de folates, destruction excessive, moelle qui ne fabrique plus.</p>
<p><b>Les Globules Blancs, ou Leucocytes :</b> Ce sont les cellules de défense, environ 4 000 à 10 000 par millimètre cube, beaucoup moins nombreux que les rouges, mais avec un noyau, et capables de sortir des vaisseaux pour aller dans les tissus infectés. Il y en a plusieurs types, on les verra avec l'immunité.</p>
<p>Quand il y a une infection bactérienne, les globules blancs augmentent, c'est l'hyperleucocytose. Dans les leucémies, cancers du sang, la moelle fabrique des globules blancs anormaux en grande quantité, qui ne défendent pas et qui étouffent les autres cellules, donc anémie, infections, saignements.</p>
<p><b>Les Plaquettes, ou Thrombocytes :</b> Ce sont de petits fragments de cellules, sans noyau, environ 150 000 à 400 000 par millimètre cube, fabriqués dans la moelle. Leur rôle : boucher les brèches dans les vaisseaux et déclencher la coagulation. Quand on en manque, on saigne facilement, bleus, saignements des gencives, petites taches rouges sur la peau, le purpura.</p>

<h2>2. LES GROUPES SANGUINS ET LA TRANSFUSION</h2>
<p>À la surface des globules rouges, il y a des marqueurs, des antigènes. Le système le plus important est le système <b>ABO</b>. Groupe A : antigène A. Groupe B : antigène B. Groupe AB : antigènes A et B. Groupe O : aucun des deux.</p>
<p>Dans le plasma, on a des anticorps contre les antigènes qu'on n'a pas. Groupe A a des anticorps anti-B. Groupe B a des anti-A. Groupe AB n'a aucun anticorps, il peut recevoir de tout le monde, c'est le receveur universel pour les globules rouges. Groupe O a anti-A et anti-B, il ne peut recevoir que du O, mais il peut donner à tout le monde, c'est le donneur universel.</p>
<p>Si on transfuse un sang incompatible, les anticorps attaquent les globules rouges transfusés, ils éclatent, c'est l'hémolyse, avec fièvre, frissons, chute de tension, insuffisance rénale, mort possible. C'est pour ça qu'on vérifie toujours le groupe avant une transfusion, et qu'on fait un dernier contrôle au lit du patient.</p>
<p>Le deuxième système est le <b>Rhésus</b>, surtout l'antigène D. Rhésus positif : on a l'antigène D, environ 85 pour cent des gens. Rhésus négatif : on ne l'a pas. Un Rhésus négatif ne doit pas recevoir de Rhésus positif, sinon il fabriquera des anticorps anti-D, dangereux pour une transfusion suivante, et chez la femme enceinte, dangereux pour le bébé suivant s'il est Rhésus positif, les anticorps de la mère traversent le placenta et détruisent les globules rouges du bébé. On prévient cela par une injection d'anticorps anti-D chez la mère Rhésus négatif après l'accouchement ou pendant la grossesse.</p>

<h2>3. L'HÉMOSTASE ET LA COAGULATION</h2>
<p>Quand un vaisseau est coupé, il faut arrêter le saignement vite, sans boucher tout le système. C'est l'hémostase, en 3 temps.</p>
<p>D'abord, le vaisseau se resserre, vasoconstriction, pour diminuer le débit. Ensuite, les plaquettes adhèrent à la brèche, s'activent, s'agrègent entre elles, et forment un bouchon plaquettaire, le clou hémostatique, en quelques minutes. Enfin, la <b>coagulation</b> : une cascade de facteurs de coagulation, fabriqués surtout par le foie, avec l'aide de la vitamine K, transforme une protéine soluble du plasma, le fibrinogène, en filaments insolubles, la fibrine, qui forme un filet solide autour du bouchon, c'est le caillot. Plus tard, quand le vaisseau est réparé, le caillot est dissous, c'est la fibrinolyse.</p>
<p>Dans l'hémophilie, maladie génétique qui touche surtout les garçons, un facteur de coagulation manque, le caillot ne se forme pas bien, on saigne longtemps, dans les articulations, les muscles, après un petit choc. Traitement : apporter le facteur manquant.</p>
<p>À l'inverse, si un caillot se forme dans un vaisseau sans brèche, c'est une thrombose. Dans une veine de la jambe, phlébite, qui peut partir aux poumons, embolie pulmonaire. Dans une artère coronaire, infarctus. Dans une artère cérébrale, AVC. Les médicaments anticoagulants et antiplaquettaires, comme l'aspirine, diminuent ce risque, mais augmentent le risque de saignement.</p>

<h2>4. L'IMMUNITÉ INNÉE - LA PREMIÈRE LIGNE</h2>
<p>L'<b>immunité innée</b> est présente dès la naissance, elle réagit vite, en quelques minutes à quelques heures, de la même façon contre tous les microbes, sans mémoire.</p>
<p>D'abord, les <b>barrières</b> : la peau intacte, les muqueuses, le mucus, les cils, l'acidité de l'estomac, les larmes, la salive avec des enzymes antibactériennes. La plupart des microbes ne passent jamais cette barrière.</p>
<p>Si un microbe entre, par une plaie par exemple, l'<b>inflammation</b> se déclenche : rougeur, chaleur, gonflement, douleur, car les vaisseaux se dilatent et deviennent perméables, pour laisser passer les cellules de défense et les protéines du plasma sur place.</p>
<p>Les soldats de l'immunité innée sont surtout les <b>polynucléaires neutrophiles</b>, les plus nombreux des globules blancs, qui arrivent les premiers, avalent les bactéries, c'est la phagocytose, et les tuent, puis meurent eux-mêmes, formant le pus. Et les <b>macrophages</b>, grosses cellules qui avalent microbes et débris, et qui présentent des morceaux du microbe aux lymphocytes pour déclencher l'immunité acquise. Les cellules NK, tueuses naturelles, détruisent les cellules infectées par un virus et les cellules cancéreuses.</p>
<p>La fièvre fait partie de cette défense : la température monte, ce qui gêne beaucoup de microbes et accélère les défenses. Elle n'est pas une maladie en soi, c'est un signe.</p>

<h2>5. L'IMMUNITÉ ACQUISE - SPÉCIFIQUE ET AVEC MÉMOIRE</h2>
<p>L'<b>immunité acquise</b>, ou adaptative, met quelques jours à se mettre en place la première fois, mais elle est spécifique d'un microbe précis, et elle garde la mémoire pendant des années. C'est le principe du vaccin : on présente un microbe tué, affaibli, ou un morceau, sans danger, le système apprend et fabrique des cellules mémoire, et le jour où le vrai microbe arrive, la réponse est immédiate et très forte, on ne tombe pas malade, ou beaucoup moins.</p>
<p>Elle repose sur les <b>lymphocytes</b>. Les <b>lymphocytes B</b>, fabriqués et mûris dans la moelle osseuse, qui deviennent des plasmocytes et fabriquent des <b>anticorps</b>, ou immunoglobulines. Un anticorps est une protéine en forme de Y, spécifique d'un antigène, un morceau du microbe, comme une clé et une serrure. Il se fixe sur le microbe, le neutralise, l'empêche d'entrer dans les cellules, et le marque pour qu'il soit avalé par les phagocytes. C'est l'immunité humorale, dans les liquides.</p>
<p>Les <b>lymphocytes T</b>, fabriqués dans la moelle, mûris dans le thymus. Les T auxiliaires, CD4, sont les chefs d'orchestre, ils activent les B et les autres T. Les T cytotoxiques, CD8, tuent directement les cellules infectées par un virus et les cellules cancéreuses, en les reconnaissant. C'est l'immunité cellulaire.</p>
<p>Le virus du <b>VIH</b>, qui cause le SIDA, détruit les lymphocytes T CD4, les chefs. Sans chef, les défenses s'effondrent, et on meurt d'infections que le corps contrôle normalement, infections opportunistes, et de certains cancers. Les traitements antirétroviraux bloquent le virus et permettent aux CD4 de remonter.</p>
<p>Parfois, le système se trompe. Dans l'<b>allergie</b>, il réagit très fort contre quelque chose d'inoffensif : pollen, acariens, arachide, médicament. Les anticorps IgE déclenchent la libération d'histamine par les mastocytes : démangeaisons, éternuements, yeux qui pleurent, urticaire, et dans les cas graves, le choc anaphylactique, gonflement de la gorge, chute de tension, urgence, adrénaline.</p>
<p>Dans les <b>maladies auto-immunes</b>, le système attaque le corps lui-même : thyroïde dans Basedow et Hashimoto, articulations dans la polyarthrite rhumatoïde, cellules bêta du pancréas dans le diabète de type 1, myéline dans la sclérose en plaques. On les traite par des médicaments qui calment l'immunité, immunosuppresseurs, corticoïdes.</p>
<p>Dans le <b>rejet de greffe</b>, le système reconnaît l'organe greffé comme étranger et l'attaque. On doit donner des immunosuppresseurs à vie, en équilibre entre rejet et infections.</p>

<h2>6. LES ORGANES LYMPHOÏDES ET LA LYMPHE</h2>
<p>La <b>lymphe</b> est un liquide clair, formé à partir du liquide qui sort des capillaires dans les tissus. Une partie retourne directement dans les veines, le reste est récupéré par les <b>vaisseaux lymphatiques</b>, qui le ramènent vers le sang, près du coeur. En chemin, la lymphe traverse les <b>ganglions lymphatiques</b>, de petits filtres en forme de haricot, pleins de lymphocytes et de macrophages, qui retiennent et détruisent les microbes et les cellules cancéreuses. Quand une zone est infectée, les ganglions qui la drainent gonflent et deviennent douloureux : cou pour la gorge, aisselle pour le bras et le sein, aine pour la jambe. Un ganglion dur, indolore, qui grossit sans infection, doit faire chercher un cancer ou un lymphome.</p>
<p>Si les vaisseaux lymphatiques sont bouchés, par exemple après l'ablation des ganglions de l'aisselle pour un cancer du sein, le liquide s'accumule dans le bras, il gonfle, c'est le lymphoedème.</p>
<p>Les <b>organes lymphoïdes primaires</b>, où les lymphocytes naissent et mûrissent : la moelle osseuse rouge, pour tous les globules et les lymphocytes B, et le <b>thymus</b>, derrière le sternum, pour les lymphocytes T. Le thymus est gros chez l'enfant, il diminue chez l'adulte.</p>
<p>Les <b>organes lymphoïdes secondaires</b>, où les lymphocytes rencontrent les microbes : les ganglions, la <b>rate</b>, dans le haut de l'abdomen à gauche, qui filtre le sang, détruit les vieux globules rouges, et défend contre les bactéries du sang. Les amygdales, à l'entrée de la gorge, les végétations, l'appendice, et le tissu lymphoïde de l'intestin.</p>
<p>Si on enlève la rate, après un accident par exemple, on est plus sensible à certaines infections bactériennes graves, on doit se vacciner contre elles.</p>

<h2>7. EXAMENS DU SANG ET DE L'IMMUNITÉ</h2>
<p><b>La Numération Formule Sanguine, NFS :</b> Nombre de globules rouges, hémoglobine, hématocrite, globules blancs avec leur répartition, plaquettes. C'est l'examen de base, il oriente vers anémie, infection, leucémie, manque de plaquettes.</p>
<p><b>Le Groupe Sanguin et le Rhésus :</b> Avant transfusion, grossesse, chirurgie.</p>
<p><b>Le Bilan de Coagulation :</b> Temps de coagulation, TP, TCA, plaquettes, avant chirurgie, sous anticoagulants, en cas de saignement.</p>
<p><b>Les Marqueurs d'Inflammation :</b> CRP, qui monte vite dans les infections bactériennes et l'inflammation. Vitesse de sédimentation.</p>
<p><b>Le Bilan du Fer :</b> Ferritine, fer, pour l'anémie par manque de fer.</p>
<p><b>La Sérologie :</b> Recherche d'anticorps contre un microbe, pour savoir si on a été infecté ou vacciné, VIH, hépatites, rubéole.</p>
<p><b>Le Myélogramme et la Biopsie de Moelle :</b> On prélève de la moelle, souvent dans l'os du bassin, pour examiner la fabrication des cellules, dans les leucémies et les anémies inexpliquées.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Fatima, 24 ans, est fatiguée depuis des mois, pâle, essoufflée en montant les escaliers, le coeur qui bat vite, les ongles cassants, envie de manger de la glace. Ses règles sont très abondantes depuis toujours. Le bilan montre hémoglobine basse, globules rouges petits et pâles, ferritine très basse. Les globules blancs et les plaquettes sont normaux.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Quelle est la cause la plus probable chez elle, et pourquoi les globules sont-ils petits et pâles ?</p>
<p>Q3 : Quel est le traitement, et que faut-il aussi faire ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Anémie par manque de fer, anémie ferriprive.</b> Pourquoi ? Fatigue, pâleur, essoufflement, tachycardie, hémoglobine basse, ferritine, qui reflète les réserves de fer, très basse.</p>
<p><b>R2 : Les pertes de sang par les règles abondantes, mois après mois, ont vidé ses réserves de fer.</b> Sans fer, on ne peut pas fabriquer l'hémoglobine, donc les globules rouges fabriqués sont petits, microcytaires, et pâles, hypochromes, car ils contiennent peu d'hémoglobine. Autres causes à chercher selon le contexte : saignement digestif, alimentation pauvre en fer, grossesse, dons de sang répétés.</p>
<p><b>R3 : Apporter du fer, par la bouche, pendant plusieurs mois, pour corriger l'anémie et refaire les réserves, avec une alimentation riche en fer, viande rouge, légumineuses, et vitamine C qui aide l'absorption.</b> Le fer peut constiper et noircir les selles, c'est normal. Et surtout, traiter la cause : bilan gynécologique pour les règles abondantes, chercher un fibrome, un trouble de la coagulation, adapter la contraception. Si l'anémie est très grave ou mal tolérée, transfusion de globules rouges, en respectant le groupe sanguin. Contrôler l'hémoglobine et la ferritine après quelques semaines pour vérifier que ça remonte.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Sang : plasma 55 pour cent, cellules 45 pour cent. Globules rouges transportent l'oxygène par l'hémoglobine, vivent 120 jours. Globules blancs défendent. Plaquettes bouchent et coagulent.</p>
<p>✅ Groupe O donneur universel, AB receveur universel pour les globules rouges. Rhésus négatif ne doit pas recevoir de positif. Vérifier toujours avant transfusion.</p>
<p>✅ Immunité innée : rapide, non spécifique, barrières, inflammation, neutrophiles et macrophages qui phagocytent. Immunité acquise : lente la première fois, spécifique, mémoire, lymphocytes B anticorps, lymphocytes T tueurs et chefs.</p>
<p>✅ Vaccin : apprendre sans danger, cellules mémoire, réponse immédiate ensuite. VIH détruit les T CD4 chefs. Allergie : IgE, histamine, choc anaphylactique égale adrénaline.</p>
<p>✅ Ganglions : filtres de la lymphe, gonflent quand ils combattent. Rate : filtre du sang, détruit les vieux globules rouges. Moelle : fabrication. Thymus : maturation des T.</p>
<p>✅ Anémie par manque de fer : fatigue, pâleur, globules petits et pâles, ferritine basse. Chercher la cause du saignement.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> La protéine qui transporte l'oxygène est : A) L'albumine B) L'hémoglobine C) La fibrine. Réponse : B</p>
<p><b>Q2 :</b> Le donneur universel pour les globules rouges est : A) AB B) A C) O. Réponse : C</p>
<p><b>Q3 :</b> Les anticorps sont fabriqués par : A) Les lymphocytes B B) Les globules rouges C) Les plaquettes. Réponse : A</p>
<p><b>Q4 :</b> Le VIH détruit surtout : A) Les plaquettes B) Les lymphocytes T CD4 C) Les neutrophiles. Réponse : B</p>
<p><b>Q5 :</b> Les vieux globules rouges sont détruits surtout dans : A) Le foie B) La rate C) Le rein. Réponse : B</p>
</div>
  {/* ============ ANATOMIE MODULE 13 : PEAU ET ORGANES DES SENS ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>👁️ ANATOMIE - MODULE 13 : LA PEAU ET LES ORGANES DES SENS</h1>
<p style={{ textAlign: "center" }}>Module : Anatomie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire les 3 couches de la peau et ses fonctions</p>
<p>2. Expliquer l'oeil : cornée, cristallin, rétine, et les défauts de vision</p>
<p>3. Expliquer l'oreille : externe, moyenne, interne, audition et équilibre</p>
<p>4. Expliquer le goût, l'odorat et le toucher</p>
<p>5. Différencier brûlure, plaie, infection cutanée et cancer de la peau</p>
<p>6. Répondre à un cas clinique de brûlure et de glaucome</p>

<h2>📖 INTRODUCTION</h2>
<p>La peau est le plus grand organe du corps, environ 2 mètres carrés, 4 kilos. Elle nous sépare du monde extérieur et nous en protège, mais elle est aussi un organe des sens : toucher, température, douleur. Avec les yeux, les oreilles, le nez et la langue, elle nous informe en permanence sur ce qui nous entoure, pour réagir, apprendre, communiquer, éviter les dangers.</p>
<p>Chaque sens a des récepteurs spécialisés qui transforment une énergie, lumière, son, molécule chimique, pression, en signal électrique que le cerveau interprète. Quand un sens est perdu, vision, audition, la vie change profondément. Dans ce cours, on va visiter la peau et les 5 sens.</p>

<h2>1. LA PEAU - STRUCTURE</h2>
<p>La peau a 3 couches, de l'extérieur vers l'intérieur.</p>
<p><b>L'Épiderme :</b> La couche superficielle, fine, sans vaisseaux. Sa surface est faite de cellules mortes remplies de kératine, une protéine dure, qui se détachent en permanence, on perd des millions de cellules par jour, c'est la poussière de la maison. En dessous, les cellules se multiplient et remontent pour renouveler la surface en environ un mois. Dans l'épiderme, il y a aussi les mélanocytes, qui fabriquent la mélanine, le pigment qui colore la peau et la protège des ultraviolets du soleil. Plus on a de mélanine, plus la peau est foncée et protégée des coups de soleil, mais personne n'est totalement protégé des cancers de la peau.</p>
<p><b>Le Derme :</b> La couche du milieu, épaisse, solide, élastique, grâce au collagène et à l'élastine. Il contient les vaisseaux sanguins, les nerfs et les récepteurs du toucher, les glandes sudoripares qui fabriquent la sueur, les glandes sébacées qui fabriquent le sébum, une graisse qui lubrifie la peau et les cheveux, et les racines des poils.</p>
<p><b>L'Hypoderme :</b> La couche profonde, surtout de la graisse. Elle isole du froid, amortit les chocs, stocke l'énergie, et laisse la peau glisser sur les muscles en dessous.</p>
<p>Les annexes de la peau : les <b>poils et cheveux</b>, faits de kératine, qui protègent, isolent, et dont le petit muscle peut se contracter, chair de poule, quand on a froid ou peur. Les <b>ongles</b>, plaques de kératine dure au bout des doigts, qui protègent et aident à saisir les petits objets. Leur couleur rose vient des vaisseaux en dessous, ils deviennent bleus quand on manque d'oxygène, pâles quand on est anémique, jaunes dans certaines maladies.</p>

<h2>2. LES FONCTIONS DE LA PEAU</h2>
<p><b>Protection :</b> Barrière contre les microbes, les produits chimiques, les chocs, les ultraviolets. La peau intacte est notre première défense immunitaire. Toute plaie est une porte d'entrée pour les infections.</p>
<p><b>Régulation de la température :</b> Quand on a chaud, les vaisseaux de la peau se dilatent, on devient rouge, la chaleur s'évacue, et on transpire, l'évaporation de la sueur refroidit. Quand on a froid, les vaisseaux se resserrent, on devient pâle, on garde la chaleur pour les organes vitaux, et on frissonne, les muscles produisent de la chaleur.</p>
<p><b>Sensation :</b> Récepteurs du toucher fin, de la pression, des vibrations, de la température, chaud et froid, et de la douleur. Ils sont très nombreux au bout des doigts, aux lèvres, à la langue, moins nombreux dans le dos. C'est pour ça qu'on lit le braille avec les doigts.</p>
<p><b>Synthèse de vitamine D :</b> Sous l'action des ultraviolets du soleil, la peau fabrique la vitamine D, nécessaire pour absorber le calcium et avoir des os solides. Un peu de soleil est utile, trop de soleil brûle et provoque des cancers.</p>
<p><b>Excrétion et absorption :</b> La sueur élimine de l'eau, des sels, un peu de déchets. La peau peut aussi absorber certaines substances, c'est pour ça qu'il existe des patchs de médicaments, nicotine, hormones, et qu'il faut faire attention aux produits toxiques sur la peau.</p>

<h2>3. L'OEIL ET LA VISION</h2>
<p>L'oeil est une sphère d'environ 2 centimètres et demi, dans l'orbite osseuse, protégée par les paupières, les cils, les sourcils, et lubrifiée par les larmes, fabriquées par les glandes lacrymales, qui nettoient, nourrissent et défendent la surface, puis s'écoulent par le canal lacrymal dans le nez, c'est pour ça que le nez coule quand on pleure.</p>
<p>La lumière entre par devant. La <b>cornée</b>, transparente, bombée, est la première lentille, elle fait la plus grande partie de la focalisation. Elle n'a pas de vaisseaux, elle est nourrie par les larmes et l'air, c'est pour ça qu'on peut la greffer facilement. Derrière, l'<b>iris</b>, la partie colorée, règle la taille de la pupille, le trou noir au centre : petite en pleine lumière pour ne pas être ébloui, grande dans le noir pour capter le maximum de lumière.</p>
<p>Derrière la pupille, le <b>cristallin</b>, une lentille transparente et élastique, qui change de forme pour faire la mise au point : bombé pour voir de près, aplati pour voir de loin, c'est l'accommodation. Avec l'âge, il perd son élasticité, on voit mal de près, c'est la presbytie, vers 45 ans, on éloigne le journal. Avec l'âge aussi, il peut devenir opaque, c'est la cataracte, vision floue, voilée, comme à travers un brouillard, on le remplace par un cristallin artificiel lors d'une opération.</p>
<p>La lumière traverse ensuite le corps vitré, un gel transparent qui remplit l'oeil, et arrive sur la <b>rétine</b>, au fond, la couche de cellules sensibles à la lumière. Les <b>bâtonnets</b>, très sensibles, pour la vision dans la pénombre, en noir et blanc. Les <b>cônes</b>, concentrés au centre, dans la macula, pour la vision précise et les couleurs, rouge, vert, bleu. Quand les cônes d'une couleur manquent, c'est le daltonisme, surtout rouge-vert, plus fréquent chez les garçons.</p>
<p>Les cellules de la rétine transforment la lumière en signaux électriques, qui partent par le nerf optique vers le lobe occipital du cerveau, où l'image est interprétée. L'image sur la rétine est inversée, le cerveau la remet à l'endroit.</p>
<p>Les défauts de focalisation : <b>myopie</b>, oeil trop long, image nette de près, floue de loin, lunettes divergentes. <b>Hypermétropie</b>, oeil trop court, effort pour voir de près, fatigue, maux de tête. <b>Astigmatisme</b>, cornée pas parfaitement ronde, image déformée. On corrige par lunettes, lentilles, ou chirurgie au laser.</p>
<p>Le <b>glaucome</b> : la pression à l'intérieur de l'oeil augmente, car le liquide, l'humeur aqueuse, s'écoule mal, et elle écrase lentement le nerf optique. Au début, aucun symptôme, puis le champ visuel se rétrécit par les côtés, jusqu'à la cécité irréversible si on ne traite pas. Dépistage par mesure de la pression oculaire après 40 ans, traitement par collyres qui baissent la pression.</p>
<p>Le décollement de rétine : la rétine se décolle de la paroi, éclairs lumineux, mouches volantes soudaines, voile noir qui avance, urgence, laser ou chirurgie, sinon cécité.</p>

<h2>4. L'OREILLE - AUDITION ET ÉQUILIBRE</h2>
<p>L'oreille a 3 parties.</p>
<p><b>L'Oreille Externe :</b> Le pavillon, qui capte les sons comme un entonnoir, et le conduit auditif externe, qui les conduit jusqu'au tympan. Il contient du cérumen, la cire, qui protège, piège les poussières, et s'évacue tout seul. Il ne faut pas enfoncer de coton-tige, on tasse le cérumen et on peut blesser le tympan.</p>
<p><b>L'Oreille Moyenne :</b> Une petite cavité derrière le tympan, remplie d'air, reliée au pharynx par la trompe d'Eustache, qui équilibre la pression de chaque côté du tympan, c'est pour ça que les oreilles se bouchent en avion ou en montagne, et qu'avaler ou bâiller les débouche. Dans cette cavité, 3 osselets, les plus petits os du corps : marteau, enclume, étrier, qui transmettent et amplifient les vibrations du tympan vers l'oreille interne.</p>
<p>Chez l'enfant, la trompe d'Eustache est courte et horizontale, les microbes du nez et de la gorge remontent facilement, c'est l'otite moyenne, très fréquente, douleur d'oreille, fièvre, tympan rouge et bombé.</p>
<p><b>L'Oreille Interne :</b> Dans l'os, elle contient 2 organes. La <b>cochlée</b>, en forme d'escargot, remplie de liquide, avec des cellules ciliées qui transforment les vibrations en signaux électriques, selon la fréquence du son, grave ou aigu. Le signal part par le nerf auditif vers le lobe temporal du cerveau. Les bruits très forts ou prolongés détruisent les cellules ciliées, qui ne repoussent pas, c'est la surdité de perception, irréversible, d'où l'importance de protéger ses oreilles, concerts, écouteurs trop forts.</p>
<p>Et le <b>vestibule et les canaux semi-circulaires</b>, pour l'équilibre. Ils détectent les mouvements de la tête, la rotation, l'accélération, la position par rapport à la gravité, grâce à du liquide et des petits cristaux. Ils envoient l'information au cervelet et aux yeux, pour stabiliser le regard quand on bouge la tête. Quand ils fonctionnent mal, vertiges, nausées, perte d'équilibre, comme dans le mal des transports, où les informations des yeux et de l'oreille interne ne concordent pas.</p>
<p>On distingue les surdités de transmission, le son n'arrive pas bien à l'oreille interne, bouchon de cérumen, otite, osselets bloqués, souvent traitables, et les surdités de perception, l'oreille interne ou le nerf sont atteints, vieillissement, bruit, certains médicaments, on aide par des appareils auditifs, ou un implant cochléaire.</p>

<h2>5. LE GOÛT, L'ODORAT ET LE TOUCHER</h2>
<p><b>Le Goût :</b> Sur la langue, les papilles gustatives contiennent des récepteurs pour 5 goûts de base : sucré, salé, acide, amer, et umami, le goût savoureux du glutamate, de la viande, du fromage. Le sucré signale l'énergie, l'amer signale souvent un poison, l'acide un fruit pas mûr ou avarié, le salé les sels nécessaires. Mais la plus grande partie de ce qu'on appelle le goût vient en fait de l'odorat, par l'arrière du nez quand on mâche. Quand on a le nez bouché, la nourriture n'a plus de goût.</p>
<p><b>L'Odorat :</b> En haut des fosses nasales, la muqueuse olfactive contient des millions de récepteurs, qui détectent des milliers de molécules odorantes différentes. Le signal va directement au cerveau, dans des zones liées à la mémoire et aux émotions, c'est pour ça qu'une odeur peut faire revenir un souvenir d'enfance très fort. L'odorat nous avertit aussi des dangers : fumée, gaz, nourriture avariée. Sa perte, anosmie, peut arriver après un rhume, un traumatisme crânien, ou dans certaines maladies neurologiques débutantes.</p>
<p><b>Le Toucher :</b> On l'a vu avec la peau, récepteurs de pression, vibration, température, douleur, position des articulations et des muscles, la proprioception, qui nous dit où sont nos membres sans les regarder. La douleur est un signal d'alarme essentiel : sans elle, on se blesserait sans s'en rendre compte, comme dans certaines maladies rares ou dans le diabète avancé où les nerfs des pieds sont abîmés, on peut avoir une plaie grave sans la sentir.</p>

<h2>6. SIGNES CLINIQUES - PEAU ET SENS MALADES</h2>
<p><b>Les Brûlures :</b> Par chaleur, électricité, produits chimiques, soleil. Premier degré : rougeur, douleur, coup de soleil. Deuxième degré : cloques, douleur très forte, car les nerfs sont à vif. Troisième degré : peau blanche, brune ou noire, cartonnée, pas de douleur dans la zone car les nerfs sont détruits, c'est grave, greffe souvent nécessaire. La gravité dépend aussi de la surface : on estime avec la règle des 9, tête 9 pour cent, chaque bras 9, chaque jambe 18, tronc 36. Les grandes brûlures perdent beaucoup d'eau, s'infectent, urgence.</p>
<p><b>Les Infections Cutanées :</b> Impétigo, croûtes jaunes chez l'enfant, très contagieux. Furoncle, infection d'un follicule pileux, abcès douloureux avec pus. Érysipèle, infection bactérienne qui s'étend, plaque rouge, chaude, douloureuse, fièvre, souvent à la jambe, antibiotiques. Mycoses, champignons, entre les orteils, pied d'athlète, démangeaisons, desquamation. Herpès, petites vésicules douloureuses regroupées, bouton de fièvre, qui récidive car le virus reste dans les nerfs.</p>
<p><b>L'Eczéma et le Psoriasis :</b> Maladies inflammatoires chroniques de la peau. Eczéma : démangeaisons, rougeurs, sécheresse, souvent allergique, chez l'enfant dans les plis. Psoriasis : plaques rouges avec des squames blanches épaisses, coudes, genoux, cuir chevelu, ongles, maladie auto-immune, non contagieuse.</p>
<p><b>Les Cancers de la Peau :</b> Le mélanome, le plus grave, qui vient des mélanocytes, souvent un grain de beauté qui change : asymétrique, bords irréguliers, couleur inhomogène, diamètre qui augmente, évolution. Règle ABCDE. Il peut métastaser vite, mais guérit très bien s'il est enlevé tôt. Les carcinomes, plus fréquents, liés au soleil, évolution plus lente. Prévention : ne pas s'exposer excessivement, crème solaire, chapeau, surveiller ses grains de beauté.</p>
<p><b>La Conjonctivite :</b> Inflammation de la conjonctive, la membrane transparente sur le blanc de l'oeil. Oeil rouge, qui gratte, qui pleure, sécrétions. Virale, bactérienne, allergique. Très contagieuse dans les formes infectieuses, se laver les mains.</p>

<h2>7. EXAMENS DE LA PEAU ET DES SENS</h2>
<p><b>L'Examen de la Peau :</b> Inspection à la lumière, palpation, dermatoscope pour les grains de beauté, biopsie si doute de cancer.</p>
<p><b>L'Examen de la Vision :</b> Acuité visuelle avec des lettres de plus en plus petites, champ visuel, mesure de la pression oculaire, fond d'oeil avec un appareil pour voir la rétine, les vaisseaux, le nerf optique, important dans le diabète et l'hypertension.</p>
<p><b>L'Audiométrie :</b> On fait écouter des sons de fréquences et d'intensités différentes, on mesure le seuil d'audition. Examen du tympan à l'otoscope.</p>
<p><b>Les Tests d'Allergie Cutanés :</b> Petites piqûres avec des allergènes, on regarde la réaction, pour l'eczéma, l'asthme, le rhume des foins.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Karim, 8 ans, renverse une casserole d'eau bouillante sur son avant-bras et sa main droits. La peau est rouge, très douloureuse, avec de grosses cloques remplies de liquide clair. Il pleure, il peut bouger les doigts. Sa mère a mis de la glace directement dessus.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le degré de la brûlure, et pourquoi est-elle très douloureuse ?</p>
<p>Q2 : Quels sont les premiers gestes corrects, et l'erreur à éviter ?</p>
<p>Q3 : Quels sont les risques et la surveillance ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Brûlure du deuxième degré.</b> Pourquoi ? Rougeur, cloques, phlyctènes, douleur très forte. L'épiderme et une partie du derme sont atteints, mais les terminaisons nerveuses du derme sont intactes et à vif, donc très sensibles. Dans le troisième degré, au contraire, il n'y aurait pas de douleur dans la zone détruite.</p>
<p><b>R2 : Refroidir immédiatement sous l'eau tiède, pas froide glacée, pendant au moins 15 minutes, enlever les bagues et bracelets avant que ça gonfle, ne pas percer les cloques, couvrir avec un linge propre ou un pansement stérile, ne pas mettre de beurre, de dentifrice, ou de produits maison, donner un anti-douleur, et consulter.</b> L'erreur est la glace directe, qui peut aggraver la brûlure par le froid et abîmer encore plus la peau. L'eau tiède refroidit en douceur et diminue la douleur et la profondeur.</p>
<p><b>R3 : Risque d'infection, car la barrière cutanée est rompue, risque de déshydratation si la surface est grande, risque de cicatrice et de raideur, surtout à la main et aux articulations.</b> Surveillance : fièvre, rougeur qui s'étend, pus, douleur qui augmente après quelques jours, signes d'infection. Pansements adaptés, vaccination antitétanique à jour, kinésithérapie si la main est touchée pour garder la mobilité. Brûlure de la main chez un enfant, avis spécialisé.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Peau : épiderme renouvelé, mélanine, derme vaisseaux nerfs glandes, hypoderme graisse. Fonctions : protection, température, sensation, vitamine D.</p>
<p>✅ Oeil : cornée et cristallin focalisent, iris règle la pupille, rétine bâtonnets nuit, cônes couleurs et précision, nerf optique vers lobe occipital. Myopie loin flou, presbytie près flou après 45 ans, cataracte cristallin opaque, glaucome pression qui détruit le nerf optique en silence.</p>
<p>✅ Oreille : externe pavillon et conduit, moyenne tympan et 3 osselets, trompe d'Eustache, interne cochlée audition, vestibule équilibre. Bruit fort détruit les cellules ciliées définitivement.</p>
<p>✅ Goût 5 saveurs, mais surtout odorat. Odorat lié à mémoire et émotions. Douleur signal d'alarme essentiel.</p>
<p>✅ Brûlure deuxième degré : cloques, très douloureuse. Eau tiède 15 minutes, pas de glace, pas de beurre, ne pas percer les cloques.</p>
<p>✅ Grain de beauté qui change, règle ABCDE : consulter vite, mélanome guérit tôt, tue tard. Soleil avec modération, protection.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> La couche superficielle de la peau est : A) Le derme B) L'épiderme C) L'hypoderme. Réponse : B</p>
<p><b>Q2 :</b> Les cellules de la vision des couleurs sont : A) Les bâtonnets B) Les cônes C) Les mélanocytes. Réponse : B</p>
<p><b>Q3 :</b> Le plus petit os du corps est dans : A) La main B) L'oreille moyenne C) Le pied. Réponse : B</p>
<p><b>Q4 :</b> Une brûlure avec cloques et douleur très forte est du : A) Premier degré B) Deuxième degré C) Troisième degré. Réponse : B</p>
<p><b>Q5 :</b> Le glaucome est dû à : A) Un cristallin opaque B) Une pression oculaire trop élevée C) Une infection. Réponse : B</p>
</div>
  {/* ============ ANATOMIE MODULE 14 : ANATOMIE REGIONALE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🗺️ ANATOMIE - MODULE 14 : ANATOMIE REGIONALE ET IMAGERIE</h1>
<p style={{ textAlign: "center" }}>Module : Anatomie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Utiliser le vocabulaire anatomique : supérieur, inférieur, antérieur, postérieur, médial, latéral, proximal, distal</p>
<p>2. Décrire les cavités du corps et ce qu'elles contiennent</p>
<p>3. Décrire par région : tête et cou, thorax, abdomen, bassin, membres</p>
<p>4. Localiser les organes à l'examen clinique : palpation, percussion, auscultation</p>
<p>5. Différencier radiographie, échographie, scanner et IRM, et savoir ce que chacun montre</p>
<p>6. Répondre à un cas clinique de douleur abdominale localisée</p>

<h2>📖 INTRODUCTION</h2>
<p>Jusqu'ici, nous avons étudié le corps système par système : os, muscles, nerfs, coeur, poumons, digestion, reins, hormones. Mais un patient ne vient jamais en disant j'ai mal à mon système. Il dit j'ai mal ici, en montrant un endroit. Le médecin doit savoir, à cet endroit précis, quelles structures se trouvent, de la peau jusqu'à la profondeur, pour penser aux causes possibles.</p>
<p>C'est l'anatomie régionale, ou topographique. C'est aussi celle de l'imagerie : sur un scanner, on coupe le corps en tranches, et il faut reconnaître chaque organe à sa place. Dans ce dernier module d'anatomie, on va faire le tour du corps région par région, et apprendre à le regarder de l'extérieur et en images.</p>

<h2>1. LE VOCABULAIRE ANATOMIQUE</h2>
<p>Pour décrire sans ambiguïté, on imagine toujours le corps en <b>position anatomique</b> : debout, face à nous, bras le long du corps, paumes vers l'avant. Tous les termes se réfèrent à cette position, même si le patient est allongé.</p>
<p><b>Supérieur et inférieur :</b> Vers la tête et vers les pieds. Le coeur est supérieur au foie. <b>Antérieur et postérieur :</b> Vers l'avant et vers l'arrière. Le sternum est antérieur au coeur, la colonne est postérieure. <b>Médial et latéral :</b> Vers la ligne médiane et vers l'extérieur. Le nez est médial par rapport aux yeux, les oreilles sont latérales. <b>Proximal et distal :</b> Pour les membres, proche de la racine et loin de la racine. L'épaule est proximale, la main est distale. <b>Superficiel et profond :</b> Près de la peau et loin de la peau. <b>Homolatéral et controlatéral :</b> Du même côté et du côté opposé.</p>
<p>Les <b>plans de coupe</b> : le plan sagittal coupe en gauche et droite, le plan frontal ou coronal coupe en avant et arrière, le plan transversal ou axial coupe en haut et bas, c'est celui du scanner, on regarde le patient par les pieds, donc la droite du patient est à gauche sur l'image, attention.</p>

<h2>2. LES CAVITÉS DU CORPS</h2>
<p><b>La cavité crânienne :</b> Dans le crâne, l'encéphale, les méninges, le liquide céphalo-rachidien.</p>
<p><b>Le canal vertébral :</b> Dans la colonne, la moelle épinière et les racines nerveuses.</p>
<p><b>La cavité thoracique :</b> Dans le thorax, séparée de l'abdomen par le diaphragme. Au centre, le médiastin, avec le coeur, les gros vaisseaux, la trachée, l'oesophage, le thymus. Sur les côtés, les poumons dans leurs plèvres.</p>
<p><b>La cavité abdominale :</b> Sous le diaphragme, le foie, la vésicule, l'estomac, la rate, le pancréas, l'intestin grêle, le gros intestin. Les reins sont derrière, en rétropéritonéal, contre la paroi du dos, avec les uretères, l'aorte et la veine cave.</p>
<p><b>La cavité pelvienne :</b> Dans le bassin, en continuité avec l'abdomen, la vessie, le rectum, et chez la femme l'utérus et les ovaires, chez l'homme la prostate.</p>

<h2>3. TÊTE ET COU</h2>
<p>La tête contient le crâne, qui protège le cerveau, le visage, avec les yeux, le nez, la bouche, les oreilles, les glandes salivaires. Les os du visage protègent les organes des sens et forment les voies aériennes et digestives supérieures. Les sinus, des cavités pleines d'air dans les os autour du nez, allègent le crâne et résonnent pour la voix, quand ils s'infectent, c'est la sinusite, douleur du visage, nez bouché.</p>
<p>Le cou est un passage étroit et vital entre la tête et le thorax : trachée devant, oesophage derrière elle, artères carotides et veines jugulaires sur les côtés, que l'on sent battre et que l'on comprime en cas d'hémorragie, nerfs, colonne cervicale derrière, thyroïde devant la trachée, ganglions lymphatiques. Une plaie profonde du cou peut toucher un vaisseau ou la trachée et tuer vite.</p>
<p>À l'examen, on palpe la thyroïde quand le patient avale, les ganglions, le pouls carotidien, on regarde la bouche, les amygdales, les yeux, les oreilles.</p>

<h2>4. LE THORAX</h2>
<p>Le thorax est une cage osseuse, côtes, sternum devant, vertèbres derrière, qui protège le coeur et les poumons, et qui bouge pour respirer. Entre les côtes, les muscles intercostaux, et sous chaque côte, un vaisseau et un nerf, c'est pour ça qu'on pique au-dessus de la côte du dessous pour drainer un épanchement pleural, pour ne pas les blesser.</p>
<p>Pour localiser, on utilise les côtes et les espaces intercostaux, et des lignes verticales : ligne médio-claviculaire, ligne axillaire. Le coeur se palpe et s'ausculte surtout entre le 3ème et le 5ème espace intercostal gauche. La pointe du coeur est normalement au 5ème espace, sur la ligne médio-claviculaire. Si elle est déplacée vers l'extérieur, le coeur est gros.</p>
<p>Les poumons descendent plus bas derrière que devant. En arrière, on ausculte jusqu'en bas des omoplates. Un épanchement pleural se collecte d'abord en bas, en arrière, on y entend plus rien et la percussion est mate, comme taper sur de l'eau, alors qu'un poumon normal plein d'air résonne.</p>
<p>Le médiastin, au centre, peut être le siège de tumeurs, d'infections, d'un élargissement de l'aorte. Une douleur thoracique doit toujours faire penser aux causes graves : coeur, infarctus, poumon, embolie pulmonaire et pneumothorax, aorte, dissection, où la paroi de l'aorte se déchire, douleur brutale dans le dos, urgence.</p>

<h2>5. L'ABDOMEN - LES 9 RÉGIONS</h2>
<p>Pour localiser une douleur abdominale, on divise l'abdomen en 9 régions, par 2 lignes verticales et 2 lignes horizontales, ou plus simplement en 4 quadrants.</p>
<p><b>En haut à droite, hypochondre droit :</b> Foie, vésicule biliaire. Douleur après repas gras, colique hépatique, cholécystite, hépatite.</p>
<p><b>En haut au centre, épigastre :</b> Estomac, duodénum, pancréas, foie gauche. Brûlures, ulcère, reflux, pancréatite, douleur qui traverse vers le dos.</p>
<p><b>En haut à gauche, hypochondre gauche :</b> Rate, estomac, queue du pancréas, angle du côlon. Douleur après un traumatisme, rupture de rate, hémorragie.</p>
<p><b>Au centre, région ombilicale :</b> Intestin grêle, début de l'appendicite, aorte. Douleur d'obstruction intestinale, coliques.</p>
<p><b>Sur les côtés, flancs droit et gauche :</b> Côlon ascendant et descendant, reins derrière. Colique néphrétique, pyélonéphrite, douleur du dos vers l'aine.</p>
<p><b>En bas à droite, fosse iliaque droite :</b> Appendice, caecum, ovaire droit, trompe droite. Appendicite, kyste ovarien, grossesse extra-utérine.</p>
<p><b>En bas au centre, hypogastre :</b> Vessie, utérus, rectum. Cystite, rétention d'urine, douleurs de règles, grossesse.</p>
<p><b>En bas à gauche, fosse iliaque gauche :</b> Côlon sigmoïde, ovaire gauche. Diverticulite, inflammation de petites poches du côlon, fréquente chez la personne âgée, douleur en bas à gauche, fièvre, comme une appendicite à gauche.</p>
<p>À l'examen de l'abdomen, l'ordre est important : d'abord regarder, distension, cicatrices, mouvements, puis écouter les bruits intestinaux, puis percuter, tympanisme sur l'air, matité sur le liquide ou un organe plein, puis palper doucement, en commençant loin de la douleur, chercher une défense, le muscle qui se contracte pour protéger, un ventre dur comme du bois, péritonite, une masse, un foie ou une rate qui débordent.</p>

<h2>6. LE BASSIN ET LE PÉRINÉE</h2>
<p>Le bassin osseux protège la vessie, le rectum, les organes génitaux internes, et il transmet le poids du corps vers les jambes. Chez la femme, il est plus large et plus évasé, adapté à l'accouchement. Les fractures du bassin, après un accident grave, peuvent saigner énormément à l'intérieur.</p>
<p>Le plancher pelvien, des muscles et des ligaments en hamac au fond du bassin, soutient les organes. Après des accouchements, avec l'âge, il peut s'affaiblir : descente d'organe, prolapsus, fuites d'urine à l'effort, toux, rire. La rééducation périnéale renforce ces muscles.</p>

<h2>7. LES MEMBRES</h2>
<p>Chaque membre a des compartiments musculaires séparés par des fascias, des enveloppes solides, avec des nerfs et des vaisseaux qui y passent. Après un traumatisme, si un muscle gonfle dans un compartiment fermé, la pression monte, écrase les vaisseaux et les nerfs, c'est le syndrome des loges, douleur atroce, membre tendu, urgence chirurgicale, il faut ouvrir le fascia.</p>
<p>Les articulations sont des zones de passage de nerfs et vaisseaux superficiels, donc vulnérables : derrière le genou, artère poplitée, au coude, nerf ulnaire qui fait des fourmis dans le petit doigt quand on se cogne, au poignet, nerf médian dans le canal carpien, qui quand il est comprimé donne des fourmis nocturnes dans la main, syndrome du canal carpien, fréquent.</p>
<p>Pour les injections intramusculaires, on choisit des zones sans gros nerf ni vaisseau : deltoïde à l'épaule pour les vaccins, face externe de la cuisse, quart supéro-externe de la fesse, pour éviter le nerf sciatique qui passe en dedans et en bas.</p>
<p>Les pouls des membres : radial au poignet, brachial au coude, fémoral à l'aine, poplité derrière le genou, tibial postérieur derrière la malléole interne, pédieux sur le dessus du pied. Absence de pouls, membre froid, pâle, douloureux, c'est une ischémie aiguë, artère bouchée, urgence.</p>

<h2>8. L'IMAGERIE MÉDICALE</h2>
<p><b>La Radiographie :</b> Rayons X qui traversent le corps. L'os, dense, arrête les rayons, il apparaît blanc. L'air laisse passer, il apparaît noir. Les tissus mous, gris. Excellente pour les os, fractures, et le thorax, poumons noirs, coeur blanc. Rapide, peu chère, mais irradiante, à éviter chez la femme enceinte si possible, et elle superpose tout en 2 dimensions.</p>
<p><b>L'Échographie :</b> Ultrasons, des sons très aigus, qui se réfléchissent sur les interfaces. Pas de radiation, on peut l'utiliser chez la femme enceinte et l'enfant, en temps réel, on voit le coeur battre, le bébé bouger. Excellente pour les organes mous pleins de liquide ou de tissu : foie, vésicule et calculs, reins, vessie, utérus, ovaires, coeur. Mauvaise à travers l'os et l'air, donc mauvaise pour les poumons et le cerveau adulte. Dépend de l'expérience de l'opérateur.</p>
<p><b>Le Scanner, ou Tomodensitométrie :</b> Rayons X qui tournent autour du patient, ordinateur qui reconstruit des coupes transversales, puis en 3 dimensions. Très précis, rapide, excellent pour les traumatismes, le cerveau en urgence, hémorragie, le thorax, l'abdomen, les calculs rénaux, les cancers. Inconvénients : radiation plus élevée, produit de contraste iodé qui peut abîmer les reins et provoquer des allergies.</p>
<p><b>L'IRM, Imagerie par Résonance Magnétique :</b> Aimant très puissant et ondes radio, pas de radiation. Excellente pour les tissus mous : cerveau, moelle épinière, articulations, ligaments, ménisques, muscles, foie, pelvis. On voit des détails invisibles au scanner. Inconvénients : longue, bruyante, espace étroit, claustrophobie, interdite avec certains pacemakers et implants métalliques, chère, moins disponible en urgence.</p>
<p><b>La Médecine Nucléaire et le PET-Scan :</b> On injecte un produit radioactif qui se fixe là où les cellules sont actives, par exemple un cancer, une infection, le coeur qui manque d'oxygène. On voit le fonctionnement, pas seulement la forme.</p>
<p>Choisir le bon examen, c'est d'abord l'examen clinique et la question précise. Fracture suspectée : radio. Grossesse, douleur pelvienne : échographie. AVC en urgence : scanner. Genou sportif, ligament croisé : IRM. Colique néphrétique : scanner sans injection.</p>

<h2>9. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Madame Cherif, 45 ans, a une douleur en haut à droite du ventre depuis hier, après un repas gras. La douleur va vers l'épaule droite, elle a des nausées, elle a vomi, elle a 38 degrés 5 de fièvre. Quand on palpe sous les côtes à droite pendant qu'elle inspire profondément, la douleur l'arrête net dans son inspiration. Elle n'est pas jaune. Le bilan montre des globules blancs élevés, CRP élevée.</p>
<p><b>Questions :</b></p>
<p>Q1 : Dans quelle région est la douleur, et quel organe s'y trouve ?</p>
<p>Q2 : Quel est le diagnostic le plus probable, et comment s'appelle le signe à l'inspiration ?</p>
<p>Q3 : Quel examen d'imagerie faire en premier, et pourquoi ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Hypochondre droit, sous les côtes à droite, où se trouvent le foie et surtout la vésicule biliaire.</b> La douleur qui irradie vers l'épaule droite est typique de la vésicule, car les nerfs de cette région partagent des trajets avec ceux de l'épaule.</p>
<p><b>R2 : Cholécystite aiguë, inflammation et infection de la vésicule biliaire, le plus souvent car un calcul bloque sa sortie.</b> Pourquoi ? Douleur de l'hypochondre droit après repas gras, qui fait contracter la vésicule, irradiation à l'épaule, nausées, vomissements, fièvre, inflammation au bilan. Le signe à l'inspiration s'appelle le signe de Murphy : en inspirant, le diaphragme descend, pousse le foie et la vésicule enflammée contre la main de l'examinateur, douleur brutale qui bloque l'inspiration.</p>
<p><b>R3 : Échographie abdominale en premier.</b> Pourquoi ? Elle voit très bien la vésicule, les calculs, l'épaississement de sa paroi, le liquide autour, sans radiation, rapidement, au lit du patient. Le scanner serait moins bon pour les calculs de la vésicule et irradierait pour rien. Traitement : antibiotiques, à jeun, anti-douleurs, puis ablation de la vésicule, cholécystectomie, le plus souvent par coelioscopie, pendant la même hospitalisation ou à distance selon les cas. On peut vivre sans vésicule, la bile coulera directement du foie dans l'intestin.</p>

<h2>10. POINTS CLÉS À RETENIR</h2>
<p>✅ Position anatomique de référence. Supérieur, inférieur, antérieur, postérieur, médial, latéral, proximal, distal. Scanner : droite du patient à gauche sur l'image.</p>
<p>✅ Cavités : crânienne, canal vertébral, thoracique avec médiastin et poumons, abdominale, pelvienne. Reins en arrière, rétropéritonéaux.</p>
<p>✅ Abdomen en 9 régions : haut droite foie et vésicule, épigastre estomac et pancréas, bas droite appendice, bas gauche sigmoïde, bas centre vessie et utérus.</p>
<p>✅ Examen abdominal : regarder, écouter, percuter, palper doucement en commençant loin de la douleur. Ventre dur comme du bois égale péritonite.</p>
<p>✅ Radio : os et thorax, blanc os, noir air. Échographie : pas de radiation, grossesse, vésicule, reins, coeur. Scanner : coupes, urgence, traumatisme, calculs, radiation. IRM : tissus mous, cerveau, articulations, pas de radiation, pas de métal.</p>
<p>✅ Douleur hypochondre droit, fièvre, signe de Murphy : cholécystite, échographie en premier.</p>

<h2>11. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> L'appendice est dans : A) L'hypochondre droit B) La fosse iliaque droite C) L'épigastre. Réponse : B</p>
<p><b>Q2 :</b> L'examen sans radiation, bon pour la grossesse, est : A) Le scanner B) La radio C) L'échographie. Réponse : C</p>
<p><b>Q3 :</b> Sur un scanner, la droite du patient est : A) À droite de l'image B) À gauche de l'image C) En haut. Réponse : B</p>
<p><b>Q4 :</b> Le meilleur examen pour un ligament du genou est : A) La radio B) L'IRM C) L'échographie abdominale. Réponse : B</p>
<p><b>Q5 :</b> Le signe de Murphy évoque : A) Une appendicite B) Une cholécystite C) Une cystite. Réponse : B</p>
</div>
 {/* ============ PHYSIOLOGIE MODULE 1 : CELLULE ET HOMEOSTASIE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🔬 PHYSIOLOGIE - MODULE 1 : LA CELLULE ET L'HOMEOSTASIE</h1>
<p style={{ textAlign: "center" }}>Module : Physiologie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Définir l'homéostasie et expliquer le rétrocontrôle négatif</p>
<p>2. Décrire la membrane cellulaire et ses protéines</p>
<p>3. Différencier diffusion, osmose, transport actif et transport vésiculaire</p>
<p>4. Expliquer les compartiments liquidiens : intracellulaire et extracellulaire</p>
<p>5. Expliquer le potentiel de membrane et le potentiel d'action</p>
<p>6. Répondre à un cas clinique de déshydratation</p>

<h2>📖 INTRODUCTION</h2>
<p>L'anatomie nous a dit comment le corps est construit. La physiologie nous dit comment il fonctionne, comment il reste en équilibre alors que tout change autour de lui et en lui : température, repas, effort, infection, stress.</p>
<p>Le mot clé de toute la physiologie est <b>homéostasie</b> : le maintien d'un milieu intérieur stable. Notre température reste autour de 37 degrés, le sucre autour de 1 gramme par litre, le pH autour de 7,4, le sodium, le potassium, le calcium dans des limites étroites. Si ces valeurs sortent trop, les cellules ne peuvent plus fonctionner, on est malade, on peut mourir. Tout le corps, nerfs, hormones, reins, poumons, coeur, travaille en permanence à corriger les écarts. Dans ce cours, on commence par la base : la cellule et sa membrane.</p>

<h2>1. L'HOMÉOSTASIE ET LE RÉTROCONTRÔLE</h2>
<p>Un système de régulation a toujours 3 éléments. Un <b>capteur</b>, qui mesure la valeur, par exemple des récepteurs de température dans la peau et le cerveau. Un <b>centre de contrôle</b>, qui compare à la valeur de consigne et décide, par exemple l'hypothalamus pour la température. Et un <b>effecteur</b>, qui corrige, par exemple les muscles qui frissonnent pour produire de la chaleur, ou les glandes sudoripares qui transpirent pour refroidir.</p>
<p>La plupart des régulations sont en <b>rétrocontrôle négatif</b> : quand une valeur monte trop, le système agit pour la faire baisser, et inversement, comme un thermostat. Température qui monte : transpiration, vaisseaux de la peau dilatés, on refroidit. Sucre qui monte après un repas : insuline, le sucre entre dans les cellules et est stocké, la glycémie baisse. Tension qui baisse : coeur qui accélère, vaisseaux qui se resserrent, rein qui garde le sel et l'eau, la tension remonte.</p>
<p>Il existe aussi un <b>rétrocontrôle positif</b>, plus rare, où la réponse amplifie le stimulus, jusqu'à un événement qui l'arrête. Exemple : l'accouchement, les contractions poussent le bébé sur le col, cela libère de l'ocytocine, qui fait contracter encore plus fort, jusqu'à la naissance. Et la coagulation, où chaque étape en active beaucoup d'autres, en cascade.</p>
<p>Quand l'homéostasie échoue, c'est la maladie. Fièvre : la consigne de température est montée. Diabète : la régulation du sucre est cassée. Insuffisance rénale : l'eau, les sels, l'acidité ne sont plus régulés.</p>

<h2>2. LA CELLULE ET SES ORGANITES</h2>
<p>La cellule est la plus petite unité vivante. Il y en a environ 37 000 milliards dans le corps, de plus de 200 types différents, neurones, cellules musculaires, globules rouges, cellules du foie, mais elles ont un plan commun.</p>
<p>La <b>membrane cellulaire</b> l'entoure et la sépare de l'extérieur. Le <b>cytoplasme</b> est le gel intérieur, avec le <b>cytosquelette</b>, des fibres qui donnent la forme et permettent le mouvement. Le <b>noyau</b> contient l'ADN, le plan de fabrication des protéines. Les <b>ribosomes</b> fabriquent les protéines en lisant l'ARN messager. Le <b>réticulum endoplasmique</b> et l'<b>appareil de Golgi</b> plient, modifient, emballent et expédient les protéines et les lipides. Les <b>mitochondries</b> fabriquent l'énergie, l'ATP, en brûlant le glucose avec l'oxygène, c'est la respiration cellulaire. Les cellules qui dépensent beaucoup d'énergie, muscle, coeur, neurone, en ont des milliers. Les <b>lysosomes</b> contiennent des enzymes digestives qui détruisent les déchets et les microbes avalés.</p>
<p>L'ATP, adénosine triphosphate, est la monnaie d'énergie de la cellule. On le fabrique surtout dans les mitochondries, et on le dépense pour tout : contracter un muscle, pomper des ions, fabriquer des molécules, faire circuler des vésicules. Sans oxygène, la fabrication d'ATP chute, les cellules souffrent vite, surtout cerveau et coeur.</p>

<h2>3. LA MEMBRANE CELLULAIRE</h2>
<p>La membrane est une double couche de phospholipides, comme un sandwich : les têtes hydrophiles, qui aiment l'eau, vers l'extérieur et l'intérieur, les queues hydrophobes, qui fuient l'eau, au milieu. Elle est fluide, les molécules bougent dedans, comme une mer d'huile avec des bateaux, les protéines.</p>
<p>Elle est <b>semi-perméable</b> : elle laisse passer facilement les petites molécules liposolubles, oxygène, dioxyde de carbone, alcool, hormones stéroïdes, qui traversent directement la couche de graisse. Mais elle bloque les ions, sodium, potassium, calcium, et les grosses molécules polaires, glucose, acides aminés, qui ont besoin de portes spécifiques.</p>
<p>Ces portes sont les <b>protéines membranaires</b>. Les <b>canaux</b>, des tunnels qui s'ouvrent et se ferment, pour les ions, selon le voltage, un messager chimique, ou l'étirement. Les <b>transporteurs</b>, qui changent de forme pour faire passer une molécule précise, comme le glucose. Les <b>pompes</b>, qui utilisent l'ATP pour déplacer des ions contre leur gradient. Les <b>récepteurs</b>, qui reçoivent les hormones et les neurotransmetteurs et déclenchent une réponse dans la cellule. Les protéines d'adhésion, qui collent les cellules entre elles et à la matrice.</p>
<p>La membrane contient aussi du cholestérol, qui la stabilise, et des sucres à l'extérieur, qui servent de carte d'identité, c'est là que sont les antigènes des groupes sanguins.</p>

<h2>4. LES TRANSPORTS À TRAVERS LA MEMBRANE</h2>
<p><b>La Diffusion Simple :</b> Les molécules vont toujours du plus concentré vers le moins concentré, jusqu'à l'équilibre, sans énergie, à travers la membrane ou un canal ouvert. L'oxygène entre dans la cellule car il y en a plus dehors que dedans, où il est consommé. Le dioxyde de carbone sort pour la raison inverse. Plus la surface est grande, plus la membrane est fine, plus le gradient est fort, plus la diffusion est rapide. C'est pour ça que les alvéoles et les villosités intestinales ont une surface immense et une paroi très fine.</p>
<p><b>L'Osmose :</b> C'est la diffusion de l'eau à travers une membrane semi-perméable, du côté le moins concentré en solutés vers le côté le plus concentré, pour diluer. L'eau suit toujours le sel. Si on met une cellule dans de l'eau pure, hypotonique, l'eau entre, la cellule gonfle et peut éclater. Dans une solution très salée, hypertonique, l'eau sort, la cellule se ratatine. Dans une solution isotonique, comme le sérum physiologique à 0,9 pour cent de sel, pas de mouvement net, la cellule garde sa taille. C'est pour ça qu'on perfuse des solutions isotoniques, et que boire de l'eau de mer déshydrate, car elle est hypertonique, elle attire l'eau hors des cellules.</p>
<p><b>La Diffusion Facilitée :</b> La molécule va dans le sens du gradient, sans énergie, mais elle a besoin d'un transporteur, car elle ne peut pas traverser la graisse. Exemple : le glucose entre dans beaucoup de cellules par des transporteurs GLUT. Dans le muscle et le tissu graisseux, ces transporteurs sont mis en place sous l'action de l'insuline.</p>
<p><b>Le Transport Actif :</b> La molécule va contre son gradient, du moins concentré vers le plus concentré, et cela coûte de l'ATP. L'exemple le plus important est la <b>pompe sodium-potassium</b>, présente dans toutes les cellules : elle fait sortir 3 sodiums et entrer 2 potassiums, contre leurs gradients, en consommant de l'ATP. Résultat : beaucoup de potassium dedans, beaucoup de sodium dehors, et l'intérieur de la cellule est négatif par rapport à l'extérieur. Cette pompe consomme une grande partie de notre énergie au repos, elle maintient le volume cellulaire, le potentiel de membrane, et les gradients qui serviront à d'autres transports et aux signaux nerveux.</p>
<p>Il y a aussi le transport actif secondaire, qui utilise le gradient du sodium créé par la pompe pour faire entrer autre chose contre son gradient, par exemple le glucose dans l'intestin et le rein, couplé au sodium.</p>
<p><b>Le Transport Vésiculaire :</b> Pour les grosses molécules et les particules. L'endocytose : la membrane s'invagine et avale, phagocytose pour les grosses particules, bactéries, par les macrophages, pinocytose pour les liquides. L'exocytose : une vésicule fusionne avec la membrane et libère son contenu dehors, hormones, neurotransmetteurs, enzymes digestives.</p>

<h2>5. LES COMPARTIMENTS LIQUIDIENS</h2>
<p>L'eau représente environ 60 pour cent du poids du corps chez l'adulte, plus chez le bébé, moins chez la personne âgée et en cas d'obésité, car la graisse contient peu d'eau.</p>
<p>Elle est répartie en 2 grands compartiments. Le <b>liquide intracellulaire</b>, dans les cellules, environ deux tiers de l'eau totale. Riche en potassium, en phosphates, en protéines. Le <b>liquide extracellulaire</b>, hors des cellules, environ un tiers. Il comprend le plasma sanguin, dans les vaisseaux, et le liquide interstitiel, entre les cellules, qui les baigne. Riche en sodium et en chlorure. Le plasma contient en plus des protéines, surtout l'albumine, qui retiennent l'eau dans les vaisseaux.</p>
<p>Les membranes séparent ces compartiments, mais l'eau circule librement par osmose pour équilibrer les concentrations. Le sodium est le principal déterminant de l'eau extracellulaire : quand on garde du sodium, on garde de l'eau, le volume extracellulaire augmente, la tension monte, on peut avoir des oedèmes. Quand on perd du sodium et de l'eau, déshydratation, tension qui baisse.</p>
<p>Quand l'albumine baisse, par maladie du foie, perte de protéines dans l'urine, dénutrition, l'eau n'est plus retenue dans les vaisseaux, elle fuit dans les tissus, oedèmes, ventre gonflé d'eau, ascite.</p>

<h2>6. LE POTENTIEL DE MEMBRANE ET LE POTENTIEL D'ACTION</h2>
<p>Au repos, l'intérieur de la cellule est négatif par rapport à l'extérieur, environ moins 70 millivolts pour un neurone. C'est le <b>potentiel de repos</b>, dû surtout au potassium qui a tendance à sortir par des canaux toujours ouverts, laissant des charges négatives dedans, et à la pompe sodium-potassium qui entretient les gradients.</p>
<p>Dans les cellules excitables, neurones et muscles, un stimulus peut déclencher un <b>potentiel d'action</b>, un signal électrique qui se propage sans diminuer. D'abord, des canaux sodium s'ouvrent brutalement, le sodium entre en masse, l'intérieur devient positif, c'est la dépolarisation. Puis les canaux sodium se ferment, des canaux potassium s'ouvrent, le potassium sort, l'intérieur redevient négatif, c'est la repolarisation. Tout cela en quelques millisecondes.</p>
<p>Le potentiel d'action est en tout ou rien : soit il se déclenche complètement si le seuil est atteint, soit pas du tout. L'intensité du stimulus est codée par la fréquence des potentiels d'action, pas par leur taille. La myéline accélère la propagation, le signal saute de noeud en noeud.</p>
<p>Les anesthésiques locaux, comme chez le dentiste, bloquent les canaux sodium, donc le signal de douleur ne peut plus se propager. Certains poisons et médicaments agissent aussi sur ces canaux, dans le coeur, le cerveau.</p>

<h2>7. SIGNES CLINIQUES - QUAND L'ÉQUILIBRE SE ROMPT</h2>
<p><b>La Déshydratation :</b> Perte d'eau supérieure aux apports, diarrhée, vomissements, fièvre, chaleur, pas assez boire. Soif, bouche sèche, urines rares et foncées, peau qui garde le pli, yeux creux chez le bébé, tension basse, pouls rapide, confusion chez la personne âgée. Grave chez le bébé et le vieillard. Traitement : réhydratation, par la bouche avec eau et sels si possible, sinon perfusion.</p>
<p><b>L'Hyperhydratation et les Oedèmes :</b> Trop d'eau et de sel retenus, insuffisance cardiaque, rénale, hépatique. Jambes gonflées, le doigt laisse une marque, essoufflement si l'eau va dans les poumons, oedème pulmonaire, urgence.</p>
<p><b>Les Troubles du Potassium :</b> Trop de potassium dans le sang, hyperkaliémie, insuffisance rénale, médicaments, peut arrêter le coeur, ECG modifié. Trop peu, hypokaliémie, diarrhée, diurétiques, vomissements, faiblesse musculaire, troubles du rythme aussi. Le potassium est vital et dangereux, on le dose souvent.</p>
<p><b>Les Troubles du Sodium :</b> Trop peu, hyponatrémie, trop d'eau par rapport au sel, confusion, convulsions, car l'eau entre dans les cellules du cerveau et les fait gonfler dans la boîte crânienne rigide. Trop de sodium, hypernatrémie, manque d'eau, soif intense, confusion.</p>

<h2>8. EXAMENS EN PHYSIOLOGIE</h2>
<p><b>Le Ionogramme Sanguin :</b> Sodium, potassium, chlorure, bicarbonates, urée, créatinine, glucose. C'est l'examen de base de l'équilibre hydro-électrolytique.</p>
<p><b>L'Osmolarité :</b> Concentration totale des solutés dans le sang et l'urine, pour comprendre les troubles de l'eau et du sodium.</p>
<p><b>Les Gaz du Sang :</b> Oxygène, dioxyde de carbone, pH, bicarbonates, pour l'équilibre acide-base et la respiration.</p>
<p><b>L'ECG :</b> Il montre les conséquences des troubles du potassium et du calcium sur le coeur.</p>

<h2>9. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un bébé de 9 mois a une gastro-entérite depuis 2 jours, diarrhée abondante, vomissements, fièvre à 38 degrés 5. Il boit peu. Il est somnolent, ses yeux sont creux, sa bouche est sèche, il n'a pas uriné depuis 8 heures, sa peau garde le pli quand on la pince, son pouls est rapide, ses extrémités sont froides. Il a perdu 800 grammes, il pesait 9 kilos.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic, et sa gravité ?</p>
<p>Q2 : Explique les signes par la physiologie des compartiments liquidiens.</p>
<p>Q3 : Quel est le traitement, et pourquoi l'eau pure ne suffit pas ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Déshydratation aiguë grave, par pertes digestives.</b> Pourquoi ? Diarrhée et vomissements, apports insuffisants, perte de poids importante, près de 9 pour cent, signes cliniques : yeux creux, bouche sèche, pli cutané, absence d'urine, somnolence, pouls rapide, extrémités froides, signes de mauvaise perfusion.</p>
<p><b>R2 : Il a perdu de l'eau et des sels du liquide extracellulaire, dans les selles et les vomissements.</b> Le volume extracellulaire, donc le volume sanguin, baisse, le coeur accélère pour compenser, les extrémités sont froides car les vaisseaux se resserrent pour garder le sang pour les organes vitaux, le rein ne fabrique plus d'urine pour économiser l'eau, sous l'action de l'ADH et de l'aldostérone, la peau perd son élasticité, pli cutané, les muqueuses sont sèches, les yeux creux par perte d'eau des tissus. La somnolence traduit la souffrance du cerveau par mauvaise perfusion et troubles des sels.</p>
<p><b>R3 : Réhydratation urgente, à l'hôpital, perfusion intraveineuse de sérum physiologique isotonique pour restaurer vite le volume sanguin, puis relais par solution de réhydratation orale dès que possible, surveillance du poids, des urines, du ionogramme.</b> L'eau pure ne suffit pas, car il a perdu aussi du sodium et du potassium. Donner seulement de l'eau diluerait le sodium restant, l'eau entrerait dans les cellules par osmose, surtout dans le cerveau, risque d'oedème cérébral et de convulsions. La solution de réhydratation orale contient de l'eau, du sel et du glucose, le glucose aide l'absorption du sodium dans l'intestin, et l'eau suit, c'est une application directe du transport couplé sodium-glucose.</p>

<h2>10. POINTS CLÉS À RETENIR</h2>
<p>✅ Homéostasie : milieu intérieur stable, capteur, centre, effecteur, rétrocontrôle négatif comme un thermostat.</p>
<p>✅ Membrane : double couche de phospholipides semi-perméable, protéines canaux, transporteurs, pompes, récepteurs.</p>
<p>✅ Diffusion du plus concentré vers le moins, sans énergie. Osmose : l'eau suit le sel. Transport actif contre le gradient, avec ATP, pompe sodium-potassium 3 sodiums dehors, 2 potassiums dedans.</p>
<p>✅ Eau du corps 60 pour cent, deux tiers intracellulaire riche en potassium, un tiers extracellulaire riche en sodium. Albumine retient l'eau dans les vaisseaux.</p>
<p>✅ Potentiel de repos intérieur négatif, environ moins 70 millivolts. Potentiel d'action : entrée brutale de sodium, puis sortie de potassium, tout ou rien, myéline accélère.</p>
<p>✅ Déshydratation du bébé : perte de poids, pli cutané, yeux creux, pas d'urine, urgence. Réhydratation eau plus sels plus glucose, pas eau pure seule.</p>

<h2>11. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> L'homéostasie est maintenue surtout par : A) Rétrocontrôle positif B) Rétrocontrôle négatif C) Hasard. Réponse : B</p>
<p><b>Q2 :</b> La pompe sodium-potassium fait : A) Entrer 3 sodiums B) Sortir 3 sodiums et entrer 2 potassiums C) Sortir le glucose. Réponse : B</p>
<p><b>Q3 :</b> Dans une solution hypertonique, la cellule : A) Gonfle B) Se ratatine C) Ne change pas. Réponse : B</p>
<p><b>Q4 :</b> Le liquide intracellulaire est riche en : A) Sodium B) Potassium C) Albumine. Réponse : B</p>
<p><b>Q5 :</b> Le potentiel d'action commence par : A) Entrée de sodium B) Sortie de sodium C) Entrée de protéines. Réponse : A</p>
</div> 
  {/* ============ PHYSIOLOGIE MODULE 2 : NEUROPHYSIOLOGIE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>⚡ PHYSIOLOGIE - MODULE 2 : NEUROPHYSIOLOGIE ET SYNAPSE</h1>
<p style={{ textAlign: "center" }}>Module : Physiologie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer le potentiel d'action et sa propagation, avec et sans myéline</p>
<p>2. Décrire la synapse chimique et les principaux neurotransmetteurs</p>
<p>3. Différencier récepteurs sensitifs et les voies de la sensibilité</p>
<p>4. Expliquer l'arc réflexe et les réflexes tendineux</p>
<p>5. Expliquer le contrôle moteur, le tonus et la posture</p>
<p>6. Répondre à un cas clinique de maladie de Parkinson et de myasthénie</p>

<h2>📖 INTRODUCTION</h2>
<p>En anatomie, nous avons vu les neurones, le cerveau, la moelle, les nerfs. En physiologie, nous allons voir comment l'information circule : un signal électrique le long de l'axone, puis un signal chimique à la synapse, puis à nouveau électrique, des milliers de fois, en millisecondes.</p>
<p>C'est ce langage électrique et chimique qui permet de sentir, de bouger, de penser, de mémoriser. Les médicaments du cerveau, antidépresseurs, anxiolytiques, médicaments de Parkinson, anesthésiques, agissent presque tous sur les synapses. Comprendre la synapse, c'est comprendre la pharmacologie du système nerveux.</p>

<h2>1. LE POTENTIEL D'ACTION EN DÉTAIL</h2>
<p>Au repos, l'intérieur du neurone est à environ moins 70 millivolts. Les canaux potassium de fuite sont ouverts, le potassium sort, l'intérieur devient négatif. Les canaux sodium sont fermés.</p>
<p>Quand un stimulus dépolarise la membrane jusqu'au seuil, environ moins 55 millivolts, les canaux sodium voltage-dépendants s'ouvrent brutalement, en masse. Le sodium, très concentré dehors, entre en trombe, l'intérieur devient positif, jusqu'à plus 30 millivolts, en moins d'une milliseconde. C'est la phase ascendante.</p>
<p>Puis les canaux sodium s'inactivent, ils se ferment et ne peuvent pas se rouvrir tout de suite, c'est la période réfractaire, qui empêche le signal de repartir en arrière. Les canaux potassium s'ouvrent, le potassium sort, l'intérieur redevient négatif, parfois même un peu trop, hyperpolarisation, puis la pompe sodium-potassium rétablit les gradients.</p>
<p>Le potentiel d'action se propage de proche en proche : la zone dépolarisée dépolarise la zone voisine jusqu'au seuil, qui déclenche son propre potentiel d'action, et ainsi de suite, sans perte d'amplitude, comme une rangée de dominos qui se relèvent.</p>
<p>La vitesse dépend du diamètre de l'axone, plus il est gros, plus c'est rapide, et surtout de la <b>myéline</b>. Dans un axone myélinisé, la myéline isole, les canaux sodium ne sont qu'aux noeuds de Ranvier, les interruptions entre les segments de myéline. Le signal saute de noeud en noeud, conduction saltatoire, jusqu'à 120 mètres par seconde, contre 1 mètre par seconde sans myéline. Dans la sclérose en plaques, la myéline est détruite par le système immunitaire, la conduction ralentit ou bloque, troubles de la vision, de la force, de la sensibilité, par poussées.</p>

<h2>2. LA SYNAPSE CHIMIQUE</h2>
<p>La plupart des synapses sont chimiques. Le neurone présynaptique, avant, et le neurone postsynaptique, après, sont séparés par un petit espace, la fente synaptique, d'environ 20 nanomètres, que le signal électrique ne peut pas franchir directement.</p>
<p>Quand le potentiel d'action arrive au bouton terminal, il ouvre des canaux calcium. Le calcium entre, et déclenche la fusion de vésicules remplies de <b>neurotransmetteur</b> avec la membrane, exocytose, le neurotransmetteur est libéré dans la fente.</p>
<p>Il diffuse et se fixe sur des récepteurs spécifiques de la membrane postsynaptique. Selon le récepteur, cela ouvre des canaux sodium, dépolarisation, excitation, on rapproche du seuil, ou des canaux chlorure et potassium, hyperpolarisation, inhibition, on éloigne du seuil. Un neurone reçoit des milliers de synapses excitatrices et inhibitrices, il fait la somme, et si le seuil est atteint au début de son axone, il déclenche son propre potentiel d'action.</p>
<p>Ensuite, il faut arrêter le signal vite, sinon il dure trop longtemps. Le neurotransmetteur est soit recapté par le neurone présynaptique pour être recyclé, soit détruit par une enzyme dans la fente, soit il diffuse au loin. Beaucoup de médicaments bloquent la recapture pour prolonger l'action, par exemple les antidépresseurs qui bloquent la recapture de la sérotonine.</p>

<h2>3. LES PRINCIPAUX NEUROTRANSMETTEURS</h2>
<p><b>Le Glutamate :</b> Le principal neurotransmetteur excitateur du cerveau. Il est partout, pour l'apprentissage et la mémoire. En excès, il peut tuer les neurones, excitotoxicité, par exemple après un AVC.</p>
<p><b>Le GABA :</b> Le principal inhibiteur du cerveau. Il calme, il freine. Les anxiolytiques, les somnifères, l'alcool, renforcent l'action du GABA, d'où l'effet calmant et sédatif, et le danger de les mélanger. Un manque d'inhibition favorise l'épilepsie, des décharges excessives et synchronisées.</p>
<p><b>L'Acétylcholine :</b> À la jonction neuromusculaire, elle fait contracter les muscles squelettiques. Dans le cerveau, elle sert à l'attention et à la mémoire, elle diminue dans la maladie d'Alzheimer. Dans le système parasympathique, elle ralentit le coeur, stimule la digestion. Elle est détruite par une enzyme, l'acétylcholinestérase. Certains insecticides et gaz de combat bloquent cette enzyme, l'acétylcholine s'accumule, spasmes, sécrétions, paralysie, mort.</p>
<p><b>La Dopamine :</b> Pour le mouvement, dans les noyaux gris centraux, elle diminue dans Parkinson. Pour la récompense et la motivation, circuits du plaisir, impliquée dans les addictions. En excès ou avec des récepteurs hypersensibles, hallucinations, schizophrénie, les antipsychotiques bloquent les récepteurs de la dopamine.</p>
<p><b>La Sérotonine :</b> Pour l'humeur, le sommeil, l'appétit, la douleur. Les antidépresseurs les plus utilisés augmentent la sérotonine dans la synapse en bloquant sa recapture.</p>
<p><b>La Noradrénaline :</b> Pour l'éveil, l'attention, l'alerte, et dans le système sympathique, elle accélère le coeur, resserre les vaisseaux.</p>
<p><b>Les Endorphines :</b> Les morphines naturelles du corps, anti-douleur, bien-être après l'effort. La morphine et l'héroïne agissent sur leurs récepteurs.</p>

<h2>4. LA JONCTION NEUROMUSCULAIRE</h2>
<p>C'est la synapse entre un motoneurone et une fibre musculaire. Le neurotransmetteur est l'acétylcholine, le récepteur est nicotinique, il ouvre des canaux sodium, dépolarise la fibre, déclenche un potentiel d'action musculaire, qui libère le calcium et fait contracter, comme nous l'avons vu en anatomie des muscles.</p>
<p>Dans la <b>myasthénie</b>, maladie auto-immune, les anticorps détruisent les récepteurs de l'acétylcholine. Le signal passe mal, les muscles sont faibles, surtout après l'effort, et récupèrent au repos. Paupières qui tombent, vision double, difficulté à mâcher, à parler, à lever les bras, pire le soir. On traite en bloquant l'enzyme qui détruit l'acétylcholine, pour qu'elle reste plus longtemps dans la fente, et en calmant le système immunitaire.</p>
<p>Le curare, poison de flèches, et les médicaments utilisés en anesthésie pour paralyser les muscles pendant une opération, bloquent ces mêmes récepteurs. On doit alors ventiler le patient, car le diaphragme aussi est paralysé.</p>

<h2>5. LES RÉCEPTEURS SENSITIFS ET LA SENSIBILITÉ</h2>
<p>Un récepteur sensitif transforme un stimulus en signal électrique, c'est la transduction. Mécanorécepteurs pour le toucher, la pression, les vibrations, l'étirement des muscles. Thermorécepteurs pour le chaud et le froid. Nocicepteurs pour la douleur, les stimuli qui abîment ou menacent les tissus, mécanique, thermique, chimique. Photorécepteurs dans la rétine. Chémorécepteurs pour le goût, l'odorat, l'oxygène et le dioxyde de carbone dans le sang.</p>
<p>Certains récepteurs s'adaptent vite, ils signalent le changement puis se taisent, comme le toucher d'un vêtement qu'on oublie. D'autres s'adaptent lentement, ils signalent en permanence, comme la position des articulations, la douleur.</p>
<p>Les informations sensitives montent par la moelle épinière vers le cerveau par des voies différentes. Le toucher fin, les vibrations, la proprioception, position du corps, montent du même côté dans la moelle, puis croisent dans le tronc cérébral. La douleur et la température croisent immédiatement dans la moelle, puis montent du côté opposé. C'est pour ça qu'une lésion d'une moitié de moelle donne des troubles différents selon le type de sensibilité et le côté, et cela aide à localiser la lésion.</p>
<p>La douleur a 2 composantes : sensorielle, où, combien, et émotionnelle, désagréable, souffrance, modulée par l'attention, l'anxiété, les endorphines, l'expérience. La douleur référée : un organe interne malade fait mal dans une zone de peau, car ils partagent le même segment de moelle, par exemple le coeur qui fait mal au bras gauche et à la mâchoire dans l'infarctus, la vésicule à l'épaule droite.</p>

<h2>6. LES RÉFLEXES</h2>
<p>Un <b>réflexe</b> est une réponse automatique, rapide, involontaire, à un stimulus, sans passer par la conscience, même si l'information monte ensuite au cerveau.</p>
<p>L'<b>arc réflexe</b> a 5 éléments : récepteur, neurone sensitif, centre dans la moelle ou le tronc cérébral, neurone moteur, effecteur, muscle ou glande.</p>
<p>Le <b>réflexe myotatique</b>, ou réflexe d'étirement : quand on tape sur le tendon rotulien sous le genou, on étire brutalement le quadriceps, ses récepteurs d'étirement, les fuseaux neuromusculaires, envoient un signal à la moelle, qui renvoie immédiatement un ordre de contraction au même muscle, la jambe se déplie. C'est un réflexe monosynaptique, une seule synapse dans la moelle, très rapide. Il sert à maintenir le tonus et la posture : si un muscle est étiré par la gravité, il se contracte pour résister.</p>
<p>En même temps, par un interneurone inhibiteur, le muscle antagoniste, les ischio-jambiers, est relâché, pour ne pas s'opposer au mouvement. C'est l'inhibition réciproque.</p>
<p>Le <b>réflexe de retrait</b> : on touche du chaud, les nocicepteurs activent plusieurs interneurones dans la moelle, qui font contracter les fléchisseurs pour retirer la main, relâcher les extenseurs, et de l'autre côté, faire contracter les extenseurs pour garder l'équilibre. C'est polysynaptique, plus lent, mais toujours avant la conscience de la douleur.</p>
<p>À l'examen neurologique, les réflexes tendineux renseignent sur l'état du système. Réflexes abolis ou diminués : lésion du nerf périphérique, de la racine, du muscle. Réflexes vifs, exagérés, avec clonus, tremblement entretenu : lésion du faisceau moteur central, cerveau ou moelle au-dessus, car le frein descendant est perdu.</p>

<h2>7. LE CONTRÔLE MOTEUR</h2>
<p>Le mouvement volontaire est planifié dans le cortex frontal, exécuté par le cortex moteur, qui envoie l'ordre par le faisceau corticospinal, qui croise dans le tronc cérébral, descend dans la moelle, et active les motoneurones, qui activent les muscles. C'est pour ça qu'un AVC du cortex moteur gauche paralyse le côté droit.</p>
<p>Mais le cortex ne travaille pas seul. Les <b>noyaux gris centraux</b>, avec la dopamine, sélectionnent et fluidifient les mouvements, suppriment les mouvements parasites. Le <b>cervelet</b> compare l'ordre et le résultat, corrige en temps réel, coordonne, assure l'équilibre et la précision. Une lésion du cervelet donne une ataxie : démarche ébrieuse, gestes maladroits, tremblement quand on approche de la cible, parole scandée.</p>
<p>Le <b>tonus musculaire</b> est la légère contraction permanente des muscles au repos, qui maintient la posture contre la gravité, par les réflexes d'étirement et les voies descendantes. Dans une lésion centrale, le tonus augmente, spasticité, muscle raide, en lame de canif. Dans une lésion périphérique, le tonus baisse, flaccidité, muscle mou.</p>

<h2>8. SIGNES CLINIQUES</h2>
<p><b>La Maladie de Parkinson :</b> Destruction des neurones dopaminergiques de la substance noire, dans le tronc cérébral. Tremblement de repos, qui diminue quand on bouge, rigidité, roue dentée, lenteur et rareté des mouvements, akinésie, visage figé, petits pas, posture penchée. Traitement : apporter le précurseur de la dopamine, la L-dopa, qui traverse dans le cerveau et est transformée en dopamine. Elle améliore surtout la lenteur et la rigidité.</p>
<p><b>La Myasthénie :</b> Faiblesse fluctuante, fatigabilité, paupières tombantes, vision double, pire à l'effort et le soir, mieux au repos. Anticorps contre les récepteurs de l'acétylcholine.</p>
<p><b>L'Épilepsie :</b> Décharges excessives, synchronisées, de neurones du cortex, par déséquilibre excitation glutamate et inhibition GABA. Crises convulsives ou absences, selon la zone. Traitement : médicaments qui renforcent le GABA ou bloquent les canaux sodium.</p>
<p><b>La Neuropathie Périphérique :</b> Atteinte des nerfs périphériques, diabète, alcool, carences, chimiothérapie. Fourmis, brûlures, perte de sensibilité en chaussettes et en gants, réflexes abolis, faiblesse. Danger : plaies du pied non senties chez le diabétique.</p>

<h2>9. EXAMENS EN NEUROPHYSIOLOGIE</h2>
<p><b>L'Électroencéphalogramme, EEG :</b> Électrodes sur le cuir chevelu, activité électrique du cortex, épilepsie, sommeil, coma.</p>
<p><b>L'Électromyogramme et les Vitesses de Conduction Nerveuse :</b> On stimule un nerf et on enregistre la réponse du muscle, on mesure la vitesse, ralentie si la myéline est atteinte, amplitude basse si les axones sont détruits. Et on enregistre l'activité électrique du muscle au repos et à l'effort, pour différencier maladie du muscle et du nerf.</p>
<p><b>Les Potentiels Évoqués :</b> On stimule l'oeil, l'oreille, un nerf, et on enregistre la réponse du cerveau, pour tester les voies visuelles, auditives, sensitives, par exemple dans la sclérose en plaques.</p>

<h2>10. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Monsieur Haddad, 68 ans, tremble de la main droite au repos depuis un an, le tremblement s'arrête quand il prend un objet. Il est devenu lent, il a du mal à boutonner sa chemise, son écriture est devenue petite, son visage est peu expressif, il marche à petits pas, penché en avant, les bras ne balancent plus. La force et la sensibilité sont normales, les réflexes sont normaux.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic le plus probable ?</p>
<p>Q2 : Quel neurotransmetteur manque, et où ?</p>
<p>Q3 : Quel traitement peut améliorer, et comment agit-il ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Maladie de Parkinson.</b> Pourquoi ? Triade classique : tremblement de repos, rigidité, akinésie, lenteur, avec visage figé, micrographie, petits pas, posture penchée, début asymétrique, chez un homme âgé, sans déficit de force ni de sensibilité.</p>
<p><b>R2 : La dopamine, par destruction des neurones dopaminergiques de la substance noire du tronc cérébral, qui projettent vers les noyaux gris centraux.</b> Sans dopamine, les noyaux gris ne peuvent plus fluidifier et initier les mouvements correctement, d'où lenteur, rigidité et tremblement.</p>
<p><b>R3 : La L-dopa, précurseur de la dopamine, associée à un inhibiteur qui l'empêche d'être détruite avant d'arriver au cerveau.</b> La dopamine elle-même ne traverse pas la barrière entre le sang et le cerveau, mais la L-dopa la traverse, puis elle est transformée en dopamine dans le cerveau, compensant le manque. Elle améliore surtout la lenteur et la rigidité, moins le tremblement. Avec les années, son effet devient fluctuant, et elle peut provoquer des mouvements involontaires. D'autres médicaments imitent la dopamine ou empêchent sa destruction. La kinésithérapie, l'activité physique, l'orthophonie sont essentielles. Il n'y a pas encore de traitement qui guérit ou arrête la destruction des neurones.</p>

<h2>11. POINTS CLÉS À RETENIR</h2>
<p>✅ Potentiel d'action : seuil, entrée brutale de sodium, puis sortie de potassium, tout ou rien, période réfractaire, myéline égale conduction saltatoire rapide.</p>
<p>✅ Synapse chimique : calcium entre, vésicules libèrent le neurotransmetteur, récepteurs postsynaptiques excitateurs ou inhibiteurs, arrêt par recapture ou destruction.</p>
<p>✅ Glutamate excitateur principal, GABA inhibiteur principal. Acétylcholine muscle et mémoire. Dopamine mouvement et récompense. Sérotonine humeur et sommeil.</p>
<p>✅ Réflexe myotatique : étirement, fuseau, moelle, contraction du même muscle, inhibition de l'antagoniste. Réflexes vifs égale lésion centrale, abolis égale lésion périphérique.</p>
<p>✅ Parkinson : manque de dopamine, tremblement de repos, rigidité, lenteur, L-dopa. Myasthénie : anticorps contre récepteurs acétylcholine, faiblesse fatigable, paupières tombantes.</p>
<p>✅ Douleur référée : coeur vers bras gauche, vésicule vers épaule droite, même segment médullaire.</p>

<h2>12. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le principal neurotransmetteur inhibiteur du cerveau est : A) Glutamate B) GABA C) Dopamine. Réponse : B</p>
<p><b>Q2 :</b> La myéline permet : A) Une conduction plus lente B) Une conduction saltatoire rapide C) Aucun effet. Réponse : B</p>
<p><b>Q3 :</b> Le tremblement de repos évoque : A) Parkinson B) Myasthénie C) Épilepsie. Réponse : A</p>
<p><b>Q4 :</b> La myasthénie est due à des anticorps contre : A) La dopamine B) Les récepteurs de l'acétylcholine C) La myéline. Réponse : B</p>
<p><b>Q5 :</b> Le réflexe rotulien est : A) Polysynaptique lent B) Monosynaptique rapide C) Volontaire. Réponse : B</p>
</div>
  {/* ============ PHYSIOLOGIE MODULE 3 : CARDIOVASCULAIRE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>❤️ PHYSIOLOGIE - MODULE 3 : PHYSIOLOGIE CARDIOVASCULAIRE</h1>
<p style={{ textAlign: "center" }}>Module : Physiologie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer le cycle cardiaque, systole, diastole, bruits et ECG</p>
<p>2. Définir débit cardiaque, volume d'éjection, fréquence, et leur régulation</p>
<p>3. Expliquer la pression artérielle et sa régulation à court et long terme</p>
<p>4. Expliquer le retour veineux et les échanges capillaires</p>
<p>5. Expliquer l'adaptation à l'effort et au choc</p>
<p>6. Répondre à un cas clinique d'hypertension et de choc hémorragique</p>

<h2>📖 INTRODUCTION</h2>
<p>En anatomie, nous avons vu le coeur, les valves, les vaisseaux, le trajet du sang. En physiologie, nous allons voir comment la pompe fonctionne, comment elle s'adapte en quelques secondes quand on se lève, quand on court, quand on saigne, quand on a peur, et comment la pression artérielle est maintenue dans des limites étroites malgré tout.</p>
<p>Le but final est simple : apporter à chaque cellule le débit sanguin dont elle a besoin, ni trop, ni trop peu, avec une pression suffisante pour perfuser le cerveau, le coeur, les reins, mais pas excessive pour ne pas abîmer les vaisseaux. C'est un équilibre permanent entre le coeur, les vaisseaux et le volume de sang.</p>

<h2>1. LE CYCLE CARDIAQUE</h2>
<p>Le coeur bat environ 70 fois par minute au repos, chaque cycle dure moins d'une seconde. Il a 2 temps principaux pour les ventricules.</p>
<p><b>La Diastole :</b> Les ventricules se relâchent, la pression dedans baisse, les valves mitrale et tricuspide s'ouvrent, les ventricules se remplissent du sang venu des oreillettes, d'abord passivement, puis par la contraction des oreillettes à la fin, qui complète le remplissage. C'est pendant la diastole que les artères coronaires perfusent le muscle cardiaque, car pendant la contraction, le muscle écrase ses propres vaisseaux. Si le coeur bat trop vite, la diastole raccourcit, le remplissage et la perfusion coronaire diminuent.</p>
<p><b>La Systole :</b> Les ventricules se contractent, la pression monte brutalement, les valves mitrale et tricuspide se ferment, c'est le premier bruit du coeur, boum, puis quand la pression dépasse celle de l'aorte et de l'artère pulmonaire, les valves aortique et pulmonaire s'ouvrent, le sang est éjecté. Puis les ventricules commencent à se relâcher, la pression baisse, les valves aortique et pulmonaire se ferment, c'est le deuxième bruit, tac, et la diastole recommence.</p>
<p>Le volume éjecté à chaque battement par un ventricule, le <b>volume d'éjection systolique</b>, est d'environ 70 millilitres au repos. Le volume qui reste dans le ventricule après éjection n'est pas nul, le coeur ne se vide jamais complètement. La fraction d'éjection, le pourcentage éjecté par rapport au volume de remplissage, est normalement supérieure à 55 pour cent. Elle baisse dans l'insuffisance cardiaque systolique.</p>

<h2>2. L'ACTIVITÉ ÉLECTRIQUE ET L'ECG</h2>
<p>Le signal électrique part du noeud sinusal, dans l'oreillette droite, le pacemaker naturel, qui se dépolarise spontanément, environ 70 fois par minute au repos, sans ordre du cerveau. Il se propage aux oreillettes, qui se contractent, c'est l'onde P de l'ECG.</p>
<p>Il arrive au noeud auriculo-ventriculaire, où il est retardé d'environ un dixième de seconde, pour laisser les oreillettes finir de remplir les ventricules. C'est l'espace PR de l'ECG. Puis il descend très vite par le faisceau de His et les fibres de Purkinje, qui distribuent le signal à toutes les cellules ventriculaires presque en même temps, pour une contraction coordonnée et efficace, c'est le complexe QRS, grand car la masse musculaire ventriculaire est importante.</p>
<p>Puis les ventricules se repolarisent, se rechargent électriquement, c'est l'onde T. Pendant le QRS et le début de T, le coeur est réfractaire, il ne peut pas se recontracter, ce qui le protège contre des contractions désorganisées.</p>
<p>Le système nerveux autonome module le pacemaker. Le parasympathique, par le nerf vague, ralentit le noeud sinusal et la conduction auriculo-ventriculaire. Le sympathique accélère le noeud sinusal, accélère la conduction, et augmente la force de contraction. Au repos, c'est le vague qui domine, d'où une fréquence de 60 à 70. À l'effort, le vague se retire et le sympathique augmente, la fréquence monte.</p>
<p>Si le noeud sinusal tombe en panne, d'autres cellules peuvent prendre le relais, mais plus lentement. Si la conduction entre oreillettes et ventricules est bloquée, bloc auriculo-ventriculaire, les ventricules battent lentement, malaise, syncope, on pose un pacemaker artificiel.</p>

<h2>3. LE DÉBIT CARDIAQUE ET SA RÉGULATION</h2>
<p>Le <b>débit cardiaque</b> est le volume éjecté par un ventricule en une minute. Il égale la fréquence cardiaque multipliée par le volume d'éjection systolique. Au repos : 70 battements par minute fois 70 millilitres égale environ 5 litres par minute, soit tout le volume sanguin chaque minute. À l'effort intense, il peut monter à 20 ou 25 litres par minute chez le sportif entraîné.</p>
<p>Le volume d'éjection dépend de 3 facteurs. La <b>précharge</b> : le degré de remplissage et d'étirement du ventricule avant contraction. Plus le ventricule est rempli, plus ses fibres sont étirées, plus il se contracte fort et éjecte, jusqu'à une limite. C'est la loi de Frank-Starling : le coeur éjecte ce qu'il reçoit, ce qui égalise en permanence le débit du coeur droit et du coeur gauche. Si le retour veineux augmente, le débit augmente automatiquement.</p>
<p>La <b>contractilité</b> : la force de contraction à remplissage égal, augmentée par le sympathique, l'adrénaline, le calcium, certains médicaments, diminuée par l'insuffisance cardiaque, l'acidose, le manque d'oxygène, certains médicaments bêtabloquants.</p>
<p>La <b>postcharge</b> : la résistance contre laquelle le ventricule éjecte, surtout la pression artérielle et la résistance des artérioles. Si la tension est très élevée ou si la valve aortique est rétrécie, le ventricule doit pousser plus fort, il s'épaissit à la longue, hypertrophie, puis il peut fatiguer.</p>

<h2>4. LA PRESSION ARTÉRIELLE</h2>
<p>La pression artérielle est la pression du sang dans les artères. Elle dépend du débit cardiaque et de la résistance vasculaire périphérique totale, surtout au niveau des artérioles, les petits vaisseaux musculaires qui se resserrent ou se dilatent. Pression égale débit multiplié par résistance, comme en électricité tension égale intensité multipliée par résistance.</p>
<p>On la mesure en millimètres de mercure, en 2 chiffres. La systolique, le maximum pendant l'éjection, normalement autour de 120. La diastolique, le minimum pendant le relâchement, autour de 80, elle dépend surtout de la résistance artériolaire et de l'élasticité des grosses artères. La pression moyenne, qui perfuse les organes, est environ un tiers de la systolique plus deux tiers de la diastolique.</p>
<p>Les grosses artères élastiques, l'aorte, se dilatent pendant la systole pour stocker une partie du sang éjecté, puis reviennent pendant la diastole pour le pousser, ce qui transforme un débit pulsatile en débit plus continu dans les capillaires, et maintient la pression diastolique. Avec l'âge, elles se rigidifient, athérosclérose, la systolique monte, la diastolique baisse, l'écart se creuse.</p>

<h2>5. LA RÉGULATION DE LA PRESSION ARTÉRIELLE</h2>
<p><b>À court terme, en secondes :</b> Le <b>baroréflexe</b>. Des capteurs de pression, barorécepteurs, dans la paroi de l'aorte et des carotides, envoient en permanence des signaux au tronc cérébral. Si la pression monte, ils tirent plus, le centre augmente le parasympathique, diminue le sympathique, le coeur ralentit, les vaisseaux se dilatent, la pression baisse. Si la pression baisse, par exemple quand on se lève brutalement, le sang descend dans les jambes, le retour veineux baisse, la pression tend à baisser, les barorécepteurs tirent moins, le sympathique augmente, coeur accélère et se contracte plus fort, artérioles et veines se resserrent, la pression est maintenue, on ne s'évanouit pas. Quand ce réflexe est lent, chez la personne âgée, déshydratée, sous médicaments, c'est l'hypotension orthostatique, vertiges en se levant.</p>
<p><b>À moyen et long terme, en heures à jours :</b> Le rein et le volume sanguin. Si la pression est élevée, le rein élimine plus de sel et d'eau, le volume baisse, le débit et la pression baissent. Si la pression est basse, le rein garde le sel et l'eau, par le système rénine-angiotensine-aldostérone et l'ADH, le volume augmente, la pression remonte. C'est le rein qui fixe le niveau de pression à long terme. C'est pour ça que beaucoup d'antihypertenseurs agissent sur le rein, diurétiques, ou sur le système rénine-angiotensine.</p>
<p>L'angiotensine II est un puissant vasoconstricteur, elle resserre les artérioles, stimule l'aldostérone, la soif, l'ADH. Bloquer sa formation ou son récepteur baisse la tension et protège le coeur et le rein chez le diabétique.</p>

<h2>6. LA MICROCIRCULATION ET LE RETOUR VEINEUX</h2>
<p>Dans les capillaires, les échanges se font par diffusion, et par filtration et réabsorption selon les pressions. À l'entrée du capillaire, la pression hydrostatique du sang pousse l'eau et les petites molécules vers les tissus. Les protéines plasmatiques, surtout l'albumine, qui ne traversent pas, attirent l'eau vers le sang, pression oncotique. À la sortie du capillaire, la pression hydrostatique a baissé, la pression oncotique domine, l'eau revient dans le sang. Le petit excès qui reste dans les tissus est récupéré par les lymphatiques.</p>
<p>Quand cet équilibre est rompu, oedèmes : pression veineuse élevée, insuffisance cardiaque, station debout prolongée, albumine basse, paroi capillaire perméable dans l'inflammation et l'allergie.</p>
<p>Le <b>retour veineux</b>, le sang qui revient au coeur droit, dépend du volume sanguin, du tonus des veines, qui contiennent environ 65 pour cent du sang, réservoir mobilisable, de la pompe musculaire des jambes, les muscles compriment les veines et les valves empêchent le reflux, et de la pompe respiratoire, l'inspiration baisse la pression dans le thorax et aspire le sang. Rester immobile debout longtemps, le sang stagne dans les jambes, le retour baisse, on peut s'évanouir. Marcher active la pompe musculaire.</p>
<p>La distribution du débit : au repos, les reins reçoivent environ 20 pour cent du débit, le cerveau 15 pour cent, le coeur 5 pour cent, les muscles 20 pour cent, la peau selon la température. À l'effort, les artérioles des muscles actifs se dilatent massivement, sous l'effet des déchets locaux, manque d'oxygène, acidité, chaleur, les muscles peuvent recevoir 80 pour cent du débit, pendant que le débit digestif et rénal baisse, le débit cérébral et coronaire est protégé et augmente.</p>

<h2>7. ADAPTATION À L'EFFORT ET AU CHOC</h2>
<p>À l'<b>effort</b>, les muscles consomment beaucoup plus d'oxygène et produisent du dioxyde de carbone, de la chaleur, de l'acide. Le sympathique augmente, le parasympathique se retire : fréquence cardiaque monte, contractilité monte, retour veineux monte par la pompe musculaire, débit cardiaque monte. Les artérioles des muscles actifs se dilatent, la résistance totale baisse, donc malgré le débit qui monte beaucoup, la pression systolique monte modérément, la diastolique reste stable ou baisse légèrement. La ventilation augmente en parallèle.</p>
<p>Le <b>choc</b> est l'état où la perfusion des tissus est insuffisante pour leurs besoins, quelle que soit la tension, qui peut être basse ou encore maintenue au début par compensation. Choc hémorragique : perte de sang, volume baisse, retour veineux baisse, débit baisse, baroréflexe : coeur rapide, vaisseaux resserrés, peau pâle, froide, moite, pouls filant, soif, agitation, urines rares. Choc cardiogénique : le coeur pompe mal, infarctus grave, débit bas, poumons congestionnés. Choc septique : infection grave, vaisseaux dilatés, paroi capillaire perméable, volume efficace bas malgré un débit parfois élevé, peau chaude au début, fièvre. Choc anaphylactique : allergie grave, vasodilatation massive, oedème, bronchospasme, adrénaline en urgence.</p>
<p>Dans tous les chocs, les cellules manquent d'oxygène, passent en métabolisme anaérobie, produisent de l'acide lactique, acidose, les organes souffrent : rein, cerveau, foie, intestin. Il faut traiter la cause vite et restaurer la perfusion : arrêter le saignement et transfuser, antibiotiques et remplissage, adrénaline, selon le type.</p>

<h2>8. SIGNES CLINIQUES</h2>
<p><b>L'Hypertension Artérielle :</b> Pression durablement au-dessus de 140 sur 90 au cabinet, ou 135 sur 85 à domicile. Le plus souvent sans cause unique, essentielle, avec hérédité, sel, surpoids, âge, sédentarité, alcool. Parfois secondaire : rein, surrénales, thyroïde, apnée du sommeil, médicaments. Sans symptôme le plus souvent, mais elle abîme à la longue les artères, le coeur, hypertrophie puis insuffisance, le cerveau, AVC, le rein, les yeux. Traitement : hygiène de vie, moins de sel, perte de poids, activité, arrêt tabac et alcool excessif, et médicaments : diurétiques, inhibiteurs du système rénine-angiotensine, inhibiteurs calciques qui dilatent les artérioles, bêtabloquants qui ralentissent le coeur.</p>
<p><b>L'Insuffisance Cardiaque :</b> Le coeur ne peut plus assurer un débit suffisant, ou seulement avec des pressions de remplissage élevées. Essoufflement à l'effort, puis au repos, orthopnée, on ne peut pas dormir à plat, oedèmes des jambes, fatigue. Le corps compense en gardant sel et eau, en accélérant le coeur, en resserrant les vaisseaux, ce qui à la longue aggrave. Traitement : diurétiques pour décongestionner, médicaments qui bloquent les compensations néfastes, traiter la cause, ischémie, hypertension, valve.</p>
<p><b>La Syncope :</b> Perte de connaissance brève par baisse brutale du débit cérébral. Vagale, émotion, douleur, chaleur, le parasympathique ralentit le coeur et dilate les vaisseaux. Orthostatique, en se levant. Cardiaque, trouble du rythme, rétrécissement aortique, plus grave, souvent à l'effort, sans prodrome.</p>

<h2>9. EXAMENS EN PHYSIOLOGIE CARDIOVASCULAIRE</h2>
<p><b>Pression Artérielle, Pouls, ECG :</b> Base de tout examen.</p>
<p><b>Échographie Cardiaque :</b> Fraction d'éjection, taille des cavités, épaisseur des parois, valves, débit.</p>
<p><b>Épreuve d'Effort :</b> ECG et tension pendant un effort croissant, pour chercher une ischémie coronaire, évaluer la capacité.</p>
<p><b>Mesure Ambulatoire de la Pression, MAPA :</b> Appareil qui mesure la tension pendant 24 heures, jour et nuit, pour confirmer l'hypertension et éviter l'effet blouse blanche.</p>
<p><b>Biologie :</b> Troponine pour l'infarctus, BNP, hormone libérée quand le coeur est étiré, élevée dans l'insuffisance cardiaque, créatinine, potassium sous traitement.</p>

<h2>10. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un jeune homme de 25 ans arrive aux urgences après un accident de moto, fracture du fémur, plaie de la cuisse qui saigne beaucoup. Il est pâle, froid, en sueurs, agité, il a soif. Pouls 130 par minute, faible, tension 85 sur 50, respiration rapide, il n'a pas uriné. On estime la perte de sang à plus d'un litre et demi.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est l'état physiologique, et quel type de choc ?</p>
<p>Q2 : Explique chaque signe par la régulation cardiovasculaire.</p>
<p>Q3 : Quel est le traitement urgent, dans l'ordre ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Choc hémorragique, par perte aiguë de volume sanguin.</b> Perfusion tissulaire insuffisante, tension basse, tachycardie, signes de vasoconstriction périphérique.</p>
<p><b>R2 : La perte de sang diminue le volume circulant, donc le retour veineux, donc le remplissage ventriculaire, précharge, donc le volume d'éjection selon Frank-Starling, donc le débit cardiaque, donc la pression artérielle.</b> Les barorécepteurs détectent la baisse, le sympathique augmente massivement, le parasympathique se retire : fréquence cardiaque monte à 130 pour compenser le faible volume d'éjection, contractilité augmente, artérioles se resserrent, surtout peau, muscles, intestin, rein, pour garder la pression et perfuser cerveau et coeur en priorité, d'où peau pâle, froide, moite, pouls filant, urines absentes car le rein est vasoconstricté et garde sel et eau par rénine et ADH, soif par baisse de volume et angiotensine, agitation par mauvaise perfusion cérébrale, respiration rapide pour compenser l'acidose lactique des tissus mal perfusés. Si le saignement continue, la compensation s'épuise, la tension s'effondre, les organes meurent.</p>
<p><b>R3 : Arrêter le saignement en premier, compression, garrot si nécessaire sur un membre, immobiliser la fracture, appeler la chirurgie, oxygène, deux grosses voies veineuses, bilan sanguin, groupe, remplissage par sérum physiologique puis transfusion de globules rouges, plasma, plaquettes, calcium, réchauffer le patient, car le froid aggrave la coagulation, antalgiques, surveillance pouls, tension, conscience, urines, lactates.</b> Il ne faut pas chercher une tension normale à tout prix avant d'avoir arrêté le saignement, car pousser la pression peut faire sauter le caillot. Le traitement définitif est chirurgical, hémostase, fixation de la fracture.</p>

<h2>11. POINTS CLÉS À RETENIR</h2>
<p>✅ Débit cardiaque égale fréquence fois volume d'éjection, environ 5 litres par minute au repos. Précharge Frank-Starling, contractilité, postcharge.</p>
<p>✅ Pression égale débit fois résistance artériolaire. Systolique éjection, diastolique résistance et élasticité artérielle.</p>
<p>✅ Baroréflexe régule en secondes, coeur et vaisseaux. Rein et volume régulent à long terme, système rénine-angiotensine-aldostérone.</p>
<p>✅ Diastole : remplissage et perfusion coronaire. Tachycardie excessive raccourcit la diastole et nuit au remplissage.</p>
<p>✅ Effort : débit monte, artérioles musculaires dilatées, systolique monte modérément. Choc : perfusion insuffisante, compensation sympathique, peau pâle froide dans l'hémorragique, chaude dans le septique débutant.</p>
<p>✅ Hypertension silencieuse, abîme coeur, cerveau, rein, yeux. Mesurer, confirmer, hygiène de vie et médicaments.</p>

<h2>12. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le débit cardiaque au repos est environ : A) 1 litre par minute B) 5 litres par minute C) 15 litres par minute. Réponse : B</p>
<p><b>Q2 :</b> La loi de Frank-Starling dit : A) Plus le ventricule est rempli, plus il éjecte B) Plus il est vide, plus il éjecte C) La fréquence ne change rien. Réponse : A</p>
<p><b>Q3 :</b> La régulation de la tension en secondes se fait par : A) Le rein B) Le baroréflexe C) La thyroïde. Réponse : B</p>
<p><b>Q4 :</b> La perfusion coronaire se fait surtout pendant : A) La systole B) La diastole C) L'effort maximal. Réponse : B</p>
<p><b>Q5 :</b> Dans un choc hémorragique, la peau est : A) Rouge et chaude B) Pâle, froide, moite C) Jaune. Réponse : B</p>
</div>
  {/* ============ PHYSIOLOGIE MODULE 4 : RESPIRATOIRE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🫁 PHYSIOLOGIE - MODULE 4 : PHYSIOLOGIE RESPIRATOIRE</h1>
<p style={{ textAlign: "center" }}>Module : Physiologie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer la ventilation, les volumes et capacités pulmonaires</p>
<p>2. Expliquer la mécanique respiratoire, compliance et résistance des voies aériennes</p>
<p>3. Expliquer les échanges gazeux, diffusion, rapport ventilation perfusion</p>
<p>4. Expliquer le transport de l'oxygène et du dioxyde de carbone dans le sang</p>
<p>5. Expliquer le contrôle de la respiration, rôle du dioxyde de carbone et du pH</p>
<p>6. Répondre à un cas clinique d'insuffisance respiratoire et d'asthme</p>

<h2>📖 INTRODUCTION</h2>
<p>Respirer, ce n'est pas seulement faire entrer de l'air. C'est apporter de l'oxygène à chaque cellule pour fabriquer de l'ATP, et éliminer le dioxyde de carbone, déchet acide du métabolisme, pour garder le pH du sang stable. Au repos, on consomme environ 250 millilitres d'oxygène par minute, et on produit environ 200 millilitres de dioxyde de carbone. À l'effort intense, ces chiffres sont multipliés par 10 à 20, et la ventilation doit suivre exactement, sans que nous y pensions.</p>
<p>La respiration se fait en étapes : ventilation, l'air entre et sort, diffusion dans les alvéoles, transport dans le sang, diffusion dans les tissus, respiration cellulaire dans les mitochondries. Un défaut à n'importe quelle étape donne une insuffisance respiratoire.</p>

<h2>1. LA VENTILATION ET LES VOLUMES PULMONAIRES</h2>
<p>Au repos, on respire environ 12 à 16 fois par minute, avec un <b>volume courant</b> d'environ 500 millilitres à chaque inspiration. La ventilation minute égale fréquence fois volume courant, environ 6 à 8 litres par minute.</p>
<p>Mais tout cet air n'arrive pas aux alvéoles. Les voies aériennes, nez, trachée, bronches, sont un <b>espace mort anatomique</b> d'environ 150 millilitres, où il n'y a pas d'échanges. Donc la ventilation alvéolaire efficace est : volume courant moins espace mort, fois fréquence. Au repos : 500 moins 150, fois 12, égale environ 4 litres 2 par minute. C'est elle qui compte pour les échanges. Respirer vite et superficiellement, petits volumes, est inefficace, car une grande proportion est de l'espace mort. Respirer lentement et profondément est plus efficace.</p>
<p>On peut inspirer en plus du volume courant, c'est le volume de réserve inspiratoire, environ 3 litres. On peut expirer en plus, volume de réserve expiratoire, environ 1 litre. La somme, volume courant plus réserves, est la <b>capacité vitale</b>, environ 4 à 5 litres, le maximum qu'on peut mobiliser. Même après une expiration forcée maximale, il reste dans les poumons le <b>volume résiduel</b>, environ 1 litre 2, qui empêche les alvéoles de s'écraser complètement. Capacité vitale plus volume résiduel égale capacité pulmonaire totale, environ 6 litres.</p>
<p>Dans les maladies obstructives, asthme, BPCO, l'air sort mal, le volume résiduel augmente, les poumons sont distendus, hyperinflation. Dans les maladies restrictives, fibrose pulmonaire, déformation du thorax, maladie neuromusculaire, les volumes sont petits, la capacité vitale baisse.</p>

<h2>2. LA MÉCANIQUE RESPIRATOIRE</h2>
<p>L'air entre quand la pression dans les alvéoles devient inférieure à la pression atmosphérique, et sort quand elle devient supérieure. On crée ces différences de pression en changeant le volume du thorax.</p>
<p>À l'inspiration, le diaphragme se contracte et descend, les côtes se soulèvent, le volume thoracique augmente, la pression pleurale devient plus négative, les poumons, collés à la paroi par la plèvre, se dilatent, la pression alvéolaire baisse de quelques centimètres d'eau, l'air entre.</p>
<p>À l'expiration de repos, les muscles se relâchent, l'élasticité des poumons et du thorax ramène le volume au repos, la pression alvéolaire monte, l'air sort, passivement.</p>
<p>Deux propriétés s'opposent au mouvement. La <b>compliance</b>, la souplesse, la facilité à distendre les poumons. Un poumon rigide, fibrose, oedème, manque de surfactant, a une compliance basse, il faut beaucoup d'effort pour le gonfler, respiration rapide et superficielle. Un poumon trop souple, emphysème où les parois alvéolaires sont détruites, a une compliance élevée, il se gonfle facilement mais revient mal, l'air reste piégé.</p>
<p>Le <b>surfactant</b>, fabriqué par les cellules alvéolaires de type 2, diminue la tension de surface du liquide qui tapisse les alvéoles, comme un détergent. Sans lui, les petites alvéoles s'écraseraient et se videraient dans les grandes, et il faudrait une force énorme pour les rouvrir. Chez le prématuré, le manque de surfactant donne une détresse respiratoire, on peut en donner par la trachée.</p>
<p>La <b>résistance des voies aériennes</b> s'oppose à l'écoulement de l'air. Elle dépend surtout du rayon des bronches, à la puissance 4 : si le rayon est divisé par 2, la résistance est multipliée par 16. C'est pour ça qu'un petit rétrécissement bronchique, asthme, mucus, oedème, donne un essoufflement important et des sifflements. Les bronches sont dilatées par le sympathique et l'adrénaline, rétrécies par le parasympathique, l'histamine, l'inflammation. Les bronchodilatateurs, Ventoline, stimulent les récepteurs bêta et relâchent le muscle bronchique.</p>

<h2>3. LES ÉCHANGES GAZEUX ALVÉOLAIRES</h2>
<p>Chaque gaz diffuse selon sa pression partielle, sa part de la pression totale. Au niveau de la mer, la pression atmosphérique est 760 millimètres de mercure, l'oxygène en représente 21 pour cent, soit environ 160 millimètres de mercure dans l'air sec inspiré. Dans les alvéoles, l'air est humidifié et mélangé au dioxyde de carbone qui sort, la pression partielle d'oxygène alvéolaire tombe à environ 100, celle du dioxyde de carbone est environ 40.</p>
<p>Le sang qui arrive aux poumons par l'artère pulmonaire a une pression d'oxygène d'environ 40, et de dioxyde de carbone d'environ 46. Le gradient pour l'oxygène est donc de 100 vers 40, il diffuse de l'alvéole vers le sang. Pour le dioxyde de carbone, de 46 vers 40, il diffuse du sang vers l'alvéole. Le dioxyde de carbone diffuse environ 20 fois plus facilement que l'oxygène, donc un problème de diffusion donne d'abord un manque d'oxygène, l'élimination du dioxyde de carbone est plus longtemps préservée.</p>
<p>La diffusion est favorisée par une grande surface, environ 70 mètres carrés, une paroi très fine, moins d'un micron, un grand gradient, et un temps de contact suffisant entre sang et alvéole. Elle est gênée si la paroi s'épaissit, fibrose, oedème, si la surface diminue, emphysème, pneumonectomie, si le gradient baisse, altitude.</p>
<p>Le <b>rapport ventilation perfusion</b> : pour des échanges efficaces, il faut que l'air et le sang arrivent au même endroit, dans les bonnes proportions. Idéalement, ventilation alvéolaire et perfusion pulmonaire sont assorties. Si une alvéole est ventilée mais pas perfusée, par exemple embolie pulmonaire qui bouche l'artère, l'air est gaspillé, espace mort alvéolaire. Si une alvéole est perfusée mais pas ventilée, par exemple pneumonie où l'alvéole est pleine de pus, ou atélectasie, le sang passe sans prendre d'oxygène, c'est un shunt, il ressort aussi pauvre en oxygène qu'il est entré, et donner de l'oxygène à respirer corrige mal, car l'air n'arrive pas là où passe le sang. La plupart des insuffisances respiratoires sont dues à des inégalités ventilation perfusion.</p>
<p>Le corps ajuste localement : une alvéole mal ventilée, pauvre en oxygène, fait resserrer ses artérioles, vasoconstriction hypoxique, pour détourner le sang vers les alvéoles mieux ventilées. C'est l'inverse du reste du corps, où le manque d'oxygène dilate. En altitude ou en insuffisance respiratoire globale, cette vasoconstriction généralisée augmente la pression dans l'artère pulmonaire, hypertension pulmonaire, et fatigue le coeur droit.</p>

<h2>4. LE TRANSPORT DES GAZ DANS LE SANG</h2>
<p><b>L'Oxygène :</b> Très peu est dissous dans le plasma, environ 2 pour cent. L'essentiel, 98 pour cent, est transporté par l'hémoglobine dans les globules rouges, chaque molécule d'hémoglobine fixe 4 oxygènes, de façon coopérative : quand le premier se fixe, les suivants se fixent plus facilement, et inversement quand ils se libèrent.</p>
<p>La courbe de dissociation de l'hémoglobine, saturation en fonction de la pression d'oxygène, a une forme en S. En haut, dans les poumons, pression 100, saturation 97 à 98 pour cent, presque pleine, et même si la pression baisse un peu, la saturation reste élevée, marge de sécurité. Dans les tissus, pression 40, saturation environ 75 pour cent, l'hémoglobine a libéré une partie de son oxygène. Dans un muscle qui travaille fort, pression très basse, elle libère beaucoup plus.</p>
<p>Plusieurs facteurs déplacent la courbe vers la droite, l'hémoglobine libère plus facilement l'oxygène là où on en a besoin : augmentation du dioxyde de carbone, acidité, température, et d'une molécule des globules rouges, le 2,3 BPG. C'est l'effet Bohr : un tissu actif, chaud, acide, plein de dioxyde de carbone, reçoit plus d'oxygène. Dans les poumons, c'est l'inverse, l'hémoglobine capte facilement.</p>
<p>Le monoxyde de carbone se fixe sur l'hémoglobine 200 fois plus fort que l'oxygène, il prend sa place et empêche aussi la libération de l'oxygène restant. Le sang peut être rouge vif, la saturation mesurée au doigt peut paraître normale car l'appareil confond, mais les tissus meurent d'asphyxie. Traitement : oxygène pur, qui déplace lentement le monoxyde de carbone.</p>
<p>La quantité d'oxygène transportée dépend surtout de la quantité d'hémoglobine. En anémie grave, la saturation peut être normale, mais le contenu total en oxygène est bas, essoufflement, fatigue. En polyglobulie, trop de globules rouges, le sang devient visqueux.</p>
<p><b>Le Dioxyde de Carbone :</b> Transporté sous 3 formes. Environ 70 pour cent sous forme de bicarbonates dans le plasma, après réaction avec l'eau dans le globule rouge, catalysée par une enzyme, l'anhydrase carbonique, qui produit aussi un ion hydrogène, acide, tamponné par l'hémoglobine. Environ 23 pour cent lié à l'hémoglobine et aux protéines. Environ 7 pour cent dissous. Dans les poumons, les réactions s'inversent, le dioxyde de carbone est reformé et expiré.</p>
<p>Ce système lie étroitement respiration et équilibre acide-base : expirer plus de dioxyde de carbone diminue l'acidité du sang, pH monte. Expirer moins, hypoventilation, le dioxyde de carbone s'accumule, le pH baisse, acidose respiratoire.</p>

<h2>5. LE CONTRÔLE DE LA RESPIRATION</h2>
<p>La respiration automatique est commandée par des centres dans le tronc cérébral, bulbe et protubérance, qui génèrent le rythme, inspiration, expiration, et l'ajustent en permanence selon les besoins. Le cortex peut prendre le contrôle volontairement, parler, chanter, retenir son souffle, mais pas indéfiniment.</p>
<p>Le signal principal n'est pas l'oxygène, c'est le <b>dioxyde de carbone et le pH</b>. Des chémorécepteurs centraux, dans le bulbe, baignent dans le liquide céphalo-rachidien, ils détectent l'augmentation du dioxyde de carbone, qui diffuse et rend le liquide acide, et ils augmentent immédiatement la ventilation, en profondeur surtout. Une petite augmentation de la pression de dioxyde de carbone, de 40 à 45, double la ventilation. C'est un contrôle très précis, qui maintient le dioxyde de carbone artériel autour de 40.</p>
<p>Des chémorécepteurs périphériques, dans les carotides et l'aorte, détectent surtout la baisse importante de l'oxygène, en dessous d'environ 60 de pression, ainsi que l'augmentation du dioxyde de carbone et de l'acidité. Ils n'interviennent pour l'oxygène qu'en cas de baisse notable, par exemple en altitude, en insuffisance respiratoire.</p>
<p>Chez certains patients en insuffisance respiratoire chronique, BPCO avancée, le dioxyde de carbone est élevé depuis longtemps, les centres centraux s'y habituent, et la ventilation dépend davantage du signal oxygène périphérique. Donner trop d'oxygène d'un coup peut supprimer ce signal et faire hypoventiler, le dioxyde de carbone monte encore, somnolence, coma. Il faut donner l'oxygène de façon contrôlée, viser une saturation de 88 à 92 pour cent chez ces patients, pas 100, et surveiller les gaz du sang.</p>
<p>D'autres récepteurs modulent : récepteurs d'étirement des poumons, qui arrêtent l'inspiration si le volume est trop grand, récepteurs d'irritation, toux, éternuement, récepteurs des muscles et articulations, qui augmentent la ventilation dès le début de l'exercice, avant même que les gaz du sang changent, et la commande centrale anticipée du cortex moteur.</p>
<p>Pendant le sommeil, le contrôle volontaire disparaît, le tonus des muscles des voies aériennes supérieures baisse. Chez certains, le pharynx se ferme par intermittence, apnées du sommeil, ronflements, pauses respiratoires, baisse d'oxygène, réveils brefs, fatigue diurne, hypertension. Traitement : perte de poids, appareil qui envoie de l'air sous pression positive la nuit pour maintenir les voies ouvertes.</p>

<h2>6. SIGNES CLINIQUES</h2>
<p><b>L'Insuffisance Respiratoire :</b> Le poumon n'assure plus les échanges. Type 1, hypoxémique : oxygène bas, dioxyde de carbone normal ou bas, par inégalité ventilation perfusion, shunt, diffusion. Pneumonie, oedème pulmonaire, embolie. Type 2, hypercapnique : oxygène bas et dioxyde de carbone élevé, par hypoventilation alvéolaire. BPCO décompensée, overdose de morphine ou de sédatifs qui dépriment les centres, maladie neuromusculaire, obésité majeure. Signes : essoufflement, respiration rapide, utilisation des muscles accessoires, cou, tirage, cyanose, lèvres bleues, agitation puis somnolence si le dioxyde de carbone monte, maux de tête.</p>
<p><b>L'Asthme en Physiologie :</b> Inflammation et hyperréactivité bronchique, bronchoconstriction, oedème, mucus, résistance très augmentée, surtout à l'expiration, air piégé, hyperinflation, travail respiratoire énorme. Les gaz : au début, on hyperventile, dioxyde de carbone bas. Si la crise est grave et que les muscles fatiguent, le dioxyde de carbone remonte à la normale puis au-dessus, c'est un signe d'épuisement et de gravité extrême, pas d'amélioration.</p>
<p><b>La BPCO :</b> Bronchite chronique, mucus, inflammation, et emphysème, destruction des parois alvéolaires, perte d'élasticité, air piégé, surface d'échange réduite. Essoufflement progressif, toux, crachats, infections qui décompensent. Le tabac est la cause principale.</p>

<h2>7. EXAMENS EN PHYSIOLOGIE RESPIRATOIRE</h2>
<p><b>Saturation en Oxygène, SpO2 :</b> Au doigt, normale 95 à 100 pour cent à l'air ambiant. Ne dit rien sur le dioxyde de carbone ni sur le pH.</p>
<p><b>Gaz du Sang Artériel :</b> Pression d'oxygène, normale 80 à 100, pression de dioxyde de carbone, 35 à 45, pH 7,35 à 7,45, bicarbonates. Indispensable en insuffisance respiratoire.</p>
<p><b>Spirométrie, EFR :</b> On souffle fort et vite dans un appareil. Le VEMS, volume expiré en 1 seconde, et la capacité vitale forcée. Dans l'obstruction, asthme, BPCO, le VEMS baisse plus que la capacité, le rapport VEMS sur capacité est inférieur à 70 pour cent. Dans la restriction, les deux baissent proportionnellement, le rapport est normal ou élevé. Test de réversibilité après bronchodilatateur dans l'asthme.</p>
<p><b>Capacité de Diffusion :</b> Mesure le passage d'un gaz test, abaissée dans la fibrose et l'emphysème.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Sara, 17 ans, asthmatique, arrive aux urgences en crise depuis 3 heures, malgré plusieurs bouffées de Ventoline. Elle est assise penchée en avant, elle ne peut dire que quelques mots, respiration 32 par minute, sifflements dans tout le thorax, utilisation des muscles du cou, saturation 90 pour cent à l'air ambiant. Les gaz du sang montrent oxygène bas, dioxyde de carbone à 38, pH normal. Une heure plus tard, elle est fatiguée, les sifflements diminuent, la saturation est à 88 sous oxygène, les gaz montrent dioxyde de carbone à 55, pH à 7,28.</p>
<p><b>Questions :</b></p>
<p>Q1 : Explique l'essoufflement et les sifflements par la mécanique respiratoire.</p>
<p>Q2 : Pourquoi le dioxyde de carbone était-il normal au début, et pourquoi sa montée est-elle très inquiétante ?</p>
<p>Q3 : Quel est le traitement, et que faut-il surveiller ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Bronchoconstriction, oedème et mucus rétrécissent les bronches, la résistance à l'écoulement augmente énormément, surtout à l'expiration où les bronches se compriment encore.</b> L'air sort mal, il reste piégé, hyperinflation, les muscles respiratoires travaillent contre une charge énorme, d'où essoufflement, position penchée en avant pour aider le diaphragme, muscles accessoires du cou, parole hachée. L'air forcé dans des bronches étroites vibre et siffle. Les inégalités ventilation perfusion donnent l'hypoxémie, saturation à 90.</p>
<p><b>R2 : Au début, elle hyperventile, elle respire vite et fort, elle élimine le dioxyde de carbone, qui reste normal ou bas malgré l'obstruction, car le dioxyde de carbone diffuse très facilement.</b> Sa montée à 55 avec acidose, pH 7,28, signifie qu'elle n'arrive plus à ventiler assez, les muscles respiratoires s'épuisent, l'obstruction est extrême. La diminution des sifflements n'est pas une amélioration, c'est qu'il ne passe presque plus d'air pour siffler, silence auscultatoire. C'est une insuffisance respiratoire hypercapnique, risque d'arrêt respiratoire.</p>
<p><b>R3 : Urgence, oxygène contrôlé pour viser une saturation de 94 à 98, bronchodilatateurs en nébulisation répétée, corticoïdes systémiques pour l'inflammation, surveillance continue, saturation, conscience, gaz du sang répétés, réanimation.</b> Si épuisement, acidose qui s'aggrave, troubles de conscience, il faut aider la ventilation, ventilation non invasive ou intubation et ventilation mécanique, en plus du traitement de la crise. Ne jamais laisser une crise grave sans surveillance, ne pas donner de sédatif qui déprime la respiration. Après la crise, traitement de fond inhalé, plan d'action, éviter les déclencheurs, vérifier la technique d'inhalation.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Ventilation alvéolaire égale volume courant moins espace mort, fois fréquence. Vite et superficiel est inefficace.</p>
<p>✅ Compliance souplesse du poumon, surfactant diminue la tension de surface. Résistance bronchique dépend du rayon à la puissance 4, petit rétrécissement égale grand essoufflement.</p>
<p>✅ Échanges par diffusion selon les pressions partielles. Rapport ventilation perfusion assorti, shunt égale perfusé non ventilé, espace mort égale ventilé non perfusé.</p>
<p>✅ Oxygène transporté par l'hémoglobine, courbe en S, effet Bohr libère où on en a besoin. Dioxyde de carbone surtout en bicarbonates.</p>
<p>✅ Contrôle de la respiration surtout par le dioxyde de carbone et le pH, chémorécepteurs centraux. Oxygène n'intervient qu'en baisse importante.</p>
<p>✅ Asthme grave : dioxyde de carbone qui remonte et sifflements qui diminuent égale épuisement, danger extrême.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> L'espace mort anatomique est environ : A) 15 millilitres B) 150 millilitres C) 500 millilitres. Réponse : B</p>
<p><b>Q2 :</b> Le principal signal qui commande la ventilation est : A) L'oxygène B) Le dioxyde de carbone et le pH C) La température. Réponse : B</p>
<p><b>Q3 :</b> Un shunt est une alvéole : A) Ventilée non perfusée B) Perfusée non ventilée C) Normale. Réponse : B</p>
<p><b>Q4 :</b> Le surfactant sert à : A) Augmenter la tension de surface B) Diminuer la tension de surface C) Fabriquer l'oxygène. Réponse : B</p>
<p><b>Q5 :</b> Dans l'asthme grave, un dioxyde de carbone qui monte signifie : A) Amélioration B) Épuisement respiratoire C) Guérison. Réponse : B</p>
</div>
  {/* ============ PHYSIOLOGIE MODULE 5 : RENALE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>💧 PHYSIOLOGIE - MODULE 5 : PHYSIOLOGIE RENALE ET ACIDE-BASE</h1>
<p style={{ textAlign: "center" }}>Module : Physiologie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer la filtration glomérulaire et son autorégulation</p>
<p>2. Décrire la réabsorption et la sécrétion le long du néphron, segment par segment</p>
<p>3. Expliquer la concentration et la dilution de l'urine, ADH et aldostérone</p>
<p>4. Expliquer la régulation du sodium, du potassium, du calcium et du pH</p>
<p>5. Différencier acidose et alcalose, respiratoire et métabolique</p>
<p>6. Répondre à un cas clinique d'insuffisance rénale et d'acidose</p>

<h2>📖 INTRODUCTION</h2>
<p>Le rein est l'organe de l'homéostasie par excellence. Il ne se contente pas de fabriquer l'urine. Il décide, minute par minute, combien d'eau, de sodium, de potassium, d'acide, de calcium le corps garde ou élimine, pour que le milieu intérieur reste stable malgré les repas, la soif, la sueur, la diarrhée, l'effort.</p>
<p>Pour cela, il filtre une quantité énorme, 180 litres par jour, puis il réabsorbe plus de 99 pour cent, en ajustant finement ce qui reste. C'est une stratégie coûteuse en énergie, mais qui permet un contrôle très précis et rapide. Comprendre le néphron segment par segment, c'est comprendre les diurétiques, l'hypertension, les oedèmes, les troubles des sels et de l'acidité.</p>

<h2>1. LA FILTRATION GLOMÉRULAIRE</h2>
<p>Le sang arrive au glomérule par l'artériole afférente, sous pression. La paroi des capillaires glomérulaires, la membrane basale et les podocytes, cellules avec des prolongements en forme de pieds, forment un filtre qui laisse passer l'eau et les petites molécules, glucose, urée, créatinine, sels, mais retient les cellules et les grosses protéines, albumine. Le liquide filtré, l'urine primitive, a presque la même composition que le plasma sans protéines.</p>
<p>La force qui filtre est la pression hydrostatique dans le capillaire, environ 55 millimètres de mercure, qui pousse vers l'extérieur. Elle est opposée par la pression dans la capsule de Bowman, environ 15, et par la pression oncotique des protéines plasmatiques, environ 30, qui attire l'eau dans le sang. La pression nette de filtration est donc d'environ 10 millimètres de mercure, petite mais suffisante car la surface de filtration est immense.</p>
<p>Le <b>débit de filtration glomérulaire</b>, DFG, est d'environ 125 millilitres par minute, soit 180 litres par jour. Il diminue avec l'âge, dans l'insuffisance rénale. On l'estime en pratique à partir de la créatinine sanguine, un déchet des muscles filtré et peu réabsorbé : si la créatinine monte, le DFG baisse, en tenant compte de l'âge, du sexe, de la masse musculaire.</p>
<p>Le DFG est <b>autorégulé</b> : entre une pression artérielle moyenne d'environ 80 et 180, le rein maintient son débit sanguin et sa filtration presque constants, en ajustant le diamètre de l'artériole afférente, et par le rétrocontrôle tubulo-glomérulaire, où la macula densa, des cellules du tube distal collées au glomérule, détecte le sel qui arrive et ajuste la filtration. En dessous de 80, en choc par exemple, la filtration chute, on n'urine plus. Les anti-inflammatoires, qui bloquent les prostaglandines qui dilatent l'artériole afférente, peuvent faire chuter la filtration chez un patient déshydraté ou en insuffisance cardiaque.</p>

<h2>2. LE TUBE CONTOURNÉ PROXIMAL - LA RÉABSORPTION EN MASSE</h2>
<p>Juste après le glomérule, le tube proximal réabsorbe environ deux tiers de l'eau et du sodium filtrés, tout le glucose et les acides aminés normalement, la plupart des bicarbonates, du potassium, du calcium, des phosphates. C'est une réabsorption en masse, non régulée finement, qui suit surtout le sodium.</p>
<p>Le moteur est la pompe sodium-potassium du côté sanguin de la cellule tubulaire, qui fait sortir le sodium de la cellule vers le sang, créant un gradient qui fait entrer le sodium depuis la lumière du tube, couplé au glucose, aux acides aminés, aux bicarbonates, au chlorure. L'eau suit par osmose, à travers des canaux à eau toujours ouverts. Le liquide qui sort du tube proximal a le même volume réduit des deux tiers, mais la même osmolarité que le plasma, réabsorption isotonique.</p>
<p>Le glucose est réabsorbé par des transporteurs couplés au sodium, jusqu'à une capacité maximale. Si la glycémie dépasse environ 1,80 gramme par litre, les transporteurs sont saturés, le glucose reste dans le tube, entraîne de l'eau par osmose, diurèse osmotique, urines abondantes, soif, déshydratation, c'est ce qui se passe dans le diabète non contrôlé. Certains médicaments du diabète bloquent volontairement ce transporteur pour faire perdre du glucose dans l'urine.</p>
<p>Le tube proximal sécrète aussi des acides organiques, des médicaments, des toxines, du sang vers la lumière, pour les éliminer. La pénicilline est éliminée ainsi, très vite.</p>

<h2>3. L'ANSE DE HENLE - LE GRADIENT DE CONCENTRATION</h2>
<p>L'anse de Henle plonge dans la médulla puis remonte. Sa branche descendante est perméable à l'eau, l'eau sort vers la médulla concentrée, le liquide tubulaire se concentre. Sa branche ascendante épaisse est imperméable à l'eau, mais elle réabsorbe activement le sodium, le potassium et le chlorure, par un cotransporteur, donc le liquide tubulaire se dilue, et le sel s'accumule dans la médulla.</p>
<p>C'est le système de <b>multiplication par contre-courant</b> : il crée un gradient de concentration croissant dans la médulla, d'environ 300 milliosmoles au cortex, comme le plasma, jusqu'à 1200 au fond de la médulla. Ce gradient est la réserve qui permettra plus loin de concentrer l'urine et d'économiser l'eau.</p>
<p>Les diurétiques les plus puissants, comme le furosémide, bloquent le cotransporteur de la branche ascendante. Le sel reste dans le tube, l'eau suit, on urine beaucoup, le gradient médullaire s'effondre, on ne peut plus concentrer. On les utilise dans l'insuffisance cardiaque avec oedèmes, l'oedème pulmonaire, l'hypertension. Ils font perdre aussi du potassium, risque d'hypokaliémie.</p>
<p>Le liquide qui sort de l'anse est dilué, environ 100 milliosmoles, car on a enlevé du sel sans eau.</p>

<h2>4. LE TUBE DISTAL ET LE TUBE COLLECTEUR - LE RÉGLAGE FIN</h2>
<p>Le tube contourné distal réabsorbe encore du sodium et du chlorure, par un cotransporteur bloqué par les diurétiques thiazidiques, utilisés dans l'hypertension. Il réabsorbe aussi du calcium, sous contrôle de la parathormone.</p>
<p>Le tube collecteur est le lieu du réglage fin, sous contrôle hormonal, selon les besoins du corps. Il traverse le cortex puis la médulla concentrée.</p>
<p>Les cellules principales du tube collecteur réabsorbent le sodium, par des canaux, et sécrètent le potassium, sous l'action de l'<b>aldostérone</b>, hormone de la surrénale. L'aldostérone augmente le nombre de canaux sodium et de pompes sodium-potassium, donc on garde le sodium et l'eau, la tension monte, et on jette le potassium. Elle est libérée quand le volume ou la tension baisse, par le système rénine-angiotensine, et quand le potassium sanguin monte. Les médicaments qui bloquent l'aldostérone ou ses canaux sont des diurétiques épargneurs de potassium.</p>
<p>La perméabilité à l'eau du tube collecteur dépend de l'<b>ADH</b>, hormone antidiurétique, vasopressine, libérée par l'hypophyse postérieure quand l'osmolarité du sang monte, on a soif, ou quand le volume baisse beaucoup. L'ADH fait insérer des canaux à eau, aquaporines, dans la membrane. L'eau sort alors du tube vers la médulla concentrée, par osmose, l'urine devient petite en volume et très concentrée, jusqu'à 1200 milliosmoles, on économise l'eau.</p>
<p>Sans ADH, les canaux à eau sont retirés, le tube collecteur est imperméable à l'eau, l'eau reste dans le tube, l'urine est abondante et très diluée, jusqu'à 50 milliosmoles, on élimine l'excès d'eau. C'est ce qui se passe quand on boit beaucoup d'eau, l'ADH est freinée. Dans le diabète insipide, pas d'ADH ou rein insensible à l'ADH, on urine des litres d'urine diluée, soif intense, déshydratation si on ne boit pas.</p>
<p>Donc le rein peut fabriquer une urine très diluée ou très concentrée, selon l'ADH, en utilisant le gradient médullaire créé par l'anse de Henle. Il sépare ainsi la régulation de l'eau, par l'ADH et la soif, et la régulation du sodium et du volume, par l'aldostérone et le système rénine-angiotensine, même si les deux sont liées.</p>

<h2>5. RÉGULATION DU SODIUM, DU POTASSIUM ET DU VOLUME</h2>
<p>Le sodium est le principal cation extracellulaire, il détermine le volume extracellulaire et la tension à long terme. Quand on mange salé, le volume augmente un peu, la tension monte un peu, le rein élimine l'excès de sodium en quelques jours, par augmentation de la filtration et diminution de la réabsorption, aidé par une hormone du coeur, le peptide natriurétique, libéré quand les oreillettes sont étirées. Quand on perd du sel et de l'eau, diarrhée, sueur, saignement, le système rénine-angiotensine-aldostérone et l'ADH gardent sel et eau, la soif et l'appétit pour le sel augmentent.</p>
<p>Le potassium est surtout intracellulaire, mais sa concentration sanguine, 3,5 à 5 millimoles par litre, est critique pour le coeur et les muscles. On en mange environ 100 millimoles par jour, le rein doit en éliminer autant. L'essentiel de la régulation se fait dans le tube collecteur, sécrétion sous l'action de l'aldostérone, du débit tubulaire, et du potassium sanguin lui-même. L'insuline et l'adrénaline font entrer le potassium dans les cellules, baissant transitoirement le potassium sanguin, on utilise l'insuline pour traiter une hyperkaliémie grave en urgence, en attendant d'éliminer le potassium.</p>
<p>L'acidose fait sortir le potassium des cellules, hyperkaliémie, l'alcalose le fait entrer, hypokaliémie. Il faut toujours interpréter potassium et pH ensemble.</p>

<h2>6. L'ÉQUILIBRE ACIDE-BASE</h2>
<p>Le pH du sang artériel est maintenu entre 7,35 et 7,45, très légèrement alcalin. En dessous, acidose, au-dessus, alcalose. Les enzymes, les protéines, le coeur, le cerveau sont très sensibles au pH.</p>
<p>Le corps produit des acides en permanence. Du dioxyde de carbone, acide volatil, éliminé par les poumons, environ 15 000 millimoles par jour. Et des acides fixes, sulfurique, phosphorique, lactique, cétonique, environ 70 millimoles par jour, éliminés par le rein.</p>
<p>Trois systèmes défendent le pH. D'abord les <b>tampons</b> chimiques, immédiats, surtout le système bicarbonates et dioxyde de carbone dans le sang, les protéines, l'hémoglobine, les phosphates. Un tampon absorbe un excès d'acide ou de base en changeant peu le pH.</p>
<p>Ensuite les <b>poumons</b>, en minutes : si le sang devient acide, la ventilation augmente, on expire plus de dioxyde de carbone, l'acidité baisse. Si le sang devient alcalin, la ventilation diminue, on garde du dioxyde de carbone. C'est la compensation respiratoire.</p>
<p>Enfin le <b>rein</b>, en heures à jours, le plus puissant à long terme : il réabsorbe presque tous les bicarbonates filtrés, sinon on les perdrait et on deviendrait acide, il fabrique de nouveaux bicarbonates, et il élimine les ions hydrogène, acides, dans l'urine, tamponnés par l'ammoniac et les phosphates, car l'urine ne peut pas devenir infiniment acide. L'urine normale est plutôt acide, pH environ 6.</p>
<p>On classe les troubles selon la cause première. <b>Acidose respiratoire :</b> hypoventilation, dioxyde de carbone monte, pH baisse. BPCO décompensée, overdose de morphine, obstruction. Le rein compense en gardant des bicarbonates, qui montent. <b>Alcalose respiratoire :</b> hyperventilation, dioxyde de carbone baisse, pH monte. Anxiété, douleur, fièvre, altitude, embolie pulmonaire débutante. Fourmis, vertiges.</p>
<p><b>Acidose métabolique :</b> perte de bicarbonates, diarrhée, ou production d'acides, acidocétose diabétique, acidose lactique en choc, insuffisance rénale qui n'élimine plus les acides. Le pH baisse, les bicarbonates baissent, les poumons compensent en hyperventilant, respiration ample et rapide, de Kussmaul dans l'acidocétose, le dioxyde de carbone baisse. <b>Alcalose métabolique :</b> perte d'acide, vomissements abondants d'acide gastrique, diurétiques, excès d'aldostérone. Bicarbonates montent, pH monte, les poumons compensent en hypoventilant un peu, limité par le besoin d'oxygène.</p>
<p>Pour interpréter un gaz du sang, on regarde d'abord le pH, acide ou alcalin, puis le dioxyde de carbone, respiratoire, puis les bicarbonates, métabolique, et on vérifie si la compensation va dans le bon sens et est appropriée, ou s'il y a deux troubles à la fois.</p>

<h2>7. AUTRES FONCTIONS DU REIN</h2>
<p>Le rein fabrique l'<b>érythropoïétine</b> quand l'oxygène baisse, pour stimuler la moelle à fabriquer des globules rouges. Il active la <b>vitamine D</b>, pour absorber le calcium dans l'intestin et minéraliser l'os, en lien avec la parathormone qui augmente le calcium sanguin et fait éliminer les phosphates. Il dégrade et élimine des hormones, des médicaments, des toxines. Il peut fabriquer du glucose en jeûne prolongé.</p>
<p>Dans l'insuffisance rénale chronique, toutes ces fonctions tombent : anémie par manque d'EPO, os fragiles par manque de vitamine D active et excès de phosphates, acidose, hyperkaliémie, hypertension, oedèmes, accumulation d'urée et de toxines, nausées, démangeaisons, confusion.</p>

<h2>8. SIGNES CLINIQUES ET EXAMENS</h2>
<p><b>Insuffisance Rénale Aiguë :</b> Chute brutale du DFG en jours, créatinine qui monte, urines qui diminuent, hyperkaliémie, acidose, surcharge en eau. Causes : prérénale, baisse de perfusion, déshydratation, choc, insuffisance cardiaque, le rein lui-même est sain au début et récupère si on reperfuse. Rénale, nécrose tubulaire par ischémie prolongée ou toxique, médicaments, glomérulonéphrite. Postrénale, obstacle sur les voies urinaires, prostate, calcul bilatéral, vessie bloquée, il faut déboucher, sonde urinaire. On cherche toujours un obstacle par échographie.</p>
<p><b>Examens :</b> Créatinine, urée, DFG estimé, ionogramme, sodium, potassium, bicarbonates, calcium, phosphates, gaz du sang, analyse d'urine, protéines, sang, leucocytes, rapport protéines sur créatinine urinaire pour quantifier la protéinurie, échographie rénale, taille des reins, dilatation, Doppler.</p>
<p>Une protéinurie importante signe une atteinte glomérulaire. Une hématurie, sang dans l'urine, peut venir du glomérule, globules rouges déformés, cylindres, ou des voies urinaires, calcul, infection, tumeur, il faut toujours l'explorer, surtout sans douleur chez l'adulte, cancer de la vessie ou du rein jusqu'à preuve du contraire.</p>

<h2>9. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un homme de 22 ans, diabétique de type 1, a arrêté son insuline depuis 2 jours car il était malade et mangeait peu. Il arrive essoufflé, respiration ample et rapide, haleine fruitée, nausées, vomissements, douleur abdominale, soif intense, il a uriné beaucoup les jours précédents, maintenant il est déshydraté, tension basse, pouls rapide. Glycémie très élevée, gaz du sang : pH 7,15, bicarbonates très bas, dioxyde de carbone bas. Potassium sanguin à la limite haute. Urines : glucose et corps cétoniques en grande quantité.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le trouble acide-base, et sa cause ?</p>
<p>Q2 : Explique la respiration ample, la déshydratation et le potassium.</p>
<p>Q3 : Quels sont les principes du traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Acidose métabolique grave, par acidocétose diabétique.</b> pH bas, bicarbonates bas, donc métabolique, dioxyde de carbone bas, donc compensation respiratoire appropriée. Cause : sans insuline, les cellules ne peuvent pas utiliser le glucose malgré une glycémie très élevée, le corps brûle les graisses en masse, le foie fabrique des corps cétoniques, qui sont des acides, ils consomment les bicarbonates tampons, le pH chute.</p>
<p><b>R2 : La respiration ample et rapide, de Kussmaul, est la compensation respiratoire : les chémorécepteurs détectent l'acidité, la ventilation augmente, on expire du dioxyde de carbone pour faire remonter le pH, et l'haleine fruitée est l'acétone, un corps cétonique volatil.</b> La déshydratation vient de la diurèse osmotique : le glucose filtré dépasse la capacité de réabsorption du tube proximal, reste dans le tube, entraîne eau et sels, urines abondantes, plus vomissements, plus respiration rapide. Le potassium sanguin est normal haut malgré un déficit total en potassium dans le corps, car l'acidose et le manque d'insuline font sortir le potassium des cellules vers le sang, et la déshydratation concentre. Quand on traitera par insuline et que le pH remontera, le potassium rentrera dans les cellules et chutera, il faudra en apporter.</p>
<p><b>R3 : Urgence, réhydratation intraveineuse par sérum physiologique pour restaurer le volume et la perfusion rénale, insuline intraveineuse en perfusion continue pour arrêter la production de corps cétoniques et faire entrer le glucose dans les cellules, apport de potassium dès que le potassium sanguin le permet et que le rein urine, surveillance très rapprochée glycémie, potassium, gaz du sang, conscience, chercher et traiter le facteur déclenchant, infection le plus souvent.</b> On ne donne pas de bicarbonates en général, sauf acidose extrême, car traiter la cause par l'insuline et la réhydratation corrige l'acidose. Le risque est l'oedème cérébral, surtout chez l'enfant, si on corrige trop vite.</p>

<h2>10. POINTS CLÉS À RETENIR</h2>
<p>✅ Filtration 180 litres par jour, DFG environ 125 millilitres par minute, autorégulé, créatinine monte quand DFG baisse. Protéines et sang dans l'urine égale filtre abîmé.</p>
<p>✅ Tube proximal réabsorbe deux tiers en masse, tout le glucose normalement. Anse de Henle crée le gradient médullaire. Tube collecteur réglage fin, aldostérone garde sodium et jette potassium, ADH garde l'eau.</p>
<p>✅ Diurétiques : furosémide anse, très puissant, thiazidiques tube distal, épargneurs de potassium tube collecteur. Tous font perdre du sel et de l'eau, attention potassium.</p>
<p>✅ pH 7,35 à 7,45. Tampons immédiats, poumons minutes par le dioxyde de carbone, rein heures à jours par bicarbonates et élimination d'acide.</p>
<p>✅ Acidose respiratoire dioxyde de carbone monte. Alcalose respiratoire dioxyde de carbone baisse. Acidose métabolique bicarbonates baissent. Alcalose métabolique bicarbonates montent. Toujours regarder pH, puis dioxyde de carbone, puis bicarbonates.</p>
<p>✅ Rein fabrique EPO, active vitamine D, régule tension à long terme par le volume et le système rénine-angiotensine.</p>

<h2>11. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le DFG normal est environ : A) 12 millilitres par minute B) 125 millilitres par minute C) 500 millilitres par minute. Réponse : B</p>
<p><b>Q2 :</b> L'ADH agit surtout sur : A) Le glomérule B) Le tube collecteur, perméabilité à l'eau C) L'anse descendante. Réponse : B</p>
<p><b>Q3 :</b> Le furosémide bloque : A) Le tube proximal B) La branche ascendante de l'anse de Henle C) Le glomérule. Réponse : B</p>
<p><b>Q4 :</b> Une acidose métabolique a : A) pH bas, bicarbonates bas B) pH haut, bicarbonates hauts C) pH bas, dioxyde de carbone haut comme cause première. Réponse : A</p>
<p><b>Q5 :</b> L'aldostérone fait : A) Garder le potassium, jeter le sodium B) Garder le sodium, jeter le potassium C) Garder l'eau sans sel. Réponse : B</p>
</div>
  {/* ============ PHYSIOLOGIE MODULE 6 : DIGESTIVE ENDOCRINE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🍽️ PHYSIOLOGIE - MODULE 6 : DIGESTION, HORMONES ET METABOLISME</h1>
<p style={{ textAlign: "center" }}>Module : Physiologie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer la motilité digestive, les sécrétions et leur contrôle nerveux et hormonal</p>
<p>2. Expliquer la digestion et l'absorption des glucides, protéines, lipides, eau et vitamines</p>
<p>3. Expliquer la régulation de la glycémie, insuline et glucagon, en repas et en jeûne</p>
<p>4. Expliquer le métabolisme énergétique, le rôle du foie, du muscle et du tissu adipeux</p>
<p>5. Expliquer la régulation de la température, de la faim et de la soif</p>
<p>6. Répondre à un cas clinique d'hypoglycémie et de malabsorption</p>

<h2>📖 INTRODUCTION</h2>
<p>Nous mangeons par intermittence, quelques repas par jour, mais nos cellules ont besoin d'énergie en permanence, surtout le cerveau, qui consomme du glucose jour et nuit et n'en stocke presque pas. Le système digestif transforme les aliments en nutriments absorbables, le foie les trie, les stocke, les transforme, les hormones décident si on stocke ou si on déstocke, selon qu'on vient de manger ou qu'on jeûne.</p>
<p>C'est une économie très bien gérée : en période d'abondance, on stocke sous forme de glycogène dans le foie et les muscles, et de graisse dans le tissu adipeux. En période de jeûne, on déstocke, on fabrique du glucose, on brûle les graisses. Quand cette régulation se casse, diabète, obésité, dénutrition, les conséquences touchent tout le corps.</p>

<h2>1. MOTILITÉ ET CONTRÔLE DU TUBE DIGESTIF</h2>
<p>Le tube digestif a son propre système nerveux, le système nerveux entérique, des centaines de millions de neurones dans sa paroi, qui coordonnent motilité et sécrétions localement, sous modulation du système autonome : le parasympathique, nerf vague, stimule digestion, motilité et sécrétions, repos et digestion. Le sympathique les inhibe, en situation d'alerte, le sang est détourné vers les muscles.</p>
<p>Le <b>péristaltisme</b> propulse le contenu vers l'avant : contraction derrière le bol, relâchement devant. La <b>segmentation</b>, dans l'intestin grêle, malaxe et mélange avec les sécrétions, sans avancer beaucoup, pour favoriser le contact avec la muqueuse absorbante. Les sphincters, pylore, sphincter d'Oddi, valve iléo-caecale, sphincters anaux, contrôlent le passage d'un segment à l'autre et empêchent les reflux.</p>
<p>Entre les repas, un complexe moteur migrant balaie l'estomac et l'intestin grêle toutes les 1 à 2 heures, pour nettoyer les résidus et les bactéries vers le côlon. C'est le bruit de ventre quand on a faim.</p>
<p>Les hormones digestives coordonnent à distance. La <b>gastrine</b>, libérée par l'estomac quand il se distend et quand des protéines arrivent, stimule la sécrétion d'acide gastrique. La <b>sécrétine</b>, libérée par le duodénum quand l'acide arrive, stimule le pancréas à sécréter des bicarbonates pour neutraliser, et freine l'estomac. La <b>cholécystokinine, CCK</b>, libérée quand des graisses et des protéines arrivent dans le duodénum, fait contracter la vésicule biliaire, relâche le sphincter d'Oddi, stimule les enzymes pancréatiques, ralentit la vidange gastrique, et donne un signal de satiété. La <b>ghréline</b>, fabriquée par l'estomac vide, stimule la faim. La <b>leptine</b>, fabriquée par le tissu adipeux proportionnellement à la masse grasse, dit au cerveau que les réserves sont suffisantes, diminue la faim à long terme.</p>

<h2>2. SÉCRÉTIONS DIGESTIVES</h2>
<p>On sécrète environ 7 litres de liquides digestifs par jour, salive, suc gastrique, bile, suc pancréatique, sécrétions intestinales, et on réabsorbe presque tout, il ne reste que 100 millilitres dans les selles. Une diarrhée importante peut donc déshydrater vite.</p>
<p>La <b>salive</b> : eau, mucus, amylase pour l'amidon, lysozyme antibactérien, bicarbonates. Sa sécrétion est stimulée par la vue, l'odeur, la pensée de la nourriture, phase céphalique, et par la présence d'aliments dans la bouche.</p>
<p>Le <b>suc gastrique</b> : acide chlorhydrique, qui déplie les protéines, active la pepsine, tue les microbes, pepsine qui coupe les protéines, mucus et bicarbonates qui protègent la paroi, facteur intrinsèque, indispensable pour absorber la vitamine B12 dans l'iléon. Sans facteur intrinsèque, après ablation de l'estomac ou maladie auto-immune, anémie par manque de B12, avec troubles neurologiques. La sécrétion acide est stimulée par la gastrine, l'histamine et l'acétylcholine, freinée par la somatostatine et l'acidité elle-même. Les médicaments inhibiteurs de la pompe à protons bloquent la dernière étape de la sécrétion acide, très efficaces dans l'ulcère et le reflux.</p>
<p>La <b>bile</b> : fabriquée par le foie, stockée dans la vésicule, contient des sels biliaires, qui émulsionnent les graisses, du cholestérol, de la bilirubine, déchet jaune de la destruction des globules rouges. Les sels biliaires sont réabsorbés dans l'iléon et recyclés vers le foie, cycle entéro-hépatique, plusieurs fois par repas. Si la bile n'arrive pas dans l'intestin, calcul qui bouche, les graisses sont mal digérées, selles grasses, pâles, malodorantes, et la bilirubine s'accumule dans le sang, jaunisse, urines foncées, selles décolorées.</p>
<p>Le <b>suc pancréatique</b> : bicarbonates pour neutraliser l'acide, et enzymes très puissantes, amylase pour les glucides, lipase pour les graisses, protéases pour les protéines, sécrétées sous forme inactive pour ne pas digérer le pancréas lui-même, activées dans le duodénum. Si elles s'activent dans le pancréas, pancréatite aiguë, le pancréas se digère lui-même, douleur atroce, urgence.</p>

<h2>3. DIGESTION ET ABSORPTION</h2>
<p><b>Les Glucides :</b> L'amidon est coupé par l'amylase salivaire puis pancréatique en maltose, puis les enzymes de la bordure en brosse de l'intestin finissent en glucose, galactose, fructose. Le glucose et le galactose sont absorbés par transport couplé au sodium, le fructose par diffusion facilitée. Ils partent par la veine porte vers le foie. Le lactose, sucre du lait, est coupé par la lactase, qui diminue souvent chez l'adulte, intolérance au lactose, ballonnements, diarrhée après le lait, les bactéries du côlon fermentent le lactose non absorbé. Les fibres, cellulose, ne sont pas digérées par nos enzymes, elles sont fermentées par le microbiote du côlon en acides gras à chaîne courte, absorbés, et elles augmentent le volume des selles, favorisent le transit.</p>
<p><b>Les Protéines :</b> Coupées par la pepsine dans l'estomac, puis par les protéases pancréatiques et intestinales en acides aminés et petits peptides, absorbés par transport couplé au sodium ou à l'hydrogène, vers la veine porte. Il y a 9 acides aminés essentiels que nous ne savons pas fabriquer et qui doivent venir de l'alimentation.</p>
<p><b>Les Lipides :</b> Les graisses sont insolubles dans l'eau, c'est le problème. Elles sont émulsionnées par les sels biliaires en petites gouttelettes, la lipase pancréatique les coupe en acides gras et monoglycérides, qui forment des micelles avec les sels biliaires, traversent la membrane de la cellule intestinale, y sont réassemblés en triglycérides, emballés avec des protéines en chylomicrons, de grosses particules qui partent non pas dans le sang portal, mais dans la lymphe, puis rejoignent le sang veineux. C'est pour ça qu'un repas gras rend le sérum lactescent quelques heures après.</p>
<p>Les vitamines liposolubles, A, D, E, K, suivent les graisses, elles ont besoin de bile et de lipase pour être absorbées. Une malabsorption des graisses donne des carences en ces vitamines : troubles de la vision nocturne, os fragiles, troubles de la coagulation pour la vitamine K.</p>
<p><b>L'Eau et les Électrolytes :</b> On absorbe environ 9 litres par jour, apports plus sécrétions, surtout dans l'intestin grêle, le côlon absorbe le reste, environ 1 litre et demi, et concentre les selles. Le sodium est absorbé activement, l'eau suit par osmose, le chlorure et les bicarbonates s'échangent. Dans le choléra et certaines diarrhées infectieuses, une toxine fait sécréter massivement du chlorure et de l'eau par l'intestin, diarrhée profuse, déshydratation mortelle sans réhydratation. La solution de réhydratation orale utilise le cotransport sodium-glucose, qui reste fonctionnel, pour faire absorber sel et eau.</p>
<p><b>Le Fer :</b> Absorbé surtout dans le duodénum, mieux sous forme héminique de la viande, aidé par la vitamine C, gêné par le thé, le calcium, les fibres en excès. Son absorption est régulée selon les réserves, par une hormone du foie, l'hepcidine. On perd du fer par les saignements, les règles, la grossesse, d'où les carences fréquentes chez la femme.</p>
<p><b>Le Calcium :</b> Absorbé dans l'intestin, activement sous contrôle de la vitamine D active, et passivement. La parathormone augmente le calcium sanguin en agissant sur l'os, le rein et, via la vitamine D, l'intestin.</p>
<p><b>La Vitamine B12 :</b> Liée au facteur intrinsèque de l'estomac, absorbée dans l'iléon terminal. Les réserves hépatiques durent des années, la carence met longtemps à apparaître. Les folates, vitamine B9, sont absorbés dans le jéjunum, réserves de quelques mois, importants pour la fabrication des globules rouges et le développement du tube neural du foetus, supplémentation avant et pendant la grossesse.</p>

<h2>4. LE FOIE, CENTRE MÉTABOLIQUE</h2>
<p>Tout le sang de l'intestin passe d'abord par le foie par la veine porte. Le foie trie : il stocke le glucose en glycogène, il fabrique des protéines plasmatiques, albumine, facteurs de coagulation, il transforme les acides aminés, il fabrique l'urée à partir de l'ammoniac toxique, qui sera éliminée par le rein, il fabrique et dégrade le cholestérol, il fabrique la bile, il détoxifie l'alcool, les médicaments, par des enzymes qui les rendent solubles pour être éliminés, il stocke les vitamines A, D, B12, le fer, il détruit les vieux globules rouges avec la rate.</p>
<p>Quand le foie ne fonctionne plus, cirrhose, insuffisance hépatique : jaunisse, oedèmes par manque d'albumine, saignements par manque de facteurs de coagulation, confusion par accumulation d'ammoniac, encéphalopathie hépatique, ventre gonflé d'eau, ascite, par hypertension portale et manque d'albumine.</p>

<h2>5. RÉGULATION DE LA GLYCÉMIE</h2>
<p>La glycémie à jeun est maintenue autour de 0,8 à 1,1 gramme par litre, malgré le jeûne nocturne, grâce au foie qui libère du glucose. Après un repas, elle monte, mais rarement au-dessus de 1,4 chez le sujet sain, grâce à l'insuline.</p>
<p><b>Après un repas, état nourri :</b> Le glucose absorbé arrive au foie, la glycémie monte, les cellules bêta du pancréas libèrent l'insuline, les cellules alpha freinent le glucagon. L'insuline fait entrer le glucose dans les muscles et le tissu adipeux par les transporteurs GLUT4, stimule la fabrication de glycogène dans le foie et les muscles, la fabrication de graisses à partir du glucose en excès, la fabrication de protéines, et elle freine la destruction des graisses et des protéines. C'est une hormone de stockage et de construction, anabolique.</p>
<p><b>Entre les repas et en jeûne :</b> La glycémie tend à baisser, l'insuline baisse, le glucagon monte. Le foie dégrade son glycogène en glucose, glycogénolyse, et fabrique du glucose nouveau à partir d'acides aminés, de lactate, de glycérol, néoglucogenèse. Le tissu adipeux libère des acides gras, brûlés par les muscles et le coeur, ce qui épargne le glucose pour le cerveau. Si le jeûne se prolonge, le foie fabrique des corps cétoniques à partir des graisses, que le cerveau peut utiliser en partie, ce qui épargne les protéines musculaires.</p>
<p>Le cerveau est prioritaire : il consomme environ 120 grammes de glucose par jour, il ne stocke pas, il ne brûle pas les acides gras. L'hypoglycémie donne d'abord des signes d'alerte sympathique, sueurs, tremblements, palpitations, faim, puis des signes de souffrance cérébrale, confusion, troubles du comportement, convulsions, coma. Le corps se défend par le glucagon, l'adrénaline, le cortisol, l'hormone de croissance, qui font monter la glycémie.</p>
<p>Dans le diabète de type 2, les muscles et le foie résistent à l'insuline, le foie produit trop de glucose même à jeun, le pancréas compense en fabriquant plus d'insuline, puis s'épuise. L'exercice physique améliore la sensibilité à l'insuline, indépendamment de la perte de poids, le muscle qui se contracte fait entrer le glucose même sans insuline.</p>

<h2>6. MÉTABOLISME ÉNERGÉTIQUE, TEMPÉRATURE, FAIM ET SOIF</h2>
<p>L'énergie des aliments est mesurée en kilocalories. Les glucides et protéines apportent environ 4 kilocalories par gramme, les lipides 9, l'alcool 7. Le métabolisme de base, l'énergie dépensée au repos, à jeun, au chaud, pour maintenir les fonctions vitales, est d'environ 1500 à 1800 kilocalories par jour chez l'adulte, selon la masse musculaire, l'âge, le sexe, les hormones thyroïdiennes qui règlent la vitesse métabolique. S'y ajoutent l'activité physique, très variable, et l'effet thermique des aliments.</p>
<p>Si les apports dépassent durablement les dépenses, on stocke en graisse, prise de poids, obésité, avec résistance à l'insuline, hypertension, apnée du sommeil, arthrose. Si les apports sont insuffisants, on puise dans les réserves, puis dans les protéines musculaires, dénutrition, fonte musculaire, infections, mauvaise cicatrisation.</p>
<p>La <b>température corporelle</b> est régulée par l'hypothalamus, consigne autour de 37 degrés. Production de chaleur par le métabolisme, surtout muscles et foie, frissons. Perte de chaleur par la peau, vasodilatation, transpiration, respiration. La fièvre est une augmentation de la consigne par des substances pyrogènes lors d'une infection, on frissonne pour monter à la nouvelle consigne, puis on transpire quand elle redescend. L'hyperthermie d'effort ou de coup de chaleur est différente, la consigne est normale mais la production dépasse les pertes, danger vital.</p>
<p>La <b>faim et la satiété</b> sont régulées par l'hypothalamus, qui intègre des signaux à court terme, distension de l'estomac, hormones intestinales CCK, glycémie, et à long terme, leptine du tissu adipeux, insuline. La <b>soif</b> est déclenchée par l'augmentation de l'osmolarité du sang, détectée par l'hypothalamus, et par la baisse de volume, via l'angiotensine. Boire diminue la soif avant même que l'eau soit absorbée, par des récepteurs de la bouche et de l'estomac, pour éviter de trop boire.</p>

<h2>7. SIGNES CLINIQUES</h2>
<p><b>La Malabsorption :</b> Diarrhée chronique, selles grasses, perte de poids malgré un appétit conservé, carences, anémie, os fragiles, oedèmes par manque de protéines. Causes : maladie coeliaque, insuffisance pancréatique, maladie de Crohn, ablation d'intestin, pullulation bactérienne.</p>
<p><b>L'Hypoglycémie :</b> Surtout chez le diabétique traité par insuline ou sulfamides, repas sauté, effort, alcool. Sueurs, tremblements, faim, confusion. Traitement : sucre rapide par la bouche si conscient, sinon glucagon ou glucose intraveineux. Toujours chercher la cause.</p>
<p><b>Le Syndrome Métabolique :</b> Tour de taille augmenté, hypertension, glycémie à jeun élevée, triglycérides élevés, bon cholestérol bas. Il annonce un risque élevé de diabète de type 2 et de maladies cardiovasculaires. Le traitement est d'abord le mode de vie.</p>

<h2>8. EXAMENS</h2>
<p><b>Glycémie, HbA1c, bilan lipidique :</b> Cholestérol total, LDL, le mauvais qui dépose dans les artères, HDL, le bon qui ramène au foie, triglycérides.</p>
<p><b>Bilan hépatique :</b> Transaminases, enzymes qui augmentent quand les cellules du foie souffrent, bilirubine, phosphatases alcalines, albumine, temps de coagulation pour la fonction de synthèse.</p>
<p><b>Tests d'absorption :</b> Recherche de graisses dans les selles, anticorps de la maladie coeliaque, vitamine B12, folates, fer, vitamine D.</p>
<p><b>Endoscopies et biopsies :</b> Gastroscopie, coloscopie, biopsie du grêle dans la maladie coeliaque, villosités atrophiées.</p>

<h2>9. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Une femme de 35 ans a depuis des années des diarrhées, des ballonnements, des douleurs abdominales, une fatigue, une perte de poids de 6 kilos malgré un bon appétit. Elle est pâle, elle a des aphtes dans la bouche, des ongles cassants. Le bilan montre une anémie par manque de fer et de folates, une vitamine D basse. Les symptômes s'améliorent quand elle arrête le pain et les pâtes pendant des vacances, et reviennent quand elle en remange.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic le plus probable ?</p>
<p>Q2 : Explique la malabsorption et les carences par la physiologie intestinale.</p>
<p>Q3 : Comment confirmer, et quel est le traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Maladie coeliaque, intolérance immunitaire au gluten.</b> Pourquoi ? Diarrhée chronique, ballonnements, perte de poids, malabsorption avec carences multiples, aphtes, amélioration sans gluten, rechute avec gluten, chez une femme jeune.</p>
<p><b>R2 : Le gluten, protéine du blé, de l'orge, du seigle, déclenche chez les personnes génétiquement prédisposées une réaction immunitaire qui détruit les villosités de l'intestin grêle proximal, là où on absorbe le fer, les folates, le calcium.</b> La surface d'absorption s'effondre, les nutriments, l'eau, les sels restent dans la lumière, diarrhée osmotique et par malabsorption, fermentation par les bactéries, ballonnements. D'où anémie ferriprive et par manque de folates, vitamine D basse et os fragiles, perte de poids. La vitamine B12, absorbée dans l'iléon, plus loin, est souvent moins touchée au début.</p>
<p><b>R3 : Dosage des anticorps spécifiques dans le sang, anti-transglutaminase, en mangeant du gluten, puis biopsie du duodénum par gastroscopie, qui montre l'atrophie villositaire.</b> Traitement : régime sans gluten strict à vie, avec aide d'une diététicienne, correction des carences, fer, folates, vitamine D, calcium, surveillance de la densité osseuse, dépistage d'autres maladies auto-immunes associées, thyroïde, diabète de type 1. Sous régime, les villosités repoussent en quelques mois, les symptômes disparaissent, les carences se corrigent. Sans régime, risque de dénutrition, d'ostéoporose, d'infertilité, et, rarement, de lymphome intestinal.</p>

<h2>10. POINTS CLÉS À RETENIR</h2>
<p>✅ Parasympathique stimule la digestion, sympathique l'inhibe. Gastrine acide, sécrétine bicarbonates, CCK vésicule et enzymes pancréatiques.</p>
<p>✅ Glucides en glucose, protéines en acides aminés, vers la veine porte et le foie. Lipides émulsionnés par la bile, micelles, chylomicrons vers la lymphe. Vitamines liposolubles A D E K suivent les graisses.</p>
<p>✅ On sécrète 7 litres par jour et on réabsorbe presque tout. Cotransport sodium-glucose est la base de la réhydratation orale.</p>
<p>✅ Insuline hormone de stockage après repas, glucagon hormone de déstockage en jeûne. Cerveau prioritaire pour le glucose. Hypoglycémie signes sympathiques puis cérébraux.</p>
<p>✅ Foie centre métabolique, glycogène, protéines, urée, bile, détoxification. Sans facteur intrinsèque gastrique, pas d'absorption de B12.</p>
<p>✅ Maladie coeliaque : gluten, atrophie villositaire, malabsorption, carences fer folates vitamine D, régime sans gluten à vie.</p>

<h2>11. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> La CCK fait surtout : A) Contracter la vésicule biliaire B) Baisser la glycémie C) Fabriquer l'urine. Réponse : A</p>
<p><b>Q2 :</b> Les lipides absorbés partent surtout par : A) La veine porte B) La lymphe en chylomicrons C) L'artère hépatique. Réponse : B</p>
<p><b>Q3 :</b> Après un repas, l'hormone dominante est : A) Le glucagon B) L'insuline C) L'adrénaline. Réponse : B</p>
<p><b>Q4 :</b> La vitamine B12 a besoin pour être absorbée : A) De la bile B) Du facteur intrinsèque gastrique C) De la lactase. Réponse : B</p>
<p><b>Q5 :</b> Le cerveau consomme surtout : A) Des acides gras B) Du glucose C) Des protéines. Réponse : B</p>
</div>
 {/* ============ PHYSIOLOGIE MODULE 7 : MUSCLE ET EXERCICE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>💪 PHYSIOLOGIE - MODULE 7 : MUSCLE ET EXERCICE</h1>
<p style={{ textAlign: "center" }}>Module : Physiologie | Niveau : 1ère Année | Durée : 50 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer le couplage excitation contraction dans le muscle squelettique</p>
<p>2. Différencier fibres lentes et rapides, métabolisme aérobie et anaérobie</p>
<p>3. Expliquer la fatigue musculaire, les courbatures et l'entraînement</p>
<p>4. Expliquer les adaptations cardiovasculaires et respiratoires à l'effort</p>
<p>5. Expliquer la thermorégulation à l'effort et les dangers de la chaleur</p>
<p>6. Répondre à un cas clinique de rhabdomyolyse et de coup de chaleur</p>

<h2>📖 INTRODUCTION</h2>
<p>Le muscle squelettique représente environ 40 pour cent du poids du corps. Au repos, il consomme peu. À l'effort intense, il peut consommer 50 fois plus d'oxygène, produire une quantité énorme de chaleur, d'acide, de dioxyde de carbone, et tout le corps doit s'adapter en quelques secondes : coeur, vaisseaux, poumons, hormones, température.</p>
<p>Comprendre la physiologie de l'exercice, c'est comprendre pourquoi on est essoufflé, pourquoi le coeur bat vite, pourquoi on transpire, pourquoi on a des courbatures, et pourquoi l'entraînement régulier protège contre le diabète, l'hypertension, l'ostéoporose, la dépression. L'inactivité, au contraire, est un facteur de risque majeur, au même titre que le tabac.</p>

<h2>1. LE COUPLAGE EXCITATION CONTRACTION</h2>
<p>Le motoneurone libère l'acétylcholine à la jonction neuromusculaire, la fibre musculaire se dépolarise, le potentiel d'action se propage à la surface et descend dans des invaginations, les tubules T, jusqu'au coeur de la fibre.</p>
<p>Cela ouvre des canaux calcium du réticulum sarcoplasmique, le réservoir de calcium de la cellule musculaire. Le calcium envahit le cytoplasme, se fixe sur la troponine, qui déplace la tropomyosine, qui démasque les sites de fixation de l'actine. Les têtes de myosine, chargées d'ATP, s'accrochent à l'actine, basculent en tirant, libèrent l'ADP et le phosphate, puis une nouvelle molécule d'ATP se fixe et les détache, et le cycle recommence, des centaines de fois par seconde, tant que le calcium et l'ATP sont présents. Les filaments d'actine glissent entre les filaments de myosine, les sarcomères raccourcissent, la fibre raccourcit, sans que les filaments eux-mêmes raccourcissent.</p>
<p>Quand le signal nerveux s'arrête, le calcium est repompé activement dans le réticulum, avec de l'ATP, les sites de l'actine sont remasqués, le muscle se relâche. La relaxation aussi coûte de l'énergie. Sans ATP, les têtes de myosine restent accrochées, rigidité, comme après la mort.</p>
<p>La force dépend du nombre de fibres recrutées et de la fréquence des stimulations. Une unité motrice, un motoneurone et toutes les fibres qu'il commande, se contracte en tout ou rien. Pour un effort léger, on recrute d'abord les petites unités lentes, résistantes à la fatigue. Pour un effort fort, on ajoute les grosses unités rapides, puissantes mais fatigables. Si les stimulations se répètent vite, les contractions se somment, jusqu'à une contraction soutenue, le tétanos physiologique, qui est la contraction normale volontaire, à ne pas confondre avec la maladie tétanos, infection qui bloque l'inhibition dans la moelle.</p>
<p>Types de contraction : isométrique, le muscle se contracte sans raccourcir, tenir une charge, pousser un mur. Isotonique concentrique, il raccourcit en soulevant. Excentrique, il s'allonge en freinant, descendre un escalier, poser lentement une charge. Les contractions excentriques inhabituelles abîment le plus les fibres et donnent le plus de courbatures.</p>

<h2>2. LES SOURCES D'ÉNERGIE DU MUSCLE</h2>
<p>Le muscle ne stocke que quelques secondes d'ATP. Il doit le refabriquer en permanence, par 3 voies qui se relaient selon l'intensité et la durée.</p>
<p><b>La phosphocréatine :</b> Réserve immédiate, elle redonne son phosphate à l'ADP pour refaire de l'ATP en une fraction de seconde, sans oxygène. Elle suffit pour environ 10 secondes d'effort maximal, un sprint, un saut, soulever une charge lourde. Elle se recharge au repos en quelques minutes.</p>
<p><b>La glycolyse anaérobie :</b> Le glucose, venu du sang ou du glycogène musculaire, est coupé en pyruvate, avec un petit gain d'ATP, sans oxygène. Si l'effort est intense et que l'oxygène ne suffit pas, le pyruvate est transformé en lactate, ce qui permet de continuer la glycolyse. Elle fournit l'énergie pour un effort intense de 30 secondes à 2 minutes, course de 400 mètres. Le lactate n'est pas un déchet toxique, c'est un carburant que le coeur et les fibres lentes peuvent brûler, et que le foie peut retransformer en glucose. L'acidité qui accompagne l'effort intense gêne les enzymes et la contraction, contribution à la fatigue.</p>
<p><b>Le métabolisme aérobie, oxydatif :</b> Dans les mitochondries, glucose, acides gras et, si besoin, acides aminés sont brûlés complètement avec l'oxygène en dioxyde de carbone et eau, avec un grand rendement en ATP, environ 30 par glucose contre 2 en anaérobie. Il est plus lent à se mettre en route, mais il peut durer des heures, tant qu'on apporte oxygène et carburants. C'est la voie de l'endurance, marche, course lente, vélo.</p>
<p>Au début d'un effort, il y a un déficit d'oxygène, le temps que le coeur et la ventilation augmentent, on utilise la phosphocréatine et la glycolyse. Après l'effort, on continue à consommer plus d'oxygène pour recharger la phosphocréatine, éliminer le lactate, restaurer les réserves, c'est la dette d'oxygène, on reste essoufflé quelques minutes.</p>

<h2>3. LES TYPES DE FIBRES MUSCULAIRES</h2>
<p>Les <b>fibres lentes, de type 1</b> : rouges, riches en myoglobine, la protéine qui stocke l'oxygène dans le muscle, en mitochondries et en capillaires, métabolisme aérobie, contraction lente, force modérée, très résistantes à la fatigue. Pour la posture, l'endurance, le marathon. Les muscles du dos et du mollet en sont riches.</p>
<p>Les <b>fibres rapides, de type 2</b> : plus pâles, moins de mitochondries, beaucoup de glycogène et d'enzymes glycolytiques, contraction rapide et puissante, fatigables. Pour le sprint, le saut, la force explosive. La proportion de fibres lentes et rapides est largement génétique, l'entraînement peut les adapter, augmenter les mitochondries et les capillaires, mais ne transforme pas complètement un sprinteur en marathonien.</p>

<h2>4. FATIGUE, COURBATURES ET ENTRAÎNEMENT</h2>
<p>La <b>fatigue musculaire</b> est la baisse de force malgré la volonté de continuer. Elle a des causes périphériques, dans le muscle : épuisement de la phosphocréatine et du glycogène, accumulation d'acide, de phosphate, de potassium hors des cellules, baisse du calcium libéré, et des causes centrales, le cerveau diminue la commande, sensation d'effort, motivation, douleur, chaleur. Elle protège contre les lésions irréversibles.</p>
<p>Les <b>courbatures</b>, douleurs musculaires retardées, apparaissent 24 à 48 heures après un effort inhabituel, surtout excentrique, et durent quelques jours. Ce n'est pas l'acide lactique, qui a disparu en une heure. Ce sont de micro-lésions des fibres et une inflammation de réparation. Elles diminuent quand on répète le même effort, le muscle s'adapte.</p>
<p>L'<b>entraînement en endurance</b> augmente le nombre de mitochondries, de capillaires, la capacité à brûler les graisses, le volume d'éjection du coeur, le volume sanguin, la sensibilité à l'insuline. Le coeur d'athlète bat lentement au repos, 40 à 50, car chaque battement éjecte beaucoup. L'<b>entraînement en force</b> augmente la taille des fibres, hypertrophie, par synthèse de protéines, sous l'action de la testostérone et de l'hormone de croissance, et améliore le recrutement nerveux. Sans entraînement, le muscle fond, atrophie, en quelques semaines d'immobilisation, et avec l'âge, sarcopénie, perte de masse et de force, qui augmente le risque de chute, d'où l'importance de l'activité et des protéines chez la personne âgée.</p>
<p>La <b>rhabdomyolyse</b> est la destruction massive de fibres musculaires, par effort extrême inhabituel, écrasement, chaleur, certains médicaments, infections. Le contenu des cellules se déverse dans le sang : myoglobine, qui colore les urines en brun rouge, thé, et peut boucher et abîmer les reins, potassium, qui peut troubler le coeur, enzymes musculaires CPK très élevées. Douleurs musculaires, faiblesse, urines foncées après un effort intense doivent alerter, hydratation abondante, surveillance rénale et du potassium.</p>

<h2>5. ADAPTATIONS CARDIOVASCULAIRES ET RESPIRATOIRES À L'EFFORT</h2>
<p>Dès le début de l'effort, même avant, par anticipation, le cortex et les récepteurs des muscles et articulations augmentent le sympathique et retirent le parasympathique.</p>
<p>Fréquence cardiaque et contractilité montent, retour veineux monte par la pompe musculaire et la respiration, volume d'éjection monte, débit cardiaque monte de 5 à 20 litres par minute ou plus. Les artérioles des muscles actifs se dilatent sous l'effet local du manque d'oxygène, de l'acidité, de la chaleur, du potassium, les artérioles des territoires inactifs, digestion, rein, se resserrent sous l'effet du sympathique, le sang est redistribué vers les muscles, le coeur et la peau pour la chaleur, le cerveau est protégé.</p>
<p>La pression systolique monte modérément, la diastolique reste stable ou baisse légèrement car la résistance totale baisse par vasodilatation musculaire.</p>
<p>La ventilation monte en proportion exacte de la production de dioxyde de carbone, d'abord par le volume courant, puis par la fréquence. Les gaz du sang artériel restent presque normaux pendant un effort modéré, oxygène et dioxyde de carbone stables, pH stable, malgré une consommation multipliée. À l'effort très intense, l'acide lactique fait baisser le pH, la ventilation augmente encore plus pour compenser, essoufflement marqué.</p>
<p>La consommation maximale d'oxygène, VO2 max, est la limite du système, débit cardiaque maximal, extraction d'oxygène par les muscles, quantité d'hémoglobine. Elle augmente avec l'entraînement en endurance, diminue avec l'âge, la sédentarité, l'anémie, les maladies cardiaques et pulmonaires. C'est un excellent prédicteur de santé et de longévité.</p>

<h2>6. THERMORÉGULATION À L'EFFORT</h2>
<p>Le muscle est inefficace, environ 75 pour cent de l'énergie chimique devient de la chaleur, 25 pour cent seulement en travail mécanique. À l'effort intense, on produit une quantité énorme de chaleur, la température centrale peut monter à 39 degrés normalement.</p>
<p>Pour l'évacuer, le sang est envoyé vers la peau, vasodilatation cutanée, peau rouge et chaude, et on transpire, l'évaporation de la sueur refroidit très efficacement, à condition que l'air ne soit pas trop humide et qu'on remplace l'eau et le sel perdus. On peut perdre 1 à 2 litres de sueur par heure en ambiance chaude.</p>
<p>Si la chaleur produite dépasse les pertes, effort intense, chaleur, humidité, vêtements inadaptés, déshydratation, la température centrale monte au-dessus de 40 degrés, c'est le <b>coup de chaleur d'effort</b>, urgence vitale : confusion, comportement bizarre, peau chaude, arrêt de la transpiration parfois, convulsions, coma, destruction des cellules, rhabdomyolyse, insuffisance rénale et hépatique, troubles de la coagulation. Traitement : refroidir le plus vite possible, immersion dans l'eau froide si possible, déshabiller, ventiler, hydrater, appeler les secours. Les médicaments qui font baisser la fièvre, paracétamol, ne servent à rien ici, car la consigne hypothalamique est normale, c'est la production qui dépasse.</p>
<p>À l'inverse, dans le froid, vasoconstriction cutanée, frissons, qui sont des contractions musculaires involontaires pour produire de la chaleur, chair de poule. L'hypothermie, température centrale en dessous de 35 degrés, ralentit tout, coeur, cerveau, coagulation, elle peut être mortelle mais elle protège aussi le cerveau en cas d'arrêt cardiaque en eau froide.</p>

<h2>7. LE MUSCLE CARDIAQUE ET LE MUSCLE LISSE, DIFFÉRENCES</h2>
<p>Le <b>muscle cardiaque</b> est strié comme le squelettique, mais ses cellules sont reliées électriquement par des jonctions communicantes, il se contracte comme un tout, il a un long plateau de dépolarisation avec entrée de calcium, donc une longue période réfractaire, il ne peut pas se tétaniser, heureusement, il doit se relâcher pour se remplir. Il dépend beaucoup du calcium extracellulaire, les inhibiteurs calciques diminuent sa contractilité et ralentissent la conduction.</p>
<p>Le <b>muscle lisse</b>, dans les vaisseaux, les bronches, l'intestin, la vessie, l'utérus, n'a pas de stries, son appareil contractile est organisé différemment, il se contracte lentement, longtemps, avec peu d'énergie, sous contrôle autonome, hormonal et local, sans commande volontaire. Il peut maintenir un tonus permanent, par exemple le tonus vasculaire qui règle la résistance et la tension.</p>

<h2>8. EXAMENS</h2>
<p><b>Test d'effort :</b> ECG, tension, symptômes pendant un effort gradué, pour chercher une ischémie coronaire, évaluer la capacité, la VO2.</p>
<p><b>CPK, myoglobine, potassium, créatinine :</b> En cas de suspicion de rhabdomyolyse, d'infarctus, de lésion musculaire.</p>
<p><b>Électromyogramme :</b> Différencier maladie du muscle, myopathie, et du nerf.</p>
<p><b>Force musculaire, masse musculaire :</b> Examen clinique coté de 0 à 5, dynamomètre, composition corporelle.</p>

<h2>9. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un jeune homme de 20 ans, peu sportif, participe à une course de 10 kilomètres par une journée très chaude et humide, sans boire suffisamment. Au 8ème kilomètre, il titube, il est confus, il parle de façon incohérente, puis il s'effondre. Sa peau est très chaude, rouge, presque sèche. Sa température centrale est à 41 degrés. Pouls 150, tension basse. Aux urgences, CPK très élevées, potassium élevé, créatinine qui monte, urines foncées.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic, et pourquoi est-il mortel ?</p>
<p>Q2 : Explique la confusion, les urines foncées et le potassium élevé.</p>
<p>Q3 : Quel est le traitement urgent, et la prévention ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Coup de chaleur d'effort, hyperthermie maligne d'effort.</b> Effort intense inhabituel, chaleur et humidité qui empêchent l'évaporation de la sueur, déshydratation, production de chaleur musculaire énorme qui dépasse les pertes, température centrale à 41 degrés, troubles neurologiques. Mortel car la chaleur détruit les protéines et les membranes cellulaires dans tout le corps, cerveau, foie, rein, muscle, coagulation.</p>
<p><b>R2 : La confusion et l'effondrement sont l'atteinte cérébrale par la chaleur et la mauvaise perfusion, le sang étant détourné vers la peau et les muscles, volume baissé par la sueur.</b> Les urines foncées et les CPK très élevées signent une rhabdomyolyse, destruction des fibres musculaires par la chaleur et l'effort, libération de myoglobine qui colore les urines et abîme les reins, d'où créatinine qui monte, et libération de potassium intracellulaire, hyperkaliémie, risque de trouble du rythme cardiaque mortel.</p>
<p><b>R3 : Refroidir immédiatement et le plus vite possible, c'est le traitement qui sauve, idéalement immersion du corps entier dans l'eau froide, sinon déshabiller, mouiller tout le corps et ventiler fort, glace aux aisselles, aines, cou, appeler les secours, oxygène, perfusion pour restaurer le volume, surveiller température centrale, potassium, fonction rénale, coagulation, traiter les complications en réanimation.</b> Ne pas donner de paracétamol, inefficace et toxique pour le foie déjà souffrant. Prévention : s'entraîner progressivement, s'acclimater à la chaleur, boire avant, pendant et après, avec du sel si effort long, vêtements légers, éviter l'effort intense aux heures chaudes, reconnaître les signes d'alerte, maux de tête, nausées, frissons, confusion, et s'arrêter.</p>

<h2>10. POINTS CLÉS À RETENIR</h2>
<p>✅ Contraction : acétylcholine, dépolarisation, calcium du réticulum, troponine démasque l'actine, têtes de myosine tirent avec ATP, relaxation par repompage du calcium.</p>
<p>✅ Énergie : phosphocréatine 10 secondes, glycolyse anaérobie 30 secondes à 2 minutes avec lactate, aérobie mitochondries endurance des heures.</p>
<p>✅ Fibres lentes rouges aérobies endurantes, fibres rapides puissantes fatigables. Recrutement des petites aux grosses unités.</p>
<p>✅ Effort : débit cardiaque de 5 à 20 litres par minute, redistribution vers muscles, ventilation suit le dioxyde de carbone, gaz du sang stables en effort modéré.</p>
<p>✅ Chaleur : 75 pour cent de l'énergie en chaleur, sueur et vasodilatation cutanée pour évacuer. Coup de chaleur au-dessus de 40 degrés avec confusion égale refroidir immédiatement par eau froide.</p>
<p>✅ Rhabdomyolyse : destruction musculaire, urines foncées, CPK très élevées, potassium élevé, risque rénal. Courbatures retardées égale micro-lésions, pas lactate.</p>

<h2>11. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le calcium de la contraction squelettique vient surtout : A) Du sang B) Du réticulum sarcoplasmique C) Des os. Réponse : B</p>
<p><b>Q2 :</b> Pour un sprint de 10 secondes, l'énergie vient surtout : A) Des graisses B) De la phosphocréatine C) Des protéines. Réponse : B</p>
<p><b>Q3 :</b> Les fibres lentes sont : A) Pâles et fatigables B) Rouges, aérobies, endurantes C) Sans mitochondries. Réponse : B</p>
<p><b>Q4 :</b> Les courbatures du lendemain sont dues à : A) L'acide lactique restant B) Des micro-lésions et inflammation C) Un manque de calcium. Réponse : B</p>
<p><b>Q5 :</b> Le traitement du coup de chaleur est : A) Paracétamol B) Refroidissement rapide par eau froide C) Couverture chaude. Réponse : B</p>
</div> 
 {/* ============ PHYSIOLOGIE MODULE 8 : REPRODUCTION ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>👶 PHYSIOLOGIE - MODULE 8 : REPRODUCTION, GROSSESSE ET VIEILLISSEMENT</h1>
<p style={{ textAlign: "center" }}>Module : Physiologie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer la régulation hormonale du cycle menstruel et de la spermatogenèse</p>
<p>2. Expliquer la fécondation, l'implantation et le rôle du placenta</p>
<p>3. Décrire les adaptations physiologiques de la grossesse</p>
<p>4. Expliquer l'accouchement et l'allaitement</p>
<p>5. Expliquer la puberté, la ménopause et le vieillissement des organes</p>
<p>6. Répondre à un cas clinique de prééclampsie</p>

<h2>📖 INTRODUCTION</h2>
<p>La reproduction est la seule fonction qui ne sert pas à maintenir l'individu, mais elle est régulée avec la même précision que les autres, par des hormones, des rétrocontrôles, des rythmes. Et pendant la grossesse, le corps de la mère se transforme profondément, coeur, poumons, reins, sang, métabolisme, pour nourrir un autre être humain, puis il revient presque à la normale après l'accouchement.</p>
<p>Comprendre ces adaptations normales est essentiel pour reconnaître ce qui est pathologique : une tension qui monte pendant la grossesse n'est pas normale, un essoufflement modéré peut l'être, une anémie par dilution est physiologique, une anémie par manque de fer ne l'est pas.</p>

<h2>1. RÉGULATION HORMONALE CHEZ LA FEMME</h2>
<p>L'hypothalamus libère de façon pulsatile une hormone, la GnRH, qui stimule l'hypophyse à libérer FSH et LH. La pulsatilité est essentielle : si la GnRH est donnée en continu, l'hypophyse se désensibilise et s'arrête, c'est le principe de certains médicaments qui bloquent la puberté précoce ou l'endométriose.</p>
<p>La FSH stimule la croissance des follicules ovariens et la fabrication d'oestrogènes par les cellules de la granulosa. La LH stimule les cellules de la thèque à fabriquer des androgènes, transformés en oestrogènes, et, au pic, déclenche l'ovulation et la formation du corps jaune.</p>
<p>Les oestrogènes, surtout l'oestradiol, font proliférer l'endomètre, rendent la glaire cervicale filante et perméable aux spermatozoïdes, développent les seins, les caractères sexuels secondaires, protègent l'os, améliorent le profil lipidique, augmentent la coagulation. À dose modérée, ils freinent FSH et LH par rétrocontrôle négatif. À dose très élevée et soutenue, en fin de phase folliculaire, ils stimulent brutalement la LH, rétrocontrôle positif, pic ovulatoire, exception remarquable en physiologie.</p>
<p>La progestérone, fabriquée par le corps jaune après l'ovulation, transforme l'endomètre proliféré en endomètre sécrétoire, prêt à recevoir l'oeuf, épaissit la glaire, augmente la température corporelle d'environ un demi-degré, relâche le muscle utérin, prépare les seins. Elle freine FSH et LH, empêchant une nouvelle ovulation pendant la phase lutéale et la grossesse.</p>
<p>Les contraceptifs hormonaux combinés apportent un oestrogène et un progestatif de synthèse en continu, ils freinent FSH et LH, empêchent le pic de LH, donc pas d'ovulation, épaississent la glaire, amincissent l'endomètre. Très efficaces, mais ils augmentent le risque de thrombose veineuse, surtout avec tabac, migraine avec aura, hypertension, obésité, âge.</p>

<h2>2. RÉGULATION HORMONALE CHEZ L'HOMME</h2>
<p>La GnRH pulsatile stimule FSH et LH, mais sans cycle, de façon tonique, avec un rythme jour-nuit, testostérone plus élevée le matin.</p>
<p>La LH stimule les cellules de Leydig du testicule à fabriquer la testostérone. La testostérone, et sa forme active dans certains tissus, la dihydrotestostérone, provoque la puberté, la voix grave, la barbe, la masse musculaire, la libido, et elle est indispensable, à forte concentration locale dans le testicule, pour la spermatogenèse. Elle freine GnRH et LH par rétrocontrôle négatif.</p>
<p>La FSH stimule les cellules de Sertoli, qui nourrissent et protègent les spermatozoïdes en développement dans les tubes séminifères. La spermatogenèse dure environ 74 jours, de la cellule souche au spermatozoïde mature, puis maturation et stockage dans l'épididyme. Elle est très sensible à la chaleur, à la fièvre, à certains médicaments, à l'alcool, au tabac, aux anabolisants qui, en apportant de la testostérone extérieure, freinent LH et FSH et arrêtent la fabrication de spermatozoïdes, infertilité paradoxale chez le sportif dopé.</p>
<p>Les cellules de Sertoli fabriquent l'inhibine, qui freine spécifiquement la FSH, rétrocontrôle fin de la spermatogenèse.</p>

<h2>3. FÉCONDATION ET IMPLANTATION</h2>
<p>Après l'ovulation, l'ovocyte est capté par la frange de la trompe, il vit environ 24 heures. Les spermatozoïdes, après avoir traversé la glaire cervicale, l'utérus, la trompe, subissent une capacitation qui les rend aptes à féconder, ils vivent jusqu'à 5 jours dans les voies génitales féminines.</p>
<p>La fécondation se fait dans le tiers externe de la trompe. Un spermatozoïde traverse les enveloppes de l'ovocyte, les membranes fusionnent, l'ovocyte termine sa méiose, bloque immédiatement l'entrée d'autres spermatozoïdes, les noyaux fusionnent, 46 chromosomes. Le sexe génétique est déterminé, mais les gonades sont indifférenciées au début, c'est le gène SRY sur le chromosome Y qui déclenche la formation d'un testicule, qui fabriquera de la testostérone et une hormone qui fait régresser les voies féminines. Sans Y, l'ovaire se forme et les voies féminines se développent.</p>
<p>L'oeuf se divise en voyageant dans la trompe, arrive dans l'utérus au stade de blastocyste, une sphère de cellules avec une masse interne qui donnera l'embryon, et une couche externe, le trophoblaste, qui donnera le placenta et s'implante dans l'endomètre préparé par la progestérone, vers le 7ème jour après la fécondation. Le trophoblaste envahit l'endomètre et les vaisseaux maternels, il fabrique la bêta-hCG, qui maintient le corps jaune, donc la progestérone, jusqu'à ce que le placenta prenne le relais hormonal vers la fin du premier trimestre.</p>

<h2>4. LE PLACENTA</h2>
<p>Le placenta est un organe temporaire, moitié foetal, moitié maternel, en forme de disque, qui s'implante sur la paroi utérine. Le sang maternel baigne des espaces où plongent des villosités foetales contenant des capillaires foetaux. Les sangs ne se mélangent pas, les échanges se font à travers une membrane fine, comme dans le poumon et l'intestin, par diffusion et transport actif.</p>
<p>De la mère vers le foetus : oxygène, glucose, acides aminés, lipides, vitamines, minéraux, anticorps IgG qui protégeront le nouveau-né les premiers mois, mais aussi alcool, tabac, médicaments, virus, qui peuvent abîmer le foetus, surtout au premier trimestre quand les organes se forment. Du foetus vers la mère : dioxyde de carbone, urée, déchets, que les poumons et reins maternels éliminent.</p>
<p>Le placenta est aussi une glande endocrine : bêta-hCG au début, puis progestérone et oestrogènes en grande quantité, qui maintiennent la grossesse, préparent les seins, et une hormone lactogène placentaire qui rend la mère un peu résistante à l'insuline, pour laisser plus de glucose au foetus. Chez certaines femmes, cette résistance révèle un diabète gestationnel, glycémie élevée pendant la grossesse, bébé trop gros, risques à l'accouchement, risque de diabète de type 2 plus tard chez la mère et l'enfant, dépistage systématique.</p>
<p>Le cordon ombilical relie le foetus au placenta, avec 2 artères qui emmènent le sang foetal pauvre en oxygène vers le placenta, et 1 veine qui ramène le sang riche en oxygène vers le foetus, inverse de la circulation adulte, comme pour les vaisseaux pulmonaires.</p>
<p>La circulation foetale a des courts-circuits, car les poumons ne fonctionnent pas encore, ils sont pleins de liquide, et le foie est immature. Le sang oxygéné de la veine ombilicale court-circuite en partie le foie, passe de l'oreillette droite à la gauche par le foramen ovale, et de l'artère pulmonaire à l'aorte par le canal artériel, évitant les poumons. À la naissance, le premier cri gonfle les poumons, la résistance pulmonaire chute, le sang va aux poumons, les pressions s'inversent, le foramen ovale et le canal artériel se ferment fonctionnellement puis anatomiquement. S'ils restent ouverts, cardiopathie congénitale.</p>

<h2>5. ADAPTATIONS PHYSIOLOGIQUES DE LA GROSSESSE</h2>
<p><b>Cardiovasculaire :</b> Le volume sanguin augmente d'environ 40 pour cent, plasma plus que globules rouges, d'où une anémie par dilution, hémoglobine un peu plus basse normalement, mais les besoins en fer augmentent vraiment pour le foetus et le placenta. Le débit cardiaque augmente de 30 à 50 pour cent, fréquence et volume d'éjection, les vaisseaux se dilatent sous l'effet de la progestérone et d'autres facteurs, la résistance baisse, la tension artérielle baisse légèrement au deuxième trimestre, puis remonte vers la normale à la fin. En fin de grossesse, allongée sur le dos, l'utérus lourd comprime la veine cave inférieure, retour veineux baisse, malaise, il faut s'allonger sur le côté gauche.</p>
<p><b>Respiratoire :</b> La ventilation augmente, surtout le volume courant, sous l'effet de la progestérone qui stimule les centres respiratoires, le dioxyde de carbone artériel baisse un peu, essoufflement physiologique fréquent. Le diaphragme est repoussé vers le haut par l'utérus, mais la cage thoracique s'élargit.</p>
<p><b>Rénal :</b> Le débit de filtration glomérulaire augmente d'environ 50 pour cent, la créatinine sanguine baisse, une créatinine normale hors grossesse peut être anormale pendant la grossesse. Les uretères se dilatent, surtout à droite, stase urinaire, risque d'infection urinaire et de pyélonéphrite augmenté, dépistage et traitement même sans symptôme pendant la grossesse.</p>
<p><b>Métabolique :</b> Besoins énergétiques augmentés modérément, environ 300 kilocalories par jour au deuxième et troisième trimestre, pas manger pour deux en quantité, mais mieux en qualité, fer, folates, iode, calcium, vitamine D. Prise de poids moyenne 11 à 16 kilos pour un poids de départ normal, foetus, placenta, liquide amniotique, utérus, seins, volume sanguin, réserves graisseuses.</p>
<p><b>Digestif :</b> La progestérone relâche le muscle lisse, reflux gastro-oesophagien, constipation, hémorroïdes, vidange gastrique ralentie. Nausées et vomissements du premier trimestre, liés à la bêta-hCG et aux oestrogènes, le plus souvent bénins, mais formes graves avec déshydratation et perte de poids à hospitaliser.</p>

<h2>6. ACCOUCHEMENT ET ALLAITEMENT</h2>
<p>Vers le terme, environ 40 semaines d'aménorrhée, l'utérus devient plus excitable, les récepteurs à l'ocytocine augmentent, les prostaglandines ramollissent et ouvrent le col. Les contractions du myomètre deviennent régulières, de plus en plus fortes et rapprochées, le col se dilate jusqu'à 10 centimètres, le bébé descend, tourne, sort, puis l'utérus se contracte fort pour décoller et expulser le placenta et comprimer les vaisseaux, sinon hémorragie de la délivrance, cause majeure de mort maternelle dans le monde, prévenue par l'ocytocine systématique après la naissance.</p>
<p>La douleur de l'accouchement vient des contractions, de la dilatation du col, de la distension du périnée. La péridurale bloque les nerfs sensitifs lombaires et soulage efficacement, avec surveillance de la tension et du rythme foetal.</p>
<p>Après l'accouchement, la chute des oestrogènes et de la progestérone lève le frein sur la prolactine, la fabrication de lait commence, montée laiteuse vers le 3ème jour. Le premier lait, le colostrum, est jaune, riche en anticorps et en protéines. La tétée stimule la libération de prolactine, qui fabrique le lait pour la tétée suivante, et d'ocytocine, qui fait éjecter le lait et contracter l'utérus, tranchées. Plus le bébé tète, plus on fabrique, offre et demande. L'allaitement freine aussi, de façon imparfaite, l'ovulation, par inhibition de la GnRH.</p>
<p>Le lait maternel est adapté au bébé, anticorps, cellules immunitaires, composition qui change au cours de la tétée et des mois. Il protège contre les infections digestives et respiratoires, diminue le risque d'allergie, et pour la mère, diminue le risque de cancer du sein et de l'ovaire, aide l'utérus à revenir à sa taille.</p>

<h2>7. PUBERTÉ, MÉNOPAUSE ET VIEILLISSEMENT</h2>
<p>La <b>puberté</b> est le réveil de l'axe hypothalamus-hypophyse-gonades, silencieux pendant l'enfance. GnRH pulsatile, FSH, LH, hormones sexuelles, caractères sexuels secondaires, poussée de croissance, puis fermeture des cartilages de croissance sous l'effet des oestrogènes, chez la fille et chez le garçon, car une partie de la testostérone est transformée en oestrogènes. Puberté précoce avant 8 ans chez la fille, 9 ans chez le garçon, ou retard pubertaire, à explorer.</p>
<p>La <b>ménopause</b> est l'épuisement du stock de follicules ovariens, vers 51 ans en moyenne. Les oestrogènes chutent, la FSH monte très haut par perte du rétrocontrôle, les cycles deviennent irréguliers puis s'arrêtent, 12 mois sans règles définissent la ménopause. Bouffées de chaleur par instabilité du centre thermorégulateur hypothalamique, sueurs nocturnes, troubles du sommeil, sécheresse vaginale, baisse de libido, humeur, et à long terme perte osseuse accélérée, ostéoporose, risque cardiovasculaire qui rejoint celui de l'homme. Le traitement hormonal de la ménopause peut soulager les symptômes gênants, avec bénéfices et risques à discuter individuellement, âge, antécédents de cancer du sein, de thrombose.</p>
<p>Le <b>vieillissement</b> touche tous les systèmes, avec une grande variabilité selon la génétique, le mode de vie, les maladies. Masse musculaire et force baissent, sarcopénie, os se fragilisent, articulations s'usent, artères se rigidifient, tension systolique monte, coeur moins capable d'accélérer, poumons moins élastiques, capacité vitale baisse, reins filtrent moins, DFG baisse d'environ 1 par an après 40 ans, système immunitaire moins efficace, vaccins moins protecteurs, infections plus graves, cerveau perd des neurones et des synapses, mémoire de travail et vitesse baissent, mais vocabulaire et expérience se maintiennent, peau s'amincit, cheveux blanchissent et tombent, vision de près et audition des aigus baissent.</p>
<p>Ce qui ralentit le vieillissement fonctionnel : activité physique régulière, endurance, force, équilibre, alimentation équilibrée avec protéines suffisantes, ne pas fumer, alcool modéré ou nul, contrôler tension, sucre, cholestérol, dormir, rester actif intellectuellement et socialement, vaccins à jour, dépistages adaptés. On ne peut pas arrêter le temps, on peut augmenter les années en bonne santé.</p>

<h2>8. SIGNES CLINIQUES</h2>
<p><b>La Prééclampsie :</b> Maladie de la grossesse, après 20 semaines, hypertension artérielle nouvelle, au-dessus de 140 sur 90, et protéines dans l'urine, ou atteinte d'organe, rein, foie, cerveau, plaquettes. Elle vient d'un placenta mal implanté, vaisseaux utérins mal remodelés, substances libérées dans la circulation maternelle qui abîment l'endothélium vasculaire partout. Maux de tête, troubles visuels, douleur en haut du ventre, oedèmes brutaux, prise de poids rapide. Risques : éclampsie, convulsions, hémorragie cérébrale, décollement placentaire, retard de croissance foetal, mort foetale et maternelle. Le seul traitement curatif est l'accouchement, avec médicaments antihypertenseurs, sulfate de magnésium pour prévenir les convulsions, surveillance intensive, décision du moment d'accoucher selon gravité et terme.</p>
<p><b>Le Diabète Gestationnel :</b> Hyperglycémie découverte pendant la grossesse, par résistance à l'insuline placentaire. Bébé trop gros, macrosomie, accouchement difficile, hypoglycémie du nouveau-né, risque ultérieur de diabète de type 2. Traitement : alimentation, activité, surveillance glycémique, insuline si nécessaire, elle ne traverse pas le placenta.</p>
<p><b>L'Infertilité :</b> Causes ovulatoires, syndrome des ovaires polykystiques, le plus fréquent, cycles irréguliers, hyperandrogénie, acné, pilosité, surpoids, résistance à l'insuline. Causes tubaires, infections, endométriose. Causes masculines, spermogramme anormal. Causes inexpliquées. L'âge féminin est le facteur pronostique majeur, la fertilité baisse nettement après 35 ans, quantité et qualité des ovocytes.</p>

<h2>9. EXAMENS</h2>
<p><b>Suivi de grossesse :</b> Tension, poids, hauteur utérine, bruits du coeur foetal, analyses d'urine, protéines, sucre, bilan sanguin, groupe et Rhésus, sérologies, échographies à chaque trimestre, dépistage de la trisomie 21, dépistage du diabète gestationnel.</p>
<p><b>Bilan hormonal :</b> FSH, LH, oestradiol, progestérone au bon jour du cycle, prolactine, testostérone, selon le contexte.</p>
<p><b>Spermogramme, échographie pelvienne, hystérosalpingographie pour les trompes.</b></p>

<h2>10. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Une femme de 29 ans, première grossesse, 34 semaines, vient pour maux de tête depuis hier, vision floue avec des mouches, douleur en haut du ventre à droite, gonflement du visage et des mains apparu brutalement. Tension 165 sur 110 à deux reprises, protéines importantes dans l'urine, réflexes vifs. Le bébé bouge moins. Le bilan montre plaquettes basses, enzymes du foie élevées, créatinine qui monte.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic, et sa gravité ?</p>
<p>Q2 : Explique les signes par la physiopathologie placentaire et vasculaire.</p>
<p>Q3 : Quelle est la conduite urgente ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Prééclampsie sévère, à 34 semaines.</b> Hypertension nouvelle après 20 semaines, protéinurie, signes de gravité : maux de tête, troubles visuels, douleur épigastrique, oedèmes brutaux, tension très élevée, atteinte hépatique, rénale et des plaquettes, possible souffrance foetale. Risque imminent d'éclampsie, convulsions, d'hémorragie cérébrale, de décollement placentaire.</p>
<p><b>R2 : Le placenta s'est mal implanté au premier trimestre, les artères utérines ne se sont pas dilatées comme elles auraient dû, le placenta est mal perfusé, il libère des substances anti-angiogéniques dans la circulation maternelle, qui abîment l'endothélium de tous les vaisseaux.</b> Résultat : vasoconstriction généralisée, hypertension, perméabilité capillaire augmentée, oedèmes, protéines qui fuient dans l'urine par le glomérule abîmé, foie congestionné et capsule distendue, douleur épigastrique, plaquettes consommées, cerveau irrité, maux de tête, troubles visuels, réflexes vifs, avant les convulsions. Le foetus, mal perfusé par le placenta, grandit mal et souffre.</p>
<p><b>R3 : Urgence obstétricale, hospitalisation en maternité avec réanimation, surveillance tension, conscience, réflexes, urines, bilan répété, enregistrement du rythme cardiaque foetal, échographie de croissance et Doppler.</b> Médicaments antihypertenseurs adaptés à la grossesse pour baisser la tension sans trop la chuter et nuire au placenta, sulfate de magnésium pour prévenir les convulsions, corticoïdes pour maturer les poumons du foetus si accouchement prématuré envisagé. Le traitement curatif est l'accouchement, déclenchement ou césarienne selon état maternel et foetal, à 34 semaines avec des signes sévères, on ne prolonge pas la grossesse au risque de la mère. Après l'accouchement, surveillance intensive encore quelques jours, la prééclampsie peut s'aggraver dans le post-partum, tension et bilan se normalisent en quelques semaines, risque cardiovasculaire ultérieur augmenté, suivi à long terme.</p>

<h2>11. POINTS CLÉS À RETENIR</h2>
<p>✅ GnRH pulsatile commande FSH et LH. Oestrogènes prolifèrent, pic de LH ovulation par rétrocontrôle positif exceptionnel, progestérone prépare et maintient.</p>
<p>✅ Fécondation dans la trompe, implantation vers le 7ème jour, bêta-hCG maintient le corps jaune, placenta échanges et hormones, sangs maternel et foetal ne se mélangent pas.</p>
<p>✅ Grossesse : volume sanguin plus 40 pour cent, débit cardiaque plus 40 pour cent, tension baisse au milieu, filtration rénale plus 50 pour cent, ventilation augmentée. Une tension qui monte après 20 semaines est anormale.</p>
<p>✅ Accouchement ocytocine et prostaglandines, délivrance contraction utérine anti-hémorragie. Allaitement prolactine fabrique, ocytocine éjecte.</p>
<p>✅ Ménopause épuisement folliculaire, chute des oestrogènes, FSH très haute, bouffées de chaleur, ostéoporose. Vieillissement ralenti par activité physique, contrôle des facteurs de risque.</p>
<p>✅ Prééclampsie : hypertension plus protéinurie après 20 semaines, maux de tête, troubles visuels, douleur épigastrique égale gravité, seul traitement curatif accouchement.</p>

<h2>12. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le pic qui déclenche l'ovulation est : A) FSH B) LH C) Prolactine. Réponse : B</p>
<p><b>Q2 :</b> L'hormone du test de grossesse est : A) Progestérone B) Bêta-hCG C) Ocytocine. Réponse : B</p>
<p><b>Q3 :</b> Pendant la grossesse, la filtration rénale : A) Baisse de moitié B) Augmente d'environ 50 pour cent C) Ne change pas. Réponse : B</p>
<p><b>Q4 :</b> La prolactine sert à : A) Éjecter le lait B) Fabriquer le lait C) Déclencher l'ovulation. Réponse : B</p>
<p><b>Q5 :</b> La prééclampsie associe après 20 semaines : A) Tension basse et anémie B) Hypertension et protéinurie C) Fièvre et douleur pelvienne. Réponse : B</p>
</div> 
  {/* ============ PHYSIOLOGIE MODULE 9 : INTEGRATION ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🧠 PHYSIOLOGIE - MODULE 9 : INTEGRATION, STRESS, SOMMEIL ET DOULEUR</h1>
<p style={{ textAlign: "center" }}>Module : Physiologie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer comment les systèmes coopèrent : exemple de l'effort, du repas, de l'infection</p>
<p>2. Expliquer la réponse au stress, sympathique et axe hypothalamus hypophyse surrénales</p>
<p>3. Décrire les stades du sommeil, les rythmes circadiens et leur régulation</p>
<p>4. Expliquer les voies de la douleur et son contrôle, théorie du portillon</p>
<p>5. Expliquer la fièvre, l'inflammation et la réponse immunitaire intégrée</p>
<p>6. Répondre à un cas clinique de sepsis</p>

<h2>📖 INTRODUCTION</h2>
<p>Nous avons étudié les systèmes un par un, mais dans le corps, rien ne fonctionne seul. Manger mobilise digestion, hormones, circulation, reins. Courir mobilise muscles, coeur, poumons, vaisseaux, température, hormones. Une infection mobilise immunité, cerveau, fièvre, appétit, sommeil, métabolisme.</p>
<p>Ce dernier module est celui de l'intégration : comment le cerveau, surtout l'hypothalamus, et les hormones coordonnent l'ensemble pour maintenir l'homéostasie et s'adapter aux défis, stress, douleur, manque de sommeil, infection. C'est aussi là que se rejoignent le corps et l'esprit : les émotions modifient le coeur, l'intestin, l'immunité, et l'état du corps modifie l'humeur, la cognition.</p>

<h2>1. EXEMPLE D'INTÉGRATION : L'EFFORT, LE REPAS, LE JEÛNE</h2>
<p>À l'<b>effort</b>, le cortex moteur commande les muscles et, en parallèle, anticipe : sympathique augmenté, parasympathique retiré, coeur accélère, bronches dilatées, vaisseaux musculaires dilatés, vaisseaux digestifs resserrés, foie libère du glucose, tissu adipeux libère des acides gras, ventilation augmente, température monte puis transpiration. Les capteurs musculaires, les barorécepteurs, les chémorécepteurs ajustent en permanence. Après l'effort, tout revient progressivement, on reconstitue les réserves, on répare les fibres.</p>
<p>Après un <b>repas</b>, phase céphalique, vue et odeur, salive et suc gastrique, puis distension gastrique, gastrine, acide, puis arrivée dans le duodénum, sécrétine et CCK, bile et enzymes pancréatiques, absorption, insuline, stockage, satiété par signaux intestinaux et cérébraux, débit sanguin digestif augmenté, on se sent un peu somnolent. Le rein élimine l'excès de sel, d'eau, d'acide du repas.</p>
<p>En <b>jeûne</b> prolongé, insuline basse, glucagon, cortisol, hormone de croissance, adrénaline mobilisent les réserves, foie fabrique du glucose, puis corps cétoniques, métabolisme de base baisse un peu pour économiser, faim d'abord forte puis atténuée par les corps cétoniques, attention tournée vers la recherche de nourriture.</p>

<h2>2. LA RÉPONSE AU STRESS</h2>
<p>Le stress, au sens physiologique, est toute menace pour l'homéostasie, réelle ou perçue : danger, douleur, infection, froid, effort, examen, deuil, manque de sommeil. Le cerveau évalue, surtout l'amygdale pour la menace émotionnelle, l'hypothalamus pour l'intégration corporelle.</p>
<p>La réponse immédiate, en secondes, est <b>sympathique et adrénaline</b> de la médulla surrénale : coeur rapide et fort, tension monte, bronches dilatées, pupilles dilatées, sang vers les muscles, glucose libéré, digestion et reproduction mises en pause, vigilance maximale. C'est la réaction de fuite ou de combat, utile face à un danger aigu.</p>
<p>La réponse prolongée, en minutes à heures, est l'<b>axe hypothalamus hypophyse surrénales</b> : l'hypothalamus libère la CRH, l'hypophyse l'ACTH, le cortex surrénal le <b>cortisol</b>. Le cortisol mobilise l'énergie, glucose, acides aminés, graisses, maintient la réactivité des vaisseaux aux catécholamines, donc la tension, module l'immunité et l'inflammation, d'abord il les permet puis il les freine pour éviter les dégâts, affecte l'humeur, la mémoire, le sommeil. Il suit un rythme circadien, pic le matin au réveil, creux le soir, et il freine sa propre production par rétrocontrôle négatif sur l'hypothalamus et l'hypophyse.</p>
<p>Le stress aigu et contrôlable est adaptatif, il améliore performance et mémoire. Le stress chronique, incontrôlable, sans récupération, use les systèmes, charge allostatique : hypertension, diabète, obésité abdominale, infections plus fréquentes, troubles du sommeil, anxiété, dépression, douleurs chroniques, vieillissement accéléré. Le sommeil, l'activité physique, les liens sociaux, le sentiment de contrôle, protègent.</p>
<p>Si on prend des corticoïdes longtemps, le rétrocontrôle freine l'axe, les surrénales s'atrophient. Arrêter brutalement peut donner une insuffisance surrénalienne aiguë, fatigue, tension basse, nausées, danger, il faut diminuer progressivement.</p>

<h2>3. LES RYTHMES CIRCADIENS</h2>
<p>Presque toutes les fonctions suivent un rythme d'environ 24 heures, circadien : température, cortisol, mélatonine, tension artérielle, vigilance, appétit, sécrétions digestives, filtration rénale. L'horloge principale est dans l'hypothalamus, les noyaux suprachiasmatiques, synchronisée par la lumière qui arrive de la rétine, même chez certains aveugles par des cellules rétiniennes spéciales sensibles à la lumière bleue.</p>
<p>La <b>mélatonine</b>, fabriquée par la glande pinéale la nuit, dans l'obscurité, signale la nuit biologique, favorise l'endormissement. La lumière du soir, écrans, la bloque et retarde le sommeil. La lumière du matin avance l'horloge et aide à se réveiller.</p>
<p>Le décalage horaire, le travail de nuit, les horaires irréguliers désynchronisent les horloges des organes, fatigue, troubles digestifs, métaboliques, humeur, risque cardiovasculaire et de diabète augmenté à long terme. Régularité des horaires de sommeil, lumière le matin, obscurité le soir, repas à heures régulières aident à resynchroniser.</p>

<h2>4. LE SOMMEIL</h2>
<p>Le sommeil n'est pas un arrêt du cerveau, c'est un état actif, organisé en cycles d'environ 90 minutes, 4 à 6 cycles par nuit, avec 2 types principaux.</p>
<p>Le <b>sommeil lent</b>, ou non paradoxal, en stades de plus en plus profonds. Le stade profond, sommeil lent profond, surtout en première partie de nuit, ondes cérébrales lentes et amples à l'EEG, tonus musculaire diminué mais présent, respiration et coeur lents et réguliers. C'est le sommeil de récupération physique, sécrétion d'hormone de croissance, consolidation de certaines mémoires, élimination de déchets cérébraux. Réveiller quelqu'un en sommeil profond donne une confusion, inertie du sommeil.</p>
<p>Le <b>sommeil paradoxal</b>, ou REM, mouvements oculaires rapides, surtout en deuxième partie de nuit, cycles plus longs vers le matin. Le cerveau est très actif, EEG proche de l'éveil, rêves vivaces, mais les muscles sont paralysés, atonie, sauf les yeux et la respiration, pour ne pas agir nos rêves. Coeur et respiration irréguliers. Il sert à la régulation émotionnelle, à la mémoire, au développement cérébral, très abondant chez le nouveau-né.</p>
<p>La régulation du sommeil repose sur 2 processus. La <b>pression de sommeil</b>, qui augmente avec la durée d'éveil, accumulation d'adénosine dans le cerveau, la caféine bloque ses récepteurs et masque la fatigue sans la supprimer. Et l'<b>horloge circadienne</b>, qui favorise l'éveil le jour et le sommeil la nuit. Le meilleur sommeil est quand les deux sont alignés.</p>
<p>Le manque de sommeil, aigu ou chronique, altère attention, mémoire, humeur, appétit, hormones de la faim, sensibilité à l'insuline, immunité, douleur, risque d'accident. On ne récupère pas complètement une dette de sommeil en une seule nuit. L'apnée du sommeil fragmente le sommeil, baisse l'oxygène, fatigue diurne, hypertension. L'insomnie chronique se traite d'abord par des mesures comportementales, régularité, lumière, écrans, caféine, thérapie cognitivo-comportementale, les somnifères au long cours altèrent l'architecture du sommeil et créent une dépendance.</p>

<h2>5. LA DOULEUR ET SON CONTRÔLE</h2>
<p>La douleur est une expérience sensorielle et émotionnelle désagréable, associée à une lésion réelle ou potentielle. Les nocicepteurs détectent les stimuli menaçants, mécanique, thermique, chimique, inflammation qui les sensibilise, d'où l'hyperalgésie, un tissu enflammé fait mal au moindre toucher, ce qui protège et force au repos.</p>
<p>Le signal monte par des fibres rapides, douleur aiguë, bien localisée, premier temps, puis des fibres lentes, douleur sourde, diffuse, deuxième temps, jusqu'à la moelle, où il est modulé, puis vers le thalamus, le cortex sensoriel pour la localisation et l'intensité, et vers les zones émotionnelles, insula, cortex cingulaire, amygdale, pour le caractère désagréable, la souffrance, la mémoire.</p>
<p>La <b>théorie du portillon</b> : dans la moelle, les fibres du toucher non douloureux peuvent fermer le portillon à la douleur, c'est pour ça qu'on frotte un endroit qui fait mal et que ça soulage un peu, et c'est un principe de la neurostimulation électrique transcutanée. Le cerveau peut aussi descendre des voies inhibitrices, par les endorphines, la sérotonine, la noradrénaline, qui diminuent la transmission de la douleur dans la moelle. L'attention, l'anxiété, l'attente, l'effet placebo, modulent ces voies, la douleur n'est pas une simple mesure de la lésion.</p>
<p>La douleur aiguë est un signal d'alarme utile. La douleur chronique, qui dure plus de 3 mois, peut persister après la guérison, par sensibilisation des neurones de la moelle et du cerveau, comme un volume bloqué trop haut. Elle devient une maladie en soi, avec retentissement sur sommeil, humeur, activité, travail. Son traitement est multimodal : traiter la cause quand c'est possible, médicaments selon le type, nociceptive, neuropathique, brûlures, décharges électriques, fourmis, par lésion nerveuse, activité physique progressive, kinésithérapie, thérapies psychologiques, techniques de modulation, et opioïdes seulement dans des indications précises, avec risque de dépendance et de tolérance.</p>
<p>Les antalgiques agissent à différents niveaux : paracétamol, surtout central, anti-inflammatoires qui bloquent la fabrication des prostaglandines qui sensibilisent les nocicepteurs, anesthésiques locaux qui bloquent les canaux sodium des nerfs, morphine qui agit sur les récepteurs des endorphines dans la moelle et le cerveau, diminue la transmission et le caractère désagréable, mais déprime la respiration, constipe, donne nausées et dépendance.</p>

<h2>6. FIÈVRE, INFLAMMATION ET RÉPONSE À L'INFECTION</h2>
<p>Quand un microbe entre, les macrophages le reconnaissent par des récepteurs de motifs microbiens, ils libèrent des cytokines, interleukines, TNF, qui agissent localement, inflammation, rougeur, chaleur, gonflement, douleur, recrutement de neutrophiles, et à distance.</p>
<p>Sur l'hypothalamus, les cytokines, via les prostaglandines, montent la consigne de température, c'est la <b>fièvre</b> : on frissonne, on a froid, on se couvre, jusqu'à atteindre la nouvelle consigne, puis on se sent chaud, et quand la consigne redescend, on transpire. La fièvre gêne beaucoup de microbes et accélère l'immunité, elle n'est pas à supprimer systématiquement si elle est modérée et bien tolérée, sauf inconfort, enfant fragile, maladie cardiaque ou neurologique. Le paracétamol et les anti-inflammatoires baissent la consigne en bloquant les prostaglandines.</p>
<p>Sur le foie, les cytokines font fabriquer les protéines de l'inflammation, CRP, fibrinogène, qui aident à combattre et à réparer, et baissent l'albumine. Sur la moelle, elles stimulent la fabrication de globules blancs. Sur le cerveau, fatigue, perte d'appétit, retrait social, sommeil augmenté, comportement de maladie, qui économise l'énergie pour l'immunité. Sur le métabolisme, destruction de protéines musculaires pour fournir des acides aminés aux défenses, perte de poids dans les infections chroniques.</p>
<p>Quand la réponse devient excessive et généralisée, c'est le <b>sepsis</b> : infection plus dysfonction d'organes par une réponse de l'hôte dérégulée. Vasodilatation massive, perméabilité capillaire, fuite de liquide, tension qui chute, perfusion des organes insuffisante, rein, cerveau, poumon, foie, coagulation perturbée. C'est une urgence vitale, chaque heure de retard d'antibiotiques et de remplissage augmente la mortalité.</p>

<h2>7. L'AXE CERVEAU INTESTIN ET LES ÉMOTIONS</h2>
<p>Le tube digestif envoie en permanence des signaux au cerveau, par le nerf vague, les hormones, l'immunité, le microbiote qui fabrique des molécules actives. Le cerveau, en retour, modifie motilité, sécrétions, sensibilité digestive selon les émotions, le stress. C'est pour ça que l'anxiété donne des noeuds à l'estomac, de la diarrhée ou de la constipation, et que les maladies digestives chroniques retentissent sur l'humeur.</p>
<p>Les émotions elles-mêmes ont une physiologie : amygdale pour la peur et la saillance, cortex préfrontal pour la régulation, l'évaluation, la décision, hypothalamus et tronc cérébral pour les réponses corporelles, coeur, respiration, sueur, visage. Apprendre à réguler, respiration lente qui stimule le vague, activité physique, sommeil, liens sociaux, modifie mesurablement ces circuits.</p>

<h2>8. EXAMENS ET MESURES</h2>
<p><b>EEG et polysomnographie :</b> Enregistrement du sommeil, EEG, mouvements oculaires, tonus musculaire, respiration, saturation, pour apnée, insomnie, hypersomnie.</p>
<p><b>Échelles de douleur, de fatigue, d'humeur :</b> La douleur est subjective, on la mesure par l'auto-évaluation, échelle de 0 à 10, retentissement fonctionnel.</p>
<p><b>CRP, procalcitonine, lactates, bilan d'organe :</b> Dans l'infection grave et le sepsis, lactates élevés signent une mauvaise perfusion tissulaire.</p>
<p><b>Cortisol, rythme circadien :</b> Dosage le matin, test de freinage, dans les troubles surrénaliens.</p>

<h2>9. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Une femme de 72 ans, diabétique, est amenée pour fièvre à 39 degrés 5, frissons, confusion depuis ce matin, respiration rapide, tension 85 sur 50, pouls 125, peau chaude puis marbrée aux genoux, elle n'a presque pas uriné, elle a une douleur dans le dos à droite et des brûlures en urinant depuis 3 jours. Le bilan montre globules blancs très élevés, CRP très élevée, lactates élevés, créatinine élevée, plaquettes qui baissent.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic syndromique, et la source probable ?</p>
<p>Q2 : Explique la fièvre, la tension basse, la confusion, l'absence d'urine et les lactates.</p>
<p>Q3 : Quelle est la conduite urgente, dans les premières heures ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Sepsis grave, choc septique débutant, d'origine urinaire, pyélonéphrite.</b> Infection probable des voies urinaires hautes, douleur lombaire, brûlures, fièvre, frissons, chez une diabétique âgée, avec dysfonction d'organes : cerveau confusion, rein créatinine élevée et oligurie, circulation tension basse et tachycardie, métabolisme lactates élevés, coagulation plaquettes qui baissent.</p>
<p><b>R2 : Les bactéries et leurs toxines déclenchent une libération massive de cytokines.</b> Sur l'hypothalamus, consigne de température montée, fièvre et frissons. Sur les vaisseaux, vasodilatation généralisée et perméabilité capillaire augmentée, le liquide fuit hors des vaisseaux, le volume efficace baisse, la tension chute malgré un coeur qui accélère, la peau est chaude au début par vasodilatation, puis marbrée quand la perfusion devient insuffisante. Le cerveau, mal perfusé et sous l'effet des cytokines, est confus, surtout chez la personne âgée, souvent premier signe d'infection grave. Le rein, mal perfusé et atteint par l'inflammation, filtre moins, créatinine monte, urines diminuent, il garde sel et eau. Les tissus mal perfusés passent en métabolisme anaérobie, produisent du lactate, acidose. Les plaquettes sont consommées dans des micro-caillots, risque de coagulation intravasculaire disséminée.</p>
<p><b>R3 : Urgence vitale, appeler la réanimation, oxygène, surveillance, deux voies veineuses, bilan sanguin, lactates, hémocultures et examen d'urine avant antibiotiques mais sans les retarder, antibiotiques intraveineux à large spectre dans l'heure, adaptés ensuite, remplissage vasculaire par sérum physiologique en bolus avec réévaluation, sonde urinaire pour mesurer la diurèse et chercher un obstacle, échographie rénale.</b> Si la tension reste basse malgré le remplissage, médicaments vasoconstricteurs, noradrénaline, en réanimation, pour restaurer la perfusion des organes. Chercher et traiter la source, obstacle urinaire à drainer en urgence si calcul ou prostate qui bloque une urine infectée. Contrôler la glycémie, la température, prévenir les complications. Chaque heure de retard d'antibiotiques et de restauration de la perfusion augmente la mortalité du choc septique.</p>

<h2>10. POINTS CLÉS À RETENIR</h2>
<p>✅ Stress aigu sympathique et adrénaline en secondes, stress prolongé cortisol par l'axe hypothalamus hypophyse surrénales. Chronique sans récupération use les systèmes.</p>
<p>✅ Horloge circadienne hypothalamique synchronisée par la lumière, mélatonine la nuit. Régularité, lumière le matin, obscurité le soir.</p>
<p>✅ Sommeil cycles de 90 minutes, lent profond récupération et hormone de croissance, paradoxal rêves et atonie musculaire. Pression de sommeil par l'adénosine, caféine la masque.</p>
<p>✅ Douleur signal d'alarme, modulée dans la moelle par le portillon et les voies descendantes endorphines. Chronique sensibilisation, traitement multimodal.</p>
<p>✅ Fièvre consigne hypothalamique montée par les cytokines et prostaglandines. Sepsis infection plus dysfonction d'organes, vasodilatation, fuite capillaire, lactates, urgence antibiotiques et remplissage dans l'heure.</p>
<p>✅ Tout est intégré : effort, repas, infection mobilisent tous les systèmes de façon coordonnée pour l'homéostasie.</p>

<h2>11. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> L'hormone du stress prolongé est : A) L'adrénaline B) Le cortisol C) L'insuline. Réponse : B</p>
<p><b>Q2 :</b> La mélatonine est fabriquée : A) Le jour B) La nuit dans l'obscurité C) Après un repas. Réponse : B</p>
<p><b>Q3 :</b> Le sommeil paradoxal se caractérise par : A) Tonus musculaire élevé B) Rêves et atonie musculaire C) Ondes lentes profondes. Réponse : B</p>
<p><b>Q4 :</b> La fièvre est due à : A) Une consigne hypothalamique montée B) Un muscle qui chauffe seul C) Un manque d'eau. Réponse : A</p>
<p><b>Q5 :</b> Dans le sepsis, les lactates élevés signent : A) Une bonne perfusion B) Une mauvaise perfusion tissulaire C) Une anémie. Réponse : B</p>
</div>
  {/* ============ BIOCHIMIE MODULE 1 : PROTEINES ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🧬 BIOCHIMIE - MODULE 1 : EAU, PH, ACIDES AMINES ET PROTEINES</h1>
<p style={{ textAlign: "center" }}>Module : Biochimie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer les propriétés de l'eau et les liaisons faibles en biologie</p>
<p>2. Définir pH, acide, base, tampon, et l'équation d'Henderson-Hasselbalch</p>
<p>3. Décrire un acide aminé et classer les 20 acides aminés</p>
<p>4. Expliquer les 4 niveaux de structure des protéines</p>
<p>5. Expliquer dénaturation, repliement et maladies par mauvais repliement</p>
<p>6. Répondre à un cas clinique de drépanocytose</p>

<h2>📖 INTRODUCTION</h2>
<p>La biochimie, c'est la chimie du vivant. Elle explique, au niveau des molécules, ce que l'anatomie décrit en organes et la physiologie en fonctions. Pourquoi l'hémoglobine transporte l'oxygène, pourquoi une enzyme accélère une réaction un million de fois, pourquoi un seul acide aminé changé peut donner une maladie grave, pourquoi le pH du sang doit rester entre 7,35 et 7,45.</p>
<p>Tout se joue avec quelques éléments, carbone, hydrogène, oxygène, azote, phosphore, soufre, et 4 grandes familles de molécules : protéines, glucides, lipides, acides nucléiques, dans un solvant universel, l'eau. Dans ce premier module, on pose les bases, puis on étudie les protéines, les ouvrières de la cellule.</p>

<h2>1. L'EAU, SOLVANT DE LA VIE</h2>
<p>La molécule d'eau est coudée, l'oxygène attire les électrons, il porte une charge partielle négative, les hydrogènes une charge partielle positive, c'est un dipôle. Les molécules d'eau s'attirent entre elles par des <b>liaisons hydrogène</b>, faibles individuellement, mais très nombreuses, ce qui explique que l'eau est liquide à température ambiante, qu'elle a une grande capacité à absorber la chaleur sans beaucoup changer de température, ce qui protège le corps des variations, et qu'elle demande beaucoup d'énergie pour s'évaporer, ce qui rend la transpiration si efficace pour refroidir.</p>
<p>L'eau dissout très bien les molécules polaires et les ions, sels, sucres, acides aminés, on dit qu'elles sont <b>hydrophiles</b>, elles aiment l'eau. Elle exclut les molécules non polaires, graisses, huiles, qui se regroupent entre elles pour minimiser le contact avec l'eau, effet hydrophobe. C'est cette force qui replie les protéines, qui forme les membranes, double couche de phospholipides avec les queues hydrophobes au centre, et qui fait que l'huile et l'eau ne se mélangent pas.</p>
<p>Les liaisons faibles, hydrogène, ioniques, Van der Waals, hydrophobes, sont essentielles en biologie car elles sont réversibles : une enzyme lie son substrat puis le relâche, un anticorps lie l'antigène, l'ADN s'ouvre pour être lu puis se referme. Les liaisons covalentes, fortes, forment le squelette stable des molécules.</p>

<h2>2. PH, ACIDES, BASES ET TAMPONS</h2>
<p>Un <b>acide</b> est une molécule qui peut donner un proton, un ion hydrogène. Une <b>base</b> peut en accepter un. Le <b>pH</b> mesure la concentration en ions hydrogène, sur une échelle logarithmique : pH égale moins logarithme de la concentration en H plus. pH 7 est neutre, en dessous acide, au-dessus basique, alcalin. Un changement d'une unité de pH correspond à un changement de 10 fois de la concentration en H plus. Le pH du sang, 7,4, est donc très précisément régulé, une variation de 0,3 est déjà grave.</p>
<p>Chaque acide faible a un <b>pKa</b>, le pH auquel il est à moitié dissocié, moitié forme acide, moitié forme basique. L'équation d'Henderson-Hasselbalch relie pH, pKa et rapport base sur acide : pH égale pKa plus logarithme de base divisée par acide. Elle permet de prédire sous quelle forme sera une molécule à un pH donné, ce qui change sa charge, sa solubilité, son passage à travers les membranes, son activité. Beaucoup de médicaments sont des acides ou bases faibles, leur absorption dans l'estomac acide ou l'intestin plus alcalin en dépend.</p>
<p>Un <b>tampon</b> est un mélange d'un acide faible et de sa base, qui résiste aux changements de pH quand on ajoute un acide ou une base. Il est le plus efficace quand le pH est proche de son pKa. Dans le sang, le tampon principal est le système bicarbonates et dioxyde de carbone, pKa environ 6,1, mais il est très efficace car le poumon peut éliminer le dioxyde de carbone et le rein régénérer les bicarbonates, système ouvert. Dans la cellule, les phosphates et les protéines, surtout l'hémoglobine, tamponnent.</p>
<p>Les acides aminés et les protéines ont des groupes qui peuvent gagner ou perdre des protons selon le pH, leur charge nette change avec le pH. Le pH auquel la charge nette est nulle s'appelle le point isoélectrique. C'est utilisé pour séparer les protéines en laboratoire.</p>

<h2>3. LES ACIDES AMINÉS</h2>
<p>Un acide aminé a un plan commun : un carbone central, le carbone alpha, lié à un groupe amine, un groupe carboxyle acide, un hydrogène, et une chaîne latérale, le groupe R, qui fait la différence entre les 20 acides aminés utilisés pour fabriquer les protéines humaines.</p>
<p>À pH physiologique, le groupe amine est chargé positivement, le groupe carboxyle négativement, la molécule est un zwitterion, charge nette selon la chaîne latérale.</p>
<p>On les classe selon leur chaîne latérale. <b>Hydrophobes, non polaires :</b> glycine, alanine, valine, leucine, isoleucine, méthionine, phénylalanine, tryptophane, proline. Ils fuient l'eau, on les trouve surtout à l'intérieur des protéines repliées, ou dans les membranes. <b>Polaires non chargés :</b> sérine, thréonine, cystéine, tyrosine, asparagine, glutamine. Ils forment des liaisons hydrogène, on les trouve souvent en surface, ou dans les sites actifs des enzymes. La cystéine peut former un pont disulfure avec une autre cystéine, liaison covalente forte qui stabilise la structure, comme dans l'insuline, les anticorps, la kératine des cheveux.</p>
<p><b>Acides, chargés négativement :</b> aspartate, glutamate. <b>Basiques, chargés positivement :</b> lysine, arginine, histidine. L'histidine a un pKa proche du pH physiologique, elle est souvent dans les sites actifs et elle tamponne, importante dans l'hémoglobine.</p>
<p>Parmi les 20, 9 sont <b>essentiels</b> chez l'adulte, nous ne savons pas les fabriquer, ils doivent venir de l'alimentation : histidine, isoleucine, leucine, lysine, méthionine, phénylalanine, thréonine, tryptophane, valine. Une alimentation sans protéines animales doit être variée pour les apporter tous, légumineuses et céréales se complètent.</p>
<p>Les acides aminés ne servent pas qu'aux protéines. Le tryptophane donne la sérotonine et la mélatonine. La tyrosine donne la dopamine, la noradrénaline, l'adrénaline et les hormones thyroïdiennes. Le glutamate est le principal neurotransmetteur excitateur, et précurseur du GABA inhibiteur. L'arginine donne le monoxyde d'azote, vasodilatateur. La glycine entre dans l'hème et les purines.</p>

<h2>4. LA LIAISON PEPTIDIQUE ET LES NIVEAUX DE STRUCTURE</h2>
<p>Les acides aminés se lient entre eux par une <b>liaison peptidique</b>, entre le carboxyle de l'un et l'amine de l'autre, avec perte d'une molécule d'eau, réaction de condensation. La liaison peptidique est plane et rigide, elle ne tourne pas librement, ce qui contraint le repliement. Une chaîne d'acides aminés est un polypeptide, avec une extrémité amine libre, N-terminale, et une extrémité carboxyle libre, C-terminale. La séquence se lit de N vers C, elle est codée par l'ADN.</p>
<p><b>Structure primaire :</b> La séquence des acides aminés. Elle détermine tout le reste. Un seul changement peut changer la fonction, comme dans la drépanocytose.</p>
<p><b>Structure secondaire :</b> Repliements locaux réguliers, stabilisés par des liaisons hydrogène entre les groupes du squelette peptidique. L'<b>hélice alpha</b>, enroulée comme un ressort, fréquente dans les protéines fibreuses et les segments transmembranaires. Le <b>feuillet bêta</b>, brins côte à côte, plissés, parallèles ou antiparallèles. Les boucles et coudes relient ces éléments, la proline casse souvent les hélices car elle est rigide.</p>
<p><b>Structure tertiaire :</b> Le repliement tridimensionnel complet d'une chaîne, stabilisé par les interactions entre chaînes latérales : effet hydrophobe qui met les hydrophobes à l'intérieur, liaisons hydrogène, liaisons ioniques entre acides et bases, ponts disulfure. C'est la forme fonctionnelle, avec des poches, des sites de liaison, des surfaces d'interaction. Les protéines globulaires, enzymes, hémoglobine, anticorps, sont compactes et solubles. Les protéines fibreuses, collagène, kératine, élastine, sont allongées, insolubles, structurales.</p>
<p><b>Structure quaternaire :</b> L'association de plusieurs chaînes polypeptidiques, sous-unités, en un complexe fonctionnel. L'hémoglobine a 4 sous-unités, 2 alpha et 2 bêta, chacune avec un hème. L'insuline a 2 chaînes reliées par des ponts disulfure. Les anticorps ont 4 chaînes, 2 lourdes et 2 légères. L'association permet la régulation, la coopérativité, comme la fixation de l'oxygène sur l'hémoglobine.</p>

<h2>5. REPLIEMENT, DÉNATURATION ET MALADIES</h2>
<p>Une protéine ne reste pas en chaîne étendue, elle se replie spontanément vers sa forme la plus stable, de plus basse énergie, guidée par sa séquence, aidée dans la cellule par des protéines chaperonnes qui empêchent les agrégations et aident au repliement, surtout quand la cellule est stressée par la chaleur, protéines de choc thermique.</p>
<p>La <b>dénaturation</b> est la perte de la structure tridimensionnelle, donc de la fonction, sans casser les liaisons peptidiques. Chaleur, pH extrême, solvants organiques, détergents, agitation. Le blanc d'oeuf qui devient blanc et solide à la cuisson, c'est l'albumine dénaturée qui s'agrège. La fièvre très élevée, au-dessus de 41 degrés, dénature des protéines cérébrales, danger. Certaines dénaturations sont réversibles si on revient aux conditions normales, beaucoup ne le sont pas car les protéines s'agrègent.</p>
<p>Les <b>maladies par mauvais repliement</b> : une protéine mal repliée s'agrège en fibres insolubles, amyloïdes, qui abîment les tissus. Maladie d'Alzheimer, plaques de bêta-amyloïde et enchevêtrements de tau dans le cerveau. Maladie de Parkinson, agrégats d'alpha-synucléine. Maladies à prions, protéine normale convertie en forme pathologique qui convertit les autres, encéphalopathie spongiforme, très résistante à la dénaturation. Amyloïdose systémique, dépôts dans le coeur, le rein, les nerfs.</p>
<p>La cellule a des systèmes de contrôle qualité : les protéines mal repliées dans le réticulum endoplasmique sont dégradées, si le système est dépassé, stress du réticulum, mort cellulaire, impliqué dans le diabète, les maladies neurodégénératives. Les protéines usées sont marquées par l'ubiquitine et détruites par le protéasome, ou par autophagie dans les lysosomes.</p>

<h2>6. EXEMPLES DE PROTÉINES ET LEURS FONCTIONS</h2>
<p><b>Enzymes :</b> Catalysent les réactions, amylase, lipase, ADN polymérase. <b>Transport :</b> Hémoglobine oxygène, albumine acides gras et médicaments, transferrine fer. <b>Structure :</b> Collagène, la protéine la plus abondante du corps, triple hélice riche en glycine et proline, dans peau, os, tendons, vaisseaux, sa fabrication a besoin de vitamine C, sans elle, scorbut, gencives qui saignent, plaies qui ne cicatrisent pas, vaisseaux fragiles. Kératine dans cheveux et ongles. <b>Contraction :</b> Actine et myosine. <b>Défense :</b> Anticorps, protéines du complément, fibrinogène pour la coagulation. <b>Hormones peptidiques :</b> Insuline, glucagon, hormone de croissance. <b>Récepteurs et canaux :</b> Dans les membranes, réception des signaux, transport d'ions.</p>
<p>Les protéines plasmatiques, albumine, immunoglobulines, facteurs de coagulation, sont dosées en clinique. Une albumine basse traduit dénutrition, inflammation, perte urinaire ou digestive, insuffisance hépatique. Une augmentation des immunoglobulines peut traduire une infection chronique ou un myélome, cancer des plasmocytes qui fabrique un anticorps monoclonal en excès.</p>

<h2>7. EXAMENS EN BIOCHIMIE DES PROTÉINES</h2>
<p><b>Protéines totales, albumine, électrophorèse des protéines sériques :</b> Séparation selon la charge, on voit l'albumine, les globulines alpha, bêta, gamma, les anticorps sont dans les gamma. Un pic étroit dans les gamma évoque un myélome.</p>
<p><b>Dosages spécifiques :</b> Troponine pour l'infarctus, BNP pour l'insuffisance cardiaque, CRP protéine de l'inflammation, ferritine pour le fer, HbA1c hémoglobine glyquée pour le diabète.</p>
<p><b>Analyse génétique et séquençage :</b> Pour chercher une mutation qui change un acide aminé.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un enfant de 6 ans, d'origine africaine, a des douleurs très fortes dans les os et le ventre, par crises, depuis l'âge de 2 ans, souvent après une infection ou un effort, avec fièvre parfois. Il est pâle, fatigué, ses yeux sont jaunes, sa rate est grosse. Le bilan montre une anémie avec des globules rouges en forme de faucille sur le frottis, des réticulocytes élevés, bilirubine élevée. Ses deux parents sont en bonne santé mais porteurs d'un trait.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic, et quelle est la modification moléculaire ?</p>
<p>Q2 : Explique les douleurs, l'anémie et la jaunisse par la biochimie de l'hémoglobine.</p>
<p>Q3 : Pourquoi les parents porteurs sont-ils protégés contre le paludisme, et quel est le traitement de fond ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Drépanocytose, anémie falciforme, maladie autosomique récessive de l'hémoglobine.</b> Un seul acide aminé est changé dans la chaîne bêta de l'hémoglobine, en position 6, un glutamate, acide, hydrophile, chargé négativement, est remplacé par une valine, hydrophobe. L'hémoglobine normale A devient hémoglobine S. L'enfant a reçu le gène muté des deux parents porteurs hétérozygotes.</p>
<p><b>R2 : Quand l'hémoglobine S libère son oxygène dans les tissus, la valine hydrophobe en surface crée un point collant, les molécules d'hémoglobine désoxygénée s'agrègent en longues fibres rigides dans le globule rouge, qui se déforme en faucille.</b> Ces globules rigides bouchent les petits vaisseaux, ischémie, douleurs atroces osseuses et abdominales, crises vaso-occlusives, favorisées par déshydratation, froid, infection, manque d'oxygène. Ils sont aussi détruits précocement, hémolyse, durée de vie très raccourcie, anémie malgré une moelle qui fabrique beaucoup, réticulocytes élevés, bilirubine élevée par destruction de l'hème, jaunisse, calculs biliaires. La rate, qui filtre ces globules anormaux, grossit puis s'atrophie par infarctus répétés, risque d'infections graves par certaines bactéries, vaccination et pénicilline préventive chez l'enfant.</p>
<p><b>R3 : Les porteurs hétérozygotes, avec une chaîne normale et une chaîne S, ont des globules qui se déforment peu, ils sont en bonne santé, et ils sont protégés contre les formes graves de paludisme, car le parasite se développe mal dans ces globules et ils sont éliminés plus vite.</b> C'est pour ça que le gène persiste dans les régions où le paludisme était fréquent, avantage sélectif. Traitement de fond : hydratation, éviter les déclencheurs, antalgiques pendant les crises, transfusions dans les complications graves, hydroxyurée qui augmente l'hémoglobine foetale, qui empêche la polymérisation de l'hémoglobine S, vaccinations, pénicilline, suivi spécialisé, et, dans certains cas, greffe de moelle ou thérapie génique, qui corrige le gène dans les cellules souches du patient.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Eau dipôle, liaisons hydrogène, effet hydrophobe qui replie les protéines et forme les membranes. Liaisons faibles réversibles essentielles.</p>
<p>✅ pH logarithmique, acide donne un proton, tampon résiste aux variations, Henderson-Hasselbalch pH égale pKa plus log base sur acide.</p>
<p>✅ 20 acides aminés, chaîne latérale fait la différence, hydrophobes dedans, polaires et chargés en surface, cystéine ponts disulfure, 9 essentiels.</p>
<p>✅ Structure primaire séquence, secondaire hélice alpha et feuillet bêta, tertiaire repliement 3D, quaternaire association de sous-unités. Séquence détermine forme et fonction.</p>
<p>✅ Dénaturation perte de forme et fonction par chaleur ou pH extrême. Mauvais repliement et agrégation amyloïde, Alzheimer, Parkinson, prions.</p>
<p>✅ Drépanocytose : un acide aminé, glutamate remplacé par valine dans la chaîne bêta, hémoglobine S polymérise sans oxygène, faucilles, douleurs, hémolyse.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> La liaison entre acides aminés est : A) Hydrogène B) Peptidique C) Ionique. Réponse : B</p>
<p><b>Q2 :</b> Les acides aminés hydrophobes se trouvent surtout : A) En surface des protéines solubles B) À l'intérieur des protéines repliées C) Dans l'ADN. Réponse : B</p>
<p><b>Q3 :</b> Un tampon est le plus efficace quand : A) pH très loin du pKa B) pH proche du pKa C) pH égal 7 toujours. Réponse : B</p>
<p><b>Q4 :</b> La structure quaternaire de l'hémoglobine est : A) Une chaîne B) Deux chaînes C) Quatre chaînes, 2 alpha et 2 bêta. Réponse : C</p>
<p><b>Q5 :</b> Dans la drépanocytose, le glutamate est remplacé par : A) Lysine B) Valine C) Glycine. Réponse : B</p>
</div>
 {/* ============ BIOCHIMIE MODULE 2 : ENZYMES ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>⚙️ BIOCHIMIE - MODULE 2 : LES ENZYMES</h1>
<p style={{ textAlign: "center" }}>Module : Biochimie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Définir une enzyme, un substrat, un site actif, un cofacteur</p>
<p>2. Expliquer comment une enzyme accélère une réaction, énergie d'activation</p>
<p>3. Interpréter Km et Vmax, équation de Michaelis-Menten</p>
<p>4. Différencier inhibition compétitive, non compétitive et allostérique</p>
<p>5. Expliquer la régulation des enzymes, phosphorylation, rétro-inhibition</p>
<p>6. Répondre à un cas clinique d'intoxication et de déficit enzymatique</p>

<h2>📖 INTRODUCTION</h2>
<p>Dans une cellule, des milliers de réactions chimiques doivent se faire vite, à 37 degrés, à pH neutre, dans l'eau, alors qu'en laboratoire, il faudrait chauffer, des acides forts, des pressions élevées. Les enzymes rendent cela possible : ce sont des catalyseurs biologiques, presque toujours des protéines, parfois de l'ARN, qui accélèrent les réactions d'un facteur d'un million à un milliard, sans être consommées, et avec une spécificité remarquable.</p>
<p>Presque tous les médicaments agissent en inhibant ou en activant une enzyme, ou un récepteur. Presque toutes les maladies génétiques du métabolisme sont un déficit en une enzyme. Les enzymes dosées dans le sang, troponine, transaminases, amylase, sont des marqueurs de souffrance d'organe. Comprendre les enzymes, c'est comprendre la pharmacologie et la biologie médicale.</p>

<h2>1. DÉFINITIONS COMPLÈTES</h2>
<p>Une <b>enzyme</b> est un catalyseur biologique qui accélère une réaction chimique précise sans modifier son équilibre final, sans être consommé. La molécule transformée est le <b>substrat</b>, le résultat est le <b>produit</b>.</p>
<p>Le <b>site actif</b> est une poche ou une fente à la surface de l'enzyme, formée par des acides aminés précis, souvent éloignés dans la séquence mais rapprochés par le repliement, qui lie le substrat par des liaisons faibles, hydrogène, ioniques, hydrophobes, et qui contient les groupes chimiques qui font la catalyse.</p>
<p>La spécificité vient de la complémentarité de forme et de chimie entre site actif et substrat. Le modèle ancien était clé et serrure, rigide. Le modèle actuel est l'<b>ajustement induit</b> : l'enzyme et le substrat se déforment légèrement l'un l'autre en se liant, comme une main qui serre un objet, ce qui place parfaitement les groupes catalytiques.</p>
<p>Beaucoup d'enzymes ont besoin d'aides. Un <b>cofacteur</b> est un ion métallique, zinc, magnésium, fer, cuivre, manganèse, qui participe à la catalyse ou stabilise la structure. Un <b>coenzyme</b> est une petite molécule organique, souvent dérivée d'une vitamine, qui transporte des électrons, des hydrogènes, des groupes chimiques : NAD et FAD pour l'oxydoréduction, dérivés des vitamines B3 et B2, coenzyme A pour les groupes acétyle, dérivé de la vitamine B5, thiamine pyrophosphate vitamine B1, pyridoxal phosphate vitamine B6 pour les acides aminés, biotine pour le dioxyde de carbone, folates pour les groupes à un carbone. Un manque de vitamine donne un manque de coenzyme, donc des enzymes qui ne fonctionnent plus, malgré une protéine normale.</p>
<p>La partie protéique seule s'appelle apoenzyme, inactive. Apoenzyme plus cofacteur égale holoenzyme, active.</p>
<p>On classe les enzymes selon la réaction : oxydoréductases, transfert d'électrons, transférases, transfert de groupes, hydrolases, coupure avec l'eau, digestion, lyases, coupure sans eau, isomérases, réarrangement, ligases, liaison avec dépense d'ATP. Le nom se termine souvent en ase, avec le substrat ou la réaction : amylase coupe l'amidon, lipase les lipides, ADN polymérase fabrique l'ADN.</p>

<h2>2. COMMENT UNE ENZYME ACCÉLÈRE UNE RÉACTION</h2>
<p>Pour qu'une réaction se fasse, les molécules doivent franchir une barrière d'énergie, l'<b>énergie d'activation</b>, passer par un état de transition instable, à haute énergie, où les anciennes liaisons se rompent et les nouvelles se forment. Plus la barrière est haute, plus la réaction est lente à température donnée.</p>
<p>L'enzyme ne change ni l'énergie du substrat ni celle du produit, donc elle ne change pas l'équilibre ni le caractère favorable ou non de la réaction. Elle abaisse l'énergie d'activation en stabilisant l'état de transition : elle lie le substrat dans une orientation parfaite, elle rapproche les réactifs, elle fournit des groupes acides et basiques qui donnent et prennent des protons, elle déforme le substrat vers l'état de transition, elle exclut l'eau si nécessaire. Résultat : beaucoup plus de molécules franchissent la barrière par unité de temps, la réaction est accélérée des millions de fois.</p>
<p>Une réaction thermodynamiquement défavorable, qui demande de l'énergie, ne peut pas être rendue favorable par une enzyme seule. La cellule la couple à une réaction très favorable, surtout l'hydrolyse de l'ATP en ADP et phosphate, pour entraîner l'ensemble. C'est le principe du couplage énergétique dans tout le métabolisme.</p>

<h2>3. CINÉTIQUE ENZYMATIQUE - MICHAELIS-MENTEN</h2>
<p>Si on mesure la vitesse initiale d'une réaction enzymatique en augmentant la concentration de substrat, à quantité d'enzyme fixe, on obtient une courbe en hyperbole.</p>
<p>À faible substrat, la vitesse augmente presque proportionnellement, beaucoup de sites actifs sont libres, on attend le substrat. À fort substrat, la vitesse plafonne, tous les sites actifs sont occupés en permanence, l'enzyme est saturée, ajouter du substrat ne sert plus, il faudrait ajouter de l'enzyme. Ce plafond est la <b>Vmax</b>, vitesse maximale, proportionnelle à la quantité d'enzyme active.</p>
<p>La <b>Km</b>, constante de Michaelis, est la concentration de substrat pour laquelle la vitesse est la moitié de Vmax. Elle reflète l'affinité apparente de l'enzyme pour son substrat : Km basse, forte affinité, l'enzyme est efficace même à faible substrat. Km haute, faible affinité, il faut beaucoup de substrat. La Km est caractéristique d'une enzyme pour un substrat, dans des conditions données de pH et température.</p>
<p>L'équation de Michaelis-Menten relie vitesse, Vmax, Km et concentration de substrat : vitesse égale Vmax fois substrat, divisé par Km plus substrat.</p>
<p>Exemple physiologique : l'hexokinase, dans la plupart des tissus, a une Km basse pour le glucose, elle capte le glucose même quand il est bas. La glucokinase du foie et du pancréas a une Km haute, elle ne fonctionne à plein qu'après un repas, quand la glycémie est élevée, ce qui permet au foie de stocker l'excès et au pancréas de détecter l'élévation pour libérer l'insuline, sans voler le glucose aux autres tissus en jeûne.</p>
<p>La vitesse dépend aussi de la température, elle augmente jusqu'à un optimum, environ 37 à 40 degrés pour les enzymes humaines, puis chute brutalement par dénaturation. Et du pH, chaque enzyme a un pH optimal, pepsine gastrique environ 2, enzymes intestinales et pancréatiques environ 8, enzymes intracellulaires environ 7. Un pH extrême change la charge des acides aminés du site actif et dénature la protéine.</p>

<h2>4. INHIBITION ENZYMATIQUE</h2>
<p>Un <b>inhibiteur</b> diminue l'activité d'une enzyme. C'est le mode d'action de beaucoup de médicaments et de poisons.</p>
<p><b>Inhibition compétitive :</b> L'inhibiteur ressemble au substrat, il se lie au site actif, à la place du substrat, de façon réversible. Il augmente la Km apparente, il faut plus de substrat pour atteindre la même vitesse, mais la Vmax reste la même, car à très fort substrat, on déplace l'inhibiteur. Exemples : le méthotrexate, qui ressemble aux folates et bloque leur enzyme, anticancéreux et immunosuppresseur. Les statines, qui ressemblent au substrat de l'enzyme clé de la fabrication du cholestérol, la HMG-CoA réductase, et la bloquent, baisse du cholestérol. L'éthanol comme antidote du méthanol : l'alcool déshydrogénase transforme le méthanol en produits toxiques pour l'oeil et le cerveau, on donne de l'éthanol, substrat préféré compétitif, pour occuper l'enzyme le temps d'éliminer le méthanol.</p>
<p><b>Inhibition non compétitive :</b> L'inhibiteur se lie ailleurs que le site actif, il déforme l'enzyme, elle ne peut plus catalyser même si le substrat se lie. Il diminue la Vmax, la Km ne change pas en général, augmenter le substrat ne sert à rien. Exemples : certains métaux lourds, plomb, mercure, qui se lient aux groupes soufrés des cystéines.</p>
<p><b>Inhibition irréversible :</b> L'inhibiteur se lie de façon covalente et définitive, l'enzyme est morte, il faut en refabriquer. Exemples : l'aspirine acétyle de façon irréversible la cyclooxygénase des plaquettes, qui n'ont pas de noyau pour refabriquer l'enzyme, effet antiplaquettaire pendant toute la vie de la plaquette, environ 10 jours. Les insecticides organophosphorés et les gaz neurotoxiques inhibent de façon irréversible l'acétylcholinestérase, l'acétylcholine s'accumule, spasmes, sécrétions, paralysie. La pénicilline inhibe de façon irréversible une enzyme de fabrication de la paroi bactérienne, la bactérie éclate, nous n'avons pas cette enzyme, donc toxicité sélective.</p>

<h2>5. RÉGULATION DES ENZYMES</h2>
<p>La cellule régule ses voies métaboliques en agissant surtout sur les enzymes clés, souvent la première étape engagée d'une voie, pour ne pas gaspiller.</p>
<p><b>Régulation allostérique :</b> L'enzyme a un site régulateur, différent du site actif, où se lie un effecteur, activateur ou inhibiteur, qui change sa forme et son activité, souvent avec une courbe en S, sigmoïde, coopérative, comme l'hémoglobine pour l'oxygène. Exemple : la phosphofructokinase, enzyme clé de la glycolyse, est activée par l'AMP, signe de manque d'énergie, et inhibée par l'ATP et le citrate, signes d'abondance. Le produit final d'une voie inhibe souvent la première enzyme de la voie, <b>rétro-inhibition</b>, feedback, pour arrêter de fabriquer quand on en a assez.</p>
<p><b>Modification covalente réversible :</b> Surtout la phosphorylation, ajout d'un phosphate par une kinase, avec de l'ATP, et déphosphorylation par une phosphatase. Cela peut activer ou inhiber l'enzyme selon les cas, en réponse à des hormones. L'insuline favorise les déphosphorylations qui stockent, le glucagon et l'adrénaline les phosphorylations qui déstockent, dans le foie. Les cascades de phosphorylation amplifient énormément le signal hormonal initial.</p>
<p><b>Activation par protéolyse :</b> Certaines enzymes sont fabriquées inactives, sous forme de zymogènes, et activées par coupure au bon endroit et au bon moment. Les protéases digestives pancréatiques, trypsinogène en trypsine dans le duodénum, sinon elles digéreraient le pancréas. Les facteurs de coagulation, cascade d'activations en chaîne qui amplifie et localise le caillot. La pepsine gastrique, activée par l'acide.</p>
<p><b>Régulation de la quantité d'enzyme :</b> À plus long terme, la cellule fabrique plus ou moins d'enzyme, en régulant la transcription du gène et la dégradation de la protéine, selon les besoins, l'alimentation, les hormones. L'induction des enzymes du foie par l'alcool et certains médicaments accélère leur propre élimination et celle d'autres médicaments, interactions médicamenteuses.</p>
<p><b>Compartimentation :</b> Les enzymes d'une voie sont regroupées dans un organite, mitochondrie pour le cycle de Krebs et la chaîne respiratoire, lysosome pour les enzymes digestives acides, séparées du reste pour protéger la cellule et augmenter l'efficacité.</p>

<h2>6. ENZYMES EN MÉDECINE</h2>
<p><b>Marqueurs de souffrance d'organe :</b> Quand des cellules meurent, leurs enzymes intracellulaires fuient dans le sang. Troponine, protéine du muscle cardiaque, et CPK dans l'infarctus. Transaminases, ALAT surtout foie, ASAT foie, coeur, muscle, dans l'hépatite. Amylase et lipase dans la pancréatite, lipase plus spécifique. Phosphatases alcalines élevées dans les maladies des voies biliaires et de l'os en croissance. Lactate déshydrogénase, LDH, peu spécifique, hémolyse, tumeurs, souffrance tissulaire.</p>
<p><b>Déficits enzymatiques héréditaires :</b> Une enzyme manquante bloque une voie, le substrat en amont s'accumule, toxique, le produit en aval manque. Phénylcétonurie : déficit en phénylalanine hydroxylase, la phénylalanine s'accumule, toxicité cérébrale si régime normal, dépistage à la naissance, régime pauvre en phénylalanine. Déficit en lactase : intolérance au lactose. Déficit en glucose-6-phosphate déshydrogénase, G6PD, dans le globule rouge : il ne peut pas se protéger contre l'oxydation, hémolyse après certains médicaments, fèves, infections. Maladies de surcharge lysosomale : une enzyme lysosomale manque, le substrat s'accumule dans les lysosomes, organes qui grossissent, atteinte neurologique.</p>
<p><b>Enzymes comme médicaments :</b> Thrombolytiques qui dissolvent les caillots dans l'infarctus et l'AVC ischémique précoce, enzymes pancréatiques de remplacement dans l'insuffisance pancréatique, lactase pour l'intolérance au lactose.</p>

<h2>7. EXAMENS</h2>
<p><b>Dosage d'activité enzymatique :</b> On mesure la vitesse de la réaction dans des conditions standardisées, température, pH, substrat en excès, on en déduit la quantité d'enzyme active. Unités internationales par litre.</p>
<p><b>Isoenzymes :</b> Formes différentes d'une même enzyme, selon le tissu, par exemple CPK MB surtout coeur, CPK MM muscle squelettique, pour localiser l'origine.</p>
<p><b>Tests génétiques :</b> Recherche de la mutation du gène de l'enzyme, dépistage néonatal sur papier buvard.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un agriculteur de 45 ans est amené aux urgences après avoir pulvérisé un insecticide organophosphoré sans protection, par une journée chaude. Il a des nausées, vomissements, diarrhée, salivation excessive, larmes, sueurs, pupilles très petites, respiration sifflante avec beaucoup de sécrétions bronchiques, pouls lent, puis des fasciculations musculaires, petits tremblements des muscles, faiblesse.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quelle enzyme est inhibée, et comment ?</p>
<p>Q2 : Explique les signes par l'accumulation du neurotransmetteur.</p>
<p>Q3 : Quel est le traitement, et son principe biochimique ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : L'acétylcholinestérase, inhibée de façon irréversible par phosphorylation de son site actif par l'organophosphoré.</b> Normalement, cette enzyme, dans la fente synaptique, détruit très vite l'acétylcholine après son action, en acétate et choline, pour arrêter le signal. Inhibée, elle ne peut plus le faire, et l'enzyme est définitivement perdue, il faudra en refabriquer, ce qui prend des jours à des semaines.</p>
<p><b>R2 : L'acétylcholine s'accumule partout où elle est neurotransmetteur.</b> Dans le système parasympathique : salivation, larmes, sueurs, pupilles petites, myosis, bronchoconstriction et hypersécrétion bronchique, sifflements, bradycardie, hyperactivité digestive, nausées, vomissements, diarrhée, envies d'uriner. C'est le syndrome cholinergique, tout coule. À la jonction neuromusculaire : stimulation excessive puis blocage, fasciculations, crampes, faiblesse, paralysie, y compris des muscles respiratoires. Dans le cerveau : agitation, confusion, convulsions, coma. La mort survient surtout par insuffisance respiratoire, sécrétions, bronchospasme, paralysie diaphragmatique.</p>
<p><b>R3 : Urgence, décontamination, enlever les vêtements, laver la peau sans se contaminer soi-même, oxygène, aspiration des sécrétions, ventilation si nécessaire.</b> Antidotes : l'atropine, qui bloque les récepteurs muscariniques de l'acétylcholine, elle assèche les sécrétions, dilate les bronches, accélère le coeur, à doses parfois très élevées, guidées par l'assèchement bronchique. Et une oxime, pralidoxime, donnée tôt, qui peut réactiver l'enzyme en arrachant le phosphate avant qu'il ne devienne définitivement lié, vieillissement de l'enzyme. Benzodiazépine si convulsions. Surveillance en réanimation prolongée, car l'insecticide stocké dans les graisses peut relarguer et rechuter. Prévention : protection, gants, masque, vêtements, respect des délais, stockage hors de portée.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Enzyme catalyseur spécifique, site actif, ajustement induit, cofacteurs métalliques et coenzymes dérivés de vitamines. Elle abaisse l'énergie d'activation, ne change pas l'équilibre.</p>
<p>✅ Vmax plafond quand enzyme saturée, proportionnelle à la quantité d'enzyme. Km concentration pour moitié de Vmax, Km basse forte affinité.</p>
<p>✅ Inhibition compétitive : ressemble au substrat, Km apparente monte, Vmax inchangée, surmontée par excès de substrat. Non compétitive : Vmax baisse. Irréversible : enzyme détruite, aspirine, organophosphorés, pénicilline.</p>
<p>✅ Régulation : allostérie et rétro-inhibition par le produit final, phosphorylation réversible sous contrôle hormonal, activation par protéolyse des zymogènes, quantité d'enzyme fabriquée.</p>
<p>✅ Enzymes sanguines marqueurs d'organe : troponine coeur, transaminases foie, lipase pancréas. Déficit enzymatique : accumulation en amont, manque en aval.</p>
<p>✅ Organophosphorés inhibent irréversiblement l'acétylcholinestérase, syndrome cholinergique, atropine et oxime.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Une enzyme agit en : A) Changeant l'équilibre B) Abaissant l'énergie d'activation C) Étant consommée. Réponse : B</p>
<p><b>Q2 :</b> Une Km basse signifie : A) Faible affinité B) Forte affinité C) Vmax basse. Réponse : B</p>
<p><b>Q3 :</b> Un inhibiteur compétitif : A) Baisse Vmax B) Augmente Km apparente, Vmax inchangée C) Détruit l'enzyme. Réponse : B</p>
<p><b>Q4 :</b> La plupart des coenzymes dérivent : A) Des lipides B) Des vitamines B C) Du glucose. Réponse : B</p>
<p><b>Q5 :</b> L'aspirine inhibe la cyclooxygénase plaquettaire de façon : A) Compétitive réversible B) Irréversible C) Allostérique. Réponse : B</p>
</div> 
  {/* ============ BIOCHIMIE MODULE 3 : GLUCIDES ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🍬 BIOCHIMIE - MODULE 3 : LES GLUCIDES ET LA GLYCOLYSE</h1>
<p style={{ textAlign: "center" }}>Module : Biochimie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Classer les glucides : monosaccharides, disaccharides, polysaccharides</p>
<p>2. Décrire la glycolyse, ses étapes clés, son bilan et sa régulation</p>
<p>3. Expliquer le devenir du pyruvate, aérobie, anaérobie, lactate</p>
<p>4. Expliquer glycogénogenèse, glycogénolyse et néoglucogenèse</p>
<p>5. Expliquer la voie des pentoses phosphates et son rôle</p>
<p>6. Répondre à un cas clinique de glycogénose et d'intolérance au lactose</p>

<h2>📖 INTRODUCTION</h2>
<p>Les glucides sont la source d'énergie la plus rapide du corps, et la seule que le cerveau et les globules rouges utilisent normalement. Le glucose est au centre : on le mange sous forme d'amidon et de sucres, on le stocke sous forme de glycogène, on le fabrique à partir d'autres molécules en jeûne, on le brûle pour faire de l'ATP.</p>
<p>La glycolyse, la coupure du glucose en pyruvate, est une voie universelle, présente dans presque toutes les cellules vivantes, très ancienne dans l'évolution, elle fonctionne sans oxygène. C'est la première étape, ensuite la mitochondrie prend le relais si l'oxygène est là.</p>

<h2>1. CLASSIFICATION DES GLUCIDES</h2>
<p>Les glucides sont des molécules de carbone, hydrogène et oxygène, avec des groupes hydroxyle et un groupe aldéhyde ou cétone. Ils sont hydrophiles, solubles dans l'eau, sauf les grands polysaccharides.</p>
<p><b>Les Monosaccharides :</b> Un seul sucre, non hydrolysable. Les hexoses, 6 carbones : le <b>glucose</b>, le sucre du sang, l'énergie universelle. Le <b>fructose</b>, sucre des fruits et du miel, le plus sucré, métabolisé surtout par le foie. Le <b>galactose</b>, venu du lactose du lait, transformé en glucose dans le foie. Les pentoses, 5 carbones : le ribose et le désoxyribose, sucres des acides nucléiques ARN et ADN, et de l'ATP, du NAD.</p>
<p>Les monosaccharides existent en forme linéaire et surtout en forme cyclique, anneau, en solution. Le carbone anomérique, celui qui porte l'aldéhyde ou la cétone, peut être alpha ou bêta, ce qui change les propriétés des polysaccharides formés.</p>
<p><b>Les Disaccharides :</b> Deux monosaccharides liés par une liaison glycosidique, avec perte d'eau. Le <b>saccharose</b>, sucre de table, glucose plus fructose. Le <b>lactose</b>, sucre du lait, galactose plus glucose, coupé par la lactase intestinale. Le <b>maltose</b>, glucose plus glucose, produit de la digestion de l'amidon.</p>
<p><b>Les Polysaccharides :</b> Longues chaînes. L'<b>amidon</b>, réserve des plantes, chaînes de glucose en liaisons alpha, amylose linéaire et amylopectine ramifiée, digéré par nos amylases. Le <b>glycogène</b>, réserve animale, même principe mais plus ramifié, dans le foie et les muscles, mobilisation rapide. La <b>cellulose</b>, chaînes de glucose en liaisons bêta, nous n'avons pas l'enzyme pour la couper, c'est une fibre alimentaire, fermentée en partie par le microbiote du côlon. Les glycosaminoglycanes, chaînes de sucres modifiés, dans le cartilage, le mucus, l'héparine anticoagulante.</p>
<p>Les sucres se lient aussi aux protéines et aux lipides, glycoprotéines et glycolipides, à la surface des cellules, groupes sanguins, récepteurs, reconnaissance cellulaire. L'hémoglobine glyquée, HbA1c, est une glycation non enzymatique, le glucose se fixe spontanément sur l'hémoglobine proportionnellement à la glycémie moyenne, d'où son usage dans le diabète. Au long cours, la glycation des protéines, collagène, cristallin, vaisseaux, contribue aux complications du diabète et au vieillissement.</p>

<h2>2. ENTRÉE DU GLUCOSE DANS LES CELLULES</h2>
<p>Le glucose, hydrophile, ne traverse pas la membrane seul. Il entre par des transporteurs, les GLUT, par diffusion facilitée, dans le sens du gradient, sans ATP. GLUT1, partout, surtout globules rouges et cerveau, forte affinité. GLUT3, neurones. GLUT2, foie, pancréas, intestin, faible affinité, fort débit, capteur de glucose. GLUT4, muscle et tissu adipeux, stocké dans des vésicules intracellulaires, l'insuline le fait migrer à la membrane, c'est le mécanisme principal par lequel l'insuline fait baisser la glycémie après un repas. L'exercice fait aussi migrer GLUT4, sans insuline.</p>
<p>Dans l'intestin et le rein, l'absorption se fait par cotransport avec le sodium, transport actif secondaire, contre le gradient, pour ne rien perdre.</p>
<p>Une fois dans la cellule, le glucose est immédiatement phosphorylé en glucose-6-phosphate, par l'hexokinase ou la glucokinase hépatique, avec de l'ATP. Cela le piège dans la cellule, car le glucose-6-phosphate chargé ne peut pas ressortir, et maintient le gradient d'entrée. C'est la première étape engagée.</p>

<h2>3. LA GLYCOLYSE</h2>
<p>La glycolyse se fait dans le cytosol, sans oxygène, en 10 étapes, d'un glucose à 6 carbones en 2 pyruvates à 3 carbones.</p>
<p>On peut la diviser en 2 phases. La <b>phase d'investissement</b>, on dépense 2 ATP : phosphorylation du glucose en glucose-6-phosphate, isomérisation en fructose-6-phosphate, puis phosphorylation par la <b>phosphofructokinase-1, PFK-1</b>, l'étape clé régulée, en fructose-1,6-bisphosphate, puis coupure en 2 trioses phosphates.</p>
<p>La <b>phase de récupération</b>, chaque triose est oxydé, le NAD est réduit en NADH, puis 2 phosphorylations au niveau du substrat fabriquent de l'ATP, donc 4 ATP au total pour les 2 trioses, bilan net 2 ATP par glucose. La dernière étape, pyruvate kinase, fabrique le pyruvate et de l'ATP.</p>
<p>Bilan de la glycolyse seule : 1 glucose donne 2 pyruvates, 2 ATP nets, 2 NADH cytosoliques. C'est peu par rapport à la combustion complète, environ 30 ATP, mais c'est rapide et sans oxygène.</p>
<p>Le NADH cytosolique doit être réoxydé en NAD, sinon la glycolyse s'arrête faute de NAD pour l'étape d'oxydation. En présence d'oxygène, des navettes transfèrent ses électrons dans la mitochondrie. Sans oxygène, ou si la mitochondrie est débordée, le pyruvate accepte les électrons et devient du <b>lactate</b>, par la lactate déshydrogénase, ce qui régénère le NAD et permet à la glycolyse de continuer, fermentation lactique. C'est ce qui se passe dans le muscle en effort intense, dans le globule rouge qui n'a pas de mitochondrie, dans une tumeur qui glycolyse beaucoup même avec oxygène, effet Warburg, et dans un tissu mal perfusé en choc, d'où l'acidose lactique.</p>
<p>Le lactate n'est pas un déchet, il part dans le sang, le coeur et les fibres lentes le brûlent, le foie le retransforme en glucose, cycle de Cori, avec dépense d'ATP hépatique.</p>

<h2>4. RÉGULATION DE LA GLYCOLYSE</h2>
<p>Trois enzymes clés, irréversibles dans les conditions cellulaires, sont régulées : l'hexokinase, inhibée par son produit le glucose-6-phosphate, la PFK-1, la plus importante, et la pyruvate kinase.</p>
<p>La <b>PFK-1</b> est activée par l'AMP, signe de manque d'énergie, et surtout par le fructose-2,6-bisphosphate, un régulateur très puissant fabriqué par une enzyme bifonctionnelle sous contrôle hormonal. Elle est inhibée par l'ATP, signe d'abondance, et par le citrate, signe que le cycle de Krebs est plein.</p>
<p>Dans le foie, l'insuline, après un repas, favorise la fabrication du fructose-2,6-bisphosphate, donc active la glycolyse et la fabrication de graisses, et freine la néoglucogenèse. Le glucagon, en jeûne, fait l'inverse, il baisse le fructose-2,6-bisphosphate, freine la glycolyse hépatique et active la fabrication de glucose. C'est un interrupteur métabolique majeur, par phosphorylation et déphosphorylation de l'enzyme bifonctionnelle.</p>
<p>Dans le muscle, la glycolyse est activée par l'effort, AMP, calcium, adrénaline, pour fournir vite de l'ATP.</p>

<h2>5. LE GLYCOGÈNE - STOCKAGE ET MOBILISATION</h2>
<p>Après un repas, l'excès de glucose est stocké en <b>glycogène</b>, surtout dans le foie, environ 100 grammes, pour maintenir la glycémie entre les repas pour tout le corps, et dans les muscles, environ 400 grammes, pour leur propre usage à l'effort, le muscle n'a pas l'enzyme pour libérer du glucose libre dans le sang.</p>
<p>La <b>glycogénogenèse</b>, fabrication, ajoute des glucoses activés, UDP-glucose, sur une amorce de glycogénine, par la glycogène synthase, avec des ramifications par l'enzyme branchante, ce qui crée beaucoup d'extrémités libres pour une mobilisation rapide.</p>
<p>La <b>glycogénolyse</b>, dégradation, coupe les glucoses un par un par la glycogène phosphorylase, en glucose-1-phosphate, transformé en glucose-6-phosphate. Dans le foie, la glucose-6-phosphatase enlève le phosphate, glucose libre part dans le sang. Dans le muscle, pas de cette enzyme, le glucose-6-phosphate entre directement dans la glycolyse musculaire.</p>
<p>Régulation réciproque, pour ne pas fabriquer et dégrader en même temps en gaspillant de l'ATP. L'insuline active la glycogène synthase par déphosphorylation et inhibe la phosphorylase. Le glucagon dans le foie et l'adrénaline dans le foie et le muscle, par l'AMP cyclique et des cascades de kinases, activent la phosphorylase et inhibent la synthase, mobilisation rapide du glucose. Le calcium, libéré pendant la contraction musculaire, active aussi la phosphorylase musculaire, couplage entre contraction et fourniture d'énergie.</p>
<p>Les <b>glycogénoses</b> sont des maladies génétiques par déficit d'une enzyme du glycogène. Maladie de Von Gierke, déficit en glucose-6-phosphatase hépatique : le foie ne peut pas libérer de glucose, hypoglycémie grave en jeûne, foie énorme plein de glycogène, acidose lactique. Maladie de McArdle, déficit en phosphorylase musculaire : intolérance à l'effort, crampes, douleurs, urines foncées par rhabdomyolyse, mais glycémie normale car le foie est normal. Maladie de Pompe, déficit en enzyme lysosomale qui dégrade le glycogène, accumulation dans le coeur et les muscles, forme infantile grave, traitement par enzyme de remplacement.</p>

<h2>6. LA NÉOGLUCOGENÈSE - FABRIQUER DU GLUCOSE</h2>
<p>En jeûne, quand le glycogène hépatique s'épuise en environ 24 heures, le foie, et un peu le rein, fabriquent du glucose nouveau à partir de molécules non glucidiques : lactate du muscle et du globule rouge, glycérol des graisses, et surtout acides aminés, alanine du muscle. C'est la <b>néoglucogenèse</b>, presque l'inverse de la glycolyse, mais avec 4 enzymes spécifiques pour contourner les étapes irréversibles, et avec dépense d'énergie, 6 ATP par glucose fabriqué, fournis par l'oxydation des graisses hépatiques.</p>
<p>Elle est activée par le glucagon et le cortisol en jeûne et en stress, inhibée par l'insuline après un repas. L'alcool inhibe la néoglucogenèse, risque d'hypoglycémie grave en jeûne après avoir bu, surtout chez l'enfant et le diabétique.</p>
<p>On ne peut pas fabriquer de glucose net à partir des acides gras pairs, l'acétyl-CoA ne peut pas redevenir du pyruvate chez l'homme. C'est pour ça qu'en jeûne prolongé, on doit dégrader des protéines musculaires pour fournir des acides aminés glucoformateurs, malgré l'adaptation par les corps cétoniques qui épargne les protéines.</p>

<h2>7. LA VOIE DES PENTOSES PHOSPHATES</h2>
<p>Une voie parallèle à la glycolyse, dans le cytosol, qui part du glucose-6-phosphate, ne fabrique pas d'ATP, mais fabrique 2 choses essentielles : du <b>NADPH</b>, pouvoir réducteur pour les synthèses, graisses, cholestérol, et pour la défense antioxydante, et du <b>ribose-5-phosphate</b>, pour fabriquer les nucléotides, ADN, ARN, ATP.</p>
<p>Elle est très active dans le foie, le tissu adipeux, la glande mammaire en lactation, les globules rouges, les cellules qui se divisent vite.</p>
<p>Dans le globule rouge, le NADPH sert à maintenir le glutathion sous forme réduite, qui neutralise les peroxydes et protège l'hémoglobine et la membrane de l'oxydation. Le déficit en glucose-6-phosphate déshydrogénase, première enzyme de cette voie, empêche de fabriquer assez de NADPH en cas de stress oxydant, médicaments, fèves, infection, l'hémoglobine s'oxyde, précipite, la membrane s'abîme, hémolyse aiguë, anémie, jaunisse, urines foncées. C'est une maladie liée à l'X, fréquente dans les régions de paludisme, protection relative contre le paludisme grave.</p>

<h2>8. AUTRES SUCRES - FRUCTOSE ET GALACTOSE</h2>
<p>Le <b>fructose</b> alimentaire est métabolisé surtout par le foie, par une voie qui contourne la PFK-1 régulée, donc il est transformé facilement en graisses si on en mange beaucoup, triglycérides, foie gras, résistance à l'insuline, quand il vient de boissons sucrées et de produits ultra-transformés en grande quantité, pas des fruits entiers avec leurs fibres. L'intolérance héréditaire au fructose, déficit en aldolase B, donne hypoglycémie et atteinte hépatique après ingestion de fructose, à ne pas confondre avec la malabsorption bénigne du fructose.</p>
<p>Le <b>galactose</b> du lactose est transformé en glucose dans le foie. La galactosémie, déficit enzymatique, donne chez le nouveau-né nourri au lait, vomissements, jaunisse, foie malade, cataracte, infections graves, dépistage et régime sans galactose en urgence.</p>
<p>L'<b>intolérance au lactose</b> de l'adulte est différente : la lactase intestinale diminue après l'enfance chez la majorité des humains, le lactose non coupé arrive dans le côlon, fermenté par les bactéries, gaz, ballonnements, diarrhée osmotique. Ce n'est pas une allergie au lait, les protéines du lait sont tolérées, les fromages affinés et yaourts contiennent peu de lactose et sont souvent tolérés, la lactase en comprimé peut aider.</p>

<h2>9. EXAMENS</h2>
<p><b>Glycémie à jeun et postprandiale, HbA1c, fructosamine.</b></p>
<p><b>Lactates sanguins :</b> Élevés en choc, ischémie, effort intense, certains médicaments, déficit enzymatique.</p>
<p><b>Tests de tolérance :</b> Hyperglycémie provoquée orale pour le diabète gestationnel, test respiratoire à l'hydrogène pour l'intolérance au lactose, l'hydrogène produit par les bactéries du côlon est expiré.</p>
<p><b>Bilan génétique et enzymatique :</b> Pour les glycogénoses, galactosémie, déficit en G6PD, dosage d'activité enzymatique dans les globules rouges ou les leucocytes.</p>

<h2>10. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un garçon de 14 ans se plaint depuis l'enfance de douleurs et crampes musculaires très fortes dès qu'il court vite ou monte des escaliers en courant, il doit s'arrêter, puis après quelques minutes de repos, il peut repartir plus lentement. Une fois, après un effort forcé, ses urines sont devenues brun rouge. Entre les crises, l'examen est normal, la glycémie est normale. Pendant un test d'effort de l'avant-bras, son lactate sanguin ne monte pas, alors qu'il monte normalement chez les témoins.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic le plus probable ?</p>
<p>Q2 : Explique l'intolérance à l'effort, le second souffle, et les urines foncées.</p>
<p>Q3 : Quel est le traitement et les conseils ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Maladie de McArdle, glycogénose de type 5, déficit en glycogène phosphorylase musculaire.</b> Le muscle ne peut pas dégrader son glycogène pour fournir du glucose-6-phosphate à la glycolyse pendant l'effort intense.</p>
<p><b>R2 : Au début d'un effort intense, le muscle dépend de son glycogène et de la glycolyse anaérobie pour refaire vite l'ATP.</b> Sans phosphorylase, pas de glucose à partir du glycogène, pas de glycolyse, pas de lactate produit, d'où le test du lactate plat, l'ATP chute, les fibres se contractent en crampe douloureuse et peuvent se nécroser, rhabdomyolyse, myoglobine libérée, urines brun rouge, risque rénal. Après quelques minutes d'effort modéré, le débit sanguin musculaire augmente, le muscle reçoit du glucose et des acides gras du sang, fabriqués par le foie, il peut les brûler en aérobie, les douleurs diminuent, c'est le phénomène du second souffle, caractéristique.</p>
<p><b>R3 : Pas de traitement curatif enzymatique, mais adaptation du mode de vie très efficace.</b> Éviter les efforts intenses, isométriques, sprint, soulever lourd, s'échauffer lentement pour bénéficier du second souffle, activité aérobie régulière modérée, marche, vélo, qui augmente les mitochondries et l'utilisation des graisses, alimentation équilibrée, parfois glucose avant l'effort prévu, hydratation. En cas de crampe, s'arrêter, ne pas forcer, risque de rhabdomyolyse grave. Surveillance des CPK, de la fonction rénale après les épisodes d'urines foncées. Conseil génétique, maladie autosomique récessive. Le pronostic est en général bon si on évite les efforts déclencheurs.</p>

<h2>11. POINTS CLÉS À RETENIR</h2>
<p>✅ Glucose sucre du sang, fructose fruits, galactose lait. Amidon et glycogène liaisons alpha digérables, cellulose liaisons bêta fibres non digérées.</p>
<p>✅ Glycolyse cytosol sans oxygène, glucose en 2 pyruvates, bilan net 2 ATP et 2 NADH. Étape clé PFK-1, activée par AMP et fructose-2,6-bisphosphate, inhibée par ATP et citrate.</p>
<p>✅ Sans oxygène, pyruvate en lactate pour régénérer le NAD. Lactate carburant recyclable, pas déchet. Globule rouge sans mitochondrie dépend de la glycolyse.</p>
<p>✅ Glycogène foie pour la glycémie de tout le corps, muscle pour lui-même. Insuline stocke, glucagon et adrénaline mobilisent. Néoglucogenèse hépatique en jeûne, à partir de lactate, glycérol, acides aminés, pas des acides gras.</p>
<p>✅ Voie des pentoses fabrique NADPH antioxydant et ribose. Déficit en G6PD égale hémolyse oxydante.</p>
<p>✅ McArdle : phosphorylase musculaire absente, crampes à l'effort intense, second souffle, lactate qui ne monte pas, rhabdomyolyse.</p>

<h2>12. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le bilan net en ATP de la glycolyse seule est : A) 2 ATP B) 8 ATP C) 30 ATP. Réponse : A</p>
<p><b>Q2 :</b> L'enzyme clé régulée de la glycolyse est : A) Hexokinase B) Phosphofructokinase-1 C) Lactate déshydrogénase. Réponse : B</p>
<p><b>Q3 :</b> Le muscle ne peut pas libérer de glucose dans le sang car il lui manque : A) La phosphorylase B) La glucose-6-phosphatase C) La PFK-1. Réponse : B</p>
<p><b>Q4 :</b> La voie des pentoses fabrique surtout : A) ATP B) NADPH et ribose C) Lactate. Réponse : B</p>
<p><b>Q5 :</b> La cellulose n'est pas digérée car ses liaisons sont : A) Alpha B) Bêta C) Peptidiques. Réponse : B</p>
</div>
 {/* ============ BIOCHIMIE MODULE 4 : KREBS ET CHAINE RESPIRATOIRE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🔋 BIOCHIMIE - MODULE 4 : CYCLE DE KREBS ET CHAINE RESPIRATOIRE</h1>
<p style={{ textAlign: "center" }}>Module : Biochimie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire l'entrée du pyruvate dans la mitochondrie et la formation d'acétyl-CoA</p>
<p>2. Décrire le cycle de Krebs, son bilan et sa régulation</p>
<p>3. Expliquer la chaîne respiratoire et le gradient de protons</p>
<p>4. Expliquer l'ATP synthase et le bilan total d'ATP par glucose</p>
<p>5. Expliquer les inhibiteurs, les découpleurs et les maladies mitochondriales</p>
<p>6. Répondre à un cas clinique d'intoxication au cyanure et au monoxyde de carbone</p>

<h2>📖 INTRODUCTION</h2>
<p>La glycolyse ne récupère qu'une petite partie de l'énergie du glucose, 2 ATP. L'essentiel est encore dans le pyruvate. En présence d'oxygène, la mitochondrie va brûler complètement le pyruvate, et aussi les acides gras et les acides aminés, en dioxyde de carbone et eau, en récupérant l'énergie sous forme d'ATP, environ 30 par glucose.</p>
<p>C'est la respiration cellulaire, qui consomme l'oxygène que nous respirons et produit le dioxyde de carbone que nous expirons. Sans elle, les cellules qui en dépendent, neurones, coeur, rétine, meurent en minutes. Les poisons les plus rapides, cyanure, monoxyde de carbone, bloquent cette chaîne.</p>

<h2>1. LA MITOCHONDRIE</h2>
<p>La mitochondrie a 2 membranes. La membrane externe, perméable aux petites molécules. La membrane interne, très imperméable, repliée en crêtes pour augmenter la surface, qui contient la chaîne respiratoire et l'ATP synthase, et des transporteurs spécifiques. Entre les deux, l'espace intermembranaire. Au centre, la matrice, qui contient les enzymes du cycle de Krebs, de la bêta-oxydation des acides gras, son propre ADN circulaire, ses propres ribosomes, héritage de la bactérie ancestrale qui a été intégrée dans la cellule eucaryote.</p>
<p>L'ADN mitochondrial est transmis uniquement par la mère, car le spermatozoïde n'apporte pratiquement pas de mitochondries à l'oeuf. Les maladies mitochondriales par mutation de cet ADN se transmettent donc par les femmes, avec une gravité variable selon la proportion de mitochondries mutées dans chaque tissu, hétéroplasmie.</p>

<h2>2. DU PYRUVATE À L'ACÉTYL-CoA</h2>
<p>Le pyruvate, fabriqué dans le cytosol, entre dans la matrice mitochondriale par un transporteur. Là, un énorme complexe enzymatique, la <b>pyruvate déshydrogénase</b>, le transforme en <b>acétyl-CoA</b>, avec perte d'un dioxyde de carbone et fabrication d'un NADH. C'est une réaction irréversible chez l'homme, on ne peut pas refaire du pyruvate, donc du glucose, à partir de l'acétyl-CoA. C'est pour ça que les acides gras, qui donnent de l'acétyl-CoA, ne peuvent pas donner de glucose net.</p>
<p>Ce complexe a besoin de 5 coenzymes, dérivés de vitamines : thiamine B1, riboflavine B2, niacine B3, pantothénate B5 pour le coenzyme A, et lipoate. Un manque de thiamine, béribéri, alcoolisme chronique, dénutrition, bloque ce complexe et d'autres déshydrogénases, accumulation de pyruvate et de lactate, atteinte nerveuse et cardiaque, encéphalopathie de Wernicke, confusion, troubles oculaires, ataxie, urgence, thiamine avant le glucose.</p>
<p>La pyruvate déshydrogénase est régulée par phosphorylation : inhibée quand l'énergie est abondante, ATP, NADH, acétyl-CoA élevés, en jeûne dans le muscle pour épargner le glucose, activée par le calcium pendant la contraction et par l'insuline dans le tissu adipeux après un repas pour fabriquer des graisses.</p>
<p>L'acétyl-CoA est le carrefour central du métabolisme : il vient des glucides par le pyruvate, des lipides par la bêta-oxydation, de certains acides aminés, de l'alcool. Il peut aller vers le cycle de Krebs pour être brûlé, ou, dans le cytosol, vers la fabrication des acides gras et du cholestérol quand l'énergie est en excès.</p>

<h2>3. LE CYCLE DE KREBS</h2>
<p>Aussi appelé cycle de l'acide citrique ou cycle des acides tricarboxyliques, dans la matrice mitochondriale, en présence d'oxygène indirectement, car il produit du NADH et du FADH2 qui doivent être réoxydés par la chaîne respiratoire.</p>
<p>Le principe : l'acétyl, 2 carbones, de l'acétyl-CoA se condense avec l'oxaloacétate, 4 carbones, pour former le citrate, 6 carbones. Puis, en une série de réactions, 2 carbones sont perdus en dioxyde de carbone, l'oxaloacétate est régénéré, prêt pour un nouveau tour. C'est un cycle catalytique, l'oxaloacétate n'est pas consommé.</p>
<p>À chaque tour, pour un acétyl-CoA, le bilan est : 2 dioxydes de carbone libérés, 3 NADH, 1 FADH2, 1 GTP, équivalent d'un ATP, fabriqué par phosphorylation au niveau du substrat. Les NADH et FADH2 porteront leurs électrons à la chaîne respiratoire pour fabriquer l'essentiel de l'ATP.</p>
<p>Trois étapes sont irréversibles et régulées, activées quand l'énergie manque, ADP, calcium, inhibées quand ATP et NADH sont élevés. La citrate synthase à l'entrée, l'isocitrate déshydrogénase et l'alpha-cétoglutarate déshydrogénase, qui ressemble à la pyruvate déshydrogénase et a besoin des mêmes vitamines.</p>
<p>Le cycle n'est pas qu'une chaudière, c'est aussi une source de précurseurs pour les synthèses : citrate pour les graisses, alpha-cétoglutarate et oxaloacétate pour les acides aminés, succinyl-CoA pour l'hème. Quand on prélève des intermédiaires pour fabriquer, il faut les réapprovisionner, réactions anaplérotiques, surtout la pyruvate carboxylase qui fabrique de l'oxaloacétate à partir du pyruvate, activée par l'acétyl-CoA, importante aussi pour la néoglucogenèse hépatique.</p>

<h2>4. LA CHAÎNE RESPIRATOIRE</h2>
<p>La chaîne respiratoire est une série de complexes protéiques dans la membrane interne mitochondriale, qui se passent les électrons du NADH et du FADH2, jusqu'à l'accepteur final, l'oxygène, qui devient de l'eau.</p>
<p>Le <b>complexe I</b> reçoit les électrons du NADH, les passe à l'ubiquinone, coenzyme Q, mobile dans la membrane, et pompe des protons de la matrice vers l'espace intermembranaire. Le <b>complexe II</b> reçoit les électrons du FADH2, venu du cycle de Krebs et de la bêta-oxydation, les passe aussi à l'ubiquinone, mais ne pompe pas de protons, d'où un rendement moindre pour le FADH2. Le <b>complexe III</b> reçoit de l'ubiquinone, passe au cytochrome c, petite protéine mobile, et pompe des protons. Le <b>complexe IV</b>, cytochrome oxydase, reçoit du cytochrome c, passe à l'oxygène, qui avec des protons forme de l'eau, et pompe encore des protons.</p>
<p>Au total, pour un NADH mitochondrial, environ 10 protons sont pompés dehors. Pour un FADH2, environ 6, car il entre après le complexe I.</p>
<p>Le résultat est un <b>gradient électrochimique de protons</b> à travers la membrane interne : l'espace intermembranaire devient acide et chargé positivement, la matrice alcaline et négative. C'est une forme d'énergie stockée, comme l'eau derrière un barrage, la force proton-motrice.</p>
<p>Les électrons ne doivent pas fuir en route. Quand ils fuient, ils réagissent avec l'oxygène et forment des radicaux libres, espèces réactives de l'oxygène, superoxyde, peroxyde d'hydrogène, qui abîment ADN, protéines, lipides, impliqués dans le vieillissement et de nombreuses maladies. Les défenses antioxydantes, superoxyde dismutase, catalase, glutathion peroxydase avec le NADPH de la voie des pentoses, vitamines C et E, les neutralisent.</p>

<h2>5. L'ATP SYNTHASE ET LE BILAN TOTAL</h2>
<p>L'<b>ATP synthase</b>, complexe V, est une turbine moléculaire dans la membrane interne. Les protons, qui veulent rentrer dans la matrice selon leur gradient, passent par un canal dans l'ATP synthase, font tourner un rotor, ce changement de forme permet de lier ADP et phosphate et de fabriquer de l'ATP, qui est libéré dans la matrice, puis échangé contre de l'ADP cytosolique par un transporteur.</p>
<p>Il faut environ 4 protons pour fabriquer et exporter un ATP. Donc un NADH, 10 protons, donne environ 2,5 ATP. Un FADH2, 6 protons, donne environ 1,5 ATP. Ce sont des rendements moyens, pas des nombres entiers, car c'est un gradient commun.</p>
<p>Bilan complet pour un glucose brûlé en dioxyde de carbone et eau : glycolyse 2 ATP nets plus 2 NADH cytosoliques, pyruvate déshydrogénase 2 NADH mitochondriaux, cycle de Krebs pour 2 acétyl-CoA : 6 NADH, 2 FADH2, 2 GTP. En convertissant les NADH et FADH2 en ATP selon la navette utilisée pour le NADH cytosolique, on arrive à environ <b>30 à 32 ATP par glucose</b>. C'est environ 15 fois plus que la glycolyse seule, d'où l'avantage énorme de la respiration aérobie, et la dépendance à l'oxygène.</p>
<p>La respiration est contrôlée par la disponibilité en ADP : quand la cellule dépense de l'ATP, l'ADP monte, l'ATP synthase tourne, le gradient se dissipe, la chaîne respiratoire accélère pour le reconstituer, la consommation d'oxygène monte. Au repos, ATP élevé, ADP bas, la chaîne ralentit. C'est le contrôle respiratoire, couplage entre oxydation et phosphorylation.</p>

<h2>6. INHIBITEURS ET DÉCOUPLEURS</h2>
<p>Les <b>inhibiteurs de la chaîne respiratoire</b> bloquent le passage des électrons, le gradient s'effondre, l'ATP chute, les cellules meurent malgré l'oxygène présent, asphyxie cellulaire. Le <b>cyanure</b> bloque le complexe IV, cytochrome oxydase, en se liant au fer. Le monoxyde de carbone bloque aussi le complexe IV, en plus de bloquer l'hémoglobine. La roténone, insecticide, bloque le complexe I. L'antimycine bloque le complexe III.</p>
<p>Les <b>inhibiteurs de l'ATP synthase</b>, oligomycine, antibiotique, bloquent la turbine, le gradient monte, la chaîne s'arrête secondairement faute de pouvoir pomper contre le gradient.</p>
<p>Les <b>découpleurs</b> rendent la membrane interne perméable aux protons, le gradient se dissipe en chaleur sans fabriquer d'ATP, la chaîne respiratoire s'emballe pour essayer de le reconstituer, consommation d'oxygène énorme, chaleur. Le découpleur physiologique est la protéine UCP1, thermogénine, dans le tissu adipeux brun, surtout chez le nouveau-né et les animaux hibernants, activée par le froid via le sympathique, elle brûle les graisses pour produire de la chaleur sans frissonner. Les découpleurs chimiques, dinitrophénol, autrefois utilisé pour maigrir, sont très dangereux, hyperthermie mortelle, car on ne peut pas arrêter l'emballement.</p>
<p>Certains antibiotiques et médicaments, à forte dose ou au long cours, peuvent gêner la mitochondrie, car elle ressemble à une bactérie, neuropathies, myopathies, acidose lactique, à surveiller.</p>

<h2>7. MALADIES MITOCHONDRIALES</h2>
<p>Les maladies mitochondriales, par mutation de l'ADN mitochondrial ou des gènes nucléaires des protéines mitochondriales, touchent surtout les tissus à forte demande énergétique : cerveau, rétine, muscle, coeur, rein, pancréas endocrine. Encéphalopathie, convulsions, retard, ataxie, surdité, diabète, cardiomyopathie, faiblesse musculaire, intolérance à l'effort, acidose lactique chronique, car le pyruvate ne peut pas être brûlé et devient du lactate.</p>
<p>Le diagnostic repose sur le lactate, la biopsie musculaire, fibres rouges déchiquetées, l'analyse génétique. Il n'y a pas de traitement curatif pour la plupart, on évite les médicaments toxiques pour la mitochondrie, on soutient les organes, on conseille génétiquement, transmission maternelle pour l'ADN mitochondrial.</p>

<h2>8. EXAMENS</h2>
<p><b>Lactates sanguins :</b> Élevés quand la mitochondrie ne suit pas, choc, ischémie, intoxication, maladie mitochondriale, effort intense. Rapport lactate sur pyruvate.</p>
<p><b>Gaz du sang, saturation, hémoglobine :</b> Pour distinguer un manque d'apport d'oxygène d'un blocage de son utilisation, dans le cyanure, le sang veineux reste rouge car les tissus n'extraient pas l'oxygène.</p>
<p><b>Dosage du monoxyde de carbone, carboxyhémoglobine :</b> Par co-oxymétrie, pas par le saturomètre de doigt qui confond.</p>
<p><b>Biopsie musculaire, génétique mitochondriale.</b></p>

<h2>9. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Plusieurs membres d'une famille sont amenés aux urgences un soir d'hiver, maux de tête, nausées, vertiges, confusion, faiblesse. Le plus jeune a perdu connaissance. Ils se chauffaient avec un poêle à charbon dans une pièce mal ventilée. Leur peau est rouge cerise. La saturation au doigt affiche 98 pour cent. Les gaz du sang montrent une acidose lactique. La carboxyhémoglobine est très élevée.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic, et pourquoi la saturation au doigt est-elle trompeuse ?</p>
<p>Q2 : Explique la toxicité au niveau de l'hémoglobine et de la mitochondrie.</p>
<p>Q3 : Quel est le traitement, et la prévention ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Intoxication aiguë au monoxyde de carbone, CO, par combustion incomplète dans un espace clos.</b> Plusieurs personnes atteintes en même temps dans le même lieu, en hiver, symptômes neurologiques et digestifs non spécifiques, peau rouge cerise, acidose lactique. Le saturomètre de pouls mesure l'absorption de la lumière par l'hémoglobine, il confond l'oxyhémoglobine et la carboxyhémoglobine, il affiche une saturation faussement normale alors que le contenu réel en oxygène est effondré. Il faut doser la carboxyhémoglobine par co-oxymétrie sur un prélèvement sanguin.</p>
<p><b>R2 : Le CO se lie à l'hémoglobine avec une affinité environ 200 fois celle de l'oxygène, il prend sa place, forme la carboxyhémoglobine, rouge vif, d'où la peau rouge cerise, et en plus il déplace la courbe de dissociation, l'oxygène restant est libéré plus difficilement aux tissus.</b> Le contenu artériel en oxygène chute, le cerveau et le coeur, très sensibles, souffrent en premier, maux de tête, confusion, perte de connaissance, ischémie cardiaque. Au niveau cellulaire, le CO bloque aussi le complexe IV de la chaîne respiratoire mitochondriale, les cellules ne peuvent pas utiliser l'oxygène qui arrive, métabolisme anaérobie, lactate. C'est une double asphyxie, de transport et d'utilisation.</p>
<p><b>R3 : Évacuer les victimes de l'atmosphère toxique sans s'intoxiquer soi-même, appeler les secours, oxygène pur à haut débit au masque, qui déplace le CO de l'hémoglobine et accélère son élimination par les poumons, la demi-vie de la carboxyhémoglobine passe de 4 à 6 heures à l'air ambiant à environ 1 heure sous oxygène pur.</b> Surveillance cardiaque, neurologique, ECG, troponine, gaz du sang, lactates. Oxygénothérapie hyperbare, en caisson sous pression, discutée dans les formes graves, perte de connaissance, signes neurologiques, cardiaques, grossesse, car elle dissout beaucoup d'oxygène dans le plasma et déplace le CO plus vite. Prévention : entretien des appareils de chauffage, ventilation, ne jamais utiliser un groupe électrogène ou un barbecue à l'intérieur, détecteur de monoxyde de carbone, gaz inodore, incolore, non irritant, impossible à détecter sans appareil.</p>

<h2>10. POINTS CLÉS À RETENIR</h2>
<p>✅ Pyruvate en acétyl-CoA irréversible, besoin de vitamines B1 B2 B3 B5. Acétyl-CoA carrefour glucides, lipides, acides aminés, ne peut pas refaire du glucose.</p>
<p>✅ Cycle de Krebs dans la matrice, par acétyl-CoA : 2 dioxydes de carbone, 3 NADH, 1 FADH2, 1 GTP. Oxaloacétate régénéré.</p>
<p>✅ Chaîne respiratoire complexes I à IV, électrons du NADH et FADH2 vers l'oxygène qui devient eau, protons pompés dehors, gradient électrochimique.</p>
<p>✅ ATP synthase turbine à protons, environ 2,5 ATP par NADH, 1,5 par FADH2, bilan total environ 30 à 32 ATP par glucose.</p>
<p>✅ Cyanure et monoxyde de carbone bloquent le complexe IV, asphyxie cellulaire. Découpleurs dissipent le gradient en chaleur, UCP1 tissu adipeux brun physiologique, dinitrophénol dangereux.</p>
<p>✅ ADN mitochondrial transmission maternelle, maladies des tissus à forte demande énergétique, acidose lactique.</p>

<h2>11. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le bilan du cycle de Krebs par acétyl-CoA est : A) 1 NADH B) 3 NADH, 1 FADH2, 1 GTP, 2 CO2 C) 10 ATP directs. Réponse : B</p>
<p><b>Q2 :</b> L'accepteur final des électrons est : A) Le NAD B) L'oxygène, qui devient eau C) Le glucose. Réponse : B</p>
<p><b>Q3 :</b> Un NADH mitochondrial donne environ : A) 1 ATP B) 2,5 ATP C) 10 ATP. Réponse : B</p>
<p><b>Q4 :</b> Le cyanure bloque : A) Le complexe I B) Le complexe IV C) L'ATP synthase seule. Réponse : B</p>
<p><b>Q5 :</b> L'ADN mitochondrial se transmet : A) Par le père B) Par la mère C) Par les deux également. Réponse : B</p>
</div> 
 {/* ============ BIOCHIMIE MODULE 5 : LIPIDES ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🥑 BIOCHIMIE - MODULE 5 : LES LIPIDES ET LE CHOLESTEROL</h1>
<p style={{ textAlign: "center" }}>Module : Biochimie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Classer les lipides : triglycérides, phospholipides, cholestérol, acides gras</p>
<p>2. Expliquer la bêta-oxydation et la fabrication des corps cétoniques</p>
<p>3. Expliquer la lipogenèse et sa régulation par l'insuline</p>
<p>4. Décrire les lipoprotéines : chylomicrons, VLDL, LDL, HDL</p>
<p>5. Expliquer la synthèse du cholestérol et l'action des statines</p>
<p>6. Répondre à un cas clinique d'hypercholestérolémie familiale</p>

<h2>📖 INTRODUCTION</h2>
<p>Les lipides sont les molécules hydrophobes du corps. Ils stockent l'énergie de façon très dense, 9 kilocalories par gramme, ils forment les membranes, ils isolent, ils protègent, ils sont les précurseurs d'hormones et de messagers. Mais insolubles dans l'eau, ils posent un problème de transport dans le sang, résolu par les lipoprotéines, et un problème de dépôt dans les artères quand ils sont en excès, l'athérosclérose, première cause de mortalité dans le monde.</p>
<p>Comprendre les lipides, c'est comprendre l'obésité, le diabète, l'infarctus, l'AVC, et les médicaments les plus prescrits, les statines.</p>

<h2>1. CLASSIFICATION DES LIPIDES</h2>
<p>Un <b>acide gras</b> est une longue chaîne de carbones avec un groupe carboxyle acide à une extrémité. Saturé : pas de double liaison, chaîne droite, graisses solides à température ambiante, beurre, graisses animales. Mono-insaturé : une double liaison, qui coude la chaîne, huile d'olive, acide oléique. Poly-insaturé : plusieurs doubles liaisons, huiles végétales, poissons gras. Parmi eux, les oméga 3 et oméga 6 sont essentiels, nous ne savons pas les fabriquer, ils donnent des messagers, prostaglandines, leucotriènes, qui modulent inflammation, coagulation, douleur.</p>
<p>Les acides gras <b>trans</b>, fabriqués industriellement par hydrogénation partielle des huiles, sont particulièrement athérogènes, ils augmentent le LDL et baissent le HDL, ils sont de plus en plus interdits.</p>
<p>Un <b>triglycéride</b> est un glycérol lié à 3 acides gras. C'est la forme de stockage dans le tissu adipeux, et de transport dans les lipoprotéines. Hydrophobe, il se stocke sans eau, d'où sa densité énergétique.</p>
<p>Un <b>phospholipide</b> est un glycérol lié à 2 acides gras hydrophobes et à une tête phosphate hydrophile, molécule amphiphile, qui forme spontanément une double couche en milieu aqueux, base des membranes. La sphingomyéline, dans la myéline, est un autre lipide membranaire.</p>
<p>Le <b>cholestérol</b> est un stérol, 4 anneaux rigides avec une chaîne latérale, un groupe hydroxyle. Il rigidifie et stabilise les membranes animales, il est le précurseur des hormones stéroïdes, cortisol, aldostérone, testostérone, oestrogènes, progestérone, de la vitamine D, et des sels biliaires. Il est indispensable, mais en excès dans le sang, surtout dans les LDL, il se dépose dans la paroi artérielle.</p>
<p>Les <b>eicosanoïdes</b>, prostaglandines, prostacycline, thromboxane, leucotriènes, sont fabriqués à partir de l'acide arachidonique, un acide gras poly-insaturé des membranes, par les cyclooxygénases, bloquées par l'aspirine et les anti-inflammatoires, et les lipoxygénases. Ils agissent localement, inflammation, douleur, fièvre, agrégation plaquettaire, bronchoconstriction.</p>

<h2>2. DIGESTION ET TRANSPORT INTESTINAL</h2>
<p>On l'a vu en physiologie : émulsion par les sels biliaires, lipase pancréatique, micelles, absorption, réassemblage en triglycérides dans la cellule intestinale, emballage en <b>chylomicrons</b>, grosses lipoprotéines riches en triglycérides alimentaires, qui partent par la lymphe, rejoignent le sang, distribuent leurs triglycérides aux muscles et au tissu adipeux grâce à une enzyme à la surface des capillaires, la lipoprotéine lipase, activée par l'insuline, puis les restes, remnants, sont captés par le foie.</p>

<h2>3. LA BÊTA-OXYDATION - BRÛLER LES ACIDES GRAS</h2>
<p>En jeûne, en effort prolongé, le tissu adipeux libère des acides gras, sous l'action de l'adrénaline, du glucagon, et de la baisse de l'insuline, qui normalement freine la lipolyse. Les acides gras voyagent dans le sang liés à l'albumine, car ils sont insolubles, ils entrent dans les cellules musculaires, cardiaques, hépatiques.</p>
<p>Ils sont activés en acyl-CoA dans le cytosol, puis transportés dans la mitochondrie par la navette carnitine, étape régulée et bloquée quand on fabrique des graisses, pour ne pas brûler ce qu'on vient de fabriquer. Un déficit en carnitine ou en son transporteur donne faiblesse musculaire, hypoglycémie en jeûne, car le muscle et le foie ne peuvent pas brûler les graisses.</p>
<p>Dans la matrice mitochondriale, la <b>bêta-oxydation</b> coupe l'acide gras par tranches de 2 carbones, à chaque tour : 1 acétyl-CoA, 1 NADH, 1 FADH2. Un acide gras à 16 carbones, palmitate, donne 8 acétyl-CoA, 7 NADH, 7 FADH2, soit, après cycle de Krebs et chaîne respiratoire, plus de 100 ATP. C'est un carburant très rentable, mais il exige de l'oxygène, il ne peut pas fonctionner en anaérobie, et il ne peut pas donner de glucose net.</p>
<p>Les acides gras à très longue chaîne sont d'abord raccourcis dans les peroxysomes, organites qui font aussi de l'oxydation avec production de peroxyde d'hydrogène, détruit par la catalase.</p>

<h2>4. LES CORPS CÉTONIQUES</h2>
<p>Dans le foie, en jeûne prolongé, en régime très pauvre en glucides, ou dans le diabète de type 1 sans insuline, la bêta-oxydation produit énormément d'acétyl-CoA, plus que le cycle de Krebs ne peut en brûler, car l'oxaloacétate est détourné vers la néoglucogenèse. Le foie transforme alors l'acétyl-CoA en <b>corps cétoniques</b> : acétoacétate, bêta-hydroxybutyrate, acétone, volatile, haleine fruitée.</p>
<p>Le foie les libère dans le sang, il ne peut pas les utiliser lui-même. Les muscles, le coeur, le rein, et, après adaptation, le cerveau, les captent, les retransformer en acétyl-CoA et les brûlent dans le cycle de Krebs. C'est un carburant soluble dans l'eau, transportable sans albumine, qui épargne le glucose et les protéines en jeûne prolongé.</p>
<p>En jeûne physiologique, les corps cétoniques montent modérément, le pH reste normal car l'insuline, même basse, freine la lipolyse et la cétogenèse. Dans l'acidocétose diabétique, sans insuline, lipolyse et cétogenèse s'emballent, les corps cétoniques, qui sont des acides, s'accumulent, acidose métabolique grave, on l'a vu en physiologie rénale.</p>

<h2>5. LA LIPOGENÈSE - FABRIQUER DES GRAISSES</h2>
<p>Après un repas riche en glucides, l'excès de glucose, au-delà des besoins et du glycogène, est transformé en graisses, surtout dans le foie, puis exporté vers le tissu adipeux, et dans le tissu adipeux lui-même.</p>
<p>Le glucose donne du pyruvate, puis de l'acétyl-CoA mitochondrial, qui sort vers le cytosol sous forme de citrate, puis est recoupé en acétyl-CoA cytosolique. L'acétyl-CoA carboxylase, enzyme clé régulée, activée par l'insuline et le citrate, inhibée par le glucagon, l'adrénaline et le palmitate, produit du malonyl-CoA. Le malonyl-CoA bloque aussi l'entrée des acides gras dans la mitochondrie, donc on ne brûle pas ce qu'on fabrique.</p>
<p>Le complexe acide gras synthase assemble les unités de 2 carbones, avec du NADPH venu de la voie des pentoses et d'autres réactions, jusqu'au palmitate, 16 carbones, qui peut être allongé et désaturé en d'autres acides gras, sauf les essentiels oméga 3 et 6.</p>
<p>Les acides gras sont estérifiés en triglycérides, stockés en gouttelettes lipidiques dans les adipocytes, qui peuvent grossir énormément, hypertrophie, et se multiplier, hyperplasie, dans l'obésité. Le tissu adipeux n'est pas inerte, c'est un organe endocrine : leptine, qui signale les réserves au cerveau, adiponectine, qui améliore la sensibilité à l'insuline, cytokines inflammatoires quand il est en excès, surtout le tissu adipeux viscéral abdominal, associé au syndrome métabolique.</p>

<h2>6. LE CHOLESTÉROL - SYNTHÈSE ET RÉGULATION</h2>
<p>Le cholestérol vient de l'alimentation, environ un tiers, et de la synthèse par le corps, surtout le foie, environ deux tiers, à partir de l'acétyl-CoA, en une longue voie dont l'étape clé régulée est la <b>HMG-CoA réductase</b>, qui produit du mévalonate. C'est l'enzyme bloquée par les <b>statines</b>, médicaments qui baissent le cholestérol LDL et le risque d'infarctus et d'AVC chez les patients à risque.</p>
<p>La synthèse est régulée par le cholestérol intracellulaire lui-même : quand il est abondant, il freine la transcription du gène de la HMG-CoA réductase et des récepteurs aux LDL, et accélère la dégradation de l'enzyme. Quand il manque, par exemple sous statine, la cellule fabrique plus de récepteurs aux LDL à sa surface, elle capte plus de LDL du sang, le cholestérol sanguin baisse. C'est le mécanisme principal des statines, au-delà du blocage de la synthèse.</p>
<p>Le cholestérol ne peut pas être dégradé par le corps, son anneau ne peut pas être ouvert. Il est éliminé par le foie dans la bile, tel quel ou transformé en sels biliaires, dont une partie est perdue dans les selles, le reste recyclé. Un excès de cholestérol dans la bile, ou un manque de sels biliaires, favorise les calculs biliaires de cholestérol.</p>

<h2>7. LES LIPOPROTÉINES</h2>
<p>Pour transporter les lipides hydrophobes dans le sang aqueux, on les emballe dans des particules sphériques, coeur de triglycérides et d'esters de cholestérol, surface de phospholipides, de cholestérol libre et de protéines spécifiques, les apolipoprotéines, qui servent d'étiquettes de reconnaissance pour les récepteurs et d'activateurs d'enzymes.</p>
<p>On les classe par densité, qui augmente quand la proportion de protéines augmente et que les triglycérides diminuent.</p>
<p><b>Les Chylomicrons :</b> Les plus gros, les moins denses, riches en triglycérides alimentaires, apolipoprotéine B48, de l'intestin vers les tissus, puis remnants vers le foie. Normalement absents à jeun, leur présence rend le sérum lactescent.</p>
<p><b>Les VLDL :</b> Fabriquées par le foie, riches en triglycérides endogènes, apolipoprotéine B100, elles distribuent les triglycérides aux tissus par la lipoprotéine lipase, elles deviennent des IDL puis des LDL.</p>
<p><b>Les LDL :</b> Riches en cholestérol, apolipoprotéine B100, elles apportent le cholestérol aux tissus périphériques et au foie, par le récepteur aux LDL qui les capte par endocytose. C'est le mauvais cholestérol, car en excès, elles pénètrent dans la paroi artérielle, s'oxydent, sont avalées par les macrophages qui deviennent des cellules spumeuses, plaque d'athérome, qui grossit, se fissure, caillot, infarctus, AVC. Le risque cardiovasculaire est proportionnel au taux de LDL et à la durée d'exposition, baisser le LDL baisse le risque, quel que soit le moyen, statines, ézétimibe qui bloque l'absorption intestinale, anticorps anti-PCSK9 qui augmentent les récepteurs aux LDL.</p>
<p><b>Les HDL :</b> Les plus petites, les plus denses, riches en protéines, apolipoprotéine A1, elles récupèrent le cholestérol en excès des tissus et des macrophages de la plaque, et le ramènent au foie pour élimination, transport inverse du cholestérol. C'est le bon cholestérol, un taux élevé est associé à un risque plus bas, un taux bas, tabac, sédentarité, syndrome métabolique, à un risque plus haut, mais augmenter le HDL par des médicaments n'a pas montré le même bénéfice que baisser le LDL.</p>
<p>Les triglycérides élevés, surtout avec HDL bas, syndrome métabolique, diabète, alcool, sont aussi un facteur de risque, et à très haut niveau, au-dessus de 10 grammes par litre, risque de pancréatite aiguë par obstruction des capillaires pancréatiques par les chylomicrons.</p>

<h2>8. SIGNES CLINIQUES</h2>
<p><b>L'Hypercholestérolémie Familiale :</b> Maladie génétique fréquente, environ 1 personne sur 250, par mutation du récepteur aux LDL, ou de l'apolipoprotéine B, ou gain de fonction de PCSK9 qui détruit les récepteurs. LDL très élevé dès la naissance, dépôts de cholestérol dans les tendons, xanthomes, autour des yeux, arc cornéen précoce, athérosclérose prématurée, infarctus avant 50 ans. Dépistage en cascade dans la famille, traitement par statines fortes doses dès l'enfance, plus autres médicaments.</p>
<p><b>Le Syndrome Métabolique et la Stéatose Hépatique :</b> Excès de graisses viscérales, résistance à l'insuline, triglycérides élevés, HDL bas, hypertension, glycémie élevée, foie gras non alcoolique, qui peut évoluer vers inflammation, fibrose, cirrhose, cancer du foie. Traitement : perte de poids, activité, alimentation, contrôle des facteurs de risque.</p>
<p><b>Les Déficits de la Bêta-oxydation :</b> Hypoglycémie en jeûne sans corps cétoniques, car on ne peut ni brûler les graisses ni fabriquer de corps cétoniques, faiblesse musculaire, cardiomyopathie, mort subite du nourrisson parfois, dépistage néonatal pour certains.</p>

<h2>9. EXAMENS</h2>
<p><b>Bilan lipidique à jeun ou non :</b> Cholestérol total, LDL calculé ou dosé, HDL, triglycérides. On interprète selon le risque cardiovasculaire global, âge, sexe, tabac, tension, diabète, antécédents, pas seulement un chiffre isolé.</p>
<p><b>Apolipoprotéine B, lipoprotéine a :</b> Facteurs de risque supplémentaires, la lipoprotéine a est génétique, élevée chez certains, risque d'infarctus et de rétrécissement aortique.</p>
<p><b>Échographie hépatique, élastométrie :</b> Pour le foie gras et la fibrose.</p>
<p><b>Génétique :</b> Pour l'hypercholestérolémie familiale.</p>

<h2>10. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un homme de 38 ans fait un infarctus du myocarde. Il ne fume pas, il n'est pas diabétique, sa tension est normale, il est sportif. Son bilan lipidique montre un cholestérol LDL à 2,8 grammes par litre, très élevé, triglycérides normaux, HDL normal. À l'examen, on trouve des nodules durs sur les tendons d'Achille et les tendons des doigts, et un arc blanc autour de la cornée. Son père est mort d'un infarctus à 45 ans, sa soeur de 35 ans a un LDL à 2,5.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic le plus probable ?</p>
<p>Q2 : Explique le mécanisme moléculaire et les dépôts tendineux.</p>
<p>Q3 : Quel est le traitement et le dépistage familial ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Hypercholestérolémie familiale hétérozygote.</b> LDL très élevé isolé, athérosclérose prématurée avec infarctus à 38 ans sans autre facteur de risque, xanthomes tendineux, arc cornéen précoce, antécédents familiaux d'hypercholestérolémie et de mort cardiovasculaire précoce, transmission autosomique dominante, un parent sur deux transmet.</p>
<p><b>R2 : Mutation d'un des deux gènes du récepteur aux LDL, le plus souvent, donc moitié de récepteurs fonctionnels à la surface des cellules hépatiques.</b> Les LDL sont captées et éliminées du sang deux fois moins vite, elles s'accumulent dès la naissance, le cholestérol se dépose dans la paroi des artères, plaque d'athérome précoce, et dans les tissus, tendons, xanthomes, cornée, paupières, xanthélasma. Le risque est lié à l'exposition cumulée au LDL élevé pendant des décennies, d'où l'importance d'un traitement précoce, dès l'enfance.</p>
<p><b>R3 : Traitement hypolipémiant intensif à vie, statine à forte dose, qui bloque la HMG-CoA réductase, la cellule hépatique, en manque de cholestérol, fabrique plus de récepteurs aux LDL restants et capte plus de LDL sanguin, plus ézétimibe, et si LDL reste élevé, anticorps anti-PCSK9 en injection, qui empêchent la destruction des récepteurs.</b> Objectif LDL très bas après un infarctus, en dessous de 0,55 gramme par litre. Hygiène de vie, ne pas fumer, activité, alimentation pauvre en graisses saturées, contrôle tension et glycémie. Dépistage en cascade : tester tous les apparentés au premier degré, parents, frères et soeurs, enfants, par bilan lipidique et génétique, traiter tôt ceux qui sont atteints, avant les complications. Sa soeur et ses enfants doivent être dépistés en priorité.</p>

<h2>11. POINTS CLÉS À RETENIR</h2>
<p>✅ Acides gras saturés droits solides, insaturés coudés liquides, trans industriels très athérogènes, oméga 3 et 6 essentiels. Triglycérides stockage, phospholipides membranes, cholestérol membranes, hormones, sels biliaires, vitamine D.</p>
<p>✅ Bêta-oxydation mitochondriale coupe les acides gras en acétyl-CoA, NADH, FADH2, beaucoup d'ATP, exige oxygène, entrée par la carnitine. Corps cétoniques fabriqués par le foie en jeûne, carburant pour muscle et cerveau, acidose si excès sans insuline.</p>
<p>✅ Lipogenèse après repas, insuline active l'acétyl-CoA carboxylase, malonyl-CoA bloque la bêta-oxydation. Tissu adipeux organe endocrine, leptine.</p>
<p>✅ Lipoprotéines : chylomicrons intestin, VLDL foie triglycérides, LDL cholestérol vers les tissus, athérogènes, HDL retour du cholestérol vers le foie. ApoB étiquette des particules athérogènes.</p>
<p>✅ Cholestérol synthèse par HMG-CoA réductase, bloquée par les statines, qui augmentent les récepteurs hépatiques aux LDL et baissent le LDL sanguin.</p>
<p>✅ Hypercholestérolémie familiale : récepteur aux LDL muté, LDL très élevé dès la naissance, xanthomes, infarctus précoce, dépistage familial en cascade.</p>

<h2>12. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> La lipoprotéine la plus athérogène est : A) HDL B) LDL C) Chylomicron à jeun. Réponse : B</p>
<p><b>Q2 :</b> Les statines bloquent : A) La lipase B) La HMG-CoA réductase C) Le récepteur aux LDL. Réponse : B</p>
<p><b>Q3 :</b> La bêta-oxydation se fait : A) Dans le cytosol B) Dans la mitochondrie C) Dans le noyau. Réponse : B</p>
<p><b>Q4 :</b> Les corps cétoniques sont fabriqués par : A) Le muscle B) Le foie C) Le cerveau. Réponse : B</p>
<p><b>Q5 :</b> L'apolipoprotéine des LDL est : A) ApoA1 B) ApoB100 C) ApoB48. Réponse : B</p>
</div> 
  {/* ============ BIOCHIMIE MODULE 6 : ACIDES AMINES ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🥩 BIOCHIMIE - MODULE 6 : ACIDES AMINES ET CYCLE DE L'UREE</h1>
<p style={{ textAlign: "center" }}>Module : Biochimie | Niveau : 1ère Année | Durée : 50 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer le devenir des acides aminés : synthèse protéique, oxydation, conversion</p>
<p>2. Décrire la transamination et la désamination</p>
<p>3. Décrire le cycle de l'urée, son bilan et sa régulation</p>
<p>4. Expliquer le rôle de l'alanine et de la glutamine dans le transport de l'azote</p>
<p>5. Citer les produits spécialisés issus des acides aminés</p>
<p>6. Répondre à un cas clinique d'hyperammoniémie et de phénylcétonurie</p>

<h2>📖 INTRODUCTION</h2>
<p>Contrairement aux glucides et aux lipides, nous n'avons pas de réserve d'acides aminés. Les protéines du corps sont fonctionnelles, enzymes, muscles, transporteurs, on ne peut pas les dégrader sans perdre une fonction. Pourtant, chaque jour, nous mangeons environ 70 à 100 grammes de protéines, et nous dégradons et refabriquons environ 300 grammes de nos propres protéines, renouvellement permanent.</p>
<p>Les acides aminés en excès ne peuvent pas être stockés, leur squelette carboné sera brûlé ou transformé en glucose ou en graisses, et leur azote, toxique sous forme d'ammoniac, sera transformé par le foie en urée, soluble et peu toxique, éliminée par le rein. Comprendre ce métabolisme, c'est comprendre l'insuffisance hépatique, la dénutrition, les maladies génétiques du cycle de l'urée.</p>

<h2>1. DEVENIR DES ACIDES AMINÉS</h2>
<p>Le pool d'acides aminés libres, dans le sang et les cellules, est petit et très renouvelé, alimenté par l'alimentation, la dégradation des protéines corporelles, et la synthèse des acides aminés non essentiels. Il sert d'abord à fabriquer de nouvelles protéines, selon les besoins et les hormones, insuline et hormone de croissance anabolisantes, cortisol et jeûne catabolisants.</p>
<p>L'excès est dégradé. On sépare d'abord le groupe amine, qui contient l'azote, du squelette carboné. Le squelette, selon l'acide aminé, donne du pyruvate, de l'acétyl-CoA, ou des intermédiaires du cycle de Krebs. On distingue les acides aminés <b>glucoformateurs</b>, qui peuvent donner du glucose par néoglucogenèse, la plupart, et les <b>cétogènes</b>, leucine et lysine, qui donnent de l'acétyl-CoA et des corps cétoniques, pas de glucose net.</p>
<p>En jeûne prolongé, les protéines musculaires sont dégradées pour fournir des acides aminés glucoformateurs au foie, afin de maintenir la glycémie pour le cerveau, au prix d'une fonte musculaire. Les corps cétoniques, en fournissant une alternative au cerveau, épargnent les protéines.</p>

<h2>2. TRANSAMINATION ET DÉSAMINATION</h2>
<p>La <b>transamination</b> transfère le groupe amine d'un acide aminé sur un acide alpha-cétonique, en général l'alpha-cétoglutarate, qui devient du glutamate, et l'acide aminé de départ devient son acide alpha-cétonique correspondant. C'est réversible, sans perte d'azote, cela permet de fabriquer les acides aminés non essentiels et de collecter l'azote sur le glutamate.</p>
<p>Les enzymes sont les aminotransférases, ou transaminases, qui ont besoin de vitamine B6, pyridoxal phosphate. Les plus dosées en clinique sont l'ALAT, alanine aminotransférase, surtout hépatique, et l'ASAT, aspartate aminotransférase, foie, coeur, muscle, globules rouges. Elles augmentent dans le sang quand les cellules qui les contiennent sont lésées, hépatite, infarctus, rhabdomyolyse, ce ne sont pas des tests de fonction, mais de souffrance cellulaire.</p>
<p>La <b>désamination oxydative</b> du glutamate, dans la mitochondrie hépatique, par la glutamate déshydrogénase, libère l'azote sous forme d'ammoniac, ion ammonium, et régénère l'alpha-cétoglutarate. C'est la voie principale de libération de l'azote des acides aminés. Elle est activée quand l'énergie manque, ADP, et inhibée quand elle abonde, ATP, GTP.</p>
<p>L'<b>ammoniac</b> est très toxique, surtout pour le cerveau, à faible concentration. Il doit être immédiatement capté et transporté sous forme non toxique, ou transformé en urée.</p>

<h2>3. TRANSPORT DE L'AZOTE VERS LE FOIE</h2>
<p>Deux acides aminés transportent l'azote en sécurité dans le sang vers le foie.</p>
<p>L'<b>alanine</b>, du muscle vers le foie, cycle glucose-alanine : dans le muscle, le pyruvate de la glycolyse accepte un groupe amine et devient alanine, qui voyage au foie, y redonne son azote pour l'urée et son squelette carboné, pyruvate, pour refabriquer du glucose, qui retourne au muscle. C'est aussi un moyen pour le muscle d'éliminer l'azote des acides aminés dégradés pendant l'effort et le jeûne.</p>
<p>La <b>glutamine</b>, fabriquée dans les tissus, muscle, cerveau, en fixant un ammoniac sur le glutamate, avec de l'ATP, par la glutamine synthétase. Elle voyage au foie, au rein et à l'intestin, où la glutaminase libère l'ammoniac. Dans le rein, cet ammoniac sert à tamponner et éliminer les acides dans l'urine, en ion ammonium, important dans l'acidose. Dans le cerveau, la glutamine est le moyen de détoxifier l'ammoniac par les astrocytes, mais en excès, en insuffisance hépatique, la glutamine accumulée fait gonfler les astrocytes, oedème cérébral.</p>

<h2>4. LE CYCLE DE L'URÉE</h2>
<p>Le cycle de l'urée se fait uniquement dans le foie, en partie dans la mitochondrie, en partie dans le cytosol. Il transforme 2 azotes, un venu de l'ammoniac libre, l'autre venu de l'aspartate, et un carbone venu du dioxyde de carbone sous forme de bicarbonates, en une molécule d'<b>urée</b>, soluble, peu toxique, qui part dans le sang et est filtrée par le rein. Bilan : il coûte 4 liaisons phosphate à haute énergie, 3 ATP hydrolysés mais un en AMP, donc cher, le prix de la détoxification.</p>
<p>Les étapes : dans la mitochondrie, l'ammoniac et les bicarbonates, avec 2 ATP, donnent le carbamoyl-phosphate, par la carbamoyl-phosphate synthétase 1, enzyme clé régulée, activée par le N-acétylglutamate, qui signale un excès d'acides aminés. Le carbamoyl-phosphate se condense avec l'ornithine pour donner la citrulline, qui sort dans le cytosol. La citrulline se lie à l'aspartate, qui apporte le deuxième azote, avec de l'ATP, pour donner l'argininosuccinate, coupé en arginine et fumarate, qui rejoint le cycle de Krebs. L'arginine est coupée par l'arginase en urée, libérée, et ornithine, régénérée, qui rentre dans la mitochondrie pour un nouveau tour.</p>
<p>Le cycle de l'urée et le cycle de Krebs sont liés, on parle de bicyclette de Krebs, par le fumarate et l'aspartate, l'oxaloacétate.</p>
<p>La régulation est surtout par la quantité d'enzymes fabriquée : un régime riche en protéines ou un jeûne prolongé avec dégradation protéique augmentent les enzymes du cycle, un régime pauvre les diminue. À court terme, le N-acétylglutamate active la première enzyme.</p>
<p>L'urée sanguine augmente quand on mange beaucoup de protéines, quand on est déshydraté, le rein réabsorbe l'urée avec l'eau, quand le rein filtre mal, insuffisance rénale, et dans les hémorragies digestives, le sang digéré est un repas protéique. Elle baisse en insuffisance hépatique grave, le foie ne fabrique plus d'urée, l'ammoniac monte, et en dénutrition protéique.</p>

<h2>5. PRODUITS SPÉCIALISÉS ISSUS DES ACIDES AMINÉS</h2>
<p>La <b>glycine</b> donne l'hème, les purines, le glutathion, la créatine. L'<b>arginine</b> donne le monoxyde d'azote, NO, par la NO synthase, vasodilatateur, neurotransmetteur, défense immunitaire, et la créatine, avec la glycine et la méthionine. La créatine, stockée dans le muscle sous forme de phosphocréatine, est dégradée spontanément en créatinine, éliminée par le rein, marqueur de filtration glomérulaire et de masse musculaire.</p>
<p>La <b>tyrosine</b>, fabriquée à partir de la phénylalanine, donne les catécholamines, dopamine, noradrénaline, adrénaline, les hormones thyroïdiennes, et la mélanine, pigment de la peau. Un déficit en tyrosinase donne l'albinisme, peau, cheveux, yeux sans pigment, sensibilité au soleil, troubles visuels.</p>
<p>Le <b>tryptophane</b> donne la sérotonine, puis la mélatonine, et une partie du NAD, vitamine B3. L'<b>histidine</b> donne l'histamine, allergie, sécrétion acide gastrique, neurotransmetteur de l'éveil. Le <b>glutamate</b> est neurotransmetteur excitateur, précurseur du GABA inhibiteur et du glutathion. La <b>cystéine</b> donne le glutathion, antioxydant majeur, la taurine, les ponts disulfure. La <b>méthionine</b> donne la S-adénosylméthionine, SAM, donneur universel de groupes méthyle pour méthyler ADN, protéines, neurotransmetteurs, régulation épigénétique.</p>
<p>Les <b>purines et pyrimidines</b>, bases de l'ADN et de l'ARN, sont fabriquées à partir d'acides aminés, glycine, aspartate, glutamine, et de folates, ou recyclées. Leur dégradation donne l'acide urique pour les purines, éliminé par le rein. En excès, goutte, cristaux d'urate dans les articulations, douleur atroce du gros orteil, et calculs rénaux. L'allopurinol bloque la xanthine oxydase, dernière étape de fabrication de l'acide urique.</p>
<p>L'<b>hème</b>, dans l'hémoglobine, la myoglobine, les cytochromes, est fabriqué à partir de glycine et de succinyl-CoA, avec du fer. Sa dégradation donne la bilirubine, jaune, conjuguée dans le foie, excrétée dans la bile, transformée par les bactéries intestinales en pigments des selles et des urines. Un blocage de la synthèse de l'hème donne les porphyries, douleurs abdominales, troubles neurologiques et cutanés, photosensibilité.</p>

<h2>6. MALADIES DU MÉTABOLISME DES ACIDES AMINÉS</h2>
<p><b>Phénylcétonurie :</b> Déficit en phénylalanine hydroxylase, qui transforme la phénylalanine en tyrosine. La phénylalanine s'accumule, toxique pour le cerveau en développement, retard mental grave si non traitée, odeur de souris, peau claire car moins de mélanine. Dépistage néonatal systématique, régime pauvre en phénylalanine dès les premiers jours, suivi à vie, surtout pendant la grossesse pour protéger le foetus.</p>
<p><b>Maladie du sirop d'érable :</b> Déficit de dégradation des acides aminés ramifiés, leucine, isoleucine, valine, accumulation toxique, odeur sucrée des urines, encéphalopathie néonatale, régime spécial.</p>
<p><b>Homocystinurie :</b> Déficit de dégradation de l'homocystéine, issue de la méthionine, accumulation, thromboses précoces, luxation du cristallin, retard, ostéoporose. Les folates et vitamines B6 et B12 participent à ce métabolisme, leur carence augmente l'homocystéine.</p>
<p><b>Déficits du cycle de l'urée :</b> Chaque enzyme peut manquer, le plus fréquent est le déficit en ornithine transcarbamylase, lié à l'X. L'ammoniac s'accumule, hyperammoniémie, vomissements, léthargie, coma, surtout après un repas protéique ou une infection, chez le nouveau-né ou plus tard. Traitement : arrêter les protéines temporairement, apporter du glucose pour arrêter le catabolisme, médicaments qui captent l'azote par d'autres voies, dialyse en urgence si coma, régime pauvre en protéines au long cours, parfois greffe hépatique.</p>
<p><b>Insuffisance hépatique :</b> Le foie ne transforme plus l'ammoniac en urée, hyperammoniémie, encéphalopathie hépatique, confusion, asterixis, tremblement des mains en battement d'ailes, somnolence, coma, favorisée par un repas protéique, une hémorragie digestive, une constipation, une infection. Traitement : traiter la cause, lactulose qui acidifie le côlon et piège l'ammoniac, antibiotiques non absorbés qui diminuent les bactéries productrices d'ammoniac, éviter les sédatifs.</p>

<h2>7. EXAMENS</h2>
<p><b>Urée, créatinine, ammoniémie :</b> Ammoniémie à prélever et doser vite, au froid, elle monte faussement si on attend. Élevée en insuffisance hépatique, déficit du cycle de l'urée, shunt porto-systémique.</p>
<p><b>Transaminases ALAT, ASAT, bilirubine, albumine, temps de coagulation :</b> Pour le foie.</p>
<p><b>Acides aminés plasmatiques et urinaires, chromatographie :</b> Pour les maladies génétiques du métabolisme.</p>
<p><b>Dépistage néonatal :</b> Papier buvard au talon vers le 3ème jour, phénylcétonurie, hypothyroïdie, mucoviscidose, drépanocytose, et selon les pays, de nombreuses maladies métaboliques par spectrométrie de masse.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un nouveau-né, né à terme, en bonne santé les 2 premiers jours, devient le 3ème jour somnolent, refuse de téter, vomit, respire vite, puis devient comateux avec des convulsions. Il n'a pas de fièvre, pas de signe d'infection. Le bilan montre une ammoniémie très élevée, une glycémie normale, pas d'acidose importante, urée basse. Sa mère rapporte qu'un frère de sa mère est mort nouveau-né de façon inexpliquée.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic le plus probable, et pourquoi débute-t-il au 3ème jour ?</p>
<p>Q2 : Explique la toxicité cérébrale de l'ammoniac.</p>
<p>Q3 : Quelle est la conduite urgente et le traitement au long cours ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Déficit du cycle de l'urée, probablement déficit en ornithine transcarbamylase, lié à l'X, chez un garçon.</b> Pourquoi au 3ème jour ? À la naissance, le placenta et le foie maternel éliminaient l'ammoniac. Après la naissance, le bébé commence à manger des protéines du lait et à dégrader ses propres protéines, il produit de l'ammoniac qu'il ne peut pas transformer en urée, il s'accumule en 24 à 72 heures, encéphalopathie hyperammoniémique, sans acidose majeure ni hypoglycémie, ce qui oriente vers le cycle de l'urée plutôt qu'une acidurie organique. L'antécédent d'oncle maternel mort nouveau-né évoque une transmission liée à l'X.</p>
<p><b>R2 : L'ammoniac traverse facilement dans le cerveau.</b> Les astrocytes le détoxifient en le fixant sur le glutamate pour faire de la glutamine, mais la glutamine s'accumule, attire l'eau par osmose, les astrocytes gonflent, oedème cérébral dans la boîte crânienne rigide. L'ammoniac perturbe aussi les neurotransmetteurs, glutamate excitateur, et le métabolisme énergétique cérébral. Résultat : léthargie, vomissements par hypertension intracrânienne, hyperventilation par stimulation des centres respiratoires, convulsions, coma, mort ou séquelles neurologiques graves si l'hyperammoniémie dure.</p>
<p><b>R3 : Urgence métabolique, réanimation néonatale, arrêter immédiatement tout apport protéique, perfusion de glucose à haut débit pour fournir de l'énergie et arrêter le catabolisme des protéines corporelles, médicaments épurateurs d'azote, benzoate et phénylbutyrate, qui captent l'azote sous forme de composés éliminés par le rein, arginine selon le déficit, et épuration extrarénale, dialyse ou hémofiltration, en urgence si coma ou ammoniémie très élevée, pour éliminer l'ammoniac plus vite qu'il n'est produit.</b> Bilan génétique et enzymatique, conseil génétique familial. Au long cours : régime pauvre en protéines, juste assez pour la croissance, complété en acides aminés essentiels, médicaments épurateurs quotidiens, plan d'urgence en cas d'infection ou de jeûne, éviter les médicaments qui aggravent, valproate. Dans les formes sévères, greffe hépatique, qui apporte l'enzyme manquante et guérit le trouble métabolique, à discuter en centre spécialisé.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Pas de réserve d'acides aminés, excès dégradé, squelette carboné brûlé ou transformé en glucose ou graisses, azote en urée.</p>
<p>✅ Transamination collecte l'azote sur le glutamate, vitamine B6, transaminases ALAT ASAT marqueurs de souffrance cellulaire. Désamination du glutamate libère l'ammoniac toxique.</p>
<p>✅ Alanine et glutamine transportent l'azote en sécurité vers le foie. Glutamine aussi pour le rein et l'élimination d'acide.</p>
<p>✅ Cycle de l'urée hépatique uniquement, 2 azotes plus bicarbonates donnent urée, coûte 4 liaisons phosphate, enzyme clé carbamoyl-phosphate synthétase activée par N-acétylglutamate.</p>
<p>✅ Acides aminés précurseurs : tyrosine catécholamines et hormones thyroïdiennes, tryptophane sérotonine, arginine monoxyde d'azote, glycine hème et purines, méthionine donneur de méthyle.</p>
<p>✅ Hyperammoniémie égale encéphalopathie, oedème cérébral. Nouveau-né qui va bien puis coma au 3ème jour, penser déficit du cycle de l'urée. Phénylcétonurie dépistée à la naissance, régime pauvre en phénylalanine.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le cycle de l'urée se fait : A) Dans le rein B) Uniquement dans le foie C) Dans le muscle. Réponse : B</p>
<p><b>Q2 :</b> L'acide aminé qui transporte l'azote du muscle au foie est surtout : A) La leucine B) L'alanine C) La tyrosine. Réponse : B</p>
<p><b>Q3 :</b> La phénylcétonurie est un déficit en : A) Phénylalanine hydroxylase B) Arginase C) Lactase. Réponse : A</p>
<p><b>Q4 :</b> L'ammoniac est surtout toxique pour : A) L'os B) Le cerveau C) La peau. Réponse : B</p>
<p><b>Q5 :</b> Les transaminases ont besoin de vitamine : A) C B) B6 C) D. Réponse : B</p>
</div>
{/* ============ BIOCHIMIE MODULE 7 : ADN ARN ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🧬 BIOCHIMIE - MODULE 7 : ADN, ARN, REPLICATION ET TRADUCTION</h1>
<p style={{ textAlign: "center" }}>Module : Biochimie | Niveau : 1ère Année | Durée : 60 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire la structure de l'ADN et de l'ARN, et leurs différences</p>
<p>2. Expliquer la réplication de l'ADN, enzymes et relecture</p>
<p>3. Expliquer la transcription et l'épissage</p>
<p>4. Expliquer le code génétique et la traduction</p>
<p>5. Différencier les types de mutations et leurs conséquences</p>
<p>6. Répondre à un cas clinique de syndrome de Down et de mucoviscidose</p>

<h2>📖 INTRODUCTION</h2>
<p>Toute l'information pour fabriquer un être humain, environ 2 mètres d'ADN par cellule, 20 000 gènes, tient dans un noyau de quelques micromètres. Ce module explique comment cette information est stockée, copiée à chaque division, lue pour fabriquer des protéines, et ce qui se passe quand elle est abîmée.</p>
<p>Le dogme central : ADN copié en ADN par la réplication, ADN transcrit en ARN par la transcription, ARN traduit en protéines par la traduction. La protéine, à son tour, fait le travail de la cellule. Une erreur à une étape peut changer la protéine, et donc la maladie.</p>

<h2>1. STRUCTURE DES ACIDES NUCLÉIQUES</h2>
<p>Un nucléotide a 3 parties : une base azotée, un sucre, pentose, et un ou plusieurs phosphates. Pour l'ADN, le sucre est le désoxyribose, pour l'ARN, le ribose, avec un oxygène de plus en 2 prime, ce qui rend l'ARN moins stable, plus facile à couper.</p>
<p>Les bases : purines à 2 anneaux, adénine A et guanine G, pyrimidines à 1 anneau, cytosine C et thymine T dans l'ADN, uracile U dans l'ARN à la place de la thymine. La règle d'appariement de Chargaff : A avec T, 2 liaisons hydrogène, G avec C, 3 liaisons hydrogène, plus fortes. Dans l'ARN, A avec U.</p>
<p>L'ADN est une double hélice antiparallèle : un brin va dans le sens 5 prime vers 3 prime, l'autre dans le sens inverse, les bases se font face à l'intérieur, les squelettes sucre-phosphate à l'extérieur. Les 2 brins sont complémentaires, si on connaît l'un, on connaît l'autre. C'est la clé de la réplication et de la transcription.</p>
<p>Dans le noyau, l'ADN est enroulé autour de protéines, les histones, pour former des nucléosomes, comme un fil sur des perles, puis des fibres, puis des chromosomes. Cette compaction permet de ranger 2 mètres d'ADN dans 6 micromètres, et elle régule l'accès aux gènes : un gène très enroulé, hétérochromatine, est silencieux, un gène relâché, euchromatine, est lisible. Les modifications des histones, acétylation, méthylation, sans changer la séquence, régulent l'expression, c'est l'épigénétique, qui explique en partie comment l'environnement, l'alimentation, le stress, modulent les gènes.</p>
<p>Le génome humain a 46 chromosomes, 23 paires, 22 paires d'autosomes et une paire de chromosomes sexuels, XX femme, XY homme. Un gène est une portion d'ADN qui code pour un ARN ou une protéine, avec des régions régulatrices, promoteur, qui commandent son expression. Seuls environ 1 à 2 pour cent du génome codent directement pour des protéines, le reste régule, protège, ou est sans fonction connue.</p>

<h2>2. LA RÉPLICATION DE L'ADN</h2>
<p>Avant chaque division cellulaire, la cellule doit copier son ADN, pour que chaque cellule fille reçoive un génome complet. C'est la réplication, semi-conservative : chaque double hélice fille a un brin ancien, conservé, et un brin nouveau, complémentaire, ce qui garantit la fidélité.</p>
<p>Les étapes : une hélicase ouvre la double hélice, casse les liaisons hydrogène, et crée une fourche de réplication. Des protéines stabilisent les brins simples. Une topoisomérase relâche les torsions en amont. Une primase fabrique une courte amorce d'ARN, car l'ADN polymérase ne peut pas démarrer de zéro, elle ne peut qu'allonger une amorce existante.</p>
<p>L'<b>ADN polymérase</b> lit le brin matrice dans le sens 3 prime vers 5 prime, et fabrique le brin nouveau dans le sens 5 prime vers 3 prime, en ajoutant les nucléotides complémentaires, A avec T, G avec C, avec de l'énergie venue des triphosphates. Elle a une fonction de relecture, elle vérifie le dernier nucléotide ajouté et le corrige s'il est faux, ce qui rend la copie très fidèle, environ une erreur pour 100 millions de nucléotides, avant les systèmes de réparation.</p>
<p>Comme les 2 brins sont antiparallèles, un brin est copié en continu, le brin continu, l'autre en morceaux discontinus, les fragments d'Okazaki, qui sont ensuite reliés par une ligase, le brin discontinu. Les amorces d'ARN sont enlevées et remplacées par de l'ADN.</p>
<p>Aux extrémités des chromosomes, les télomères, séquences répétées TTAGGG, protègent l'ADN. À chaque division, la copie s'arrête avant la fin, les télomères raccourcissent, limite de Hayflick, la cellule vieillit et finit par s'arrêter, sénescence. La télomérase, une enzyme avec son propre ARN matrice, rallonge les télomères dans les cellules souches, les cellules germinales et, malheureusement, dans la plupart des cellules cancéreuses, qui deviennent immortelles.</p>

<h2>3. RÉPARATION DE L'ADN ET MUTATIONS</h2>
<p>L'ADN est abîmé en permanence, environ 10 000 lésions par cellule et par jour, rayons ultraviolets, radicaux libres, erreurs de copie, substances chimiques. Des systèmes de réparation repèrent et corrigent les erreurs, par excision, réappariement, recombinaison.</p>
<p>La <b>mutation</b> est un changement permanent de la séquence, qui n'a pas été réparé. Elle peut être silencieuse, sans changement d'acide aminé, car le code est redondant, ou faux sens, changement d'un acide aminé, comme dans la drépanocytose, ou non sens, création d'un codon stop, protéine tronquée, ou délétion ou insertion qui décale le cadre de lecture, frameshift, avec une protéine complètement différente après le point de mutation.</p>
<p>Les mutations dans les cellules somatiques, non germinales, ne se transmettent pas aux enfants, elles peuvent donner un cancer. Les mutations dans les cellules germinales se transmettent à la descendance, maladies héréditaires. La plupart des mutations sont neutres ou délétères, très rarement avantageuses pour l'évolution.</p>
<p>Le xeroderma pigmentosum est un déficit de réparation de l'ADN après les ultraviolets, peau très sensible au soleil, cancers cutanés dès l'enfance. Le syndrome de Lynch est un déficit de réparation des erreurs de copie, cancers colorectaux et autres, familiaux, dépistage génétique et surveillance.</p>

<h2>4. LA TRANSCRIPTION</h2>
<p>La transcription fabrique un ARN messager, ARNm, copie complémentaire d'un gène, dans le noyau, dans le sens 5 prime vers 3 prime, par l'<b>ARN polymérase</b>, qui lit le brin matrice de l'ADN. Elle ne copie pas tout le génome à chaque fois, mais les gènes nécessaires dans cette cellule, à ce moment, selon des signaux, hormones, facteurs de transcription qui se lient au promoteur du gène.</p>
<p>L'ARNm primaire, pré-ARNm, contient des régions codantes, les exons, et des régions non codantes, les introns, qui sont coupés par un complexe, le spliceosome, c'est l'<b>épissage</b>, puis les exons sont recollés. Un même gène peut être épissé de différentes façons, épissage alternatif, et donner plusieurs protéines différentes, ce qui multiplie la diversité.</p>
<p>Avant de quitter le noyau, l'ARNm reçoit une coiffe en 5 prime, qui le protège et aide à démarrer la traduction, et une queue de poly-A en 3 prime, qui le stabilise et règle sa durée de vie. C'est un ARNm mature qui part dans le cytosol.</p>
<p>Les autres ARN : l'ARN ribosomique, ARNr, structure du ribosome, l'ARN de transfert, ARNt, qui transporte les acides aminés, les petits ARN régulateurs, microARN, qui bloquent ou détruisent certains ARNm, et les ARN longs non codants, qui régulent les gènes.</p>

<h2>5. LE CODE GÉNÉTIQUE ET LA TRADUCTION</h2>
<p>Le code génétique se lit par triplets de bases, les codons, 64 codons possibles. 61 codent pour les 20 acides aminés, 3 sont des codons stop, UAA, UAG, UGA, qui arrêtent la traduction, et AUG est le codon start, qui code pour la méthionine de départ et lance la traduction. Le code est presque universel, le même dans presque tous les organismes, redondant, dégénéré, plusieurs codons pour un même acide aminé, et sans chevauchement.</p>
<p>L'ARNt est un adaptateur, en forme de trèfle : à une extrémité, il porte son acide aminé, grâce à une enzyme spécifique, l'aminoacyl-ARNt synthétase, qui vérifie deux fois, à l'autre extrémité, son anticodon, complémentaire du codon de l'ARNm.</p>
<p>La traduction se fait sur le <b>ribosome</b>, usine composée d'ARNr et de protéines, avec 2 sous-unités, petite et grande, qui se rejoignent sur l'ARNm. La petite sous-unité repère le codon start, la grande apporte les ARNt chargés. Chaque ARNt entre, son acide aminé est lié au précédent par une liaison peptidique, l'ARNt vide sort, le ribosome avance d'un codon, il avance le long de l'ARNm dans le sens 5 prime vers 3 prime. Plusieurs ribosomes peuvent traduire le même ARNm en même temps, polysome.</p>
<p>Au codon stop, un facteur de terminaison libère la protéine, qui se replie, avec l'aide de chaperonnes, et peut être modifiée après traduction, glycosylation, phosphorylation, coupure, pour devenir fonctionnelle. Les protéines destinées à être sécrétées, exportées ou mises dans une membrane, commencent à être traduites sur le réticulum endoplasmique rugueux, grâce à un peptide signal, et transitent par l'appareil de Golgi.</p>
<p>Les antibiotiques qui bloquent la traduction bactérienne sans toucher la traduction humaine, ou peu, sont parmi les plus utilisés : les aminosides et tétracyclines se lient à la petite sous-unité ribosomique bactérienne, les macrolides à la grande, d'où leur sélectivité, car nos ribosomes sont différents, 80S contre 70S bactériens.</p>

<h2>6. RÉGULATION DE L'EXPRESSION DES GÈNES</h2>
<p>Toutes nos cellules ont le même ADN, mais une cellule de muscle ne fabrique pas les mêmes protéines qu'un neurone ou une cellule du foie. La différence vient de la régulation de l'expression, quels gènes sont allumés, quand, et à quelle intensité.</p>
<p>La régulation se fait à tous les niveaux : accessibilité de l'ADN, compaction, méthylation, transcription, par les facteurs de transcription et les hormones qui agissent sur des récepteurs nucléaires, épissage, stabilité de l'ARNm, traduction, et dégradation de la protéine.</p>
<p>Les hormones stéroïdes, cortisol, oestrogènes, testostérone, vitamine D, traversent la membrane, se lient à un récepteur dans le cytoplasme ou le noyau, et ce complexe se lie à l'ADN et active ou réprime des gènes, effet lent, en heures, mais durable.</p>
<p>Les gènes de ménage, housekeeping, sont exprimés partout, tout le temps, pour les fonctions de base. Les gènes spécifiques sont exprimés selon le tissu et le moment.</p>

<h2>7. LES TECHNIQUES DE BIOLOGIE MOLÉCULAIRE</h2>
<p>La <b>PCR</b>, réaction en chaîne par polymérase, amplifie un fragment d'ADN précis, à partir de quelques molécules, en cycles de chauffage et refroidissement, avec une ADN polymérase résistante à la chaleur, Taq polymérase. C'est la base du diagnostic du Covid, des tests génétiques, de la médecine légale.</p>
<p>Le <b>séquençage</b> lit la séquence complète de l'ADN, génome, exome, partie codante, ou panel de gènes, pour chercher une mutation. La <b>RT-PCR</b> transforme l'ARN en ADN pour le mesurer. Les <b>enzymes de restriction</b> coupent l'ADN à des sites précis, pour le cloner, le manipuler, faire des empreintes génétiques. Le <b>CRISPR-Cas9</b>, ciseaux moléculaires guidés par un ARN guide, coupe un gène précis pour le corriger ou l'inactiver, espoir pour la drépanocytose, la bêta-thalassémie, et de nombreuses maladies génétiques, déjà en essais cliniques.</p>
<p>Les <b>tests génétiques</b> doivent être encadrés : consentement, information, conseil génétique avant et après, car le résultat a des conséquences pour le patient et sa famille, et peut révéler des risques pour des maladies non demandées, données sensibles, à protéger.</p>

<h2>8. MALADIES GÉNÉTIQUES - EXEMPLES</h2>
<p><b>Mucoviscidose :</b> Maladie autosomique récessive, la plus fréquente en Europe, déficit de la protéine CFTR, canal chlorure dans les membranes. La mutation la plus fréquente, F508del, délétion d'une phénylalanine en position 508, fait que la protéine est mal repliée et dégradée avant d'arriver à la membrane. Le mucus devient épais et collant, infections pulmonaires chroniques, insuffisance respiratoire, malabsorption, selles grasses, sueur salée. Dépistage néonatal, traitement symptomatique, et maintenant modulateurs de CFTR qui aident la protéine à se replier et à s'ouvrir, qui transforment le pronostic.</p>
<p><b>Trisomie 21, syndrome de Down :</b> 3 copies du chromosome 21, par non-disjonction lors de la méiose, risque augmenté avec l'âge maternel. Retard de développement variable, dysmorphie, cardiopathies congénitales, hypothyroïdie, risque de leucémie, espérance de vie très augmentée avec les soins. Dépistage prénatal par échographie et marqueurs sanguins, puis diagnostic par amniocentèse ou test ADN foetal dans le sang maternel.</p>
<p><b>Drépanocytose et thalassémies :</b> Mutations des gènes des globines, déjà vues.</p>
<p><b>Hémophilie :</b> Liée à l'X, déficit en facteur VIII ou IX de coagulation, saignements, femmes transmettrices, hommes atteints.</p>
<p><b>Dystrophie musculaire de Duchenne :</b> Liée à l'X, déficit en dystrophine, protéine qui ancre la fibre musculaire, faiblesse progressive, mort par atteinte cardiaque et respiratoire, thérapies géniques en développement.</p>
<p><b>Cancers :</b> Maladies génétiques somatiques, accumulation de mutations dans des oncogènes, qui poussent à diviser, et des gènes suppresseurs de tumeur, qui freinent, comme p53, le gardien du génome, qui déclenche la réparation ou la mort cellulaire si l'ADN est trop abîmé. Quand p53 est muté, les cellules abîmées survivent et se divisent.</p>

<h2>9. EXAMENS</h2>
<p><b>Caryotype :</b> Nombre et forme des chromosomes, pour les trisomies et grandes anomalies.</p>
<p><b>PCR et séquençage :</b> Pour les mutations ponctuelles, panels et exome.</p>
<p><b>Test de la sueur :</b> Pour la mucoviscidose, sueur très salée.</p>
<p><b>Dépistage néonatal :</b> Papier buvard, déjà vu.</p>
<p><b>Diagnostic prénatal :</b> Échographie, ADN foetal dans le sang maternel, amniocentèse, biopsie du trophoblaste, avec conseil génétique.</p>

<h2>10. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un couple vient en consultation de génétique. Leur fils de 3 ans a une toux chronique, des infections pulmonaires répétées, des selles grasses et volumineuses, et ne grandit pas bien, malgré un bon appétit. Le test de la sueur est très salé. Le séquençage montre 2 mutations du gène CFTR, l'une est F508del. Les parents veulent savoir si leur prochain enfant sera atteint, et ce qu'on peut faire.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic, et le mode de transmission ?</p>
<p>Q2 : Explique la mutation F508del et les symptômes.</p>
<p>Q3 : Quel est le conseil génétique et le traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Mucoviscidose, maladie autosomique récessive.</b> Il faut 2 copies mutées du gène CFTR pour être malade, une de chaque parent. Les parents sont porteurs sains, hétérozygotes, un gène normal suffit à fonctionner. À chaque grossesse, risque de 25 pour cent d'enfant malade, 50 pour cent de porteur sain, 25 pour cent de non porteur non malade. Ce risque est le même à chaque grossesse, indépendant des précédentes.</p>
<p><b>R2 : F508del est une délétion de 3 nucléotides, qui enlève la phénylalanine en position 508 de la protéine CFTR.</b> La protéine est mal repliée, reconnue comme anormale dans le réticulum endoplasmique, et dégradée avant d'arriver à la membrane, il n'y a donc presque pas de canal chlorure fonctionnel. Sans sécrétion de chlorure et d'eau qui suit, le mucus des voies respiratoires, des voies digestives, des canaux pancréatiques et des voies biliaires devient très épais et collant, il bouche les bronches, infections et inflammation chronique, il bouche les canaux pancréatiques, les enzymes digestives n'arrivent pas dans l'intestin, malabsorption des graisses, selles grasses, carence en vitamines liposolubles, retard de croissance, et le sel n'est pas réabsorbé dans la sueur, sueur salée, test diagnostique.</p>
<p><b>R3 : Prise en charge multidisciplinaire en centre spécialisé : kinésithérapie respiratoire quotidienne, aérosols, antibiotiques pour les infections, enzymes pancréatiques à chaque repas, régime hypercalorique, vitamines, vaccination.</b> Et maintenant, selon la mutation, modulateurs de CFTR, médicaments qui aident la protéine F508del à se replier et à arriver à la membrane et à s'ouvrir, correcteur plus potentialisateur, qui améliorent la fonction respiratoire, la nutrition et la qualité de vie. Conseil génétique : tester les apparentés, proposer un diagnostic prénatal ou préimplantatoire pour les grossesses futures, expliquer que le porteur sain n'est pas malade, et que le risque est de 25 pour cent à chaque grossesse, avec accompagnement psychologique. Le pronostic s'est beaucoup amélioré, avec une espérance de vie qui dépasse maintenant 40 à 50 ans dans les pays avec accès aux traitements.</p>

<h2>11. POINTS CLÉS À RETENIR</h2>
<p>✅ ADN double hélice antiparallèle, A avec T, G avec C, ARN ribose, U à la place de T, simple brin. Histones et compaction régulent l'accès aux gènes.</p>
<p>✅ Réplication semi-conservative, ADN polymérase 5 vers 3, amorce d'ARN, brin continu et brin discontinu, relecture, télomères raccourcissent, télomérase dans cellules souches et cancers.</p>
<p>✅ Transcription ADN en ARNm dans le noyau, épissage introns enlevés, coiffe et queue poly-A. Traduction ARNm en protéines sur le ribosome, codons par 3, AUG start, 3 stop.</p>
<p>✅ Mutations : silencieuse, faux sens, non sens, décalage du cadre. Somatiques non transmises, germinales transmises. Réparation déficiente égale cancers et maladies génétiques.</p>
<p>✅ Mucoviscidose CFTR F508del, protéine mal repliée dégradée, mucus épais, autosomique récessive, 25 pour cent. Trisomie 21, 3 copies du chromosome 21.</p>
<p>✅ PCR amplifie l'ADN, séquençage lit la séquence, CRISPR coupe un gène précis pour le corriger.</p>

<h2>12. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le brin nouveau d'ADN est fabriqué dans le sens : A) 3 vers 5 B) 5 vers 3 C) Les deux selon le brin. Réponse : B</p>
<p><b>Q2 :</b> Le codon start est : A) UAA B) AUG C) UGA. Réponse : B</p>
<p><b>Q3 :</b> L'ARN a comme base, à la place de la thymine : A) Adénine B) Uracile C) Cytosine. Réponse : B</p>
<p><b>Q4 :</b> F508del dans la mucoviscidose est : A) Une délétion d'un acide aminé B) Un codon stop C) Une trisomie. Réponse : A</p>
<p><b>Q5 :</b> La réplication est : A) Conservative B) Semi-conservative C) Dispersive. Réponse : B</p>
</div>
  {/* ============ BIOCHIMIE MODULE 8 : GLYCEMIE ET DIABETE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🩸 BIOCHIMIE - MODULE 8 : GLYCEMIE, DIABETE ET INTEGRATION METABOLIQUE</h1>
<p style={{ textAlign: "center" }}>Module : Biochimie | Niveau : 1ère Année | Durée : 60 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire les hormones qui régulent la glycémie : insuline, glucagon, adrénaline, cortisol</p>
<p>2. Expliquer les effets de l'insuline et du glucagon sur le métabolisme</p>
<p>3. Différencier diabète de type 1, type 2, gestationnel, et autres diabètes</p>
<p>4. Expliquer l'acidocétose diabétique et le coma hyperosmolaire</p>
<p>5. Décrire le métabolisme au jeûne, après un repas, et à l'effort</p>
<p>6. Répondre à un cas clinique d'hypoglycémie et d'acidocétose</p>

<h2>📖 INTRODUCTION</h2>
<p>La glycémie est l'une des constantes les plus régulées du corps. Le cerveau consomme environ 120 grammes de glucose par jour, il ne stocke presque rien, il dépend d'un apport continu. Trop de glucose, c'est toxique pour les vaisseaux, les nerfs, les reins, les yeux, trop peu, c'est le coma et la mort en minutes.</p>
<p>Deux hormones opposées, l'insuline et le glucagon, fabriquées par le pancréas, maintiennent la glycémie entre 0,7 et 1,1 gramme par litre à jeun, environ 4 à 6 millimoles par litre. Quand ce système casse, c'est le diabète, maladie chronique la plus fréquente, qui touche plus de 500 millions de personnes dans le monde.</p>

<h2>1. LE PANCRÉAS ENDOCRINE</h2>
<p>Le pancréas a 2 fonctions. Exocrine, environ 98 pour cent, il fabrique les enzymes digestives et les bicarbonates. Endocrine, îlots de Langerhans, dispersés dans tout le pancréas, environ 1 million d'îlots, avec des cellules bêta qui fabriquent l'insuline, environ 70 pour cent des cellules de l'îlot, des cellules alpha qui fabriquent le glucagon, environ 20 pour cent, des cellules delta somatostatine, et des cellules PP polypeptide pancréatique.</p>
<p>Les îlots sont très vascularisés, ils sentent en permanence la glycémie du sang artériel, et sécrètent leurs hormones directement dans le sang veineux, qui va d'abord au foie par la veine porte, le foie est donc le premier organe à voir l'insuline et le glucagon.</p>

<h2>2. L'INSULINE</h2>
<p>L'insuline est une hormone peptidique, de 51 acides aminés, 2 chaînes, A et B, reliées par 2 ponts disulfure, plus un troisième pont dans la chaîne A. Elle est fabriquée comme préproinsuline, coupée en proinsuline, puis en insuline plus peptide C, C-peptide, qui est libéré en même temps que l'insuline en quantité égale, ce qui permet de mesurer la fabrication endogène d'insuline. L'insuline exogène, injectée, n'a pas de peptide C, ce qui aide à distinguer un insulinome d'une injection cachée, ou à prouver une fabrication résiduelle.</p>
<p>La sécrétion d'insuline est déclenchée par l'augmentation de la glycémie. Le glucose entre dans la cellule bêta par GLUT2, il est métabolisé, l'ATP augmente, des canaux potassiques sensibles à l'ATP se ferment, la membrane se dépolarise, des canaux calciques s'ouvrent, le calcium entre, les vésicules d'insuline fusionnent et libèrent l'insuline, c'est l'exocytose. Les sulfamides hypoglycémiants, glibenclamide, gliclazide, ferment directement ces canaux potassiques, ils font libérer de l'insuline même sans glucose, d'où un risque d'hypoglycémie.</p>
<p>Les incrétines, GLP-1 et GIP, hormones intestinales libérées après un repas, amplifient la sécrétion d'insuline en réponse au glucose, effet incrétine. Les analogues du GLP-1, sémaglutide, sont utilisés dans le diabète de type 2 et l'obésité, ils baissent la glycémie et le poids, en ralentissant aussi la vidange gastrique et en coupant l'appétit.</p>
<p>L'insuline agit sur un récepteur tyrosine kinase, dans la membrane de ses cellules cibles, foie, muscle, tissu adipeux surtout. Elle active une cascade de phosphorylations, IRS, PI3-kinase, Akt, qui fait migrer GLUT4 vers la membrane du muscle et de l'adipocyte, active les enzymes de stockage, glycogène synthase, acétyl-CoA carboxylase pour les graisses, et inhibe les enzymes de déstockage.</p>
<p>Effets métaboliques de l'insuline : elle fait baisser la glycémie en augmentant l'entrée du glucose dans le muscle et le tissu adipeux, en favorisant le glycogène hépatique et musculaire, en inhibant la néoglucogenèse et la glycogénolyse hépatique. Elle favorise le stockage des graisses, lipogenèse, et inhibe la lipolyse et la cétogenèse. Elle favorise la synthèse des protéines et inhibe leur dégradation, hormone anabolisante. Elle favorise l'entrée du potassium dans les cellules, avec le glucose, effet utilisé dans le traitement de l'hyperkaliémie par glucose-insuline, et important dans l'acidocétose, le potassium remonte brutalement quand on donne de l'insuline.</p>

<h2>3. LE GLUCAGON ET LES HORMONES DE CONTRE-RÉGULATION</h2>
<p>Le glucagon est une hormone peptidique de 29 acides aminés, fabriquée par les cellules alpha. Il est sécrété quand la glycémie baisse, et inhibé par l'insuline et par l'augmentation de la glycémie. Il agit sur un récepteur couplé à l'AMP cyclique, dans le foie surtout.</p>
<p>Effets du glucagon : il fait monter la glycémie en activant la glycogénolyse hépatique, en minutes, et la néoglucogenèse, en heures, et en favorisant la lipolyse et la cétogenèse, pour fournir des carburants alternatifs. Il est l'hormone du jeûne, l'insuline est l'hormone du repas.</p>
<p>Les autres hormones de contre-régulation, qui montent la glycémie en cas d'hypoglycémie ou de stress : l'<b>adrénaline</b>, rapide, elle bloque la sécrétion d'insuline, stimule la glycogénolyse et la néoglucogenèse, la lipolyse, donne les signes d'alarme de l'hypoglycémie, tremblements, sueurs, palpitations, faim. Le <b>cortisol</b>, plus lent, il augmente la néoglucogenèse, il dégrade les protéines musculaires pour fournir des acides aminés, il rend résistant à l'insuline. L'<b>hormone de croissance</b>, elle augmente la lipolyse et diminue l'utilisation du glucose par les tissus. La <b>somatostatine</b>, elle freine à la fois insuline et glucagon.</p>
<p>Le glucagon en injection est le traitement d'urgence de l'hypoglycémie grave, quand le patient ne peut pas avaler, il mobilise le glycogène hépatique en minutes, mais il ne marche pas si le glycogène est épuisé, jeûne prolongé, alcool.</p>

<h2>4. LE DIABÈTE - DÉFINITIONS ET TYPES</h2>
<p>Le diabète est une hyperglycémie chronique, due à un défaut de sécrétion d'insuline, ou d'action de l'insuline, ou des deux. Critères de diagnostic : glycémie à jeun supérieure ou égale à 1,26 gramme par litre, 7 millimoles par litre, à 2 reprises, ou glycémie à tout moment supérieure ou égale à 2 grammes par litre avec des symptômes, polyurie, polydipsie, amaigrissement, ou HbA1c supérieure ou égale à 6,5 pour cent, ou hyperglycémie provoquée orale à 2 heures supérieure ou égale à 2 grammes par litre.</p>
<p>Le pré-diabète est une glycémie à jeun entre 1,10 et 1,25, ou une HbA1c entre 5,7 et 6,4 pour cent, il annonce un risque élevé de diabète et de maladie cardiovasculaire, et peut être réversible par perte de poids et activité.</p>
<p><b>Diabète de type 1 :</b> Environ 10 pour cent des diabètes, maladie auto-immune, le système immunitaire détruit les cellules bêta, il n'y a plus d'insuline, il survient surtout chez l'enfant et l'adolescent, mais peut survenir à tout âge. Début souvent brutal, soif, urines abondantes, amaigrissement, acidocétose. Anticorps anti-îlots, anti-GAD, peptide C très bas ou nul. Traitement : insuline à vie, pompe ou injections, surveillance continue du glucose, éducation.</p>
<p><b>Diabète de type 2 :</b> Environ 90 pour cent des diabètes, résistance à l'insuline dans le foie, le muscle et le tissu adipeux, plus un défaut progressif de sécrétion d'insuline par épuisement des cellules bêta. Il survient surtout après 40 ans, mais de plus en plus chez les jeunes, favorisé par obésité abdominale, sédentarité, alimentation, prédisposition génétique et familiale, origine ethnique. Début souvent silencieux, découvert par un bilan, ou par une complication. Traitement : hygiène de vie d'abord, perte de poids, activité, puis metformine, qui diminue la production hépatique de glucose et améliore la sensibilité à l'insuline, puis autres antidiabétiques, sulfamides, inhibiteurs du SGLT2 qui font perdre du glucose dans les urines, analogues du GLP-1, et insuline au long cours quand les cellules bêta s'épuisent.</p>
<p><b>Diabète gestationnel :</b> Découvert pendant la grossesse, surtout au 2ème et 3ème trimestre, par résistance à l'insuline due aux hormones placentaires. Risque pour la mère, pré-éclampsie, et pour le foetus, macrosomie, gros bébé, hypoglycémie néonatale, malformations si diabète non contrôlé en début de grossesse. Il disparaît souvent après l'accouchement, mais il annonce un risque très élevé de diabète de type 2 plus tard.</p>
<p><b>Autres diabètes :</b> MODY, diabètes monogéniques, transmission dominante, début avant 25 ans, souvent confondus avec type 1 ou 2, certains répondent aux sulfamides. Diabète secondaire à une pancréatite chronique, une hémochromatose, une corticothérapie, un syndrome de Cushing, un traitement antipsychotique, une infection virale.</p>

<h2>5. COMPLICATIONS DU DIABÈTE</h2>
<p><b>Complications aiguës :</b> Acidocétose, hypoglycémie, coma hyperosmolaire, voir ci-dessous.</p>
<p><b>Complications chroniques microvasculaires, petits vaisseaux :</b> Rétinopathie, première cause de cécité chez l'adulte en âge de travailler, dépistage par fond d'oeil annuel, laser et injections intravitréennes. Néphropathie, première cause de dialyse, microalbuminurie, protéinurie, insuffisance rénale, surveillance de la créatinine et des urines. Neuropathie, perte de sensibilité des pieds, douleurs, ulcères, amputations, atteinte autonome, troubles digestifs, de la vessie, de l'érection.</p>
<p><b>Complications macrovasculaires, gros vaisseaux :</b> Athérosclérose accélérée, infarctus, AVC, artérite des membres inférieurs, car le diabète s'associe souvent à hypertension, dyslipidémie, obésité. Le risque cardiovasculaire d'un diabétique est 2 à 4 fois plus élevé.</p>
<p><b>Autres :</b> Infections plus fréquentes et plus graves, surtout urinaires et cutanées, mauvaise cicatrisation, parodontopathies, foie gras, cataracte, troubles de la grossesse.</p>
<p>La prévention des complications repose sur le contrôle de la glycémie, HbA1c cible en général autour de 7 pour cent, adaptée à l'âge et aux comorbidités, du LDL, de la tension, du tabac, et sur le dépistage annuel des complications.</p>

<h2>6. ACIDOCÉTOSE DIABÉTIQUE</h2>
<p>Elle survient surtout dans le diabète de type 1, quand il n'y a presque plus d'insuline, souvent déclenchée par un arrêt de l'insuline, une infection, un infarctus, un traumatisme, qui augmente les hormones de stress.</p>
<p>Mécanisme en chaîne : sans insuline, le glucose ne rentre plus dans le muscle et le tissu adipeux, il reste dans le sang, hyperglycémie, le foie fabrique du glucose en excès, néoglucogenèse, la glycémie monte à 3 à 5 grammes par litre. Sans insuline, la lipolyse s'emballe, les acides gras arrivent au foie, ils sont transformés en corps cétoniques en grande quantité, acides, acidose métabolique, pH bas, bicarbonates effondrés. L'hyperglycémie provoque une diurèse osmotique, polyurie, déshydratation, soif, perte de sodium et de potassium, malgré une kaliémie parfois normale ou haute au début, car le potassium sort des cellules. Les corps cétoniques donnent une haleine fruitée, acétone.</p>
<p>Signes : soif, polyurie, fatigue, nausées, vomissements, douleurs abdominales, respiration profonde et rapide, de Kussmaul, pour compenser l'acidose, haleine fruitée, somnolence, coma. Bilan : glycémie élevée, corps cétoniques élevés dans le sang et les urines, pH bas, bicarbonates bas, trou anionique élevé, déshydratation, kaliémie variable.</p>
<p>Traitement en réanimation : réhydratation par sérum salé, insuline en perfusion continue, à faible dose, après réhydratation, apport de potassium surveillé, car l'insuline et la correction de l'acidose font rentrer le potassium dans les cellules et la kaliémie chute brutalement, risque d'arrêt cardiaque, recherche et traitement du facteur déclenchant, surveillance de la glycémie, des cétones, du potassium, du pH, et du cerveau, surtout chez l'enfant, risque d'oedème cérébral.</p>

<h2>7. COMA HYPEROSMOLAIRE ET HYPOGLYCÉMIE</h2>
<p>Le <b>coma hyperosmolaire</b> survient surtout chez la personne âgée avec un diabète de type 2, avec une hyperglycémie extrême, souvent plus de 6 grammes par litre, sans acidocétose importante, car il reste assez d'insuline pour freiner la lipolyse et la cétogenèse, mais pas assez pour contrôler la glycémie. La diurèse osmotique massive déshydrate, l'osmolarité du sang monte, l'eau sort des cellules, surtout cérébrales, confusion, coma, convulsions, mortalité élevée. Traitement : réhydratation lente et prudente, insuline, recherche du facteur déclenchant, infection, médicaments.</p>
<p>L'<b>hypoglycémie</b>, glycémie en dessous de 0,70 gramme par litre, est le risque aigu du traitement par insuline ou sulfamides. Elle se manifeste d'abord par les signes d'alarme adrénergiques, tremblements, sueurs froides, palpitations, faim, anxiété, puis par les signes de manque de glucose cérébral, neuroglycopéniques, confusion, trouble de la parole, troubles visuels, convulsions, coma. Un patient qui fait souvent des hypoglycémies peut perdre les signes d'alarme, hypoglycémie non ressentie, danger.</p>
<p>Traitement : si le patient peut avaler, 15 grammes de sucre rapide, jus, sucre, puis resucrage lent, règle du 15-15, 15 grammes, attendre 15 minutes, contrôler. Si le patient ne peut pas avaler, inconscient ou convulsions, glucagon en injection intramusculaire ou nasale, puis glucose en perfusion en milieu hospitalier. Ne jamais mettre de liquide dans la bouche d'un patient inconscient, risque de fausse route.</p>
<p>L'alcool augmente le risque d'hypoglycémie, car il bloque la néoglucogenèse, et il masque les signes d'alarme. L'effort augmente aussi le risque, il faut adapter les doses et manger des glucides avant.</p>

<h2>8. INTÉGRATION MÉTABOLIQUE - JEÛNE, REPAS, EFFORT</h2>
<p><b>Après un repas :</b> Glycémie monte, insuline monte, glucagon baisse. Le foie stocke du glycogène, fabrique des graisses, le muscle stocke du glycogène et capte du glucose, le tissu adipeux stocke des triglycérides, la synthèse des protéines est favorisée. Le corps est en mode stockage, anabolisme.</p>
<p><b>En jeûne court, quelques heures :</b> Glycémie baisse, insuline baisse, glucagon monte. Le foie dégrade son glycogène, glycogénolyse, et maintient la glycémie. Le muscle utilise ses réserves et les graisses.</p>
<p><b>En jeûne prolongé, jours :</b> Glycogène épuisé en 24 heures, le foie fabrique du glucose par néoglucogenèse à partir de lactate, glycérol, acides aminés, le tissu adipeux libère des acides gras, le foie fabrique des corps cétoniques, le cerveau s'adapte et utilise les corps cétoniques, ce qui épargne les protéines. Le métabolisme de base baisse, on économise.</p>
<p><b>À l'effort :</b> Adrénaline, glucagon, cortisol montent, insuline baisse. Le muscle utilise d'abord son glycogène et la glycolyse anaérobie pour les efforts intenses, puis les acides gras et le glucose sanguin pour les efforts prolongés, le foie libère du glucose, la lipolyse augmente, la température monte, la consommation d'oxygène monte.</p>
<p><b>En stress, infection, chirurgie :</b> Cortisol, adrénaline, glucagon, hormone de croissance montent, résistance à l'insuline, hyperglycémie de stress, catabolisme protéique, pour fournir de l'énergie aux tissus de défense et de réparation, même au prix de la fonte musculaire.</p>

<h2>9. EXAMENS</h2>
<p><b>Glycémie à jeun, glycémie postprandiale, HbA1c, fructosamine.</b></p>
<p><b>Hyperglycémie provoquée orale :</b> 75 grammes de glucose, glycémies à 0, 1 heure, 2 heures, pour le diabète gestationnel et les cas limites.</p>
<p><b>Peptide C, anticorps anti-GAD, anti-îlots :</b> Pour typer un diabète.</p>
<p><b>Corps cétoniques sanguins, bandelettes urinaires, gaz du sang, ionogramme :</b> Pour l'acidocétose.</p>
<p><b>Bilan des complications :</b> Fond d'oeil, microalbuminurie, créatinine, bilan lipidique, ECG, examen des pieds.</p>

<h2>10. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Une fille de 12 ans, sans antécédent, a depuis 3 semaines soif intense, elle boit plusieurs litres par jour, elle urine beaucoup la nuit, elle a perdu 4 kilos malgré un appétit augmenté, elle est fatiguée. Depuis 2 jours, elle vomit, elle a mal au ventre, elle respire vite et profondément, son haleine sent la pomme. Le bilan montre glycémie 4,2 grammes par litre, pH 7,10, bicarbonates 8, corps cétoniques très élevés, potassium 4,8, sodium 135.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic, et le type de diabète ?</p>
<p>Q2 : Explique l'acidocétose, la polyurie, l'amaigrissement, l'haleine fruitée et la respiration de Kussmaul.</p>
<p>Q3 : Quelle est la conduite urgente, en insistant sur le potassium ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Diabète de type 1 inaugural, révélé par une acidocétose diabétique.</b> Âge, début brutal en 3 semaines, polyurie, polydipsie, amaigrissement malgré un appétit augmenté, acidocétose, c'est la présentation classique du type 1 par destruction auto-immune des cellules bêta. Le peptide C sera bas, les anticorps anti-GAD ou anti-îlots positifs.</p>
<p><b>R2 : Sans insuline, le glucose ne rentre pas dans les cellules, il s'accumule dans le sang, hyperglycémie à 4,2, il dépasse le seuil de réabsorption rénale, il entraîne de l'eau dans les urines, polyurie, déshydratation, soif intense, polydipsie.</b> Sans insuline, la lipolyse s'emballe, les acides gras sont transformés par le foie en corps cétoniques acides, acidose, pH 7,10, bicarbonates consommés à 8, haleine fruitée par l'acétone, volatil. Le corps essaie de compenser l'acidose en hyperventilant pour éliminer du dioxyde de carbone acide, respiration profonde et rapide de Kussmaul. L'amaigrissement vient de la perte de glucose dans les urines, calories perdues, de la lipolyse et de la fonte protéique, malgré un appétit augmenté par manque d'énergie cellulaire. Les vomissements et douleurs abdominales sont fréquents dans l'acidocétose, par acidose, déshydratation, et gastroparésie.</p>
<p><b>R3 : Urgence, réanimation ou soins intensifs pédiatriques, perfusion de sérum salé pour réhydrater, insuline en perfusion continue à faible dose, après le début de la réhydratation, surveillance stricte de la glycémie toutes les heures, des cétones, du pH, des bicarbonates, de l'ionogramme.</b> Le potassium est le point critique : au début, la kaliémie est normale à 4,8, mais le stock total de potassium est déjà bas par les pertes urinaires, et l'insuline et la correction de l'acidose vont faire rentrer le potassium dans les cellules, la kaliémie peut chuter en quelques heures à 2,5, avec risque de troubles du rythme, arrêt cardiaque, paralysie respiratoire. On apporte du potassium dès que la kaliémie le permet, et on surveille l'ECG. On recherche et on traite un facteur déclenchant, infection, on surveille le cerveau, risque d'oedème cérébral, surtout chez l'enfant, par réhydratation trop rapide. Après la phase aiguë, éducation thérapeutique, insulinothérapie à vie, pompe ou multi-injections, capteur de glucose, diététique, sport, soutien psychologique de l'enfant et de la famille.</p>

<h2>11. POINTS CLÉS À RETENIR</h2>
<p>✅ Insuline hormone du repas, anabolisante, fait baisser la glycémie, stocke glycogène, graisses, protéines, fait entrer le potassium. Glucagon hormone du jeûne, fait monter la glycémie, glycogénolyse et néoglucogenèse hépatiques.</p>
<p>✅ Cellule bêta : glucose, ATP, fermeture des canaux potassiques, calcium, libération d'insuline. Sulfamides ferment ces canaux, risque d'hypoglycémie. GLP-1 amplifie la sécrétion.</p>
<p>✅ Type 1 auto-immun, plus d'insuline, début brutal, acidocétose, peptide C nul. Type 2 résistance à l'insuline plus épuisement des bêta, 90 pour cent, obésité, début silencieux. Gestationnel pendant la grossesse.</p>
<p>✅ Acidocétose : sans insuline, hyperglycémie, lipolyse, corps cétoniques acides, déshydratation, acidose, haleine fruitée, Kussmaul, traitement réhydratation, insuline, potassium surveillé.</p>
<p>✅ Hypoglycémie en dessous de 0,70, signes adrénergiques puis neuroglycopéniques, 15 grammes de sucre si conscient, glucagon si inconscient, jamais de liquide dans la bouche d'un inconscient.</p>
<p>✅ Complications : microvasculaires rétine, rein, nerfs, macrovasculaires coeur, cerveau, jambes, prévention par HbA1c, tension, LDL, tabac.</p>

<h2>12. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> L'insuline est fabriquée par : A) Les cellules alpha B) Les cellules bêta C) Les cellules delta. Réponse : B</p>
<p><b>Q2 :</b> Le peptide C permet de mesurer : A) Le glucagon B) La sécrétion endogène d'insuline C) Le cortisol. Réponse : B</p>
<p><b>Q3 :</b> Dans l'acidocétose, le potassium : A) Est toujours haut et stable B) Chute brutalement sous insuline, à surveiller C) Ne change pas. Réponse : B</p>
<p><b>Q4 :</b> Le diabète de type 2 est surtout dû à : A) Une destruction auto-immune B) Une résistance à l'insuline plus un défaut de sécrétion C) Un excès de glucagon seul. Réponse : B</p>
<p><b>Q5 :</b> En cas d'hypoglycémie chez un patient inconscient, on donne : A) Du sucre par la bouche B) Du glucagon ou du glucose en perfusion C) De l'insuline. Réponse : B</p>
</div>
 {/* ============ BIOCHIMIE MODULE 9 : VITAMINES ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🍊 BIOCHIMIE - MODULE 9 : VITAMINES, MINERAUX ET NUTRITION</h1>
<p style={{ textAlign: "center" }}>Module : Biochimie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Différencier vitamines hydrosolubles et liposolubles, leurs rôles et leurs carences</p>
<p>2. Expliquer les rôles du fer, calcium, zinc, iode, sélénium</p>
<p>3. Expliquer les radicaux libres et les défenses antioxydantes</p>
<p>4. Expliquer les bases de la nutrition : énergie, protéines, glucides, lipides</p>
<p>5. Reconnaître les grandes carences : scorbut, rachitisme, béribéri, pellagre, anémie</p>
<p>6. Répondre à un cas clinique de carence en vitamine B12 et en vitamine D</p>

<h2>📖 INTRODUCTION</h2>
<p>Les vitamines et les minéraux ne fournissent pas d'énergie, mais sans eux, aucune réaction ne marche. Ils sont les coenzymes, les cofacteurs, les hormones, les messagers, les éléments de structure. Une carence en une seule vitamine peut donner une maladie grave, parfois mortelle, et totalement réversible si on la traite à temps.</p>
<p>En clinique, on les rencontre tous les jours : vitamine D chez presque tout le monde, B12 chez les personnes âgées et les végétariens, folates chez la femme enceinte, fer chez la femme en âge de procréer, iode pour la thyroïde.</p>

<h2>1. VITAMINES HYDROSOLUBLES - GROUPE B ET C</h2>
<p>Les vitamines hydrosolubles, B et C, ne se stockent presque pas, sauf B12 dans le foie, il faut un apport régulier, un excès est éliminé dans les urines, le risque de surdosage est faible, sauf B3 et B6 à très forte dose.</p>
<p><b>Vitamine B1, thiamine :</b> Coenzyme de la pyruvate déshydrogénase et de l'alpha-cétoglutarate déshydrogénase, et de la transkétolase de la voie des pentoses. Carence, béribéri, alcoolisme, dénutrition, riz décortiqué : neuropathie, insuffisance cardiaque, oedèmes, encéphalopathie de Wernicke, confusion, troubles oculaires, ataxie. Traitement : thiamine en urgence, avant le glucose, sinon le glucose précipite l'encéphalopathie en consommant la thiamine restante.</p>
<p><b>Vitamine B2, riboflavine :</b> FAD et FMN, coenzymes d'oxydoréduction, chaîne respiratoire. Carence : lésions de la bouche, des lèvres, de la langue, photophobie.</p>
<p><b>Vitamine B3, niacine :</b> NAD et NADP, coenzymes d'oxydoréduction, glycolyse, cycle de Krebs, voie des pentoses. Carence, pellagre, les 3 D : diarrhée, dermatite photosensible, démence, dénutrition, alcoolisme, anorexie. La niacine peut être fabriquée à partir du tryptophane, donc une carence en protéines aggrave la carence.</p>
<p><b>Vitamine B5, acide pantothénique :</b> Coenzyme A, acétyl-CoA, synthèse des acides gras, du cholestérol. Carence rare, car partout dans l'alimentation.</p>
<p><b>Vitamine B6, pyridoxine :</b> Pyridoxal phosphate, transaminations, désaminations, synthèse des neurotransmetteurs, sérotonine, dopamine, GABA, de l'hème, de la niacine à partir du tryptophane. Carence : anémie, neuropathie, convulsions, dépression, glossite. Certains antituberculeux, isoniazide, bloquent la B6, on la supplémente. Excès à très forte dose : neuropathie.</p>
<p><b>Vitamine B8, biotine :</b> Coenzyme des carboxylases, néoglucogenèse, synthèse des acides gras. Carence rare, par consommation de blanc d'oeuf cru qui contient l'avidine qui bloque la biotine, ou antibiothérapie prolongée : dermatite, chute de cheveux, troubles neurologiques.</p>
<p><b>Vitamine B9, folates, acide folique :</b> Coenzyme de transfert des groupes à un carbone, synthèse des purines et des pyrimidines, donc de l'ADN, et de la méthionine. Carence : anémie mégaloblastique, globules rouges grands et immatures, car la division cellulaire est ralentie, surtout dans la moelle, et anomalies de fermeture du tube neural chez le foetus, spina bifida, anencéphalie, d'où la supplémentation systématique avant et au début de la grossesse. L'alcool, les antiépileptiques, le méthotrexate, qui bloque les folates, diminuent les folates.</p>
<p><b>Vitamine B12, cobalamine :</b> Coenzyme de 2 enzymes seulement, méthionine synthase et méthylmalonyl-CoA mutase, mais essentielles. Elle est absorbée dans l'iléon grâce au facteur intrinsèque, fabriqué par l'estomac. Carence : anémie mégaloblastique comme les folates, plus atteinte neurologique, dégénérescence de la moelle et des nerfs, par défaut de méthylation de la myéline, troubles de la sensibilité, ataxie, troubles cognitifs, parfois irréversibles si le traitement est tardif. Causes : régime végétalien strict sans supplémentation, maladie de Biermer, auto-immune, destruction des cellules pariétales gastriques, plus de facteur intrinsèque, chirurgie gastrique, maladie de l'iléon. Le dosage de l'homocystéine et de l'acide méthylmalonique aide au diagnostic.</p>
<p><b>Vitamine C, acide ascorbique :</b> Antioxydant, cofacteur de la synthèse du collagène, par hydroxylation de la proline et de la lysine, des catécholamines, de la carnitine. Carence, scorbut, dénutrition, alcoolisme : collagène défectueux, gencives qui saignent, plaies qui ne cicatrisent pas, hémorragies, anémie par défaut d'absorption du fer, car la vitamine C aide à absorber le fer végétal. Traitement : fruits et légumes frais, vitamine C.</p>

<h2>2. VITAMINES LIPOSOLUBLES - A, D, E, K</h2>
<p>Les vitamines liposolubles, A, D, E, K, se stockent dans le foie et les graisses, un excès peut être toxique, hypervitaminose, surtout A et D. Elles sont absorbées avec les graisses, une malabsorption des graisses, mucoviscidose, maladie coeliaque, donne des carences en ces vitamines.</p>
<p><b>Vitamine A, rétinol :</b> Vision, par le rétinal dans la rhodopsine de la rétine, différenciation des cellules épithéliales, peau, muqueuses, immunité, reproduction. Carence : cécité crépusculaire, puis xérophtalmie, oeil sec, ulcères cornéens, cécité, première cause de cécité évitable dans le monde chez l'enfant, infections fréquentes. Excès : tératogène, malformations du foetus, toxicité hépatique, il faut éviter les fortes doses pendant la grossesse, et les dérivés, isotrétinoïne, sous contraception stricte.</p>
<p><b>Vitamine D :</b> Hormone plus que vitamine. Elle est fabriquée dans la peau sous l'effet des UV à partir du cholestérol, puis activée dans le foie en 25-OH vitamine D, puis dans le rein en 1,25 vitamine D active, calcitriol, sous l'action de la parathormone quand le calcium baisse. Elle augmente l'absorption intestinale du calcium et du phosphore, elle favorise la minéralisation osseuse, elle module l'immunité. Carence : rachitisme chez l'enfant, os mous, déformations, retard de croissance, et ostéomalacie chez l'adulte, douleurs osseuses, fractures. Causes : manque de soleil, peau foncée, voile, vie en intérieur, insuffisance rénale qui empêche l'activation, malabsorption. Supplémentation systématique chez le nourrisson, et souvent chez l'adulte à risque, surtout en hiver.</p>
<p><b>Vitamine E, tocophérol :</b> Antioxydant liposoluble, protège les membranes et les lipoprotéines de la peroxydation lipidique. Carence rare, par malabsorption, ataxie, neuropathie, anémie hémolytique.</p>
<p><b>Vitamine K :</b> Coenzyme de la carboxylation des facteurs de coagulation II, VII, IX, X, et des protéines C et S anticoagulantes, et de l'ostéocalcine osseuse. Sans vitamine K, ces protéines ne se lient pas au calcium et ne fonctionnent pas. Carence : saignements, nouveau-né qui n'a pas encore de flore intestinale qui fabrique de la vitamine K, d'où l'injection systématique de vitamine K à la naissance pour prévenir la maladie hémorragique du nouveau-né. Les anticoagulants antivitamine K, warfarine, bloquent le recyclage de la vitamine K, et la vitamine K en injection est l'antidote en cas de surdosage. Les antibiotiques qui tuent la flore et une alimentation pauvre peuvent aussi diminuer la vitamine K.</p>

<h2>3. MINÉRAUX ET OLIGOÉLÉMENTS</h2>
<p><b>Calcium :</b> Le minéral le plus abondant, 99 pour cent dans l'os, 1 pour cent libre, régulé par la parathormone, la vitamine D et la calcitonine. Rôles : structure osseuse, contraction musculaire, coagulation, transmission nerveuse, signalisation intracellulaire. Hypocalcémie : tétanie, crampes, convulsions, par hypoparathyroïdie, carence en vitamine D, insuffisance rénale. Hypercalcémie : fatigue, constipation, calculs rénaux, troubles du rythme, par hyperparathyroïdie, cancer, excès de vitamine D.</p>
<p><b>Fer :</b> Hémoglobine, myoglobine, cytochromes. Absorption dans le duodénum, aidée par la vitamine C, freinée par le thé, le café, le calcium. Transport par la transferrine, stockage par la ferritine dans le foie et la moelle. Carence : anémie microcytaire, ferriprive, la plus fréquente dans le monde, fatigue, pâleur, chute de cheveux, ongles cassants, envie de manger de la terre, pica. Causes : pertes sanguines, règles, saignement digestif, apport insuffisant, malabsorption. Excès : hémochromatose génétique, surcharge en fer, foie, coeur, pancréas, diabète, ou transfusions répétées.</p>
<p><b>Zinc :</b> Cofacteur de plus de 300 enzymes, croissance, immunité, cicatrisation, goût. Carence : retard de croissance, infections, retard de cicatrisation, perte de goût, alopécie, lésions cutanées.</p>
<p><b>Iode :</b> Hormones thyroïdiennes, T3 et T4. Carence : goitre, hypothyroïdie, crétinisme, retard mental irréversible si carence pendant la grossesse et la petite enfance, d'où l'iodation du sel dans la plupart des pays. Excès : thyrotoxicose.</p>
<p><b>Sélénium :</b> Glutathion peroxydase, antioxydant, hormones thyroïdiennes. Carence : cardiomyopathie de Keshan, hypothyroïdie.</p>
<p><b>Magnésium :</b> Cofacteur de l'ATP, plus de 300 enzymes, contraction, excitabilité nerveuse. Carence : crampes, tremblements, troubles du rythme, par alcoolisme, diurétiques, diarrhées.</p>
<p><b>Phosphore, potassium, sodium, chlore :</b> Déjà vus en physiologie rénale et acido-basique, à relire dans ce contexte.</p>

<h2>4. RADICAUX LIBRES ET DÉFENSES ANTIOXYDANTES</h2>
<p>Un radical libre est une molécule avec un électron célibataire, très réactive, qui arrache un électron à une autre molécule, en chaîne. Les espèces réactives de l'oxygène, superoxyde, peroxyde d'hydrogène, radical hydroxyle, sont fabriquées en permanence par la chaîne respiratoire, les défenses immunitaires, les rayons UV, la pollution, le tabac.</p>
<p>Elles abîment les membranes par peroxydation lipidique, les protéines, et l'ADN, mutations, vieillissement, cancers, maladies cardiovasculaires, neurodégénératives. Le corps a 3 lignes de défense : les enzymes, superoxyde dismutase qui transforme le superoxyde en peroxyde, catalase et glutathion peroxydase qui le transforment en eau, avec le sélénium et le NADPH de la voie des pentoses. Les antioxydants alimentaires, vitamine C dans l'eau, vitamine E dans les graisses, bêta-carotène, polyphénols des fruits et légumes. Et les systèmes de réparation de l'ADN.</p>
<p>Les compléments antioxydants à forte dose ne sont pas recommandés en routine, ils peuvent même être nocifs, car les radicaux libres ont aussi des rôles utiles, défense contre les microbes, signalisation, et les essais ont montré une augmentation de certains cancers avec le bêta-carotène chez les fumeurs. L'alimentation variée, fruits, légumes, reste la meilleure source.</p>

<h2>5. BASES DE LA NUTRITION</h2>
<p><b>Énergie :</b> Glucides 4 kilocalories par gramme, protéines 4, lipides 9, alcool 7, mais sans nutriment. Le métabolisme de base, énergie pour maintenir les fonctions au repos, est environ 60 à 70 pour cent de la dépense totale, l'activité physique 20 à 30 pour cent, la thermogenèse alimentaire, digestion, environ 10 pour cent. L'indice de masse corporelle, IMC, poids en kilos divisé par taille en mètres au carré, permet de classer maigreur en dessous de 18,5, normal 18,5 à 25, surpoids 25 à 30, obésité au-dessus de 30.</p>
<p><b>Protéines :</b> Besoin environ 0,8 à 1 gramme par kilo par jour chez l'adulte, plus chez l'enfant, la femme enceinte, la personne âgée, le malade. Une carence protéique, kwashiorkor, oedèmes, cheveux roux, foie gras, retard de croissance, par manque de protéines malgré des calories, ou marasme, maigreur extrême par manque total de calories. En réanimation, la dénutrition augmente les infections et la mortalité, la renutrition doit être progressive pour éviter le syndrome de renutrition, chute du phosphate, du potassium, du magnésium, oedèmes, troubles cardiaques, quand l'insuline remonte brutalement.</p>
<p><b>Glucides :</b> Environ 45 à 55 pour cent des calories, privilégier les glucides complexes, céréales complètes, légumineuses, fruits, légumes, avec fibres, qui ralentissent l'absorption et nourrissent le microbiote. Les fibres, solubles et insolubles, régulent le transit, la glycémie, le cholestérol.</p>
<p><b>Lipides :</b> Environ 30 à 35 pour cent des calories, privilégier les mono et poly-insaturés, olive, colza, poissons gras, limiter les saturés et les trans, et le cholestérol alimentaire, surtout chez les patients à risque.</p>
<p><b>Microbiote :</b> 100 000 milliards de bactéries dans l'intestin, qui fermentent les fibres en acides gras à chaîne courte, butyrate, carburant des cellules coliques, qui fabriquent des vitamines K et B, qui éduquent l'immunité, qui modulent le métabolisme. Une dysbiose est associée à obésité, diabète, maladies inflammatoires, allergies.</p>
<p><b>Hydratation :</b> Environ 1,5 à 2 litres par jour, plus en chaleur, effort, fièvre, vomissements, diarrhée. L'eau est le premier besoin vital.</p>

<h2>6. EXAMENS</h2>
<p><b>Dosages :</b> Vitamine D 25-OH, B12, folates, ferritine, fer, transferrine, zinc, calcium, phosphate, magnésium. Attention, la ferritine monte dans l'inflammation, elle peut être normale malgré une carence en fer si on est inflammé.</p>
<p><b>Hémogramme, frottis :</b> Anémie microcytaire pour le fer, macrocytaire pour B12 et folates.</p>
<p><b>Homocystéine, acide méthylmalonique :</b> Pour B12 et folates.</p>
<p><b>Bilan osseux :</b> Densitométrie osseuse, DEXA, pour l'ostéoporose, liée à la carence en vitamine D, calcium, et aux hormones.</p>

<h2>7. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Une femme de 68 ans, végétarienne stricte depuis 20 ans sans supplémentation, consulte pour fatigue, pâleur, essoufflement à l'effort, et depuis quelques mois fourmillements dans les pieds, engourdissements, perte d'équilibre, troubles de la mémoire. Elle a aussi une langue lisse et douloureuse. Le bilan montre anémie macrocytaire, vitamine B12 très basse, homocystéine élevée.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic, et pourquoi la carence est-elle apparue si tard ?</p>
<p>Q2 : Explique l'anémie et les troubles neurologiques.</p>
<p>Q3 : Quel est le traitement et le suivi, et quelle autre carence faut-il rechercher ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Carence en vitamine B12 par régime végétalien strict sans supplémentation.</b> La B12 n'existe que dans les produits animaux, viande, poisson, oeufs, produits laitiers, et les aliments enrichis. Le foie stocke 2 à 5 ans de B12, d'où l'apparition tardive des symptômes après 20 ans de régime, quand les réserves sont épuisées. Il faut aussi éliminer une maladie de Biermer, auto-immune, associée, par dosage des anticorps anti-facteur intrinsèque.</p>
<p><b>R2 : La B12 est indispensable à la synthèse de l'ADN, par les folates.</b> Sans elle, les cellules de la moelle qui se divisent vite ne peuvent pas fabriquer leur ADN, elles grandissent sans se diviser, globules rouges géants, macrocytes, immatures, anémie mégaloblastique, fatigue, pâleur, essoufflement, langue lisse par atrophie des papilles, car la muqueuse digestive se renouvelle aussi très vite. La B12 est aussi indispensable à la méthylation de la myéline, la gaine des nerfs. Sans elle, la myéline se dégrade, surtout dans les cordons postérieurs et latéraux de la moelle, d'où les fourmillements, la perte de sensibilité profonde, l'ataxie, la perte d'équilibre, et l'atteinte cérébrale, troubles de la mémoire, démence réversible si on traite tôt. C'est ce qui distingue la carence en B12 de la carence en folates, qui donne la même anémie mais pas les troubles neurologiques, et pourquoi il ne faut jamais donner des folates seuls sans vérifier la B12, car on masque l'anémie mais on laisse progresser l'atteinte neurologique.</p>
<p><b>R3 : Traitement en urgence, vitamine B12 en injections intramusculaires, puis en comprimés à forte dose, ou en injections régulières si malabsorption, car l'absorption orale est faible sans facteur intrinsèque.</b> L'anémie s'améliore en quelques semaines, les troubles neurologiques en quelques mois, mais peuvent être irréversibles si le traitement est tardif, d'où l'importance du diagnostic précoce. Suivi : hémogramme, B12, homocystéine, examen neurologique. Éducation : supplémentation en B12 à vie pour un régime végétalien, aliments enrichis, surveillance régulière. Rechercher aussi une carence en vitamine D, très fréquente chez les personnes âgées et les régimes restrictifs, en fer, en calcium, en iode, en oméga 3, et en protéines, et proposer une consultation diététique pour équilibrer le régime sans viande, avec des légumineuses, des céréales, des oléagineux, des fruits et légumes.</p>

<h2>8. POINTS CLÉS À RETENIR</h2>
<p>✅ Vitamines B coenzymes, hydrosolubles, pas de stock sauf B12, carence rapide. B1 béribéri et Wernicke, B3 pellagre 3 D, B6 transaminations et neurotransmetteurs, B9 ADN et tube neural, B12 ADN et myéline, facteur intrinsèque gastrique.</p>
<p>✅ Vitamine C collagène, scorbut. Vitamine A vision et épithéliums, cécité crépusculaire. Vitamine D hormone, calcium, rachitisme et ostéomalacie. Vitamine E antioxydant membranaire. Vitamine K coagulation, antidote de la warfarine.</p>
<p>✅ Fer hémoglobine, carence anémie microcytaire, ferritine. Iode thyroïde, goitre et crétinisme. Zinc croissance et immunité. Calcium os, contraction, signalisation.</p>
<p>✅ Radicaux libres abîment membranes, protéines, ADN. Défenses : superoxyde dismutase, catalase, glutathion peroxydase, vitamines C et E alimentaires.</p>
<p>✅ Nutrition : glucides 4, protéines 4, lipides 9 kilocalories par gramme. Dénutrition kwashiorkor protéines, marasme calories, syndrome de renutrition à prévenir.</p>
<p>✅ B12 végétalien strict, anémie macrocytaire plus troubles neurologiques, jamais de folates seuls sans vérifier la B12.</p>

<h2>9. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> La vitamine qui a besoin du facteur intrinsèque gastrique est : A) B9 B) B12 C) C. Réponse : B</p>
<p><b>Q2 :</b> Le scorbut est dû à une carence en : A) Vitamine D B) Vitamine C C) Vitamine A. Réponse : B</p>
<p><b>Q3 :</b> La vitamine K est indispensable à : A) La vision B) La coagulation C) La glycolyse. Réponse : B</p>
<p><b>Q4 :</b> La carence en folates pendant la grossesse donne : A) Rachitisme B) Anomalie de fermeture du tube neural C) Goitre. Réponse : B</p>
<p><b>Q5 :</b> La vitamine D est activée dans : A) La peau puis le foie puis le rein B) Le muscle C) L'intestin seul. Réponse : A</p>
</div> 
 {/* ============ PHARMACOLOGIE MODULE 1 : PHARMACOCINETIQUE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>💊 PHARMACOLOGIE - MODULE 1 : PHARMACOCINETIQUE - ADME</h1>
<p style={{ textAlign: "center" }}>Module : Pharmacologie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Définir pharmacocinétique, pharmacodynamie, et ADME</p>
<p>2. Expliquer absorption, biodisponibilité, premier passage hépatique</p>
<p>3. Expliquer distribution, liaison aux protéines, volume de distribution</p>
<p>4. Expliquer métabolisme hépatique, cytochromes P450, et induction</p>
<p>5. Expliquer élimination rénale, demi-vie, clairance</p>
<p>6. Répondre à un cas clinique d'interaction médicamenteuse et de surdosage</p>

<h2>📖 INTRODUCTION</h2>
<p>Un médicament, c'est une molécule qui doit arriver au bon endroit, à la bonne concentration, au bon moment, et repartir sans s'accumuler. La pharmacocinétique, c'est ce que le corps fait au médicament : Absorption, Distribution, Métabolisme, Élimination, ADME. La pharmacodynamie, c'est ce que le médicament fait au corps : il se lie à une cible, récepteur, enzyme, canal, et produit un effet.</p>
<p>Comprendre ADME, c'est comprendre pourquoi un médicament se donne par voie orale ou en perfusion, pourquoi on le donne 1 fois ou 3 fois par jour, pourquoi la dose change chez la personne âgée ou l'insuffisant rénal, et pourquoi 2 médicaments se gênent.</p>

<h2>1. ABSORPTION</h2>
<p>L'absorption est le passage du médicament de son site d'administration vers le sang. Elle dépend de la voie, de la forme, et des propriétés du médicament, surtout sa liposolubilité et son ionisation.</p>
<p><b>Voie orale :</b> La plus utilisée, simple, mais lente et variable. Le médicament doit résister à l'acidité gastrique, traverser la muqueuse intestinale, passer par la veine porte vers le foie, où une partie est déjà métabolisée avant d'atteindre la circulation générale, c'est le premier passage hépatique. Résultat, la quantité qui arrive réellement dans le sang est plus faible que la dose avalée. La nourriture peut accélérer, ralentir ou diminuer l'absorption, certains médicaments se prennent à jeun, d'autres pendant le repas.</p>
<p><b>Voie sublinguale :</b> Sous la langue, absorption directe dans les veines de la langue, sans premier passage hépatique, effet très rapide, trinitrine pour l'angine de poitrine, buprénorphine.</p>
<p><b>Voie intraveineuse :</b> Directement dans le sang, biodisponibilité 100 pour cent, effet immédiat, mais risque d'infection, de réaction, et pas de retour en arrière si on s'est trompé de dose. Réservée aux urgences et à l'hôpital.</p>
<p><b>Voie intramusculaire et sous-cutanée :</b> Absorption plus lente, dépôt, insuline sous-cutanée, vaccins, certains antibiotiques. La perfusion sous-cutanée ou le débit sanguin local modifient l'absorption, le froid et le massage la ralentissent, la chaleur l'accélère.</p>
<p><b>Autres voies :</b> Rectale, suppositoires, utile chez l'enfant qui vomit, transdermique, patch, qui diffuse lentement à travers la peau, inhalée, aérosols pour l'asthme, effet local rapide et peu de passage systémique, topique, crèmes, collyres, qui doivent rester locaux.</p>
<p>La <b>biodisponibilité</b> est la fraction de la dose qui atteint la circulation générale sous forme inchangée, et la vitesse à laquelle elle y arrive. Elle est de 100 pour cent en intraveineux, et de 5 à 100 pour cent en oral selon le médicament. Deux médicaments avec le même principe actif peuvent avoir des biodisponibilités différentes selon la formulation, d'où l'importance des génériques bioéquivalents, même principe actif, même biodisponibilité.</p>

<h2>2. DISTRIBUTION</h2>
<p>Une fois dans le sang, le médicament se distribue dans les tissus. Il est d'abord dans le plasma, où il se lie en partie aux protéines plasmatiques, surtout l'albumine pour les médicaments acides, et l'alpha-1-glycoprotéine pour les basiques. Seule la fraction libre, non liée, peut sortir des vaisseaux, agir sur sa cible, et être éliminée. La fraction liée est une réserve inactive.</p>
<p>Si 2 médicaments se lient à la même protéine, l'un peut chasser l'autre, la fraction libre de l'autre monte brutalement, effet toxique. Exemple : un anti-inflammatoire qui chasse la warfarine de l'albumine, la warfarine libre augmente, risque d'hémorragie. En pratique, les interactions par déplacement sont moins importantes que les interactions métaboliques, car le corps s'adapte, mais elles comptent pour les médicaments très liés et à marge étroite.</p>
<p>Le <b>volume de distribution</b> est un volume théorique dans lequel le médicament se serait réparti pour donner la concentration mesurée dans le sang. Volume petit, le médicament reste dans le sang, volume grand, il se stocke dans les tissus, graisses, os, cerveau. Il permet de calculer la dose de charge, dose initiale pour atteindre vite la concentration cible.</p>
<p>Certaines barrières limitent la distribution. La <b>barrière hémato-encéphalique</b>, avec des jonctions serrées et des pompes d'efflux, protège le cerveau, seuls les médicaments liposolubles ou transportés la traversent. La barrière placentaire laisse passer la plupart des médicaments, d'où le risque tératogène pendant la grossesse. Le lait maternel contient aussi des médicaments, en petite quantité, d'où la prudence pendant l'allaitement.</p>
<p>La distribution change avec l'âge et l'état : le nouveau-né a plus d'eau et moins de protéines, la personne âgée a plus de graisses et moins d'eau, l'oedème, l'obésité, la dénutrition modifient les volumes.</p>

<h2>3. MÉTABOLISME - LE FOIE</h2>
<p>Le métabolisme transforme le médicament, le plus souvent dans le foie, en métabolites plus hydrosolubles, plus faciles à éliminer par le rein. Il rend en général le médicament inactif, mais parfois il l'active, c'est une prodrogue, ou il fabrique un métabolite toxique.</p>
<p>Exemples de prodrogues : la codéine, transformée par le foie en morphine, active, le clopidogrel, transformé en métabolite actif antiplaquettaire, l'énalapril, transformé en énalaprilate. Chez les métaboliseurs lents ou ultra-rapides, l'effet change : un métaboliseur ultra-rapide de la codéine fabrique trop de morphine, risque de dépression respiratoire, surtout chez l'enfant, un métaboliseur lent n'aura pas d'effet.</p>
<p>Les réactions de phase 1, oxydation, réduction, hydrolyse, sont faites surtout par les <b>cytochromes P450</b>, CYP, famille d'enzymes dans le réticulum endoplasmique hépatique. Les plus importants : CYP3A4, qui métabolise environ 50 pour cent des médicaments, CYP2D6, CYP2C9, CYP1A2, CYP2C19. Les réactions de phase 2, conjugaison, ajoutent un groupe, glucuronide, sulfate, glycine, qui rend le métabolite très hydrosoluble.</p>
<p>Les CYP sont la source principale des interactions médicamenteuses. Un <b>inducteur</b> augmente la quantité de CYP, le médicament est métabolisé plus vite, sa concentration baisse, il perd son effet. Exemples : la rifampicine, antituberculeux, le millepertuis, plante, l'alcool chronique, certains antiépileptiques, carbamazépine, phénytoïne. Un inducteur peut annuler l'effet d'une pilule contraceptive, d'un anticoagulant, d'un antirétroviral, d'un immunosuppresseur, conséquences graves.</p>
<p>Un <b>inhibiteur</b> bloque les CYP, le médicament est métabolisé plus lentement, sa concentration monte, risque de toxicité. Exemples : le jus de pamplemousse, qui inhibe le CYP3A4 intestinal, le kétoconazole, antifongique, la clarithromycine, antibiotique, le ritonavir, antirétroviral. Un patient qui boit du jus de pamplemousse avec une statine ou un inhibiteur calcique peut avoir 5 à 10 fois plus de médicament dans le sang.</p>
<p>Le métabolisme hépatique dépend de la génétique, polymorphisme des CYP, de l'âge, du sexe, de l'alimentation, de l'alcool, des maladies du foie, et des autres médicaments. C'est la pharmacogénétique, qui explique pourquoi la même dose ne donne pas le même effet chez 2 patients.</p>

<h2>4. ÉLIMINATION</h2>
<p>L'élimination, c'est la sortie définitive du médicament et de ses métabolites, surtout par le rein, et aussi par la bile, les selles, le poumon pour les gaz, la sueur, le lait.</p>
<p>Le rein filtre le médicament libre dans le glomérule, réabsorbe en partie les formes liposolubles dans le tubule, et sécrète activement certains médicaments dans le tubule proximal. Seules les formes hydrosolubles restent dans l'urine. L'acidité de l'urine modifie la réabsorption : un médicament acide est mieux éliminé si l'urine est alcaline, et inversement, principe utilisé dans certaines intoxications, alcalinisation des urines pour l'aspirine.</p>
<p>La <b>clairance</b> est le volume de plasma totalement débarrassé du médicament par unité de temps, en millilitres par minute. Elle reflète la capacité d'élimination du foie et du rein. La clairance de la créatinine estime la filtration glomérulaire, et guide l'adaptation des doses des médicaments éliminés par le rein.</p>
<p>La <b>demi-vie</b> est le temps nécessaire pour que la concentration plasmatique diminue de moitié. Elle détermine la fréquence des prises : demi-vie courte, plusieurs prises par jour, demi-vie longue, une prise par jour ou par semaine, et le temps pour atteindre l'état d'équilibre, environ 4 à 5 demi-vies, et pour éliminer le médicament après l'arrêt, aussi 4 à 5 demi-vies. En cas d'insuffisance rénale ou hépatique, la demi-vie s'allonge, le médicament s'accumule, il faut réduire la dose ou espacer les prises.</p>
<p>Le cycle entéro-hépatique : certains médicaments sont excrétés dans la bile, puis réabsorbés dans l'intestin, ils recirculent, leur demi-vie s'allonge, comme la morphine, les oestrogènes.</p>

<h2>5. PHARMACOCINÉTIQUE EN PRATIQUE</h2>
<p><b>Dose de charge :</b> Dose initiale plus forte pour atteindre vite la concentration efficace, utile quand la demi-vie est longue, digoxine, amiodarone. <b>Dose d'entretien :</b> Dose répétée pour maintenir la concentration, elle compense l'élimination.</p>
<p><b>Concentration à l'équilibre :</b> Après 4 à 5 demi-vies de prises régulières, la quantité qui entre égale la quantité qui sort, la concentration oscille entre un pic après la prise et une vallée avant la prise suivante. Si la marge thérapeutique est étroite, on surveille la concentration résiduelle, avant la prise, pour la digoxine, le lithium, les antiépileptiques, les antibiotiques aminoglycosides, les immunosuppresseurs.</p>
<p><b>Populations particulières :</b> Nouveau-né, foie et rein immatures, doses adaptées au poids et à l'âge, risque d'accumulation. Enfant, métabolisme plus rapide, doses par kilo souvent plus élevées. Personne âgée, moins d'eau, plus de graisses, moins de protéines, foie et rein moins efficaces, plus de médicaments, risque d'interactions et de chutes, toujours revoir l'ordonnance. Grossesse, augmentation du volume sanguin, induction des CYP, passage placentaire. Insuffisance rénale, réduire les doses des médicaments éliminés par le rein. Insuffisance hépatique, réduire les doses des médicaments métabolisés par le foie, et attention aux médicaments qui aggravent le foie.</p>

<h2>6. EXAMENS ET SURVEILLANCE</h2>
<p><b>Dosage plasmatique :</b> Pour les médicaments à marge étroite, digoxine, lithium, phénytoïne, vancomycine, ciclosporine, pour vérifier la concentration et adapter la dose.</p>
<p><b>Clairance de la créatinine, bilan hépatique :</b> Avant de prescrire, et en suivi.</p>
<p><b>Pharmacogénétique :</b> Test des CYP2D6, CYP2C19, pour certains médicaments, clopidogrel, codéine, antidépresseurs, en développement.</p>
<p><b>Revue d'ordonnance :</b> Liste complète des médicaments, y compris automédication, plantes, compléments, pour chercher les interactions.</p>

<h2>7. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Une femme de 72 ans, sous warfarine pour une fibrillation atriale, avec un INR stable à 2,5 depuis des mois, développe une infection urinaire. On lui prescrit de la clarithromycine, un antibiotique, et elle prend aussi du millepertuis pour son moral, sans en parler. Une semaine plus tard, elle a un saignement de nez qui ne s'arrête pas, des bleus partout, des urines rouges. Son INR est à 8.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quels sont les 2 mécanismes d'interaction qui ont fait monter l'INR ?</p>
<p>Q2 : Explique la pharmacocinétique de la warfarine et son suivi.</p>
<p>Q3 : Quelle est la conduite urgente et la prévention ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Deux interactions opposées en théorie, mais ici l'inhibition l'emporte.</b> La clarithromycine inhibe le CYP3A4 et le CYP1A2, qui métabolisent la warfarine, donc la warfarine est moins éliminée, sa concentration monte, son effet anticoagulant augmente, INR à 8, saignements. Le millepertuis est un inducteur des CYP, il aurait dû faire baisser la warfarine, mais il a été pris de façon irrégulière, et son effet inducteur est plus lent, il a aussi perturbé l'équilibre. En plus, l'infection elle-même, la fièvre, la baisse d'appétit, la diminution de la vitamine K alimentaire, augmentent l'effet de la warfarine. C'est un exemple typique d'interaction multiple chez la personne âgée polymédiquée.</p>
<p><b>R2 : La warfarine est un anticoagulant oral, à marge thérapeutique étroite, cible INR 2 à 3.</b> Elle est absorbée par voie orale, très liée à l'albumine, métabolisée par le foie par les CYP, surtout CYP2C9, éliminée après métabolisme. Elle bloque le recyclage de la vitamine K, donc la fabrication des facteurs de coagulation II, VII, IX, X. Son effet ne commence qu'après 2 à 3 jours, le temps que les facteurs déjà fabriqués disparaissent, et il persiste plusieurs jours après l'arrêt, car il faut refabriquer les facteurs. Elle est suivie par l'INR, International Normalized Ratio, qui mesure le temps de coagulation. Tout ce qui change sa concentration, son métabolisme, ou l'apport en vitamine K, change l'INR. Elle traverse le placenta, elle est tératogène, contre-indiquée pendant la grossesse, et elle passe dans le lait en petite quantité.</p>
<p><b>R3 : Urgence, arrêter la clarithromycine et le millepertuis, arrêter la warfarine temporairement, bilan, hémoglobine, INR, recherche d'hémorragie interne, surtout digestive et cérébrale, compression du saignement de nez, vitamine K en perfusion lente si saignement grave ou INR très élevé, et concentré de complexe prothrombique, PCC, qui apporte directement les facteurs de coagulation, si hémorragie menaçante.</b> Surveillance en milieu hospitalier, reprise de l'anticoagulation après stabilisation, avec un antibiotique qui n'interagit pas, par exemple fosfomycine pour une cystite simple selon l'antibiogramme, et sans millepertuis. Prévention : toujours demander les plantes, l'automédication, les compléments, vérifier les interactions avant toute nouvelle prescription, surtout chez la personne âgée, contrôler l'INR 2 à 3 jours après tout changement de traitement, éduquer le patient à signaler tout nouveau médicament, même en vente libre, et à maintenir un apport régulier en vitamine K, légumes verts, sans excès ni arrêt brutal.</p>

<h2>8. POINTS CLÉS À RETENIR</h2>
<p>✅ Pharmacocinétique ADME : ce que le corps fait au médicament. Pharmacodynamie : ce que le médicament fait au corps.</p>
<p>✅ Absorption orale, premier passage hépatique, biodisponibilité. Seule la fraction libre agit. Volume de distribution, dose de charge.</p>
<p>✅ Métabolisme hépatique par les CYP, phase 1 et 2. Prodrogues activées par le foie, codéine en morphine. Inducteurs baissent l'effet, rifampicine, millepertuis. Inhibiteurs montent la concentration, pamplemousse, kétoconazole, clarithromycine.</p>
<p>✅ Élimination rénale surtout, clairance, demi-vie, équilibre après 4 à 5 demi-vies, adaptation en insuffisance rénale et hépatique.</p>
<p>✅ Warfarine marge étroite, INR, interactions par les CYP et la vitamine K, vitamine K et PCC comme antidotes.</p>
<p>✅ Toujours revoir l'ordonnance, plantes, automédication, chez la personne âgée.</p>

<h2>9. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> La biodisponibilité en intraveineux est : A) 50 pour cent B) 100 pour cent C) 0 pour cent. Réponse : B</p>
<p><b>Q2 :</b> Un inducteur des CYP : A) Augmente la concentration du médicament B) Diminue la concentration du médicament C) Ne change rien. Réponse : B</p>
<p><b>Q3 :</b> La demi-vie est le temps pour : A) Absorber le médicament B) Diviser la concentration par 2 C) Atteindre l'effet maximal. Réponse : B</p>
<p><b>Q4 :</b> Le jus de pamplemousse est un : A) Inducteur B) Inhibiteur du CYP3A4 C) Substrat. Réponse : B</p>
<p><b>Q5 :</b> Seule la fraction du médicament qui agit est : A) Liée à l'albumine B) Libre C) Stockée dans les graisses. Réponse : B</p>
</div>
  {/* ============ PHARMACOLOGIE MODULE 2 : PHARMACODYNAMIE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🎯 PHARMACOLOGIE - MODULE 2 : PHARMACODYNAMIE ET RECEPTEURS</h1>
<p style={{ textAlign: "center" }}>Module : Pharmacologie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Définir agoniste, antagoniste, agoniste partiel, agoniste inverse</p>
<p>2. Décrire les 4 types de cibles des médicaments</p>
<p>3. Interpréter une courbe dose-réponse, CE50, Emax, efficacité et puissance</p>
<p>4. Expliquer la marge thérapeutique et l'index thérapeutique</p>
<p>5. Expliquer désensibilisation, tolérance, tachyphylaxie, dépendance</p>
<p>6. Répondre à un cas clinique de surdosage aux bêta-bloquants et aux opioïdes</p>

<h2>📖 INTRODUCTION</h2>
<p>La pharmacodynamie, c'est ce que le médicament fait au corps. La plupart des médicaments ne créent pas une fonction nouvelle, ils modifient une fonction qui existe déjà, en se liant à une cible, récepteur, enzyme, canal ionique, transporteur, ou en agissant par un mécanisme physico-chimique.</p>
<p>Comprendre agoniste et antagoniste, puissance et efficacité, c'est comprendre pourquoi 2 médicaments qui agissent sur le même récepteur n'ont pas le même effet, et pourquoi la dose fait le poison.</p>

<h2>1. LES CIBLES DES MÉDICAMENTS</h2>
<p><b>Les récepteurs :</b> La cible la plus fréquente. Un récepteur est une protéine, dans la membrane ou dans le noyau, qui lie un ligand, hormone, neurotransmetteur, et déclenche une réponse cellulaire. Le médicament qui se lie au récepteur imite ou bloque le ligand naturel.</p>
<p><b>Les enzymes :</b> Le médicament bloque l'enzyme, inhibiteur, comme l'aspirine qui bloque la cyclooxygénase, les statines qui bloquent la HMG-CoA réductase, les inhibiteurs de l'enzyme de conversion, IEC, qui bloquent la fabrication de l'angiotensine II, ou il imite un substrat, faux substrat.</p>
<p><b>Les canaux ioniques :</b> Le médicament bloque ou ouvre un canal, les inhibiteurs calciques qui bloquent les canaux calciques des vaisseaux et du coeur, les anesthésiques locaux qui bloquent les canaux sodiques des nerfs, les diurétiques qui bloquent des transporteurs.</p>
<p><b>Les transporteurs :</b> Le médicament bloque la recapture d'un neurotransmetteur, les antidépresseurs ISRS qui bloquent la recapture de la sérotonine, ou bloque un transporteur rénal, les diurétiques, ou un transporteur de glucose, les inhibiteurs du SGLT2.</p>
<p><b>Les mécanismes physico-chimiques :</b> Sans récepteur, les antiacides qui neutralisent l'acide gastrique, les laxatifs osmotiques qui retiennent l'eau, les chélateurs qui captent un métal, les antiseptiques qui dénaturent les protéines bactériennes.</p>

<h2>2. AGONISTE ET ANTAGONISTE</h2>
<p>Un <b>agoniste</b> se lie au récepteur et l'active, il imite le ligand naturel, il produit un effet. Exemple : le salbutamol, agoniste des récepteurs bêta-2, qui dilate les bronches dans l'asthme. La morphine, agoniste des récepteurs mu aux opioïdes, qui soulage la douleur.</p>
<p>Un <b>antagoniste</b> se lie au récepteur mais ne l'active pas, il bloque le récepteur et empêche le ligand naturel d'agir. Exemple : le propranolol, antagoniste des récepteurs bêta, qui ralentit le coeur. La naloxone, antagoniste des récepteurs aux opioïdes, qui réveille en minutes d'un surdosage à la morphine ou à l'héroïne.</p>
<p>Un antagoniste peut être <b>compétitif</b>, il se lie au même site que l'agoniste, on peut le déplacer en augmentant la dose d'agoniste, la courbe dose-réponse se déplace vers la droite, l'efficacité maximale reste la même. Ou <b>non compétitif</b>, il se lie ailleurs, ou de façon irréversible, il diminue l'efficacité maximale, augmenter l'agoniste ne suffit pas.</p>
<p>Un <b>agoniste partiel</b> se lie et active faiblement le récepteur, il a une efficacité moindre que l'agoniste complet. Seul, il produit un petit effet, mais en présence d'un agoniste complet, il le gêne et agit comme un antagoniste partiel. Exemple : la buprénorphine, agoniste partiel des récepteurs mu, utilisée dans la dépendance aux opioïdes, elle soulage le manque sans donner le même effet euphorisant, et elle bloque l'héroïne. La varénicline, agoniste partiel nicotinique, pour l'arrêt du tabac.</p>
<p>Un <b>agoniste inverse</b> se lie au récepteur et produit l'effet inverse de l'agoniste, car certains récepteurs ont une activité de base même sans ligand. Exemple : la rimonabant, ancien anti-obésité, agoniste inverse des récepteurs cannabinoïdes, retiré pour dépression.</p>
<p>La <b>sélectivité</b> est la capacité d'un médicament à agir sur une cible plutôt que sur une autre. Un médicament sélectif a moins d'effets secondaires. Le salbutamol est sélectif bêta-2, bronches, mais à forte dose, il agit aussi sur les bêta-1, coeur, tremblements, palpitations. Aucun médicament n'est totalement sélectif.</p>

<h2>3. COURBE DOSE-RÉPONSE</h2>
<p>Si on augmente la dose d'un médicament, l'effet augmente d'abord vite, puis de moins en moins, jusqu'à un plafond, l'<b>Emax</b>, efficacité maximale, quand tous les récepteurs sont occupés. La <b>CE50</b>, ou DE50, est la concentration ou la dose qui donne la moitié de l'effet maximal, elle reflète la puissance : plus la CE50 est basse, plus le médicament est puissant, il faut une petite dose pour avoir l'effet.</p>
<p>Puissance et efficacité sont différentes. Un médicament peut être très puissant, il agit à très faible dose, mais peu efficace, son plafond est bas, comme un agoniste partiel. Un autre peut être moins puissant, il faut une forte dose, mais très efficace, son plafond est haut. En clinique, c'est l'efficacité qui compte le plus, pas la puissance.</p>
<p>La courbe dose-réponse explique aussi les effets secondaires : à faible dose, effet thérapeutique, à forte dose, effets toxiques, car on active d'autres cibles, ou on sature les systèmes d'élimination. La <b>marge thérapeutique</b> est l'écart entre la dose efficace et la dose toxique. L'<b>index thérapeutique</b> est le rapport dose toxique 50 pour cent divisée par dose efficace 50 pour cent. Plus il est grand, plus le médicament est sûr. La warfarine, la digoxine, le lithium, l'insuline, les antiépileptiques ont un index thérapeutique étroit, il faut les surveiller.</p>
<p>La variabilité interindividuelle est énorme : âge, génétique, maladies, interactions, poids, sexe, font que la même dose ne donne pas le même effet chez 2 patients. C'est pour ça qu'on titre la dose, on commence bas et on augmente progressivement selon l'effet et la tolérance.</p>

<h2>4. RÉGULATION DES RÉCEPTEURS</h2>
<p>Le nombre et la sensibilité des récepteurs changent avec le temps et l'exposition.</p>
<p><b>Désensibilisation :</b> Après une stimulation prolongée, le récepteur devient moins sensible, il est phosphorylé, internalisé, puis dégradé, le médicament perd de son effet. Exemple : les agonistes bêta-2 en continu dans l'asthme, les nitrés dans l'angor.</p>
<p><b>Up-regulation et down-regulation :</b> Un antagoniste prolongé fait augmenter le nombre de récepteurs, up-regulation, car la cellule essaie de compenser le blocage. Un agoniste prolongé fait diminuer le nombre de récepteurs, down-regulation. C'est pour ça qu'il ne faut jamais arrêter brutalement un bêta-bloquant : les récepteurs bêta ont augmenté, l'adrénaline naturelle les stimule en excès, rebond, tachycardie, crise d'angor, infarctus. On diminue progressivement.</p>
<p><b>Tolérance :</b> Il faut une dose de plus en plus forte pour avoir le même effet, par désensibilisation, par induction des enzymes qui éliminent le médicament, tolérance métabolique, ou par adaptation du système nerveux, tolérance pharmacodynamique, comme pour les opioïdes, les benzodiazépines, l'alcool.</p>
<p><b>Tachyphylaxie :</b> Tolérance très rapide, en quelques doses, par épuisement du médiateur, comme l'éphédrine qui vide les réserves de noradrénaline.</p>
<p><b>Dépendance :</b> Besoin de continuer le médicament pour éviter un syndrome de sevrage, physique, tremblements, sueurs, anxiété, convulsions pour les benzodiazépines et l'alcool, et psychique, envie irrépressible, craving. L'addiction associe dépendance, perte de contrôle, et poursuite malgré les conséquences négatives.</p>

<h2>5. EFFETS INDÉSIRABLES - CLASSIFICATION</h2>
<p><b>Effets de type A, augmentés :</b> Prédictibles, liés à la dose et au mécanisme du médicament, les plus fréquents, 80 pour cent. Exemple : saignement sous anticoagulant, hypoglycémie sous insuline, hypotension sous antihypertenseur. On les réduit en diminuant la dose.</p>
<p><b>Effets de type B, bizarres :</b> Imprévisibles, non liés à la dose, souvent immunologiques, allergie, anaphylaxie, ou idiosyncrasiques, génétiques. Exemple : allergie à la pénicilline, urticaire, oedème de Quincke, choc anaphylactique. Ils imposent l'arrêt définitif du médicament.</p>
<p><b>Effets de type C, chroniques :</b> Après un traitement prolongé, ostéoporose sous corticoïdes, dyskinésies tardives sous neuroleptiques.</p>
<p><b>Effets de type D, différés :</b> Tératogénicité, malformations foetales, cancérogénicité, après des mois ou des années.</p>
<p><b>Effets de type E, sevrage :</b> À l'arrêt brutal, rebond d'hypertension après arrêt des bêta-bloquants, insomnie rebond après benzodiazépines.</p>
<p><b>Effets de type F, échec :</b> Le médicament ne marche pas, résistance bactérienne aux antibiotiques, résistance tumorale aux anticancéreux.</p>
<p>La <b>pharmacovigilance</b> est la surveillance des effets indésirables après la mise sur le marché, par la déclaration des médecins, pharmaciens et patients. Un médicament peut être retiré si un effet grave apparaît, même après des années.</p>

<h2>6. SYSTÈME NERVEUX AUTONOME - RAPPEL UTILE</h2>
<p>Beaucoup de médicaments agissent sur le système nerveux autonome, à revoir en physiologie.</p>
<p><b>Sympathique :</b> Noradrénaline et adrénaline, récepteurs alpha et bêta. Alpha-1, vasoconstriction, mydriase, contraction des sphincters. Bêta-1, coeur, tachycardie, force de contraction. Bêta-2, bronchodilatation, vasodilatation, tremblements. Alpha-2, frein présynaptique, baisse de la libération de noradrénaline.</p>
<p><b>Parasympathique :</b> Acétylcholine, récepteurs muscariniques M1 à M5, et nicotiniques à la jonction neuromusculaire et dans les ganglions. Muscariniques, bradycardie, bronchoconstriction, sécrétions, contraction digestive, myosis, miction.</p>
<p>Les médicaments sympathomimétiques imitent le sympathique, adrénaline, noradrénaline, salbutamol, éphédrine. Les sympatholytiques le bloquent, bêta-bloquants, alpha-bloquants. Les parasympathomimétiques imitent le parasympathique, pilocarpine, néostigmine. Les parasympatholytiques le bloquent, atropine, scopolamine.</p>
<p>Les effets anticholinergiques, atropiniques, sont fréquents : bouche sèche, constipation, rétention urinaire, vision floue, confusion, surtout chez la personne âgée, avec les antidépresseurs tricycliques, les antihistaminiques, les neuroleptiques, les antiparkinsoniens.</p>

<h2>7. EXAMENS ET SURVEILLANCE</h2>
<p><b>Dosage plasmatique :</b> Pour les médicaments à marge étroite, déjà vu.</p>
<p><b>Évaluation de l'effet :</b> Tension, glycémie, INR, fréquence cardiaque, échelle de douleur, selon le médicament.</p>
<p><b>Recherche d'effets indésirables :</b> Interrogatoire systématique, bilan biologique, ECG.</p>
<p><b>Test d'allergie :</b> Jamais de réintroduction si allergie grave, sauf en milieu spécialisé, désensibilisation.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un homme de 55 ans, sous propranolol pour une hypertension, avale par erreur toute sa boîte, 20 comprimés, dans un contexte dépressif. Il arrive aux urgences avec un pouls à 35, une tension à 70 sur 40, une respiration lente, il est confus, ses mains sont froides, sa glycémie est à 0,45. Sa femme dit qu'il a aussi pris de l'alcool.</p>
<p><b>Questions :</b></p>
<p>Q1 : Explique les signes par le blocage des récepteurs bêta.</p>
<p>Q2 : Quel est le traitement, et son principe pharmacodynamique ?</p>
<p>Q3 : Quelle est la conduite psychiatrique et la prévention ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Surdosage aux bêta-bloquants, antagonistes compétitifs des récepteurs bêta.</b> Blocage des bêta-1 cardiaques : bradycardie sévère à 35, baisse de la force de contraction, hypotension à 70 sur 40, choc cardiogénique, mains froides, confusion par hypoperfusion cérébrale. Blocage des bêta-2 : bronchospasme possible, surtout chez l'asthmatique, et blocage de la glycogénolyse et de la néoglucogenèse hépatique, hypoglycémie à 0,45, aggravée par l'alcool qui bloque aussi la néoglucogenèse. Le propranolol est liposoluble, il traverse la barrière hémato-encéphalique, d'où la confusion et les convulsions possibles. La bradycardie ne répond pas bien à l'atropine seule, car le problème n'est pas un excès de parasympathique, mais un blocage du sympathique.</p>
<p><b>R2 : Urgence, réanimation, monitorage, oxygène, perfusion, ECG continu.</b> Charbon activé si ingestion récente, moins d'une heure, et patient conscient ou protégé, pour diminuer l'absorption. Atropine en première intention pour la bradycardie, elle bloque le parasympathique et laisse le peu de sympathique restant agir. Glucagon en perfusion, c'est l'antidote spécifique : il agit sur un récepteur différent, qui augmente l'AMP cyclique dans le coeur, il contourne le récepteur bêta bloqué, il augmente la fréquence et la force cardiaque, et il mobilise le glycogène hépatique, il corrige aussi l'hypoglycémie. Glucose en perfusion pour l'hypoglycémie, avec surveillance, car l'hypoglycémie peut récidiver. Calcium, insuline à forte dose avec glucose, insuline-glucose, qui améliore le métabolisme cardiaque, et en dernier recours, stimulation cardiaque, assistance circulatoire, en centre spécialisé. Surveillance prolongée, car la demi-vie du propranolol est prolongée en surdosage.</p>
<p><b>R3 : Évaluation psychiatrique en urgence, après stabilisation, pour évaluer le risque suicidaire, hospitalisation si nécessaire, suivi psychiatrique et psychologique.</b> Prévention : ne pas laisser de grandes quantités de médicaments à risque à domicile, délivrance en petites quantités, boîte à pharmacie sécurisée, soutien de l'entourage, traitement de la dépression, éducation du patient et de la famille sur les signes d'alarme. Le propranolol, comme tous les bêta-bloquants, ne doit jamais être arrêté brutalement chez un patient traité au long cours, mais ici, en surdosage, on ne le reprend pas sans avis cardiologique.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Cibles : récepteurs, enzymes, canaux, transporteurs. Agoniste active, antagoniste bloque, agoniste partiel active faiblement, agoniste inverse fait l'inverse.</p>
<p>✅ Emax efficacité maximale, CE50 puissance, dose pour moitié de l'effet. Puissance différente de l'efficacité. Index thérapeutique, rapport dose toxique sur dose efficace, étroit pour warfarine, digoxine, lithium, insuline.</p>
<p>✅ Antagoniste compétitif déplace la courbe à droite, Emax inchangée. Non compétitif baisse Emax.</p>
<p>✅ Désensibilisation, tolérance, up-regulation après antagoniste prolongé, jamais d'arrêt brutal des bêta-bloquants.</p>
<p>✅ Effets indésirables type A prédictibles liés à la dose, type B imprévisibles allergiques, type C chroniques, type D différés, type E sevrage.</p>
<p>✅ Surdosage aux bêta-bloquants : bradycardie, hypotension, hypoglycémie, antidote glucagon qui contourne le récepteur bêta.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Un agoniste partiel : A) Bloque sans activer B) Active faiblement, plafond bas C) Détruit le récepteur. Réponse : B</p>
<p><b>Q2 :</b> Un antagoniste compétitif : A) Baisse Emax B) Déplace la courbe à droite, Emax inchangée C) Augmente la puissance. Réponse : B</p>
<p><b>Q3 :</b> L'antidote du surdosage aux opioïdes est : A) Glucagon B) Naloxone C) Atropine. Réponse : B</p>
<p><b>Q4 :</b> La CE50 reflète : A) L'efficacité B) La puissance C) La toxicité. Réponse : B</p>
<p><b>Q5 :</b> L'arrêt brutal d'un bêta-bloquant donne : A) Un rebond par up-regulation B) Rien C) Une bradycardie. Réponse : A</p>
</div>
  {/* ============ PHARMACOLOGIE MODULE 3 : ANTIBIOTIQUES ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🦠 PHARMACOLOGIE - MODULE 3 : LES ANTIBIOTIQUES</h1>
<p style={{ textAlign: "center" }}>Module : Pharmacologie | Niveau : 1ère Année | Durée : 60 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Différencier bactéricide, bactériostatique, spectre, CMI</p>
<p>2. Classer les antibiotiques par mécanisme : paroi, protéines, ADN, métabolisme</p>
<p>3. Citer les principales familles, leurs indications et leurs toxicités</p>
<p>4. Expliquer les mécanismes de résistance bactérienne</p>
<p>5. Expliquer les règles du bon usage et la prévention de la résistance</p>
<p>6. Répondre à un cas clinique d'allergie à la pénicilline et de diarrhée à Clostridioides</p>

<h2>📖 INTRODUCTION</h2>
<p>Les antibiotiques ont transformé la médecine, une pneumonie ou une infection urinaire qui tuait il y a 100 ans se traite en quelques jours. Mais les bactéries s'adaptent, elles deviennent résistantes, et certaines infections ne répondent plus à aucun antibiotique. La résistance aux antibiotiques est l'une des plus grandes menaces pour la santé mondiale, avec environ 1,3 million de morts par an attribuables à la résistance.</p>
<p>Le bon usage, c'est prescrire le bon antibiotique, à la bonne dose, pour la bonne durée, seulement quand il faut, et jamais pour un virus. Un rhume, une grippe, une angine virale, une bronchite virale, ne guérissent pas avec un antibiotique, mais la résistance, oui.</p>

<h2>1. DÉFINITIONS</h2>
<p>Un antibiotique est une molécule, naturelle ou synthétique, qui tue les bactéries, bactéricide, ou qui empêche leur croissance, bactériostatique, en laissant le système immunitaire les éliminer. La distinction est utile en cas d'immunodépression ou d'infection grave, endocardite, méningite, où on préfère un bactéricide.</p>
<p>Le <b>spectre</b> est l'ensemble des bactéries sensibles à un antibiotique. Spectre étroit, il ne tue que quelques espèces, il préserve le microbiote. Spectre large, il tue beaucoup d'espèces, utile en urgence quand on ne connaît pas encore le germe, mais il sélectionne plus de résistances et détruit le microbiote.</p>
<p>La <b>CMI</b>, concentration minimale inhibitrice, est la plus petite concentration qui empêche la croissance visible de la bactérie en laboratoire. La bactérie est sensible, intermédiaire ou résistante selon des seuils, breakpoints, qui tiennent compte de la concentration atteignable dans le corps. L'antibiogramme teste plusieurs antibiotiques et guide le traitement.</p>
<p>La <b>toxicité sélective</b> est le principe de base : l'antibiotique doit toucher une cible bactérienne qui n'existe pas chez l'homme, ou qui est très différente, paroi bactérienne, ribosome 70S, enzymes de réplication, pour tuer la bactérie sans tuer nos cellules. C'est pour ça que les antibiotiques ne tuent pas les virus, qui n'ont pas ces cibles.</p>

<h2>2. ANTIBIOTIQUES DE LA PAROI - BÊTA-LACTAMINES</h2>
<p>Les bêta-lactamines ont un anneau bêta-lactame, elles bloquent les PLP, protéines liant la pénicilline, enzymes qui fabriquent la paroi bactérienne, peptidoglycane. Sans paroi, la bactérie éclate par pression osmotique, effet bactéricide. Nous n'avons pas de paroi, donc toxicité sélective excellente.</p>
<p><b>Pénicillines :</b> Pénicilline G en perfusion, pénicilline V orale, pour streptocoques, syphilis. Amoxicilline, spectre élargi, première intention pour angine bactérienne, otite, sinusite, pneumonie, infection urinaire, endocardite. Amoxicilline plus acide clavulanique, Augmentin, l'acide clavulanique bloque les bêta-lactamases, enzymes bactériennes qui détruisent les pénicillines. Oxacilline, cloxacilline, résistantes aux bêta-lactamases, pour staphylocoques sensibles. Pipéracilline plus tazobactam, très large, en réanimation.</p>
<p><b>Céphalosporines :</b> En générations, 1ère génération, céfalexine, pour peau et urines. 2ème, céfuroxime. 3ème, ceftriaxone en injection, cefixime orale, pour pneumonie, méningite, pyélonéphrite, gonococcie. 4ème et 5ème, en milieu hospitalier, pour bactéries multirésistantes. Allergie croisée partielle avec les pénicillines, mais faible pour les céphalosporines de 3ème génération, à discuter selon le type d'allergie.</p>
<p><b>Carbapénèmes :</b> Imipénème, méropénème, les plus larges, réservés aux infections graves à bactéries multirésistantes, en milieu hospitalier, à préserver.</p>
<p>Toxicités des bêta-lactamines : allergie, la plus fréquente, urticaire, oedème, anaphylaxie, surtout pénicillines, diarrhée, candidose, par destruction du microbiote, convulsions à très forte dose, surtout si insuffisance rénale. La plupart des allergies déclarées à la pénicilline ne sont pas de vraies allergies, nausées, diarrhée, éruption virale, et elles privent le patient du meilleur antibiotique, il faut interroger précisément.</p>

<h2>3. ANTIBIOTIQUES DES PROTÉINES - RIBOSOME</h2>
<p>Les bactéries ont des ribosomes 70S, nous des 80S, d'où la sélectivité.</p>
<p><b>Aminosides :</b> Gentamicine, amikacine, tobramycine, en injection, bactéricides, pour infections graves, pyélonéphrite, endocardite, en association. Ils entrent dans la bactérie grâce à l'oxygène, donc inefficaces en anaérobie. Toxicités : néphrotoxicité et ototoxicité, surdité et vertiges, irréversibles, d'où le dosage, la surveillance de la fonction rénale et de l'audition, et la dose unique journalière, qui est plus efficace et moins toxique.</p>
<p><b>Macrolides :</b> Érythromycine, clarithromycine, azithromycine, bactériostatiques, pour pneumonies atypiques, mycoplasme, chlamydia, légionelle, coqueluche, infections ORL et génitales, alternative en cas d'allergie aux pénicillines. Toxicités : troubles digestifs, nausées, douleurs, allongement du QT sur l'ECG, risque de torsades de pointes, surtout avec d'autres médicaments qui allongent le QT, et inhibition du CYP3A4, interactions, déjà vu avec la warfarine.</p>
<p><b>Tétracyclines :</b> Doxycycline, pour acné, infections génitales à chlamydia, maladie de Lyme, paludisme en prophylaxie, rickettsioses. Toxicités : coloration des dents et des os en croissance, contre-indiquées chez l'enfant de moins de 8 ans et la femme enceinte, photosensibilisation, troubles digestifs, ne pas prendre avec du lait, du calcium, du fer, qui bloquent l'absorption.</p>
<p><b>Autres :</b> Chloramphénicol, très efficace mais anémie aplasique rare et mortelle, réservé. Lincomycine, clindamycine, pour anaérobies et staphylocoques, risque de diarrhée à Clostridioides difficile. Oxazolidinones, linézolide, pour staphylocoques résistants, en milieu hospitalier.</p>

<h2>4. ANTIBIOTIQUES DE L'ADN ET DU MÉTABOLISME</h2>
<p><b>Fluoroquinolones :</b> Ciprofloxacine, lévofloxacine, moxifloxacine, bactéricides, qui bloquent les ADN gyrases et topoisomérases bactériennes, pour infections urinaires, prostatites, pneumonies, infections digestives, tuberculose. Toxicités : tendinites, rupture du tendon d'Achille, surtout chez la personne âgée et sous corticoïdes, troubles du QT, troubles neuropsychiques, confusion, convulsions, photosensibilisation, contre-indiquées chez l'enfant et la femme enceinte sauf exception, car atteinte du cartilage de croissance chez l'animal. À réserver, car la résistance augmente vite.</p>
<p><b>Sulfamides et triméthoprime :</b> Cotrimoxazole, sulfaméthoxazole plus triméthoprime, qui bloque en 2 points la synthèse des folates bactériens, nous fabriquons nos folates à partir de l'alimentation, donc sélectivité. Pour infections urinaires, toxoplasmose, pneumocystose chez l'immunodéprimé. Toxicités : allergie, éruptions, syndrome de Stevens-Johnson rare et grave, anémie, leucopénie, hyperkaliémie, interaction avec la warfarine et le méthotrexate.</p>
<p><b>Métronidazole :</b> Pour anaérobies, parasites, amibiase, giardiase, trichomonase, infections dentaires, colites à Clostridioides. Toxicité : goût métallique, nausées, neuropathie en traitement prolongé, effet antabuse avec l'alcool, nausées, rougeur, palpitations, il faut éviter l'alcool pendant et 48 heures après.</p>
<p><b>Glycopeptides :</b> Vancomycine, en perfusion, pour staphylocoques résistants à la méticilline, SARM, entérocoques résistants, et par voie orale pour la colite à Clostridioides, car elle n'est pas absorbée, elle reste dans l'intestin. Toxicité : syndrome de l'homme rouge, rougeur, démangeaisons, par perfusion trop rapide, néphrotoxicité, ototoxicité, surveillance des concentrations.</p>
<p><b>Antituberculeux :</b> Quadrithérapie de 6 mois, rifampicine, isoniazide, pyrazinamide, éthambutol, pour éviter la résistance. Rifampicine, inducteur puissant des CYP, urines orange, isoniazide, neuropathie par carence en B6, hépatotoxicité, éthambutol, névrite optique, troubles de la vision des couleurs, pyrazinamide, hépatotoxicité, hyperuricémie, goutte. L'observance est critique, un traitement incomplet sélectionne des tuberculoses multirésistantes.</p>

<h2>5. RÉSISTANCE BACTÉRIENNE</h2>
<p>Les bactéries résistent par 4 mécanismes : production d'enzymes qui détruisent l'antibiotique, bêta-lactamases, y compris BLSE, bêta-lactamases à spectre étendu, et carbapénèmases, qui détruisent presque tout. Modification de la cible, PLP modifiées pour le SARM, ribosomes méthylés pour les macrolides. Diminution de la perméabilité, porines fermées, et pompes d'efflux qui rejettent l'antibiotique. Voie métabolique alternative, qui contourne l'antibiotique.</p>
<p>La résistance se transmet par mutation, et surtout par transfert horizontal, plasmides, qui passent d'une bactérie à l'autre, même d'espèce différente, en quelques heures, dans l'intestin, dans l'hôpital, dans l'environnement. Chaque prise d'antibiotique sélectionne les bactéries résistantes, qui survivent et se multiplient, c'est la pression de sélection.</p>
<p>Les bactéries les plus dangereuses : SARM, staphylocoque doré résistant à la méticilline, entérobactéries productrices de BLSE et de carbapénèmases, Pseudomonas et Acinetobacter multirésistants, tuberculose multirésistante, gonocoque résistant. Certaines infections ne répondent plus à aucun antibiotique disponible.</p>

<h2>6. BON USAGE - RÈGLES D'OR</h2>
<p>1. Prescrire un antibiotique seulement si infection bactérienne probable ou prouvée, pas pour un virus. 2. Prélever avant de traiter si possible, hémocultures, ECBU, prélèvement de plaie, pour adapter ensuite. 3. Choisir le spectre le plus étroit possible, selon les recommandations, le site, le germe probable, les allergies, la fonction rénale et hépatique, la grossesse. 4. Bonne dose, bonne durée, ni trop court, rechute, ni trop long, résistance et effets secondaires. 5. Réévaluer à 48 à 72 heures, avec l'antibiogramme, désescalader vers un spectre étroit, arrêter si pas d'infection. 6. Prévention : hygiène des mains, isolement des patients porteurs de bactéries multirésistantes, vaccination, grippe, pneumocoque, pour éviter les infections et les antibiotiques. 7. Ne jamais utiliser un antibiotique restant, ne jamais le donner à un autre, ne jamais arrêter avant la fin sans avis médical, sauf effet indésirable.</p>
<p>La durée des traitements a beaucoup raccourci : cystite simple 3 à 5 jours, pneumonie 5 à 7 jours, la plupart des infections ne nécessitent plus 10 à 14 jours systématiquement.</p>

<h2>7. EXAMENS</h2>
<p><b>Antibiogramme :</b> CMI, sensibilité, résistance, pour adapter.</p>
<p><b>Hémocultures, ECBU, prélèvements :</b> Avant l'antibiotique, si possible sans retarder le traitement en cas de sepsis.</p>
<p><b>CRP, procalcitonine :</b> Marqueurs d'infection bactérienne, pour aider à décider et à arrêter.</p>
<p><b>Bilan rénal, hépatique, ECG, audition :</b> Selon l'antibiotique.</p>
<p><b>Test de grossesse :</b> Avant certains antibiotiques tératogènes, tétracyclines, fluoroquinolones.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Une femme de 65 ans, hospitalisée pour une pneumonie, traitée par amoxicilline plus acide clavulanique puis par clindamycine, développe au 8ème jour une diarrhée aqueuse profuse, 10 selles par jour, avec fièvre, douleurs abdominales, et du sang dans les selles. Le bilan montre des globules blancs élevés, une CRP élevée, une créatinine qui monte par déshydratation.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic le plus probable, et son mécanisme ?</p>
<p>Q2 : Quel est le traitement, et ce qu'il ne faut pas faire ?</p>
<p>Q3 : Quelle est la prévention, en hôpital et en ville ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Colite pseudomembraneuse à Clostridioides difficile, infection à Clostridioides difficile, ICD.</b> L'antibiotique a détruit le microbiote intestinal normal, qui protégeait contre Clostridioides. Les spores de Clostridioides, résistantes, germent, la bactérie se multiplie, elle produit 2 toxines, A et B, qui détruisent les cellules coliques, inflammation, pseudomembranes jaunâtres sur la muqueuse, diarrhée, douleurs, fièvre, leucocytose. Les antibiotiques les plus à risque sont les clindamycine, les céphalosporines, les fluoroquinolones, et l'amoxicilline plus acide clavulanique. Le diagnostic est confirmé par la recherche des toxines ou du gène dans les selles, et parfois par la coloscopie qui montre les pseudomembranes.</p>
<p><b>R2 : Arrêter l'antibiotique en cause si possible, isoler la patiente, précautions contact, gants, blouse, hygiène des mains au savon, car les spores ne sont pas tuées par le gel hydroalcoolique.</b> Traitement : fidaxomicine ou vancomycine par voie orale, qui reste dans l'intestin, ou métronidazole dans les formes légères si les autres ne sont pas disponibles. Ne jamais donner un antidiarrhéique qui bloque le transit, lopéramide, qui retient les toxines et aggrave le mégacôlon toxique. Réhydratation, correction des électrolytes, surveillance de la distension abdominale, du côlon, de la fièvre, des globules blancs. Dans les formes graves, récidivantes, transplantation de microbiote fécal, qui restaure le microbiote et guérit plus de 80 pour cent des récidives. Chirurgie en cas de mégacôlon toxique, perforation, péritonite.</p>
<p><b>R3 : En hôpital : hygiène des mains au savon, isolement, nettoyage des surfaces avec un produit sporicide, eau de Javel, car les spores survivent des mois.</b> En ville et à l'hôpital : ne prescrire des antibiotiques que si nécessaire, spectre étroit, durée courte, éviter la clindamycine et les céphalosporines quand on peut faire autrement, informer le patient de consulter si diarrhée pendant ou après un antibiotique, même 2 mois après, car les spores peuvent germer tard. Ne jamais s'automédiquer avec un antibiotique restant.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Bactéricide tue, bactériostatique bloque la croissance. Toxicité sélective par cible bactérienne absente chez l'homme.</p>
<p>✅ Bêta-lactamines paroi, bactéricides, allergie fréquente. Aminosides néphro et ototoxiques. Macrolides QT et CYP3A4. Tétracyclines dents, contre-indiquées enfant et grossesse. Fluoroquinolones tendons et QT. Sulfamides folates. Vancomycine SARM et Clostridioides orale.</p>
<p>✅ Résistance : bêta-lactamases, cible modifiée, imperméabilité, pompes d'efflux, plasmides, transfert horizontal. Chaque antibiotique sélectionne les résistants.</p>
<p>✅ Bon usage : seulement si bactérie, prélèvement avant, spectre étroit, bonne dose et durée courte, réévaluation à 48 à 72 heures, désescalade.</p>
<p>✅ Clostridioides après antibiotique, diarrhée, toxines, pseudomembranes, vancomycine ou fidaxomicine orale, jamais de lopéramide, hygiène des mains au savon.</p>
<p>✅ Les antibiotiques ne traitent pas les virus, rhume, grippe, angine virale.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Les bêta-lactamines agissent sur : A) Le ribosome B) La paroi, les PLP C) L'ADN. Réponse : B</p>
<p><b>Q2 :</b> L'antibiotique le plus néphro et ototoxique est : A) Amoxicilline B) Gentamicine C) Azithromycine. Réponse : B</p>
<p><b>Q3 :</b> La résistance par plasmide se transmet : A) Seulement à la descendance B) Horizontalement entre bactéries C) Jamais. Réponse : B</p>
<p><b>Q4 :</b> Dans la colite à Clostridioides, on ne donne pas : A) Vancomycine orale B) Lopéramide C) Fidaxomicine. Réponse : B</p>
<p><b>Q5 :</b> Les tétracyclines sont contre-indiquées chez : A) L'adulte B) L'enfant de moins de 8 ans et la femme enceinte C) La personne âgée. Réponse : B</p>
</div>
 {/* ============ PHARMACOLOGIE MODULE 4 : CARDIOVASCULAIRE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>❤️ PHARMACOLOGIE - MODULE 4 : ANTIHYPERTENSEURS ET ANTITHROMBOTIQUES</h1>
<p style={{ textAlign: "center" }}>Module : Pharmacologie | Niveau : 1ère Année | Durée : 60 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Classer les antihypertenseurs par mécanisme et citer leurs effets secondaires</p>
<p>2. Expliquer le système rénine-angiotensine-aldostérone et ses bloqueurs</p>
<p>3. Différencier antiplaquettaires, anticoagulants, fibrinolytiques</p>
<p>4. Expliquer la surveillance de la warfarine, des héparines et des AOD</p>
<p>5. Citer les antidotes des anticoagulants</p>
<p>6. Répondre à un cas clinique d'infarctus et de fibrillation atriale</p>

<h2>📖 INTRODUCTION</h2>
<p>L'hypertension, les thromboses et l'athérosclérose sont les premières causes de décès. Les médicaments cardiovasculaires sont parmi les plus prescrits au monde, et aussi parmi les plus dangereux si on se trompe de dose, car ils jouent sur la tension, la coagulation, le rythme cardiaque.</p>
<p>Ce module te donne les 5 familles d'antihypertenseurs et les 3 familles d'antithrombotiques, avec leurs antidotes, ce qui suffit pour la plupart des questions d'examen et des situations d'urgence.</p>

<h2>1. RAPPEL - SYSTÈME RÉNINE-ANGIOTENSINE-ALDOSTÉRONE</h2>
<p>Quand la tension baisse ou que le sodium baisse, le rein libère de la rénine, qui transforme l'angiotensinogène, fabriqué par le foie, en angiotensine I. L'enzyme de conversion, ECA, surtout dans le poumon, transforme l'angiotensine I en angiotensine II, très puissante : elle vasoconstricte, elle stimule la sécrétion d'aldostérone par la surrénale, qui réabsorbe du sodium et de l'eau dans le rein, elle stimule la soif et la sécrétion d'ADH, elle favorise le remodelage cardiaque et vasculaire.</p>
<p>Les médicaments qui bloquent ce système baissent la tension, protègent le coeur et le rein, surtout chez le diabétique, et sont la base du traitement de l'insuffisance cardiaque.</p>

<h2>2. LES 5 FAMILLES D'ANTIHYPERTENSEURS</h2>
<p><b>1. Inhibiteurs de l'enzyme de conversion, IEC :</b> Énalapril, lisinopril, ramipril, périndopril. Ils bloquent la fabrication d'angiotensine II, et augmentent aussi la bradykinine, vasodilatatrice. Indications : hypertension, insuffisance cardiaque, après infarctus, néphropathie diabétique. Effets secondaires : toux sèche, par accumulation de bradykinine, oedème de Quincke, angio-oedème, rare mais grave, surtout chez les patients d'origine africaine, hyperkaliémie, baisse de la fonction rénale, surtout si sténose des artères rénales ou déshydratation. Contre-indiqués pendant la grossesse, tératogènes, et en cas d'angio-oedème antérieur. Ne jamais associer 2 bloqueurs du système rénine-angiotensine, IEC plus ARA2 plus aliskiren, risque d'hyperkaliémie et d'insuffisance rénale sans bénéfice.</p>
<p><b>2. Antagonistes des récepteurs de l'angiotensine II, ARA2, sartans :</b> Losartan, valsartan, irbésartan, candésartan. Ils bloquent le récepteur AT1 de l'angiotensine II, sans augmenter la bradykinine, donc moins de toux et moins d'angio-oedème que les IEC, mais mêmes précautions pour le potassium, le rein, et la grossesse. Souvent choisis si toux sous IEC.</p>
<p><b>3. Inhibiteurs calciques :</b> Amlodipine, nifédipine, diltiazem, vérapamil. Ils bloquent les canaux calciques des muscles lisses vasculaires, vasodilatation, et pour le diltiazem et le vérapamil, du coeur, ralentissement et baisse de la force. Indications : hypertension, angor, troubles du rythme pour diltiazem et vérapamil. Effets secondaires : oedèmes des chevilles, flush, maux de tête, pour les dihydropyridines, amlodipine, constipation et bradycardie pour le vérapamil. Ne jamais associer vérapamil et bêta-bloquant, risque de bloc cardiaque complet.</p>
<p><b>4. Diurétiques :</b> Thiazidiques, hydrochlorothiazide, indapamide, pour l'hypertension, ils font perdre du sodium et de l'eau, baissent le volume sanguin. Effets : hypokaliémie, hyponatrémie, hypercalcémie, hyperglycémie, hyperuricémie, goutte, impuissance. Diurétiques de l'anse, furosémide, pour l'insuffisance cardiaque et l'oedème pulmonaire, effet rapide et puissant, hypokaliémie, déshydratation, surdité à forte dose. Diurétiques épargneurs de potassium, spironolactone, amiloride, qui bloquent l'aldostérone, hyperkaliémie, gynécomastie pour la spironolactone.</p>
<p><b>5. Bêta-bloquants :</b> Aténolol, bisoprolol, métoprolol, propranolol, carvédilol. Ils bloquent les récepteurs bêta-1 cardiaques, ralentissent le coeur, baissent la force, baissent la rénine. Indications : hypertension, angor, après infarctus, insuffisance cardiaque, troubles du rythme, hyperthyroïdie, tremblement essentiel, migraine en prévention, glaucome en collyre, timolol. Effets : bradycardie, fatigue, bronchospasme chez l'asthmatique, masquage des signes d'hypoglycémie, dépression, impuissance, phénomène de Raynaud. Contre-indiqués dans l'asthme, le bloc auriculo-ventriculaire, la bradycardie sévère. Jamais d'arrêt brutal, rebond, déjà vu.</p>
<p>En pratique, la plupart des hypertendus ont besoin de 2 ou 3 médicaments, en association, par exemple IEC plus inhibiteur calcique plus diurétique, pour atteindre la cible, en général en dessous de 140 sur 90, et en dessous de 130 sur 80 chez le diabétique et l'insuffisant rénal, selon les recommandations et l'âge.</p>

<h2>3. ANTIPLAQUETTAIRES</h2>
<p>Les plaquettes s'agrègent pour former le caillot blanc, surtout dans les artères, infarctus, AVC ischémique, stents. Les antiplaquettaires empêchent cette agrégation.</p>
<p><b>Aspirine :</b> À faible dose, 75 à 100 milligrammes, elle bloque de façon irréversible la cyclooxygénase 1 des plaquettes, qui n'ont pas de noyau pour refabriquer l'enzyme, donc plus de thromboxane A2, vasoconstricteur et agrégant, pendant toute la vie de la plaquette, 7 à 10 jours. Indication : prévention secondaire après infarctus, AVC, angor, stent. Effets : saignements, surtout digestifs, ulcère, allergie, asthme, syndrome de Reye chez l'enfant avec une infection virale, contre-indication absolue. Ne jamais arrêter l'aspirine avant une chirurgie sans avis, risque de thrombose du stent.</p>
<p><b>Inhibiteurs du récepteur P2Y12 :</b> Clopidogrel, prasugrel, ticagrélor. Ils bloquent l'activation des plaquettes par l'ADP. Le clopidogrel est une prodrogue, activée par le CYP2C19, les métaboliseurs lents y répondent mal. Le ticagrélor agit plus vite, il est réversible, il donne plus de dyspnée et de bradycardie. En double antiagrégation, aspirine plus P2Y12, après un infarctus ou un stent, pendant 6 à 12 mois, puis aspirine seule, pour éviter la thrombose du stent, au prix d'un risque hémorragique plus élevé.</p>
<p><b>Autres :</b> Inhibiteurs des GP IIb IIIa, en perfusion en cardiologie interventionnelle, dipyridamole, en association, surtout pour l'AVC.</p>

<h2>4. ANTICOAGULANTS</h2>
<p>Les anticoagulants empêchent la formation de fibrine, le caillot rouge, surtout dans les veines, thrombose veineuse, embolie pulmonaire, et dans le coeur, fibrillation atriale, prothèses valvulaires.</p>
<p><b>Héparines :</b> Héparine non fractionnée, HNF, en perfusion, et héparines de bas poids moléculaire, HBPM, énoxaparine, en injection sous-cutanée, 1 à 2 fois par jour. Elles activent l'antithrombine, qui bloque la thrombine et le facteur Xa. Indications : thrombose veineuse, embolie pulmonaire, syndrome coronarien aigu, prévention post-opératoire, grossesse, car elles ne traversent pas le placenta, contrairement à la warfarine. Surveillance : numération plaquettaire, pour la thrombopénie induite par l'héparine, TIH, réaction immunologique grave, qui paradoxalement donne des thromboses. Antidote : sulfate de protamine, qui neutralise l'héparine, en perfusion lente, risque d'allergie et d'hypotension.</p>
<p><b>Antivitamine K, AVK :</b> Warfarine, acénocoumarol, fluindione. Ils bloquent le recyclage de la vitamine K, donc la fabrication des facteurs II, VII, IX, X, et des protéines C et S. Début d'action lent, 2 à 3 jours, durée longue, surveillance par l'INR, cible 2 à 3 pour la plupart, 2,5 à 3,5 pour les valves mécaniques. Interactions très nombreuses, déjà vues, alimentation en vitamine K régulière, antibiotiques, plantes. Antidotes : vitamine K, lente, et concentré de complexe prothrombique, PCC, rapide, pour les hémorragies graves. Contre-indiqués pendant la grossesse, tératogènes, surtout au 1er trimestre.</p>
<p><b>Anticoagulants oraux directs, AOD :</b> Apixaban, rivaroxaban, dabigatran, édoxaban. Ils bloquent directement le facteur Xa, apixaban, rivaroxaban, édoxaban, ou la thrombine, dabigatran. Avantages : début rapide, dose fixe, pas de surveillance de l'INR en routine, moins d'interactions alimentaires, moins d'hémorragies intracrâniennes que la warfarine. Inconvénients : contre-indiqués en insuffisance rénale sévère, pour les valves mécaniques, et pendant la grossesse, pas de surveillance facile, coût plus élevé. Antidotes spécifiques : idarucizumab pour le dabigatran, andexanet pour les anti-Xa, sinon PCC en urgence. En cas d'oubli, ne jamais doubler la dose, reprendre la dose suivante.</p>
<p>Le choix entre warfarine et AOD dépend de l'indication, de la fonction rénale, des interactions, du risque hémorragique, de l'observance, et de la préférence du patient. Les AOD sont maintenant le premier choix pour la fibrillation atriale et la maladie thromboembolique veineuse, sauf valves mécaniques et syndrome des antiphospholipides.</p>

<h2>5. FIBRINOLYTIQUES - THROMBOLYTIQUES</h2>
<p>Ils dissolvent un caillot déjà formé, en transformant le plasminogène en plasmine, qui coupe la fibrine. Altéplase, ténectéplase, streptokinase. Indications : infarctus avec sus-décalage du ST, dans les 12 premières heures, si l'angioplastie n'est pas disponible rapidement, AVC ischémique dans les 4,5 premières heures, embolie pulmonaire massive avec choc. Risque majeur : hémorragie, surtout cérébrale, 1 pour cent, contre-indications : hémorragie active, chirurgie récente, AVC hémorragique, ulcère, hypertension non contrôlée. Ils ne sont utilisés qu'en milieu spécialisé, avec imagerie cérébrale avant pour l'AVC.</p>

<h2>6. MÉDICAMENTS DE L'INSUFFISANCE CARDIAQUE</h2>
<p>À connaître en plus : les 4 piliers de l'insuffisance cardiaque à fraction d'éjection réduite, qui réduisent la mortalité : IEC ou ARA2 ou sacubitril plus valsartan, ARNIs, qui bloque à la fois l'angiotensine et la néprilysine qui dégrade les peptides natriurétiques, bêta-bloquant, bisoprolol, carvédilol, métoprolol, antagoniste des récepteurs minéralocorticoïdes, spironolactone, éplérénone, et inhibiteur du SGLT2, dapagliflozine, empagliflozine, qui font perdre du glucose et du sodium dans les urines et protègent le coeur et le rein.</p>
<p>La digoxine, digitalique, augmente la force de contraction et ralentit le coeur, marge thérapeutique très étroite, toxicité, troubles du rythme, nausées, vision jaune, surtout en cas d'hypokaliémie, car le potassium et la digoxine se disputent la même pompe. On la dose, et on surveille le potassium.</p>
<p>Les diurétiques de l'anse, furosémide, soulagent la congestion, oedèmes, dyspnée, mais ne changent pas la mortalité seuls, ils sont associés aux 4 piliers.</p>

<h2>7. EXAMENS ET SURVEILLANCE</h2>
<p><b>Tension artérielle, fréquence cardiaque, ECG, poids :</b> Pour tous les médicaments cardiovasculaires.</p>
<p><b>INR :</b> Pour les AVK, avant tout geste invasif, tout changement de traitement.</p>
<p><b>Ionogramme, créatinine, potassium :</b> Pour les IEC, ARA2, diurétiques, spironolactone, surtout après le début ou l'augmentation de dose.</p>
<p><b>Numération plaquettaire :</b> Sous héparine, pour la TIH.</p>
<p><b>Hémoglobine, signes de saignement :</b> Sous antiplaquettaires et anticoagulants.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un homme de 68 ans, avec une fibrillation atriale, sous apixaban, 5 milligrammes 2 fois par jour, est amené aux urgences après une chute avec un traumatisme crânien, il est confus, il vomit, sa tension baisse. Le scanner montre un hématome sous-dural aigu. Sa dernière prise d'apixaban date de 3 heures. Sa créatinine est normale.</p>
<p><b>Questions :</b></p>
<p>Q1 : Pourquoi l'hématome est-il plus grave sous anticoagulant ?</p>
<p>Q2 : Quelle est la conduite urgente ?</p>
<p>Q3 : Quand et comment reprendre l'anticoagulation ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : L'apixaban bloque le facteur Xa, donc la formation de thrombine et de fibrine.</b> Un petit saignement veineux sous-dural, qui se serait arrêté seul, continue de saigner, l'hématome grossit, il comprime le cerveau, hypertension intracrânienne, engagement, mort. Le risque hémorragique est le prix de la prévention des AVC ischémiques par la fibrillation atriale, qui, sans anticoagulant, donnerait un caillot dans l'oreillette, qui partirait au cerveau. Le bénéfice net reste en faveur de l'anticoagulation chez la plupart des patients, mais il faut évaluer le risque hémorragique, HAS-BLED, tension, fonction rénale, âge, chutes, alcool, autres médicaments.</p>
<p><b>R2 : Urgence neurochirurgicale, réanimation, arrêt de l'apixaban, bilan, hémoglobine, coagulation, créatinine, groupe sanguin.</b> Surveillance neurologique rapprochée, scanner de contrôle, correction de la tension, oxygénation, éviter l'hyperthermie et l'hypocapnie. Antidote spécifique, andexanet alfa, qui capte l'apixaban, si disponible, sinon concentré de complexe prothrombique, PCC, qui apporte les facteurs de coagulation, pour restaurer une coagulation minimale. Transfusion si anémie. Avis neurochirurgical pour évacuation de l'hématome si compression importante, en sachant que la chirurgie sous anticoagulant est très hémorragique, d'où l'importance de l'antidote. Éviter les ponctions, les injections intramusculaires, les AINS, qui aggravent le saignement.</p>
<p><b>R3 : La reprise de l'anticoagulation est une décision difficile, multidisciplinaire, cardiologie, neurologie, neurochirurgie, gériatrie, avec le patient et sa famille.</b> Après un hématome sous-dural, on attend en général 2 à 4 semaines, parfois plus, selon le risque d'AVC, score CHA2DS2-VASc, et le risque de récidive hémorragique, avec un scanner de contrôle qui montre la résorption de l'hématome. On peut parfois reprendre avec un AOD à dose réduite, ou avec une fermeture de l'auricule gauche, dispositif qui bouche l'oreillette où se forment les caillots, pour éviter l'anticoagulation au long cours. Prévention des chutes : rééducation, chaussures, domicile, revue des médicaments sédatifs, traitement de l'hypertension, éviter l'alcool. Le patient ne doit jamais arrêter son anticoagulant seul, sans avis médical.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ 5 antihypertenseurs : IEC toux et angio-oedème, ARA2 moins de toux, inhibiteurs calciques oedèmes des chevilles, diurétiques potassium, bêta-bloquants bradycardie et bronchospasme, jamais d'arrêt brutal.</p>
<p>✅ Aspirine bloque irréversiblement la COX-1 plaquettaire, 7 à 10 jours. Clopidogrel prodrogue CYP2C19. Double antiagrégation après stent.</p>
<p>✅ Héparines activent l'antithrombine, ne traversent pas le placenta, TIH, antidote protamine. AVK bloquent la vitamine K, INR 2 à 3, antidotes vitamine K et PCC. AOD bloquent Xa ou thrombine, pas d'INR, antidotes idarucizumab et andexanet.</p>
<p>✅ Fibrinolytiques dissolvent le caillot, infarctus et AVC précoce, risque d'hémorragie cérébrale.</p>
<p>✅ Insuffisance cardiaque : 4 piliers, IEC ou ARNIs, bêta-bloquant, spironolactone, SGLT2. Digoxine marge étroite, hypokaliémie aggrave la toxicité.</p>
<p>✅ Toujours vérifier potassium, créatinine, INR, signes de saignement, avant et après tout changement.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> L'effet secondaire typique des IEC est : A) Oedèmes des chevilles B) Toux sèche C) Constipation. Réponse : B</p>
<p><b>Q2 :</b> L'antidote de l'héparine est : A) Vitamine K B) Protamine C) Naloxone. Réponse : B</p>
<p><b>Q3 :</b> L'aspirine bloque les plaquettes pendant : A) 1 heure B) 7 à 10 jours C) 1 mois. Réponse : B</p>
<p><b>Q4 :</b> L'INR cible pour la plupart des indications est : A) 1 B) 2 à 3 C) 5 à 6. Réponse : B</p>
<p><b>Q5 :</b> Ne jamais associer : A) IEC et diurétique B) Vérapamil et bêta-bloquant C) Aspirine et clopidogrel. Réponse : B</p>
</div> 
  {/* ============ PHARMACOLOGIE MODULE 5 : ANTIDIABETIQUES ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>💉 PHARMACOLOGIE - MODULE 5 : ANTIDIABETIQUES, ANTI-INFLAMMATOIRES ET CORTICOIDES</h1>
<p style={{ textAlign: "center" }}>Module : Pharmacologie | Niveau : 1ère Année | Durée : 60 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Classer les antidiabétiques : insulines, sulfamides, metformine, GLP-1, SGLT2</p>
<p>2. Expliquer les schémas d'insulinothérapie et les hypoglycémies</p>
<p>3. Différencier AINS et corticoïdes, leurs mécanismes et leurs toxicités</p>
<p>4. Citer les règles de la corticothérapie au long cours</p>
<p>5. Expliquer les interactions des AINS avec les anticoagulants et les reins</p>
<p>6. Répondre à un cas clinique de crise d'asthme et de surdosage au paracétamol</p>

<h2>📖 INTRODUCTION</h2>
<p>Le diabète, la douleur, l'inflammation et l'allergie sont les motifs de consultation les plus fréquents. Les médicaments qui les traitent, insuline, metformine, paracétamol, ibuprofène, prednisone, sont dans presque toutes les ordonnances, et aussi dans presque toutes les intoxications et les effets indésirables.</p>
<p>Ce module te donne les règles qui évitent les 3 erreurs les plus graves : l'hypoglycémie, l'insuffisance surrénalienne à l'arrêt des corticoïdes, et l'hépatotoxicité du paracétamol.</p>

<h2>1. INSULINES</h2>
<p>L'insuline est le seul traitement du diabète de type 1, et un traitement du type 2 quand les autres ne suffisent plus. Elle se donne par voie sous-cutanée, car elle serait détruite dans l'estomac si on l'avalait, par pompe, ou en perfusion en urgence, jamais par voie orale.</p>
<p>On distingue les insulines selon leur vitesse et leur durée : <b>rapides</b>, lispro, aspart, glulisine, début en 10 à 15 minutes, pic à 1 heure, durée 3 à 4 heures, pour les repas, à injecter juste avant de manger. <b>Ordinaire</b>, Actrapid, début en 30 minutes, pic à 2 heures, durée 6 heures, en perfusion en urgence. <b>Intermédiaires</b>, NPH, début en 1 à 2 heures, durée 12 heures, trouble, à bien agiter. <b>Lentes</b>, glargine, détémir, dégludec, début lent, sans pic, durée 24 à 42 heures, pour le fond, 1 injection par jour, le soir ou le matin.</p>
<p>Les schémas : <b>basal-bolus</b>, le plus physiologique, une insuline lente pour le fond, plus une insuline rapide à chaque repas, 4 injections par jour, avec adaptation selon la glycémie, les glucides, l'activité. <b>Prémix</b>, mélange fixe de rapide et d'intermédiaire, 2 injections par jour, plus simple mais moins flexible. <b>Pompe</b>, perfusion continue d'insuline rapide, avec des bolus aux repas, plus précise, surtout chez l'enfant et l'adolescent.</p>
<p>Les sites d'injection : ventre, cuisses, fesses, bras, à varier, rotation, pour éviter les lipodystrophies, boules de graisse qui perturbent l'absorption. L'insuline se conserve au réfrigérateur, 2 à 8 degrés, et le stylo en cours à température ambiante, 4 semaines maximum. Ne jamais congeler, ne jamais exposer au soleil.</p>
<p>Effets secondaires : hypoglycémie, le plus fréquent et le plus dangereux, prise de poids, par stockage, réactions au point d'injection, rougeur, lipodystrophie, très rarement allergie. L'hypoglycémie est favorisée par une dose trop forte, un repas sauté, un effort, l'alcool, une erreur de dose, une insuline rapide à la place d'une lente.</p>

<h2>2. ANTIDIABÉTIQUES ORAUX ET INJECTABLES NON INSULINIQUES</h2>
<p><b>Metformine :</b> Premier choix dans le type 2, elle diminue la production hépatique de glucose, et améliore la sensibilité à l'insuline, sans donner d'hypoglycémie seule. Effets : troubles digestifs, nausées, diarrhée, surtout au début, à augmenter progressivement, avec les repas, goût métallique, carence en B12 au long cours. Risque rare mais grave : acidose lactique, surtout en cas d'insuffisance rénale, d'insuffisance cardiaque, de déshydratation, d'infection, d'hypoxie. On l'arrête avant un examen avec produit de contraste iodé, et avant une chirurgie, et on la reprend après vérification de la fonction rénale.</p>
<p><b>Sulfamides hypoglycémiants :</b> Glibenclamide, gliclazide, glimépiride. Ils ferment les canaux potassiques des cellules bêta, ils font libérer de l'insuline même sans glucose, d'où un risque d'hypoglycémie, surtout chez la personne âgée, en cas de jeûne, d'alcool, d'insuffisance rénale. Ils font prendre du poids. Ils sont contre-indiqués dans le type 1, la grossesse, l'insuffisance hépatique ou rénale sévère.</p>
<p><b>Glinides :</b> Répaglinide, même mécanisme que les sulfamides mais plus court, à prendre juste avant chaque repas, pour les hyperglycémies postprandiales.</p>
<p><b>Inhibiteurs du SGLT2, gliflozines :</b> Dapagliflozine, empagliflozine. Ils bloquent la réabsorption du glucose dans le rein, le glucose part dans les urines, environ 60 à 80 grammes par jour, la glycémie baisse, le poids baisse, la tension baisse, et ils protègent le coeur et le rein, même chez les non diabétiques, en insuffisance cardiaque et rénale. Effets : infections génitales à champignons, surtout chez la femme, infections urinaires, déshydratation, hypotension, acidocétose euglycémique, acidocétose avec glycémie normale ou peu élevée, piège diagnostique, à rechercher devant des nausées, des vomissements, des douleurs abdominales sous SGLT2, même si la glycémie est normale. On les arrête avant une chirurgie ou un jeûne prolongé.</p>
<p><b>Analogues du GLP-1 :</b> Sémaglutide, liraglutide, dulaglutide, en injection hebdomadaire ou quotidienne, ou en comprimés pour le sémaglutide. Ils imitent l'hormone intestinale GLP-1, ils augmentent la sécrétion d'insuline quand la glycémie monte, ils freinent le glucagon, ils ralentissent la vidange gastrique, ils coupent l'appétit, ils font perdre du poids, 5 à 15 pour cent, et ils protègent le coeur. Effets : nausées, vomissements, constipation, surtout au début, à augmenter progressivement, risque de pancréatite rare, contre-indiqués en cas de cancer médullaire de la thyroïde familial. Ils sont aussi utilisés dans l'obésité, à des doses plus élevées.</p>
<p><b>Inhibiteurs de la DPP-4, gliptines :</b> Sitagliptine, vildagliptine. Ils bloquent la dégradation du GLP-1 naturel, effet plus modeste, bonne tolérance, pas d'hypoglycémie seule, pas de prise de poids, mais moins efficaces que les GLP-1.</p>
<p><b>Autres :</b> Inhibiteurs de l'alpha-glucosidase, acarbose, qui ralentissent l'absorption des glucides dans l'intestin, flatulences, thiazolidinediones, pioglitazone, qui améliorent la sensibilité à l'insuline, mais rétention d'eau, insuffisance cardiaque, prise de poids, fractures.</p>

<h2>3. PARACÉTAMOL</h2>
<p>Le paracétamol est l'antalgique et l'antipyrétique de première intention, pour la douleur légère à modérée et la fièvre. Il agit au niveau central, il bloque la fabrication des prostaglandines dans le cerveau, il a peu d'effet anti-inflammatoire périphérique, et il n'agresse pas l'estomac comme les AINS.</p>
<p>Dose : 500 à 1000 milligrammes par prise, maximum 3 à 4 grammes par jour chez l'adulte, 2 à 3 grammes chez la personne âgée, la personne de moins de 50 kilos, l'alcoolique, l'insuffisant hépatique. Chez l'enfant, 15 milligrammes par kilo par prise, 4 fois par jour maximum, avec 6 heures d'intervalle.</p>
<p>Le surdosage est la première cause d'insuffisance hépatique aiguë dans les pays occidentaux. À forte dose, le foie fabrique un métabolite toxique, le NAPQI, qui détruit les cellules hépatiques quand le glutathion, qui le neutralise, est épuisé. Les signes n'apparaissent qu'après 24 à 48 heures, nausées, douleurs, puis ictère, insuffisance hépatique, coagulopathie, encéphalopathie. C'est une urgence, il ne faut pas attendre les signes. Antidote : N-acétylcystéine, NAC, qui reconstitue le glutathion, efficace si donnée dans les 8 premières heures, mais utile même plus tard. Le traitement repose sur le nomogramme de Rumack-Matthew, concentration de paracétamol en fonction du temps depuis l'ingestion, et sur la dose ingérée, plus de 150 milligrammes par kilo.</p>
<p>Prévention : vérifier toutes les sources de paracétamol, beaucoup de médicaments contre le rhume, la grippe, la douleur en contiennent, ne pas dépasser la dose, ne pas associer 2 médicaments avec du paracétamol, attention chez l'alcoolique chronique et le patient dénutri, dont le glutathion est bas.</p>

<h2>4. AINS - ANTI-INFLAMMATOIRES NON STÉROÏDIENS</h2>
<p>Les AINS, ibuprofène, diclofénac, kétoprofène, naproxène, célécoxib, aspirine à forte dose, bloquent les cyclooxygénases, COX-1 et COX-2, donc la fabrication des prostaglandines, qui causent douleur, fièvre, inflammation, mais qui protègent aussi l'estomac, le rein, et qui agrègent les plaquettes.</p>
<p>Indications : douleur inflammatoire, arthrose, arthrite, entorse, dysménorrhée, colique néphrétique, fièvre, en cure courte, à la plus petite dose efficace, avec un protecteur gastrique, IPP, si risque digestif.</p>
<p>Effets secondaires, fréquents et graves : digestifs, gastrite, ulcère, hémorragie digestive, surtout chez la personne âgée, sous anticoagulant, sous corticoïdes, à jeun. Rénaux, insuffisance rénale aiguë, rétention d'eau, hyperkaliémie, surtout en cas de déshydratation, d'insuffisance rénale, d'insuffisance cardiaque, sous IEC et diurétiques, c'est la triple whammy, AINS plus IEC plus diurétique, qui bloque les 3 mécanismes de protection du rein. Cardiovasculaires, hypertension, insuffisance cardiaque, infarctus, surtout avec les COX-2 sélectifs, célécoxib, et à forte dose. Allergiques, asthme, urticaire, surtout chez l'asthmatique sensible à l'aspirine. Hématologiques, saignements, par inhibition de l'agrégation plaquettaire, réversible sauf pour l'aspirine.</p>
<p>Contre-indications : ulcère actif, hémorragie, insuffisance rénale sévère, insuffisance cardiaque sévère, grossesse au 3ème trimestre, fermeture du canal artériel, oligoamnios, allergie à l'aspirine, varicelle, risque de surinfection cutanée grave.</p>
<p>Ne jamais associer 2 AINS, ne jamais associer AINS et aspirine à dose antalgique, sauf avis, et toujours prendre les AINS avec de la nourriture et de l'eau, jamais à jeun, jamais sans boire en cas de déshydratation.</p>

<h2>5. CORTICOÏDES</h2>
<p>Les corticoïdes, prednisone, prednisolone, méthylprednisolone, dexaméthasone, hydrocortisone, imitent le cortisol, hormone surrénalienne. Ils ont un effet anti-inflammatoire et immunosuppresseur très puissant, par action sur les gènes, ils diminuent la fabrication des cytokines, des prostaglandines, des leucotriènes, et la migration des leucocytes.</p>
<p>Indications : crises d'asthme, poussées de BPCO, allergies graves, maladies auto-immunes, polyarthrite rhumatoïde, lupus, maladies inflammatoires intestinales, oedème cérébral, certaines leucémies, insuffisance surrénalienne en remplacement, avec de l'hydrocortisone et de la fludrocortisone.</p>
<p>En cure courte, moins de 2 semaines, les effets sont surtout : hyperglycémie, excitation, insomnie, augmentation de l'appétit, rétention d'eau, troubles digestifs. En cure longue, plus de 3 semaines, les effets sont nombreux et graves, c'est le syndrome de Cushing iatrogène.</p>
<p>Effets de la corticothérapie prolongée : prise de poids, obésité facio-tronculaire, visage lunaire, bosse de bison, vergetures, fragilité cutanée, ecchymoses, acné, hyperglycémie, diabète cortisonique, hypertension, rétention d'eau, ostéoporose, fractures, surtout vertébrales, nécrose de la tête fémorale, myopathie proximale, faiblesse des cuisses, cataracte, glaucome, infections, réactivation de la tuberculose, de l'hépatite B, ulcère, troubles psychiatriques, euphorie, dépression, psychose, retard de croissance chez l'enfant, et insuffisance surrénalienne à l'arrêt, car la surrénale, mise au repos, ne fabrique plus de cortisol.</p>
<p>Règles d'or : utiliser la plus petite dose efficace, le plus court temps possible, en une prise le matin, pour imiter le rythme du cortisol, jamais d'arrêt brutal après plus de 3 semaines, décroissance progressive, avec surveillance de la fonction surrénalienne. Supplémentation en calcium et vitamine D, et en cas de risque, traitement anti-ostéoporotique, pour la corticothérapie prolongée. Vaccination à jour, dépistage de la tuberculose et de l'hépatite B avant de commencer, surveillance de la glycémie, de la tension, du poids, des yeux, des os, des infections. Éducation du patient : carte de corticoïde, ne jamais arrêter seul, augmenter la dose en cas de stress, infection, chirurgie, maladie aiguë, car le corps ne peut pas fabriquer son cortisol, c'est la crise surrénalienne, hypotension, déshydratation, coma, mortelle.</p>
<p>Les corticoïdes inhalés, budésonide, fluticasone, pour l'asthme, ont peu d'effets systémiques, mais il faut se rincer la bouche après pour éviter la candidose buccale et l'enrouement.</p>

<h2>6. EXAMENS ET SURVEILLANCE</h2>
<p><b>Glycémie, HbA1c, cétones :</b> Pour les antidiabétiques, surtout sous SGLT2.</p>
<p><b>Fonction rénale, potassium :</b> Pour les AINS, la metformine, les SGLT2.</p>
<p><b>Bilan hépatique, paracétamolémie :</b> En cas de surdosage au paracétamol.</p>
<p><b>Glycémie, tension, poids, os, yeux :</b> Sous corticoïdes au long cours.</p>
<p><b>Dosage du cortisol :</b> Pour l'insuffisance surrénalienne.</p>

<h2>7. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un adolescent de 16 ans, asthmatique, est amené aux urgences en pleine nuit, en crise d'asthme sévère, il ne peut plus parler en phrases complètes, sa fréquence respiratoire est à 35, sa saturation à 88 pour cent, il a utilisé 10 bouffées de salbutamol sans amélioration. Il a pris pendant 3 mois de la prednisone, 40 milligrammes par jour, pour une poussée de sa maladie, arrêtée brutalement il y a 5 jours par sa mère, car il grossissait.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quels sont les 2 problèmes urgents ?</p>
<p>Q2 : Quel est le traitement de la crise d'asthme sévère ?</p>
<p>Q3 : Explique l'insuffisance surrénalienne à l'arrêt brutal des corticoïdes.</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Crise d'asthme sévère, avec détresse respiratoire, et insuffisance surrénalienne aiguë par arrêt brutal des corticoïdes.</b> La crise d'asthme est déclenchée par l'arrêt des corticoïdes, qui contrôlaient l'inflammation bronchique, et l'insuffisance surrénalienne aggrave le choc et l'hypotension. Les signes d'insuffisance surrénalienne : fatigue, nausées, vomissements, douleurs abdominales, hypotension, déshydratation, hypoglycémie, hyponatrémie, hyperkaliémie.</p>
<p><b>R2 : Urgence, réanimation, oxygène pour saturation 92 à 95 pour cent, nébulisations de salbutamol en continu, avec de l'oxygène, plus bromure d'ipratropium, anticholinergique, qui dilate aussi les bronches, corticoïdes en perfusion, méthylprednisolone ou hydrocortisone, qui agissent en quelques heures sur l'inflammation, magnésium en perfusion, qui relâche les muscles bronchiques, en cas de crise sévère, et surveillance en soins intensifs, gaz du sang, pour détecter l'épuisement, la rétention de dioxyde de carbone, qui impose la ventilation.</b> On évite les sédatifs, qui dépriment la respiration, et on ne donne pas d'antibiotique sauf si infection prouvée. Le salbutamol seul ne suffit pas dans une crise sévère, car l'inflammation est majeure, il faut les corticoïdes.</p>
<p><b>R3 : Après plus de 3 semaines de prednisone à forte dose, l'axe hypothalamo-hypophyso-surrénalien est freiné, la surrénale est atrophiée et ne fabrique plus de cortisol.</b> À l'arrêt brutal, le corps n'a plus de cortisol, ni exogène, ni endogène, il ne peut pas faire face au stress de la crise d'asthme, d'où hypotension, hypoglycémie, déshydratation, choc. Le traitement est l'hydrocortisone en urgence, en perfusion, plus réhydratation par sérum salé, plus glucose si hypoglycémie, et reprise d'une corticothérapie à dose de substitution, puis décroissance très progressive, sur des semaines, avec surveillance. Éducation : jamais d'arrêt brutal, carte de corticoïde, augmentation de la dose en cas de stress, infection, chirurgie, et suivi médical régulier.</p>

<h2>8. POINTS CLÉS À RETENIR</h2>
<p>✅ Insuline sous-cutanée, jamais orale, rapide pour les repas, lente pour le fond, basal-bolus le plus physiologique. Hypoglycémie, le principal risque, dose, repas sauté, effort, alcool.</p>
<p>✅ Metformine première intention type 2, pas d'hypoglycémie seule, acidose lactique rare, arrêter avant contraste et chirurgie. Sulfamides font libérer l'insuline même sans glucose, hypoglycémie chez la personne âgée. SGLT2 glucose dans les urines, protègent coeur et rein, acidocétose euglycémique. GLP-1 perte de poids, nausées.</p>
<p>✅ Paracétamol 3 à 4 grammes maximum par jour, surdosage, NAPQI, insuffisance hépatique après 24 à 48 heures, antidote N-acétylcystéine dans les 8 heures.</p>
<p>✅ AINS bloquent les COX, ulcère, insuffisance rénale, hyperkaliémie, triple whammy avec IEC et diurétique, jamais 2 AINS, jamais au 3ème trimestre de grossesse.</p>
<p>✅ Corticoïdes puissants, anti-inflammatoires et immunosuppresseurs, cure longue égale Cushing iatrogène, ostéoporose, diabète, infections. Jamais d'arrêt brutal après 3 semaines, décroissance progressive, augmentation en cas de stress.</p>
<p>✅ Crise d'asthme sévère : oxygène, salbutamol en continu, ipratropium, corticoïdes, magnésium, réanimation.</p>

<h2>9. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> L'antidote du surdosage au paracétamol est : A) Naloxone B) N-acétylcystéine C) Vitamine K. Réponse : B</p>
<p><b>Q2 :</b> La triple whammy rénale est : A) AINS plus IEC plus diurétique B) Aspirine plus clopidogrel C) Metformine plus insuline. Réponse : A</p>
<p><b>Q3 :</b> Les sulfamides agissent en : A) Bloquant le SGLT2 B) Fermant les canaux potassiques des cellules bêta C) Bloquant les COX. Réponse : B</p>
<p><b>Q4 :</b> Après 3 semaines de corticoïdes, on ne doit pas : A) Diminuer progressivement B) Arrêter brutalement C) Surveiller la glycémie. Réponse : B</p>
<p><b>Q5 :</b> L'acidocétose euglycémique est typique des : A) Sulfamides B) SGLT2 C) Metformine. Réponse : B</p>
</div>
{/* ============ PHARMACOLOGIE MODULE 6 : ANTALGIQUES ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🧠 PHARMACOLOGIE - MODULE 6 : ANTALGIQUES, OPIOIDES ET PSYCHOTROPES</h1>
<p style={{ textAlign: "center" }}>Module : Pharmacologie | Niveau : 1ère Année | Durée : 60 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Classer les antalgiques par paliers OMS et expliquer leurs mécanismes</p>
<p>2. Expliquer les effets des opioïdes, leur tolérance, leur dépendance et leur surdosage</p>
<p>3. Classer les psychotropes : antidépresseurs, anxiolytiques, neuroleptiques</p>
<p>4. Expliquer le syndrome sérotoninergique et le syndrome malin des neuroleptiques</p>
<p>5. Expliquer les anesthésiques locaux et généraux</p>
<p>6. Répondre à un cas clinique de surdosage aux opioïdes et aux benzodiazépines</p>

<h2>📖 INTRODUCTION</h2>
<p>La douleur est le premier motif de consultation. Les opioïdes soulagent les douleurs les plus fortes, mais ils sont aussi à l'origine d'une épidémie de surdosages, surtout aux États-Unis, avec plus de 100 000 morts par an. Les psychotropes traitent la dépression et l'anxiété, qui touchent 1 personne sur 5, mais ils ont des effets de sevrage et des interactions graves si on les arrête brutalement ou si on les associe mal.</p>
<p>Ce module te donne les règles de sécurité qui sauvent des vies : naloxone pour les opioïdes, flumazénil pour les benzodiazépines, jamais d'arrêt brutal.</p>

<h2>1. LES 3 PALIERS DE L'OMS</h2>
<p>La douleur se traite par paliers, selon son intensité, évaluée par une échelle, EVA de 0 à 10, ou échelle des visages chez l'enfant.</p>
<p><b>Palier 1 :</b> Douleur légère, EVA 1 à 3, paracétamol et AINS, déjà vus, en cure courte, avec les précautions hépatiques et digestives.</p>
<p><b>Palier 2 :</b> Douleur modérée, EVA 4 à 6, opioïdes faibles, codéine, tramadol, en association avec le palier 1, pour un effet synergique. La codéine est une prodrogue, transformée en morphine par le CYP2D6, les métaboliseurs ultra-rapides font trop de morphine, risque de dépression respiratoire, surtout chez l'enfant, la codéine est contre-indiquée chez l'enfant de moins de 12 ans. Le tramadol agit aussi sur la sérotonine et la noradrénaline, il donne des nausées, des vertiges, des convulsions, et un syndrome sérotoninergique en association avec les antidépresseurs.</p>
<p><b>Palier 3 :</b> Douleur sévère, EVA 7 à 10, opioïdes forts, morphine, oxycodone, fentanyl, hydromorphone, en association avec le palier 1, pour diminuer les doses. La morphine reste la référence, pour la douleur cancéreuse, post-opératoire, l'infarctus, la dyspnée en soins palliatifs.</p>
<p>Les co-antalgiques, qui ne sont pas des antalgiques mais qui aident : antidépresseurs tricycliques et antiépileptiques, gabapentine, prégabaline, pour les douleurs neuropathiques, brûlures, décharges électriques, corticoïdes pour les douleurs inflammatoires et les oedèmes, biphosphonates pour les métastases osseuses.</p>

<h2>2. OPIOÏDES - MÉCANISME ET EFFETS</h2>
<p>Les opioïdes se lient aux récepteurs mu, delta, kappa, dans le cerveau, la moelle épinière, l'intestin, et bloquent la transmission de la douleur, en diminuant la libération des neurotransmetteurs de la douleur.</p>
<p>Effets thérapeutiques : analgésie, sédation, euphorie, antitussif, codéine, antidiarrhéique, lopéramide, qui ne passe pas dans le cerveau, il reste dans l'intestin.</p>
<p>Effets secondaires, presque constants : constipation, le plus fréquent, il ne faut jamais prescrire un opioïde sans laxatif, nausées, vomissements, surtout au début, somnolence, confusion, surtout chez la personne âgée, rétention urinaire, myosis, pupilles en tête d'épingle, signe de surdosage, démangeaisons, par libération d'histamine, et dépression respiratoire, le plus grave, la respiration devient lente et superficielle, puis s'arrête.</p>
<p>Il n'y a pas de plafond pour l'analgésie des opioïdes purs, plus on augmente la dose, plus l'effet augmente, mais aussi les effets secondaires. La tolérance apparaît en quelques jours à quelques semaines, il faut augmenter la dose pour le même effet, surtout pour l'euphorie, moins pour la constipation, qui persiste. La dépendance physique apparaît aussi, avec un syndrome de sevrage à l'arrêt brutal : anxiété, sueurs, larmes, diarrhée, douleurs, insomnie, envie irrépressible, craving. La dépendance psychique, addiction, est la perte de contrôle, la poursuite malgré les conséquences, elle est plus fréquente chez les patients avec des antécédents d'addiction, mais elle peut toucher tout le monde.</p>
<p>Le fentanyl est 50 à 100 fois plus puissant que la morphine, il est utilisé en anesthésie, en patch transdermique pour les douleurs chroniques, et il est détourné, il est responsable de la plupart des surdosages mortels actuels, car une dose minime suffit à arrêter la respiration. Le carfentanil, pour les animaux, est encore plus puissant.</p>
<p>La méthadone et la buprénorphine sont utilisées pour le traitement de substitution de la dépendance aux opioïdes, elles évitent le manque sans donner le même effet euphorisant, et elles bloquent l'héroïne. La méthadone a une demi-vie longue et variable, risque d'accumulation et de troubles du QT. La buprénorphine est un agoniste partiel, avec un plafond pour la dépression respiratoire, donc plus sûre en surdosage, mais elle peut précipiter un sevrage si on la donne trop tôt après de l'héroïne.</p>

<h2>3. SURDOSAGE AUX OPIOÏDES - TRIAD</h2>
<p>La triade du surdosage aux opioïdes est : myosis, pupilles en tête d'épingle, dépression respiratoire, respiration lente et superficielle, et troubles de la conscience, somnolence, coma. C'est une urgence vitale, la mort survient par arrêt respiratoire.</p>
<p>Traitement : appeler les secours, stimuler, oxygène, ventilation au masque si nécessaire, et <b>naloxone</b>, antagoniste des récepteurs mu, en intranasal ou en intramusculaire, qui réveille en 2 à 3 minutes. La naloxone a une demi-vie courte, 30 à 60 minutes, plus courte que la plupart des opioïdes, le patient peut se rendormir et refaire une dépression respiratoire, il faut le surveiller plusieurs heures, et répéter les doses, ou mettre une perfusion de naloxone. La naloxone peut précipiter un syndrome de sevrage aigu, agitation, vomissements, douleurs, mais elle ne tue pas, elle sauve. Elle est disponible en pharmacie, sans ordonnance dans de nombreux pays, pour les proches des usagers d'opioïdes, c'est le Take-Home Naloxone.</p>
<p>Ne jamais laisser seul un patient qui a fait un surdosage, ne jamais le laisser conduire, ne jamais lui donner d'autres sédatifs, alcool, benzodiazépines, qui aggravent la dépression respiratoire.</p>

<h2>4. ANTIDÉPRESSEURS</h2>
<p>Les antidépresseurs augmentent la disponibilité de la sérotonine, de la noradrénaline, ou des deux, dans la synapse, en bloquant leur recapture ou leur dégradation. Ils n'agissent pas tout de suite, il faut 2 à 4 semaines pour l'effet antidépresseur, mais les effets secondaires apparaissent dès les premiers jours, d'où le risque d'arrêt précoce et d'aggravation transitoire de l'anxiété et du risque suicidaire au début.</p>
<p><b>ISRS, inhibiteurs sélectifs de la recapture de la sérotonine :</b> Sertraline, fluoxétine, paroxétine, escitalopram, citalopram. Première intention, bonne tolérance, pas de toxicité cardiaque majeure. Effets : nausées, troubles sexuels, baisse de la libido, troubles de l'éjaculation, insomnie ou somnolence, hyponatrémie chez la personne âgée, syndrome de sevrage à l'arrêt brutal, sensations de décharge électrique, vertiges, anxiété. La fluoxétine a une demi-vie très longue, elle interagit avec beaucoup de médicaments par le CYP2D6.</p>
<p><b>IRSN, inhibiteurs de la recapture de la sérotonine et de la noradrénaline :</b> Venlafaxine, duloxétine. Pour la dépression, l'anxiété, les douleurs neuropathiques, la duloxétine. Effets : hypertension, sueurs, nausées, syndrome de sevrage marqué à l'arrêt brutal.</p>
<p><b>Tricycliques :</b> Amitriptyline, clomipramine, imipramine. Anciens, très efficaces, mais très toxiques en surdosage, cardiotoxicité, troubles du rythme, et effets anticholinergiques, bouche sèche, constipation, rétention urinaire, confusion, surtout chez la personne âgée. Ils sont encore utilisés pour les douleurs neuropathiques, à faible dose, et les migraines.</p>
<p><b>IMAO, inhibiteurs de la monoamine oxydase :</b> Iproniazide, moclobémide. Ils bloquent la dégradation de la sérotonine, de la noradrénaline, de la dopamine. Risque de crise hypertensive avec les aliments riches en tyramine, fromages fermentés, vin rouge, charcuterie, et de syndrome sérotoninergique avec les ISRS, à ne jamais associer, avec un délai de lavage de 2 à 5 semaines entre les deux.</p>
<p><b>Autres :</b> Mirtazapine, qui augmente l'appétit et fait dormir, utile chez le patient dénutri et insomniaque, bupropion, qui ne donne pas de troubles sexuels, mais risque de convulsions, pour l'arrêt du tabac.</p>
<p>Le <b>syndrome sérotoninergique</b> est une urgence, par excès de sérotonine, en associant 2 médicaments sérotoninergiques, ISRS plus tramadol, plus triptan, plus IMAO, plus millepertuis. Triade : troubles mentaux, agitation, confusion, hyperactivité autonome, fièvre, sueurs, tachycardie, hypertension, et hyperactivité neuromusculaire, tremblements, myoclonies, hyperréflexie, rigidité. Traitement : arrêter tous les sérotoninergiques, refroidir, benzodiazépines, cyproheptadine, antagoniste sérotoninergique, en réanimation.</p>

<h2>5. ANXIOLYTIQUES ET HYPNOTIQUES - BENZODIAZÉPINES</h2>
<p>Les benzodiazépines, diazépam, lorazépam, alprazolam, clonazépam, zolpidem, agissent sur les récepteurs GABA-A, ils augmentent l'effet du GABA, neurotransmetteur inhibiteur, d'où anxiolyse, sédation, myorelaxation, anticonvulsivant, amnésie antérograde, oubli de ce qui se passe après la prise.</p>
<p>Indications : anxiété aiguë, insomnie de courte durée, convulsions, état de mal épileptique, diazépam, sevrage alcoolique, prémédication. Elles ne doivent jamais être prescrites au long cours, plus de 4 semaines, car elles donnent tolérance, dépendance, troubles de la mémoire, chutes chez la personne âgée, et un syndrome de sevrage à l'arrêt brutal, anxiété rebond, insomnie, tremblements, convulsions, délirium.</p>
<p>Le surdosage seul est rarement mortel, somnolence, confusion, mais associé à l'alcool ou aux opioïdes, il devient mortel par dépression respiratoire. Antidote : <b>flumazénil</b>, antagoniste des benzodiazépines, qui réveille en minutes, mais avec un risque de convulsions et de sevrage aigu, à utiliser en milieu hospitalier, avec surveillance, car sa demi-vie est courte et le patient peut se rendormir.</p>
<p>Les alternatives non addictives : antidépresseurs pour l'anxiété chronique, thérapie cognitivo-comportementale, règles d'hygiène du sommeil, mélatonine.</p>

<h2>6. NEUROLEPTIQUES - ANTIPSYCHOTIQUES</h2>
<p>Les neuroleptiques bloquent les récepteurs dopaminergiques D2, dans le cerveau, pour traiter la schizophrénie, les troubles bipolaires, les délires. Les anciens, halopéridol, chlorpromazine, sont plus efficaces sur les symptômes positifs, hallucinations, délires, mais donnent plus d'effets extrapyramidaux. Les nouveaux, atypiques, rispéridone, olanzapine, quétiapine, clozapine, aripiprazole, bloquent aussi la sérotonine, ils donnent moins d'effets extrapyramidaux, mais plus de prise de poids, diabète, dyslipidémie, syndrome métabolique.</p>
<p>Effets secondaires : syndrome extrapyramidal, tremblement parkinsonien, rigidité, akathisie, impatience, impossibilité de rester assis, dyskinésies tardives, mouvements involontaires de la bouche et de la langue, irréversibles après des années, hyperprolactinémie, galactorrhée, troubles des règles, impuissance, sédation, hypotension, allongement du QT, syndrome métabolique.</p>
<p>Le <b>syndrome malin des neuroleptiques</b> est une urgence rare et mortelle, par blocage brutal de la dopamine, fièvre très élevée, rigidité en tuyau de plomb, confusion, rhabdomyolyse, insuffisance rénale, troubles autonomiques, tachycardie, sueurs. Traitement : arrêter le neuroleptique, refroidir, réhydrater, dantrolène, bromocriptine, agoniste dopaminergique, en réanimation. À ne pas confondre avec le syndrome sérotoninergique, qui a des myoclonies et une hyperréflexie, et une fièvre moins élevée.</p>
<p>La clozapine, réservée aux schizophrénies résistantes, donne une agranulocytose, disparition des globules blancs, mortelle, d'où une surveillance hebdomadaire puis mensuelle de la numération.</p>

<h2>7. ANESTHÉSIQUES</h2>
<p><b>Anesthésiques locaux :</b> Lidocaïne, bupivacaïne, ropivacaïne. Ils bloquent les canaux sodiques des nerfs, ils empêchent la propagation de l'influx douloureux. Ils sont utilisés pour les sutures, les dents, la péridurale, les blocs nerveux. Toxicité : si injection intravasculaire accidentelle, ou surdosage, troubles neurologiques, acouphènes, convulsions, puis troubles cardiaques, arrêt cardiaque, surtout avec la bupivacaïne. Antidote : émulsion lipidique en perfusion, qui capte l'anesthésique. L'adrénaline ajoutée à l'anesthésique local prolonge l'effet et diminue le saignement, mais elle est contre-indiquée aux extrémités, doigts, orteils, nez, oreilles, pénis, risque de nécrose par vasoconstriction.</p>
<p><b>Anesthésiques généraux :</b> Propofol, kétamine, sévoflurane, midazolam, morphine, curares. Ils induisent une perte de conscience, une analgésie, une amnésie, une myorelaxation. Ils ne sont utilisés qu'en bloc opératoire, avec ventilation contrôlée, car ils dépriment la respiration et la tension. La kétamine, qui bloque les récepteurs NMDA, ne déprime pas la respiration, elle est utilisée en urgence et en pédiatrie, et elle est aussi utilisée à faible dose pour la dépression résistante.</p>
<p><b>Curares :</b> Ils bloquent la jonction neuromusculaire, paralysie des muscles, pour intuber et opérer, mais ils ne donnent ni sommeil ni analgésie, le patient doit être endormi avant. Antidotes : néostigmine, qui augmente l'acétylcholine, ou sugammadex, qui capte le rocuronium.</p>

<h2>8. EXAMENS ET SURVEILLANCE</h2>
<p><b>Échelle de douleur, sédation, respiration :</b> Pour les opioïdes et les benzodiazépines.</p>
<p><b>Numération, bilan métabolique :</b> Pour la clozapine, les neuroleptiques, les antidépresseurs.</p>
<p><b>ECG :</b> Pour les médicaments qui allongent le QT, tricycliques, neuroleptiques, méthadone.</p>
<p><b>Évaluation psychiatrique :</b> Risque suicidaire, surtout au début d'un antidépresseur.</p>

<h2>9. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un homme de 32 ans, avec une dépendance aux opioïdes, est retrouvé inconscient dans sa voiture, avec une seringue à côté. Il respire 4 fois par minute, ses pupilles sont en tête d'épingle, ses lèvres sont bleues, il ne réagit pas à la douleur. Un passant a déjà donné une dose de naloxone en spray nasal, il s'est réveillé 2 minutes, puis il s'est rendormi.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic, et pourquoi s'est-il rendormi ?</p>
<p>Q2 : Quel est le traitement en urgence, et la surveillance ?</p>
<p>Q3 : Quelle est la prise en charge après l'urgence, et la prévention des récidives ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Surdosage aux opioïdes, probablement au fentanyl, avec dépression respiratoire.</b> Triade, myosis, dépression respiratoire à 4 par minute, coma, cyanose. Il s'est rendormi car la naloxone a une demi-vie courte, 30 à 60 minutes, alors que le fentanyl ou la morphine ont une demi-vie plus longue, 3 à 6 heures, quand la naloxone s'élimine, l'opioïde reprend le dessus et la dépression respiratoire revient. C'est le piège classique, on croit que le patient est sauvé, on le laisse partir, il meurt 1 heure plus tard.</p>
<p><b>R2 : Appeler les secours, ne pas le laisser seul, oxygène, ventilation au masque si nécessaire, naloxone en doses répétées, en intranasal ou en intramusculaire, toutes les 2 à 3 minutes, jusqu'à une respiration suffisante, plus de 10 par minute, puis perfusion de naloxone en réanimation si besoin, avec surveillance continue de la respiration, de la saturation, de la conscience, pendant au moins 6 heures, et 24 heures si méthadone ou fentanyl à libération prolongée.</b> Ne pas donner de flumazénil, qui ne sert à rien pour les opioïdes, ne pas donner d'autres sédatifs, rechercher une co-intoxication, alcool, benzodiazépines, qui aggrave la dépression respiratoire, et rechercher des complications, pneumonie d'inhalation, rhabdomyolyse, hypothermie.</p>
<p><b>R3 : Après l'urgence, entretien sans jugement, évaluation de la dépendance, proposition d'un traitement de substitution, buprénorphine ou méthadone, avec suivi addictologique, psychologique et social, et d'un accompagnement pour les infections, VIH, hépatites, vaccination, et pour les troubles psychiatriques associés.</b> Prévention : distribution de naloxone Take-Home aux proches, avec formation, ne jamais consommer seul, ne jamais mélanger opioïdes, alcool et benzodiazépines, commencer par une petite dose après une période d'abstinence, car la tolérance chute vite, et appeler les secours immédiatement en cas de surdosage, sans craindre les poursuites, dans de nombreux pays, la loi protège celui qui appelle. Le patient doit être informé que le surdosage peut récidiver après la naloxone, et qu'il doit rester sous surveillance.</p>

<h2>10. POINTS CLÉS À RETENIR</h2>
<p>✅ Paliers OMS : 1 paracétamol et AINS, 2 codéine et tramadol, 3 morphine et fentanyl. Co-antalgiques pour les douleurs neuropathiques.</p>
<p>✅ Opioïdes : constipation, nausées, sédation, myosis, dépression respiratoire. Tolérance, dépendance, sevrage à l'arrêt brutal. Toujours prescrire un laxatif avec un opioïde.</p>
<p>✅ Surdosage aux opioïdes : triade myosis, dépression respiratoire, coma. Antidote naloxone, demi-vie courte, surveillance 6 à 24 heures, risque de récidive.</p>
<p>✅ Antidépresseurs : effet en 2 à 4 semaines, jamais d'arrêt brutal, syndrome sérotoninergique si association de sérotoninergiques. Benzodiazépines : jamais au long cours, dépendance, antidote flumazénil.</p>
<p>✅ Neuroleptiques : syndrome extrapyramidal, syndrome métabolique, syndrome malin, fièvre, rigidité en tuyau de plomb, rhabdomyolyse, urgence.</p>
<p>✅ Anesthésiques locaux : blocage des canaux sodiques, toxicité cardiaque et neurologique, antidote émulsion lipidique. Adrénaline contre-indiquée aux extrémités.</p>

<h2>11. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> L'antidote du surdosage aux opioïdes est : A) Flumazénil B) Naloxone C) Protamine. Réponse : B</p>
<p><b>Q2 :</b> L'effet secondaire le plus constant des opioïdes est : A) Diarrhée B) Constipation C) Hypertension. Réponse : B</p>
<p><b>Q3 :</b> Le syndrome sérotoninergique associe : A) Fièvre, myoclonies, hyperréflexie B) Rigidité en tuyau de plomb, fièvre C) Myosis, coma. Réponse : A</p>
<p><b>Q4 :</b> Les benzodiazépines agissent sur : A) Les récepteurs GABA-A B) Les récepteurs mu C) Les COX. Réponse : A</p>
<p><b>Q5 :</b> La codéine est contre-indiquée chez : A) L'adulte B) L'enfant de moins de 12 ans C) La personne âgée. Réponse : B</p>
</div>
{/* ============ PHARMACOLOGIE MODULE 7 : RESPIRATOIRE DIGESTIF ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🌬️ PHARMACOLOGIE - MODULE 7 : RESPIRATOIRE, DIGESTIF, ANTIHISTAMINIQUES ET HORMONES</h1>
<p style={{ textAlign: "center" }}>Module : Pharmacologie | Niveau : 1ère Année | Durée : 60 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Classer les médicaments de l'asthme : bronchodilatateurs et anti-inflammatoires</p>
<p>2. Expliquer le traitement de la BPCO et de la rhinite allergique</p>
<p>3. Classer les médicaments digestifs : antiacides, IPP, antiémétiques, laxatifs</p>
<p>4. Expliquer les antihistaminiques et leurs effets sédatifs</p>
<p>5. Citer les hormones thyroïdiennes et leurs traitements</p>
<p>6. Répondre à un cas clinique d'anaphylaxie et d'hémorragie digestive</p>

<h2>📖 INTRODUCTION</h2>
<p>L'asthme touche 300 millions de personnes, le reflux et l'ulcère touchent 1 personne sur 5, l'allergie touche 1 personne sur 3. Les médicaments de ce module sont parmi les plus vendus au monde, et aussi parmi les plus mal utilisés : corticoïdes inhalés arrêtés quand on va mieux, IPP pris à vie sans raison, antihistaminiques qui endorment au volant.</p>
<p>Ce module te donne les règles de bon usage, et l'urgence qui sauve : l'adrénaline dans l'anaphylaxie.</p>

<h2>1. ASTHME - BRONCHODILATATEURS</h2>
<p>L'asthme est une inflammation chronique des bronches, avec bronchoconstriction réversible, hyperréactivité, et mucus. Le traitement a 2 piliers : soulager la crise, et contrôler l'inflammation de fond.</p>
<p><b>Bêta-2 agonistes de courte durée, SABA :</b> Salbutamol, terbutaline, en inhalation, effet en 5 minutes, durée 4 à 6 heures, pour la crise, 2 à 4 bouffées, à répéter. Ils dilatent les bronches en relâchant les muscles lisses. Effets : tremblements, palpitations, tachycardie, par stimulation bêta-1 à forte dose. Un patient qui utilise son salbutamol plus de 2 fois par semaine, ou plus d'une cartouche par mois, a un asthme mal contrôlé, il faut revoir le traitement de fond, pas augmenter le salbutamol.</p>
<p><b>Bêta-2 agonistes de longue durée, LABA :</b> Formotérol, salmétérol, en inhalation, durée 12 heures, pour le fond, toujours associés à un corticoïde inhalé, jamais seuls, car ils masquent l'inflammation et augmentent le risque de crise grave. Le formotérol agit vite, il peut aussi servir en secours dans certains schémas, SMART, avec budésonide et formotérol.</p>
<p><b>Anticholinergiques inhalés :</b> Ipratropium, de courte durée, pour la crise, en association avec le salbutamol, et tiotropium, de longue durée, pour la BPCO et l'asthme sévère. Ils bloquent les récepteurs muscariniques, ils dilatent les bronches, avec peu d'effets systémiques, bouche sèche, rétention urinaire chez la personne âgée.</p>
<p><b>Théophylline :</b> Ancienne, marge étroite, interactions, tremblements, troubles du rythme, convulsions en surdosage, rarement utilisée, sauf en dernier recours.</p>

<h2>2. ASTHME - ANTI-INFLAMMATOIRES DE FOND</h2>
<p><b>Corticoïdes inhalés, CSI :</b> Budésonide, fluticasone, béclométhasone, en inhalation quotidienne, ils sont le traitement de fond de l'asthme persistant, ils diminuent l'inflammation, les crises, les hospitalisations, et la mortalité. Ils agissent localement, avec peu d'effets systémiques à dose normale, mais il faut se rincer la bouche après pour éviter la candidose et l'enrouement, et utiliser une chambre d'inhalation chez l'enfant. Ils ne soulagent pas la crise, ils préviennent les crises, il faut les prendre tous les jours, même quand on va bien, c'est l'erreur la plus fréquente.</p>
<p><b>Antileucotriènes :</b> Montélukast, en comprimés, 1 fois par jour le soir, il bloque les leucotriènes, médiateurs de l'inflammation et du bronchospasme, utile en association, surtout chez l'enfant et en cas de rhinite allergique. Effets : troubles neuropsychiques, cauchemars, agitation, dépression, à surveiller, surtout chez l'enfant.</p>
<p><b>Biothérapies :</b> Omalizumab, anti-IgE, mépolizumab, anti-interleukine 5, pour l'asthme sévère allergique ou à éosinophiles, en injection sous-cutanée, en milieu spécialisé, très efficaces mais très chères.</p>
<p><b>Éducation :</b> Plan d'action écrit, éviter les déclencheurs, allergènes, tabac, froid, effort, technique d'inhalation vérifiée à chaque consultation, chambre d'inhalation, débitmètre de pointe, vaccination grippe et pneumocoque.</p>
<p><b>BPCO :</b> Bronchodilatateurs de longue durée, LABA plus LAMA, tiotropium, en première ligne, corticoïdes inhalés seulement si exacerbations fréquentes, car ils augmentent le risque de pneumonie dans la BPCO, arrêt du tabac, le seul traitement qui change l'évolution, réhabilitation respiratoire, oxygénothérapie si hypoxémie chronique, vaccination.</p>

<h2>3. ANTIHISTAMINIQUES ET ANAPHYLAXIE</h2>
<p>L'histamine, libérée par les mastocytes dans l'allergie, agit sur les récepteurs H1, démangeaisons, éternuements, rhinorrhée, urticaire, et H2, sécrétion acide gastrique.</p>
<p><b>Antihistaminiques H1 de 1ère génération :</b> Chlorphéniramine, hydroxyzine, prométhazine. Ils traversent la barrière hémato-encéphalique, ils donnent somnolence, troubles de la concentration, bouche sèche, constipation, rétention urinaire, effets anticholinergiques. Ils sont contre-indiqués chez le conducteur, le pilote, le travailleur en hauteur. L'hydroxyzine est aussi utilisée comme anxiolytique.</p>
<p><b>Antihistaminiques H1 de 2ème génération :</b> Cétirizine, loratadine, fexofénadine, desloratadine. Ils traversent peu le cerveau, ils donnent peu de somnolence, ils sont le premier choix pour la rhinite allergique, l'urticaire, la conjonctivite allergique. Ils ne traitent pas l'anaphylaxie, ils sont trop lents et trop faibles.</p>
<p><b>Anaphylaxie :</b> Réaction allergique grave, généralisée, avec atteinte de 2 organes ou plus, peau, urticaire, oedème, respiration, bronchospasme, oedème laryngé, circulation, hypotension, choc, et digestif, vomissements. C'est une urgence vitale, par libération massive d'histamine et de médiateurs. Le traitement est l'<b>adrénaline en intramusculaire</b>, dans la cuisse, 0,5 milligramme chez l'adulte, 0,01 milligramme par kilo chez l'enfant, à répéter toutes les 5 à 15 minutes si besoin, le plus tôt possible, elle vasoconstricte, elle dilate les bronches, elle stabilise les mastocytes. Les antihistaminiques et les corticoïdes ne remplacent jamais l'adrénaline, ils sont en 2ème ligne, pour les symptômes cutanés et pour prévenir la récidive biphasique. Le patient doit avoir un auto-injecteur d'adrénaline, Anapen, EpiPen, et un plan d'action, et être surveillé 6 à 24 heures, car une 2ème réaction peut survenir, réaction biphasique.</p>
<p><b>Antihistaminiques H2 :</b> Famotidine, ranitidine retirée, ils bloquent la sécrétion acide gastrique, moins puissants que les IPP, utilisés pour le reflux léger et la prévention des ulcères.</p>

<h2>4. MÉDICAMENTS DIGESTIFS - REFLUX ET ULCÈRE</h2>
<p><b>Antiacides :</b> Hydroxyde d'aluminium, de magnésium, carbonate de calcium, ils neutralisent l'acide déjà présent, effet immédiat mais court, pour les brûlures occasionnelles. Ils perturbent l'absorption des autres médicaments, il faut les prendre à distance, 2 heures, et le magnésium donne de la diarrhée, l'aluminium de la constipation.</p>
<p><b>Inhibiteurs de la pompe à protons, IPP :</b> Oméprazole, ésoméprazole, pantoprazole, lansoprazole. Ils bloquent de façon irréversible la pompe à protons des cellules pariétales gastriques, qui fabrique l'acide. Ils sont les plus puissants pour le reflux, l'ulcère, la gastrite, la prévention des ulcères sous AINS et anticoagulants. Ils se prennent le matin à jeun, 30 minutes avant le petit-déjeuner, 1 fois par jour, en cure de 4 à 8 semaines, pas à vie sauf indication, oesophagite sévère, syndrome de Zollinger-Ellison, prévention chez les patients à haut risque. Effets au long cours : hypomagnésémie, carence en B12, en fer, en calcium, fractures, infections digestives, Clostridioides, pneumonies, insuffisance rénale. Ils interagissent avec le clopidogrel, surtout l'oméprazole, qui bloque son activation par le CYP2C19, on préfère le pantoprazole.</p>
<p><b>Éradication d'Helicobacter pylori :</b> Bactérie qui cause la plupart des ulcères, quadrithérapie, IPP plus 3 antibiotiques, pendant 14 jours, avec test de contrôle après, pour éviter la résistance et la récidive.</p>
<p><b>Antiémétiques :</b> Métoclopramide, dompéridone, qui accélèrent la vidange gastrique, pour nausées et vomissements, mais avec un risque de syndrome extrapyramidal pour le métoclopramide, et d'allongement du QT pour la dompéridone. Ondansétron, anti-5HT3, pour les nausées de la chimiothérapie et post-opératoires, constipation, allongement du QT. Antihistaminiques, méclizine, et scopolamine en patch, pour le mal des transports.</p>
<p><b>Laxatifs :</b> Osmotiques, lactulose, macrogol, qui retiennent l'eau dans l'intestin, première intention, doux. Stimulants, séné, bisacodyl, qui stimulent la motricité, en cure courte, car ils irritent et donnent des crampes. Lubrifiants, paraffine, à éviter chez la personne âgée, risque d'inhalation. La constipation se traite d'abord par l'eau, les fibres, l'activité, pas par les laxatifs à vie.</p>
<p><b>Antidiarrhéiques :</b> Lopéramide, opioïde qui reste dans l'intestin, pour la diarrhée aiguë, jamais en cas de diarrhée sanglante, de fièvre, ou de colite à Clostridioides, déjà vu, et réhydratation orale, le traitement le plus important, avec des sels de réhydratation.</p>

<h2>5. HORMONES THYROÏDIENNES ET AUTRES HORMONES</h2>
<p><b>Hypothyroïdie :</b> Traitement par lévothyroxine, T4, 1 comprimé par jour, le matin à jeun, 30 minutes avant le petit-déjeuner, à la même heure, sans autre médicament, car le calcium, le fer, les antiacides bloquent l'absorption. La dose est adaptée selon la TSH, en 6 semaines, car la demi-vie est longue. Il ne faut jamais arrêter brutalement, ni changer de marque sans avis, car la biodisponibilité varie.</p>
<p><b>Hyperthyroïdie :</b> Antithyroïdiens, carbimazole, thiamazole, qui bloquent la fabrication des hormones thyroïdiennes, pendant 12 à 18 mois, avec surveillance de la numération, risque d'agranulocytose, fièvre, angine, urgence, et du bilan hépatique. Bêta-bloquants, propranolol, pour les symptômes, palpitations, tremblements, en attendant l'effet. Iode radioactif ou chirurgie en cas d'échec ou de récidive.</p>
<p><b>Corticoïdes de substitution :</b> Hydrocortisone pour l'insuffisance surrénalienne, déjà vu, avec fludrocortisone, minéralocorticoïde, qui retient le sodium.</p>
<p><b>Hormones sexuelles :</b> Contraception hormonale, oestroprogestatifs, qui bloquent l'ovulation, avec un risque de thrombose veineuse, surtout chez la fumeuse de plus de 35 ans, et d'hypertension, et progestatifs seuls, plus sûrs pour le risque thrombotique. Traitement hormonal de la ménopause, oestrogènes plus progestérone si utérus présent, pour les bouffées de chaleur, avec un risque de cancer du sein et de thrombose, à discuter. Testostérone pour l'hypogonadisme masculin, avec surveillance de la prostate et de l'hématocrite.</p>
<p><b>Insuline et glucagon :</b> Déjà vus en Module 5.</p>

<h2>6. EXAMENS ET SURVEILLANCE</h2>
<p><b>Débit expiratoire de pointe, spirométrie :</b> Pour l'asthme et la BPCO.</p>
<p><b>TSH, T4 libre :</b> Pour la thyroïde, 6 semaines après tout changement de dose.</p>
<p><b>Ionogramme, magnésium, B12 :</b> Sous IPP au long cours.</p>
<p><b>Test respiratoire à l'urée, test des selles :</b> Pour Helicobacter pylori.</p>
<p><b>Éducation thérapeutique :</b> Technique d'inhalation, plan d'action, auto-injecteur d'adrénaline.</p>

<h2>7. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Une femme de 28 ans, allergique aux arachides, mange par erreur un biscuit avec des cacahuètes. En 5 minutes, elle a des démangeaisons généralisées, un gonflement des lèvres, une voix rauque, des difficultés à respirer, des sifflements, des vomissements, et elle se sent mal, sa tension est à 80 sur 50, son pouls à 120.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic, et sa gravité ?</p>
<p>Q2 : Quel est le traitement en urgence, dans l'ordre ?</p>
<p>Q3 : Quelle est la prise en charge après l'urgence, et la prévention ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Anaphylaxie sévère, grade 3, par allergie à l'arachide.</b> Atteinte de 4 systèmes, peau, urticaire et oedème, respiration, oedème laryngé et bronchospasme, digestif, vomissements, et circulation, hypotension, choc anaphylactique, par libération massive d'histamine et de médiateurs par les mastocytes. C'est une urgence vitale, la mort survient par asphyxie, oedème laryngé, ou par choc, en quelques minutes.</p>
<p><b>R2 : Appeler les secours, allonger la patiente, jambes surélevées, sauf si elle vomit ou a du mal à respirer, alors position demi-assise.</b> Adrénaline en intramusculaire dans la cuisse, 0,5 milligramme, à répéter toutes les 5 à 15 minutes si pas d'amélioration, c'est le seul traitement qui sauve, elle vasoconstricte, elle dilate les bronches, elle stabilise les mastocytes. Oxygène, perfusion de sérum salé pour l'hypotension, nébulisation de salbutamol si bronchospasme persistant, corticoïdes et antihistaminiques en 2ème ligne, pour les symptômes cutanés et pour prévenir la récidive biphasique, mais jamais à la place de l'adrénaline. Surveillance en réanimation, car une 2ème réaction peut survenir 6 à 24 heures plus tard, réaction biphasique.</p>
<p><b>R3 : Bilan allergologique, avec tests cutanés et IgE spécifiques, 4 à 6 semaines après, pour confirmer l'allergie et chercher d'autres allergies croisées.</b> Éducation : éviction stricte de l'arachide, lecture des étiquettes, attention aux traces, aux restaurants, aux voyages, plan d'action écrit, 2 auto-injecteurs d'adrénaline toujours sur soi, avec formation de l'entourage, famille, école, travail, carte d'allergie, et suivi en allergologie pour discuter d'une désensibilisation orale à l'arachide, dans certains centres. La patiente doit être informée que les antihistaminiques seuls ne suffisent pas en cas d'anaphylaxie, et qu'il faut toujours utiliser l'adrénaline en premier.</p>

<h2>8. POINTS CLÉS À RETENIR</h2>
<p>✅ Asthme : SABA salbutamol pour la crise, CSI tous les jours pour le fond, jamais de LABA seul, se rincer la bouche après les CSI. BPCO : LABA plus LAMA, arrêt du tabac.</p>
<p>✅ Anaphylaxie : adrénaline en intramusculaire dans la cuisse, le plus tôt possible, à répéter, antihistaminiques et corticoïdes en 2ème ligne, jamais à la place. Surveillance 6 à 24 heures, réaction biphasique.</p>
<p>✅ IPP : le matin à jeun, cure de 4 à 8 semaines, pas à vie sauf indication, interactions avec le clopidogrel, carences au long cours. Antiacides à distance des autres médicaments.</p>
<p>✅ Lévothyroxine : le matin à jeun, seule, dose adaptée sur la TSH, jamais d'arrêt brutal. Antithyroïdiens : risque d'agranulocytose, fièvre et angine, urgence.</p>
<p>✅ Laxatifs : eau, fibres, activité d'abord. Lopéramide jamais en cas de diarrhée sanglante ou de colite à Clostridioides.</p>
<p>✅ Antihistaminiques de 1ère génération : somnolence, anticholinergiques, contre-indiqués chez le conducteur. 2ème génération : premier choix.</p>

<h2>9. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le traitement de première ligne de l'anaphylaxie est : A) Antihistaminique B) Adrénaline en intramusculaire C) Corticoïde. Réponse : B</p>
<p><b>Q2 :</b> Les corticoïdes inhalés se prennent : A) Seulement en crise B) Tous les jours, même quand on va bien C) 1 fois par semaine. Réponse : B</p>
<p><b>Q3 :</b> Les IPP se prennent : A) Le soir au coucher B) Le matin à jeun, 30 minutes avant le petit-déjeuner C) Avec les repas. Réponse : B</p>
<p><b>Q4 :</b> La lévothyroxine se prend : A) Avec le calcium B) Le matin à jeun, seule C) Le soir avec le repas. Réponse : B</p>
<p><b>Q5 :</b> Le signe que l'asthme est mal contrôlé est : A) Utilisation du salbutamol plus de 2 fois par semaine B) Utilisation des CSI tous les jours C) Une crise par an. Réponse : A</p>
</div>
{/* ============ PHARMACOLOGIE MODULE 8 : ANTIVIRAUX ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🦠 PHARMACOLOGIE - MODULE 8 : ANTIVIRAUX, ANTIFONGIQUES, ANTIPARASITAIRES ET VACCINS</h1>
<p style={{ textAlign: "center" }}>Module : Pharmacologie | Niveau : 1ère Année | Durée : 60 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer pourquoi les antiviraux sont plus difficiles que les antibiotiques</p>
<p>2. Citer les antiviraux du VIH, de l'hépatite B et C, de l'herpès et de la grippe</p>
<p>3. Citer les antifongiques et leurs toxicités</p>
<p>4. Citer les antiparasitaires : paludisme, amibiase, helminthiases</p>
<p>5. Expliquer le principe des vaccins et leurs types</p>
<p>6. Répondre à un cas clinique de paludisme et d'exposition au VIH</p>

<h2>📖 INTRODUCTION</h2>
<p>Les virus, les champignons et les parasites sont plus proches de nos cellules que les bactéries, ils utilisent nos machines pour se multiplier, il est donc plus difficile de les tuer sans nous tuer. Les traitements sont souvent plus toxiques, plus longs, et les résistances apparaissent vite, d'où l'importance des associations et de l'observance.</p>
<p>Le paludisme tue encore 600 000 personnes par an, surtout des enfants en Afrique, le VIH tue 600 000 personnes par an, les hépatites B et C tuent 1 million de personnes par an. Les médicaments de ce module ont transformé ces maladies, de mortelles en chroniques, ou en guérissables.</p>

<h2>1. ANTIVIRAUX - PRINCIPES</h2>
<p>Un virus n'a pas de métabolisme propre, il entre dans nos cellules, il utilise nos ribosomes, nos enzymes, pour fabriquer ses copies. Pour le bloquer, on doit bloquer une étape spécifique du virus, entrée, réplication, assemblage, sortie, sans bloquer nos propres cellules.</p>
<p>Les antiviraux sont souvent des analogues de nucléosides, faux nucléotides, qui bloquent la polymérase virale, ou des inhibiteurs d'enzymes virales, protéase, intégrase, neuraminidase. Ils sont souvent virostatiques, ils bloquent la multiplication, mais c'est le système immunitaire qui élimine le virus, d'où l'importance d'un système immunitaire intact.</p>
<p>La résistance virale apparaît vite, car les virus mutent beaucoup, surtout le VIH et l'hépatite C, d'où l'utilisation d'associations de 3 médicaments, trithérapie, qui bloquent 3 cibles différentes, pour éviter qu'un seul mutant résistant survive.</p>

<h2>2. VIH - TRAITEMENT ANTIRÉTROVIRAL</h2>
<p>Le VIH est un rétrovirus, il transforme son ARN en ADN, par la transcriptase inverse, il intègre cet ADN dans notre ADN, par l'intégrase, et il fabrique ses protéines par la protéase. Il détruit les lymphocytes CD4, d'où l'immunodépression, le SIDA, infections opportunistes, cancers.</p>
<p>Le traitement antirétroviral, TAR, associe en général 3 médicaments : 2 inhibiteurs nucléosidiques de la transcriptase inverse, INTI, ténofovir, emtricitabine, lamivudine, abacavir, zidovudine, plus 1 inhibiteur d'intégrase, dolutégravir, raltégravir, ou 1 inhibiteur non nucléosidique, éfavirenz, névirapine, ou 1 inhibiteur de protéase, lopinavir, darunavir, boosté par le ritonavir.</p>
<p>Les INTI sont des faux nucléotides, ils bloquent la transcriptase inverse, mais ils peuvent aussi bloquer notre ADN polymérase mitochondriale, d'où toxicité mitochondriale, acidose lactique, stéatose hépatique, neuropathie, surtout avec les anciens, stavudine, didanosine. Le ténofovir peut donner une insuffisance rénale et une ostéoporose, à surveiller. L'abacavir peut donner une réaction d'hypersensibilité grave, liée au gène HLA-B57, on teste avant de le prescrire.</p>
<p>Les inhibiteurs d'intégrase, dolutégravir, sont maintenant le premier choix, très efficaces, bonne tolérance, peu d'interactions, mais prise de poids et troubles neuropsychiques, insomnie, dépression, à surveiller. Les inhibiteurs de protéase donnent des troubles métaboliques, hyperlipidémie, diabète, lipodystrophie, et beaucoup d'interactions par le CYP3A4, car ils sont boostés par le ritonavir, inhibiteur puissant.</p>
<p>Le traitement ne guérit pas le VIH, car le virus reste intégré dans les réservoirs, mais il rend la charge virale indétectable, il restaure les CD4, il prévient le SIDA, et il empêche la transmission, indétectable égale intransmissible, U égale U. Il doit être pris à vie, sans interruption, avec une observance parfaite, sinon le virus redevient détectable et résistant.</p>
<p>La <b>prophylaxie pré-exposition, PrEP</b>, ténofovir plus emtricitabine, en comprimés, pour les personnes à haut risque, réduit le risque d'infection de plus de 90 pour cent si elle est bien prise. La <b>prophylaxie post-exposition, PPE</b>, doit être commencée le plus tôt possible, dans les 72 heures, après un rapport non protégé, une piqûre d'aiguille, une agression, pendant 28 jours, avec suivi.</p>

<h2>3. HÉPATITES VIRALES, HERPÈS, GRIPPE</h2>
<p><b>Hépatite B :</b> Traitement par ténofovir ou entécavir, en comprimés, à vie ou au long cours, qui bloquent la polymérase virale, ils contrôlent le virus mais ne l'éliminent pas, car l'ADN viral reste dans le noyau. Vaccination, le meilleur traitement, très efficace, obligatoire chez le nourrisson dans la plupart des pays. L'interféron, ancien, avec beaucoup d'effets secondaires, dépression, syndrome grippal, est rarement utilisé.</p>
<p><b>Hépatite C :</b> Révolution, les antiviraux à action directe, sofosbuvir, velpatasvir, glecaprévir, en comprimés, pendant 8 à 12 semaines, guérissent plus de 95 pour cent des patients, sans interféron, avec peu d'effets secondaires. C'est l'une des plus grandes avancées de la médecine moderne. Il faut dépister, car l'hépatite C est souvent silencieuse, et traiter avant la cirrhose et le cancer du foie.</p>
<p><b>Herpès :</b> Aciclovir, valaciclovir, en comprimés ou en perfusion, pour l'herpès génital, labial, l'encéphalite herpétique, le zona, la varicelle grave. Ils sont activés par une enzyme virale, la thymidine kinase, d'où leur sélectivité, ils bloquent l'ADN polymérase virale. Effets : insuffisance rénale si déshydratation et perfusion trop rapide, il faut bien hydrater, troubles neurologiques à forte dose. Le traitement de l'encéphalite herpétique est une urgence, aciclovir en perfusion dans les heures, sans attendre la confirmation, sinon séquelles neurologiques ou mort.</p>
<p><b>Grippe :</b> Oseltamivir, Tamiflu, inhibiteur de la neuraminidase, qui bloque la sortie du virus de la cellule, efficace si commencé dans les 48 premières heures, surtout chez les patients à risque, personnes âgées, femmes enceintes, immunodéprimés. Il ne remplace pas la vaccination, qui reste le meilleur moyen de prévention. Les autres antiviraux de la grippe, zanamivir en inhalation, baloxavir, sont réservés.</p>
<p><b>Autres :</b> Le remdésivir, pour le Covid grave, en perfusion, le nirmatrelvir plus ritonavir, Paxlovid, pour le Covid précoce chez les patients à risque, avec beaucoup d'interactions par le ritonavir, le ganciclovir pour le cytomégalovirus, CMV, chez l'immunodéprimé, avec un risque de myélosuppression, anémie, leucopénie.</p>

<h2>4. ANTIFONGIQUES</h2>
<p>Les champignons sont des eucaryotes, comme nous, avec des membranes et des noyaux, il est difficile de les tuer sans nous tuer. Les antifongiques ciblent l'ergostérol, un lipide de la membrane fongique, absent chez nous, ou la paroi fongique, bêta-glucane, absente chez nous.</p>
<p><b>Azolés :</b> Fluconazole, itraconazole, voriconazole, posaconazole, en comprimés ou en perfusion. Ils bloquent la synthèse de l'ergostérol, par le CYP fongique. Indications : candidoses, mycoses cutanées, aspergilloses. Effets : hépatotoxicité, allongement du QT, interactions majeures, car ils inhibent le CYP3A4, comme le kétoconazole, déjà vu. Le fluconazole est tératogène à forte dose, contre-indiqué pendant la grossesse.</p>
<p><b>Polyènes :</b> Amphotéricine B, en perfusion, elle se lie à l'ergostérol et crée des pores dans la membrane, le champignon meurt, mais elle se lie aussi un peu à notre cholestérol, d'où toxicité rénale, fièvre, frissons, hypokaliémie. Réservée aux mycoses systémiques graves, cryptococcose, mucormycose, en milieu hospitalier, avec hydratation et surveillance rénale. La forme liposomale est moins toxique.</p>
<p><b>Échinocandines :</b> Caspofongine, micafongine, en perfusion, elles bloquent la synthèse du bêta-glucane de la paroi, très sélectives, bonne tolérance, pour les candidoses invasives et l'aspergillose. C'est le premier choix pour les candidoses graves en réanimation.</p>
<p><b>Autres :</b> Terbinafine, en comprimés, pour les mycoses des ongles, onychomycoses, pendant 3 mois, avec surveillance hépatique, griséofulvine, ancienne, pour les teignes, flucytosine, en association, pour la cryptococcose.</p>

<h2>5. ANTIPARASITAIRES - PALUDISME</h2>
<p><b>Paludisme :</b> Parasite Plasmodium, transmis par le moustique Anophèle, qui détruit les globules rouges, fièvre, frissons, sueurs, anémie, splénomégalie, et dans les formes graves, coma, convulsions, insuffisance rénale, détresse respiratoire, surtout à Plasmodium falciparum, chez l'enfant et la femme enceinte. Diagnostic par goutte épaisse, frottis, test rapide, TDR, qui détecte l'antigène.</p>
<p>Traitement de l'accès simple : combinaisons à base d'artémisinine, ACT, artéméther plus luméfantrine, ou artésunate plus amodiaquine, pendant 3 jours, très efficaces, avec des effets secondaires digestifs. Traitement de l'accès grave : artésunate en perfusion, en urgence, puis relais par ACT, plus réanimation, pour le coma, l'hypoglycémie, l'anémie, l'acidose. La chloroquine, ancienne, n'est plus efficace dans la plupart des régions, par résistance, sauf pour Plasmodium vivax dans certaines régions. La primaquine, pour éliminer les formes dormantes de vivax et ovale dans le foie, hypnozoïtes, qui donnent des rechutes, mais elle donne une hémolyse en cas de déficit en G6PD, il faut tester avant.</p>
<p>Prévention : moustiquaires imprégnées, répulsifs, vêtements longs, chimioprophylaxie pour les voyageurs, atovaquone plus proguanil, Malarone, ou doxycycline, ou méfloquine, avec des effets secondaires neuropsychiques pour la méfloquine, à commencer avant le départ et à poursuivre après le retour. Vaccins antipaludiques, RTS,S et R21, pour les enfants en zone d'endémie, efficacité modérée, mais qui sauvent des vies en association avec les autres mesures.</p>
<p><b>Amibiase :</b> Métronidazole, pour la dysenterie amibienne et l'abcès hépatique, plus un amebicide de contact, tiliquinol, pour éliminer les kystes. <b>Giardiase :</b> Métronidazole. <b>Trichomonase :</b> Métronidazole, traitement du partenaire.</p>
<p><b>Helminthiases, vers :</b> Albendazole, mébendazole, pour les oxyures, ascaris, ankylostomes, trichocéphales, en dose unique, avec des effets digestifs. Praziquantel, pour la bilharziose, schistosomiase, et les ténias, en dose unique. Ivermectine, pour l'onchocercose, cécité des rivières, et la gale, avec des effets neurologiques si la charge parasitaire est élevée.</p>
<p><b>Leishmaniose, trypanosomiase, maladie de Chagas :</b> Traitements spécialisés, en milieu hospitalier, avec des médicaments toxiques, amphotéricine B, antimoine, benznidazole, à discuter en centre de référence.</p>

<h2>6. VACCINS</h2>
<p>Un vaccin entraîne le système immunitaire à reconnaître un microbe, sans donner la maladie, pour qu'il réponde plus vite et plus fort lors d'une vraie infection. C'est l'intervention de santé publique la plus efficace après l'eau potable, avec des millions de vies sauvées par an.</p>
<p><b>Types de vaccins :</b> Vivants atténués, ROR, fièvre jaune, BCG, varicelle, très efficaces, mais contre-indiqués chez l'immunodéprimé et la femme enceinte, car le microbe atténué peut redevenir pathogène. Inactivés, polio injectable, hépatite A, grippe, coqueluche, avec un microbe tué, plus sûrs, mais moins durables, avec des rappels. Sous-unitaires, hépatite B, HPV, avec une partie du microbe, protéine, très sûrs. Anatoxines, tétanos, diphtérie, avec une toxine inactivée. ARN messager, Covid, avec un ARNm qui fait fabriquer la protéine du virus par nos cellules, sans intégration dans l'ADN, très efficaces et rapides à fabriquer.</p>
<p>Les vaccins contiennent un adjuvant, aluminium, qui renforce la réponse immunitaire, et parfois un conservateur, pour éviter la contamination. Ils ne contiennent pas de mercure à dose toxique, ni de puces, ni de virus vivants du Covid, ce sont des idées fausses qui tuent.</p>
<p>Effets secondaires : locaux, douleur, rougeur, fièvre, fatigue, pendant 1 à 2 jours, c'est le signe que le système immunitaire répond. Réactions graves, anaphylaxie, 1 sur 1 million, d'où la surveillance de 15 minutes après la vaccination, avec de l'adrénaline disponible. Les vaccins ne donnent pas l'autisme, des dizaines d'études avec des millions d'enfants l'ont prouvé.</p>
<p>Calendrier vaccinal : nourrisson, diphtérie, tétanos, coqueluche, polio, Hib, hépatite B, pneumocoque, ROR, méningocoque, puis rappels, adolescent, HPV, pour prévenir le cancer du col, et adulte, tétanos tous les 10 ans, grippe chaque année chez les personnes à risque, pneumocoque, zona, Covid.</p>

<h2>7. EXAMENS ET SURVEILLANCE</h2>
<p><b>Charge virale, CD4 :</b> Pour le VIH, tous les 3 à 6 mois.</p>
<p><b>Fonction rénale, hépatique, bilan lipidique :</b> Sous antirétroviraux.</p>
<p><b>Goutte épaisse, frottis, TDR :</b> Pour le paludisme, avant et après traitement.</p>
<p><b>Test de G6PD :</b> Avant la primaquine et certains antipaludiques.</p>
<p><b>Test de grossesse :</b> Avant certains antifongiques et antiparasitaires.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un homme de 30 ans, infirmier, se pique avec une aiguille souillée par le sang d'un patient VIH positif, avec une charge virale élevée, non traité. Il arrive aux urgences 2 heures après l'accident. Il n'est pas vacciné contre l'hépatite B. Il est anxieux, il demande ce qu'on peut faire.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le risque, et que faut-il faire en urgence ?</p>
<p>Q2 : Quel est le traitement de la prophylaxie post-exposition au VIH ?</p>
<p>Q3 : Quelle est la prévention des accidents d'exposition au sang ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Accident d'exposition au sang, AES, avec un risque de transmission du VIH, de l'hépatite B et de l'hépatite C.</b> Le risque de transmission du VIH après une piqûre avec une aiguille creuse est d'environ 0,3 pour cent, il augmente si la plaie est profonde, si l'aiguille est visiblement souillée de sang, si le patient source a une charge virale élevée, si l'aiguille a été dans une veine. Le risque d'hépatite B est beaucoup plus élevé, jusqu'à 30 pour cent si le patient source est Ag HBs positif et que la victime n'est pas vaccinée. Le risque d'hépatite C est d'environ 3 pour cent. En urgence, laver la plaie à l'eau et au savon, ne pas faire saigner, ne pas mettre de désinfectant agressif, déclarer l'accident, faire un bilan, sérologies VIH, VHB, VHC, du patient source avec son consentement, et de la victime, test de grossesse, et commencer la prophylaxie sans attendre les résultats si le risque est élevé, car chaque heure compte.</p>
<p><b>R2 : Prophylaxie post-exposition au VIH, PPE, à commencer le plus tôt possible, idéalement dans les 4 premières heures, et au maximum dans les 72 heures, pendant 28 jours.</b> Trithérapie, ténofovir plus emtricitabine plus dolutégravir, ou raltégravir, avec une bonne tolérance, à prendre sans interruption, avec un suivi, bilan rénal, hépatique, charge virale, sérologies à 6 semaines, 3 mois, 6 mois. Pour l'hépatite B, comme il n'est pas vacciné, immunoglobulines anti-HBs en urgence, plus vaccination contre l'hépatite B, en 3 doses, avec un contrôle des anticorps. Pour l'hépatite C, pas de prophylaxie, mais surveillance, avec un test ARN à 4 semaines, et traitement par antiviraux à action directe si infection confirmée, qui guérit plus de 95 pour cent.</p>
<p><b>R3 : Prévention des AES : ne jamais recapuchonner une aiguille, utiliser des dispositifs de sécurité, aiguilles rétractables, conteneurs à objets piquants à portée de main, gants, lunettes si projection, vaccination obligatoire contre l'hépatite B pour tous les soignants, formation, et déclaration systématique de tout AES, pour la prise en charge et pour améliorer les pratiques.</b> Le patient source doit être informé et testé avec son consentement, et la victime doit bénéficier d'un soutien psychologique, car l'attente des résultats est très angoissante. L'observance de la PPE est critique, il faut expliquer les effets secondaires, nausées, fatigue, et encourager à terminer les 28 jours.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Antiviraux bloquent une enzyme virale, souvent en association de 3 pour éviter la résistance. VIH, TAR à vie, indétectable égale intransmissible, PrEP et PPE.</p>
<p>✅ Hépatite C guérissable en 8 à 12 semaines par antiviraux à action directe, plus de 95 pour cent. Hépatite B contrôlée par ténofovir, vaccinée. Herpès, aciclovir, urgence pour l'encéphalite. Grippe, oseltamivir dans les 48 heures.</p>
<p>✅ Antifongiques : azolés ergostérol, interactions CYP3A4, amphotéricine B toxique rénale, échinocandines paroi, bonne tolérance.</p>
<p>✅ Paludisme : ACT 3 jours pour l'accès simple, artésunate en perfusion pour l'accès grave, primaquine pour vivax, test G6PD avant. Prévention, moustiquaires, chimioprophylaxie.</p>
<p>✅ Vaccins : vivants atténués contre-indiqués chez l'immunodéprimé, inactivés, sous-unitaires, ARN messager, sans intégration dans l'ADN. Effets locaux bénins, anaphylaxie 1 sur 1 million, surveillance 15 minutes.</p>
<p>✅ AES : laver, déclarer, PPE VIH dans les 72 heures, 28 jours, immunoglobulines et vaccin pour l'hépatite B, surveillance pour l'hépatite C.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le traitement du VIH associe en général : A) 1 médicament B) 3 médicaments C) 5 médicaments. Réponse : B</p>
<p><b>Q2 :</b> L'hépatite C se guérit en : A) 1 jour B) 8 à 12 semaines par antiviraux à action directe C) Jamais. Réponse : B</p>
<p><b>Q3 :</b> Le traitement de l'accès grave au paludisme est : A) Chloroquine B) Artésunate en perfusion C) Métronidazole. Réponse : B</p>
<p><b>Q4 :</b> Avant la primaquine, on teste : A) La glycémie B) Le G6PD C) La TSH. Réponse : B</p>
<p><b>Q5 :</b> La PPE au VIH doit commencer : A) Dans les 72 heures, idéalement 4 heures B) Après 1 semaine C) Après 1 mois. Réponse : A</p>
</div>
{/* ============ PHARMACOLOGIE MODULE 9 : ANTICANCEREUX ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🎗️ PHARMACOLOGIE - MODULE 9 : ANTICANCEREUX, IMMUNOSUPPRESSEURS ET TOXICOLOGIE</h1>
<p style={{ textAlign: "center" }}>Module : Pharmacologie | Niveau : 1ère Année | Durée : 60 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer le principe de la chimiothérapie et ses toxicités</p>
<p>2. Citer les thérapies ciblées et les immunothérapies</p>
<p>3. Expliquer les immunosuppresseurs et le rejet de greffe</p>
<p>4. Expliquer les principes de la toxicologie : antidotes, décontamination</p>
<p>5. Citer les antidotes des principales intoxications</p>
<p>6. Répondre à un cas clinique d'intoxication au monoxyde de carbone et à la digoxine</p>

<h2>📖 INTRODUCTION</h2>
<p>La chimiothérapie tue les cellules qui se divisent vite, cancéreuses, mais aussi normales, moelle, cheveux, intestin. Les thérapies ciblées et les immunothérapies ont révolutionné le cancer, en attaquant une mutation précise ou en réveillant le système immunitaire. Les immunosuppresseurs permettent les greffes, mais au prix d'infections et de cancers.</p>
<p>La toxicologie, c'est la science des poisons, avec une règle : toute substance est un poison, c'est la dose qui fait le poison. Ce module te donne les antidotes à connaître par coeur pour l'examen et pour les urgences.</p>

<h2>1. CHIMIOTHÉRAPIE - PRINCIPES</h2>
<p>La chimiothérapie utilise des médicaments cytotoxiques, qui tuent les cellules en division, en bloquant la réplication de l'ADN, la division cellulaire, ou la fabrication des protéines. Elle est donnée en cures, avec des intervalles, pour laisser la moelle et les muqueuses récupérer, et en associations, pour éviter la résistance.</p>
<p>Les toxicités sont prédictibles, car elles touchent les tissus qui se renouvellent vite : <b>moelle osseuse</b>, leucopénie, neutropénie, infections, anémie, thrombopénie, saignements, avec un nadir, point le plus bas, 7 à 14 jours après la cure, d'où la surveillance de la numération. <b>Tube digestif</b>, nausées, vomissements, mucite, aphtes, diarrhée. <b>Cheveux</b>, alopécie, réversible, très mal vécue. <b>Gonades</b>, infertilité, d'où la préservation de la fertilité avant le traitement, congélation de sperme ou d'ovocytes. <b>Foetus</b>, tératogénicité, contraception obligatoire pendant et après le traitement.</p>
<p>Les nausées sont prévenues par les antiémétiques, ondansétron, aprépitant, corticoïdes, en association, avant la chimiothérapie. La neutropénie fébrile, fièvre avec neutrophiles très bas, est une urgence, antibiotiques à large spectre en moins d'une heure, sans attendre les résultats, car le patient n'a plus de défense.</p>

<h2>2. FAMILLES DE CHIMIOTHÉRAPIE</h2>
<p><b>Agents alkylants :</b> Cyclophosphamide, chlorambucil, cisplatine. Ils se lient à l'ADN et le cassent, en créant des ponts entre les brins. Toxicités : myélosuppression, nausées, cystite hémorragique pour le cyclophosphamide, par un métabolite, l'acroléine, prévenue par le mesna, qui neutralise l'acroléine, et par une hydratation abondante. Le cisplatine donne une néphrotoxicité, une ototoxicité, et des nausées majeures, avec hydratation et antiémétiques.</p>
<p><b>Antimétabolites :</b> Méthotrexate, 5-fluorouracile, cytarabine, gemcitabine. Ce sont des faux nucléotides ou des bloqueurs des folates, qui bloquent la synthèse de l'ADN. Le méthotrexate bloque la dihydrofolate réductase, donc les folates, il est utilisé dans les leucémies, les lymphomes, mais aussi, à faible dose, dans la polyarthrite rhumatoïde et le psoriasis, avec de l'acide folique pour diminuer les effets secondaires. Toxicités : myélosuppression, mucite, hépatotoxicité, pneumopathie, tératogénicité. Antidote : acide folinique, leucovorine, qui contourne le blocage. Le 5-fluorouracile donne une mucite, une diarrhée, une cardiotoxicité, et une toxicité accrue chez les patients avec un déficit en DPD, enzyme qui le dégrade, on teste avant.</p>
<p><b>Anthracyclines :</b> Doxorubicine, épirubicine. Elles s'intercalent dans l'ADN et bloquent la topoisomérase, très efficaces, mais cardiotoxiques, dose cumulée maximale, insuffisance cardiaque, irréversible, avec surveillance de la fraction d'éjection, et coloration rouge des urines, à ne pas confondre avec une hématurie.</p>
<p><b>Poisons du fuseau :</b> Vincristine, vinblastine, paclitaxel, docétaxel. Ils bloquent les microtubules, donc la division cellulaire. La vincristine donne une neuropathie, paresthésies, constipation, et ne doit jamais être donnée en intrathécale, dans le liquide céphalorachidien, c'est mortel, elle est réservée à la voie intraveineuse. Le paclitaxel donne une neuropathie, une myélosuppression, et des réactions allergiques, d'où une prémédication par corticoïdes et antihistaminiques.</p>
<p><b>Autres :</b> Bléomycine, toxicité pulmonaire, fibrose, inhibiteurs de la topoisomérase, irinotécan, diarrhée, etoposide, alopécie.</p>

<h2>3. THÉRAPIES CIBLÉES ET IMMUNOTHÉRAPIES</h2>
<p>Les <b>thérapies ciblées</b> bloquent une protéine précise de la cellule cancéreuse, mutée ou surexprimée, avec moins de toxicité que la chimiothérapie, mais avec des résistances. Les anticorps monoclonaux, qui se terminent en mab, trastuzumab, anti-HER2, pour le cancer du sein HER2 positif, rituximab, anti-CD20, pour les lymphomes, bévacizumab, anti-VEGF, qui bloque la fabrication des vaisseaux de la tumeur, avec un risque d'hypertension, de saignements, de perforation intestinale. Les inhibiteurs de tyrosine kinase, qui se terminent en nib, imatinib, pour la leucémie myéloïde chronique avec chromosome Philadelphie, qui a transformé une leucémie mortelle en maladie chronique, erlotinib, pour le cancer du poumon avec mutation EGFR, avec des éruptions cutanées et des diarrhées.</p>
<p>Les <b>immunothérapies</b> réveillent le système immunitaire, qui était freiné par la tumeur. Les inhibiteurs de points de contrôle, anti-PD1, nivolumab, pembrolizumab, et anti-CTLA4, ipilimumab, bloquent les freins du système immunitaire, les lymphocytes T attaquent la tumeur, avec des réponses durables, parfois des guérisons, mais avec des effets auto-immuns, colite, pneumopathie, hépatite, thyroïdite, hypophysite, qui peuvent être graves et qui imposent l'arrêt et des corticoïdes.</p>
<p>Les <b>CAR-T</b>, cellules T modifiées en laboratoire pour reconnaître la tumeur, sont une révolution pour certaines leucémies et lymphomes résistants, mais avec un risque de syndrome de relargage des cytokines, fièvre, hypotension, choc, et de toxicité neurologique, en réanimation.</p>
<p>L'<b>hormonothérapie</b> bloque les hormones qui nourrissent certains cancers : tamoxifène, qui bloque les récepteurs aux oestrogènes, pour le cancer du sein, avec un risque de thrombose et de cancer de l'endomètre, inhibiteurs de l'aromatase, létrozole, anastrozole, qui bloquent la fabrication d'oestrogènes chez la femme ménopausée, avec ostéoporose et douleurs articulaires, analogues de la GnRH, pour le cancer de la prostate, qui bloquent la testostérone, avec bouffées de chaleur, ostéoporose, syndrome métabolique.</p>

<h2>4. IMMUNOSUPPRESSEURS ET GREFFES</h2>
<p>Après une greffe, rein, foie, coeur, poumon, le système immunitaire reconnaît l'organe comme étranger et le rejette. Les immunosuppresseurs bloquent cette réponse, à vie, au prix d'infections, de cancers, et de toxicités.</p>
<p><b>Corticoïdes :</b> Prednisone, en induction et en poussée de rejet, déjà vu, avec tous leurs effets secondaires.</p>
<p><b>Inhibiteurs de la calcineurine :</b> Ciclosporine, tacrolimus. Ils bloquent l'activation des lymphocytes T, très efficaces, mais néphrotoxiques, hypertensifs, diabétogènes, neurotoxiques, tremblements, avec une marge étroite, surveillance des concentrations, et beaucoup d'interactions par le CYP3A4, pamplemousse, kétoconazole, qui augmentent les concentrations, rifampicine, qui les diminue et fait rejeter la greffe.</p>
<p><b>Antiprolifératifs :</b> Mycophénolate, azathioprine. Ils bloquent la prolifération des lymphocytes, avec un risque de myélosuppression, d'infections, de diarrhée pour le mycophénolate, d'hépatotoxicité pour l'azathioprine, et de tératogénicité, contraception obligatoire.</p>
<p><b>Autres :</b> Sirolimus, évérolimus, inhibiteurs de mTOR, pour les greffes rénales, avec un risque de pneumopathie et de retard de cicatrisation, basiliximab, anticorps anti-récepteur de l'interleukine 2, en induction, et immunoglobulines antilymphocytaires, pour les rejets sévères.</p>
<p>La prévention du rejet repose sur l'observance parfaite, un seul oubli peut faire rejeter la greffe, la vaccination, éviter les infections, et la surveillance des concentrations, de la fonction rénale, de la glycémie, de la tension, et des cancers cutanés, très fréquents chez les transplantés, avec protection solaire.</p>

<h2>5. TOXICOLOGIE - PRINCIPES</h2>
<p>La toxicologie a 4 étapes : <b>1. Évaluer</b>, quoi, combien, quand, avec quels symptômes, avec les boîtes, les ordonnances, les témoins, et appeler le centre antipoison. <b>2. Soutenir</b>, ABC, voies aériennes, respiration, circulation, oxygène, perfusion, monitorage, glycémie, ECG, car la plupart des intoxications se traitent par le soutien, pas par un antidote. <b>3. Décontaminer</b>, charbon activé, 1 gramme par kilo, dans l'heure, si le patient est conscient ou protégé, et si le toxique est adsorbable, jamais pour les caustiques, les hydrocarbures, le fer, le lithium, le potassium, et jamais chez un patient somnolent sans protection des voies aériennes, risque d'inhalation. <b>4. Antidote</b>, seulement pour certaines intoxications, et élimination, alcalinisation des urines, hémodialyse, pour les toxiques dialysables, méthanol, éthylène glycol, salicylés, lithium, valproate.</p>
<p>Ne jamais faire vomir, ne jamais donner de lait, ne jamais attendre les signes pour traiter une intoxication au paracétamol, au fer, au méthanol, car les signes arrivent trop tard.</p>

<h2>6. TABLEAU DES ANTIDOTES À CONNAÎTRE PAR COEUR</h2>
<p><b>Paracétamol :</b> N-acétylcystéine, NAC, dans les 8 heures.</p>
<p><b>Opioïdes :</b> Naloxone, à répéter, surveillance 6 à 24 heures.</p>
<p><b>Benzodiazépines :</b> Flumazénil, en milieu hospitalier, risque de convulsions.</p>
<p><b>Anticoagulants :</b> Vitamine K et PCC pour les AVK, protamine pour l'héparine, idarucizumab pour le dabigatran, andexanet pour les anti-Xa.</p>
<p><b>Antiplaquettaires :</b> Pas d'antidote spécifique, transfusion de plaquettes, desmopressine.</p>
<p><b>Bêta-bloquants :</b> Glucagon, qui contourne le récepteur, calcium, insuline-glucose.</p>
<p><b>Inhibiteurs calciques :</b> Calcium, glucagon, insuline-glucose, en réanimation.</p>
<p><b>Digoxine :</b> Anticorps antidigoxine, Fab, en cas de trouble du rythme grave ou d'hyperkaliémie, plus atropine, et éviter le calcium en perfusion, qui aggrave la toxicité.</p>
<p><b>Organophosphorés :</b> Atropine, à forte dose, plus pralidoxime, oxime, tôt, avant le vieillissement de l'enzyme.</p>
<p><b>Cyanure :</b> Hydroxocobalamine, vitamine B12, qui capte le cyanure, plus thiosulfate, en réanimation.</p>
<p><b>Monoxyde de carbone :</b> Oxygène pur à haut débit, et oxygénothérapie hyperbare dans les formes graves.</p>
<p><b>Méthanol et éthylène glycol :</b> Éthanol ou fomépizole, qui bloquent l'alcool déshydrogénase, plus hémodialyse, pour éliminer le toxique et l'acidose. L'éthylène glycol, antigel, donne des cristaux d'oxalate dans les urines et une insuffisance rénale.</p>
<p><b>Fer :</b> Déféroxamine, qui chélate le fer, en perfusion, urines roses.</p>
<p><b>Méthotrexate :</b> Acide folinique, leucovorine, qui contourne le blocage.</p>
<p><b>Warfarine, déjà vu, et héparine, déjà vu.</b></p>
<p><b>Anticholinergiques, atropine, antidépresseurs tricycliques :</b> Physostigmine, en milieu spécialisé, avec prudence, car elle peut donner des convulsions et des troubles du rythme.</p>
<p><b>Magnésium :</b> Calcium, en perfusion, qui antagonise le magnésium.</p>

<h2>7. EXAMENS EN TOXICOLOGIE</h2>
<p><b>Glycémie, ionogramme, gaz du sang, lactate, ECG, osmolarité :</b> Pour toutes les intoxications, avec calcul du trou anionique et du trou osmolaire, pour le méthanol et l'éthylène glycol.</p>
<p><b>Dosages spécifiques :</b> Paracétamolémie, salicylémie, digoxinémie, lithémie, carboxyhémoglobine, méthémoglobine.</p>
<p><b>Bilan hépatique, rénal, coagulation :</b> Pour les intoxications graves.</p>
<p><b>Scanner cérébral :</b> En cas de coma, de convulsions, de traumatisme, pour éliminer une autre cause.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Une femme de 78 ans, sous digoxine pour une fibrillation atriale, et sous furosémide, diurétique, est amenée aux urgences pour nausées, vomissements, vision jaune, confusion, et un pouls à 38, avec des extrasystoles. Sa créatinine est élevée, son potassium est à 2,8, sa digoxinémie est à 4, très élevée. Sa fille dit qu'elle a pris 2 fois sa dose hier, car elle avait oublié si elle l'avait prise.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic, et les facteurs favorisants ?</p>
<p>Q2 : Explique la toxicité de la digoxine.</p>
<p>Q3 : Quel est le traitement, et la prévention ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Intoxication à la digoxine, digitalique, avec toxicité cardiaque et extracardiaque.</b> Facteurs favorisants : âge, 78 ans, insuffisance rénale, qui diminue l'élimination de la digoxine, hypokaliémie à 2,8 par le furosémide, qui augmente la fixation de la digoxine sur la pompe sodium-potassium, déshydratation, et double dose par oubli. La digoxine a une marge thérapeutique très étroite, entre 0,8 et 2, une petite erreur de dose suffit à intoxiquer.</p>
<p><b>R2 : La digoxine bloque la pompe sodium-potassium ATPase, dans le coeur et les autres cellules.</b> Le sodium s'accumule dans la cellule, l'échangeur sodium-calcium fait entrer plus de calcium, la force de contraction augmente, effet inotrope positif, mais à forte dose, le calcium s'accumule, l'excitabilité augmente, troubles du rythme, extrasystoles, tachycardie ventriculaire, fibrillation ventriculaire, et le noeud auriculo-ventriculaire est bloqué, bradycardie à 38, bloc. En dehors du coeur, nausées, vomissements, anorexie, par stimulation du centre du vomissement, vision jaune, halos, troubles de la vision des couleurs, par toxicité rétinienne, confusion, délirium, par toxicité cérébrale, surtout chez la personne âgée. L'hyperkaliémie, qui apparaît dans les intoxications aiguës massives, est un signe de gravité, car le potassium sort des cellules quand la pompe est bloquée.</p>
<p><b>R3 : Urgence, réanimation, monitorage ECG continu, arrêter la digoxine et le furosémide, corriger le potassium, avec prudence, car une correction trop rapide peut aggraver les troubles du rythme, corriger le magnésium, éviter le calcium en perfusion, qui aggrave la toxicité en augmentant le calcium intracellulaire, et donner les anticorps antidigoxine, Fab, qui captent la digoxine dans le sang et la retirent des tissus, en cas de trouble du rythme grave, de bradycardie symptomatique, d'hyperkaliémie, ou de digoxinémie très élevée.</b> Atropine pour la bradycardie, stimulation cardiaque si nécessaire, charbon activé si ingestion récente et patient protégé. Surveillance prolongée, car la digoxine redistribue. Prévention : pilulier, avec les doses par jour, jamais de double dose si oubli, on saute la dose, contrôle régulier de la digoxinémie, de la créatinine, du potassium, surtout après tout changement de traitement, diurétique, amiodarone, qui augmente la digoxine, et éducation du patient et de la famille, avec une liste écrite des médicaments, et une alarme pour ne pas oublier.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Chimiothérapie : tue les cellules qui se divisent vite, moelle, intestin, cheveux, gonades. Neutropénie fébrile, urgence, antibiotiques en moins d'une heure. Méthotrexate, antidote acide folinique. Cyclophosphamide, cystite hémorragique, mesna. Anthracyclines, cardiotoxicité cumulée.</p>
<p>✅ Thérapies ciblées : anticorps en mab, inhibiteurs en nib, moins de toxicité, mais résistances. Immunothérapies : anti-PD1 et anti-CTLA4, effets auto-immuns graves, colite, pneumopathie, hépatite.</p>
<p>✅ Immunosuppresseurs : ciclosporine et tacrolimus, néphrotoxiques, marge étroite, interactions CYP3A4, observance parfaite, un oubli peut faire rejeter la greffe.</p>
<p>✅ Toxicologie : ABC, soutien, charbon activé dans l'heure si protégé, jamais de vomissement provoqué, antidotes à connaître par coeur, centre antipoison.</p>
<p>✅ Digoxine : marge étroite, hypokaliémie et insuffisance rénale favorisent la toxicité, bradycardie, vision jaune, antidote Fab, éviter le calcium.</p>
<p>✅ Paracétamol, opioïdes, benzodiazépines, bêta-bloquants, AVK, héparine, organophosphorés, cyanure, monoxyde de carbone, méthanol, fer, méthotrexate, antidotes à revoir.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> L'antidote du méthotrexate est : A) NAC B) Acide folinique C) Naloxone. Réponse : B</p>
<p><b>Q2 :</b> La neutropénie fébrile est : A) Une urgence, antibiotiques en moins d'une heure B) Bénigne C) Un effet attendu sans traitement. Réponse : A</p>
<p><b>Q3 :</b> L'antidote de la digoxine est : A) Calcium B) Anticorps Fab C) Vitamine K. Réponse : B</p>
<p><b>Q4 :</b> Le charbon activé se donne : A) Toujours, même après 24 heures B) Dans l'heure, si patient protégé C) Pour les caustiques. Réponse : B</p>
<p><b>Q5 :</b> L'immunothérapie anti-PD1 donne des effets : A) Seulement digestifs B) Auto-immuns, colite, pneumopathie, hépatite C) Aucun. Réponse : B</p>
</div>
 {/* ============ HISTOLOGIE MODULE 1 : LA CELLULE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🔬 HISTOLOGIE - MODULE 1 : LA CELLULE ET LES METHODES D'ETUDE</h1>
<p style={{ textAlign: "center" }}>Module : Histologie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire la structure de la cellule et de ses organites au microscope</p>
<p>2. Expliquer les techniques d'histologie : fixation, inclusion, coloration</p>
<p>3. Différencier microscope optique et électronique</p>
<p>4. Décrire le noyau, le cytoplasme, la membrane, le cytosquelette</p>
<p>5. Reconnaître les cellules en mitose et en apoptose</p>
<p>6. Répondre à un cas clinique de biopsie et de cytologie</p>

<h2>📖 INTRODUCTION</h2>
<p>L'histologie, c'est l'anatomie au microscope. L'anatomie te montre un foie, l'histologie te montre les hépatocytes, les sinusoïdes, les canaux biliaires, qui expliquent comment le foie fonctionne. La pathologie, c'est l'histologie malade, le cancer, c'est des cellules qui ont perdu leur architecture normale.</p>
<p>Ce module te donne la base : comment on prépare une lame, comment on regarde une cellule, et comment on reconnaît une cellule normale d'une cellule anormale. C'est la clé pour tous les modules suivants, épithéliums, tissus conjonctifs, sang, organes.</p>

<h2>1. MÉTHODES D'ÉTUDE - DE L'ORGANE À LA LAME</h2>
<p>Pour voir un tissu au microscope, il faut le préparer, car un organe est opaque et mou, et les cellules sont transparentes.</p>
<p><b>Prélèvement :</b> Biopsie, petit fragment prélevé chez un patient vivant, avec une aiguille ou une pince, pour le diagnostic, ou pièce opératoire, organe enlevé en chirurgie, ou autopsie, après le décès, pour la recherche et l'enseignement.</p>
<p><b>Fixation :</b> On plonge le fragment dans un fixateur, le plus souvent du formol, qui tue les cellules en conservant leur structure, en créant des ponts entre les protéines, pour éviter qu'elles ne se décomposent. Sans fixation, le tissu pourrit en quelques heures.</p>
<p><b>Inclusion :</b> On déshydrate le tissu, on le remplace par de la paraffine, cire, qui durcit, pour pouvoir le couper en tranches très fines, de 3 à 5 micromètres, avec un microtome, lame très tranchante. Pour un examen extemporané, en urgence pendant une chirurgie, on congèle le tissu, on le coupe au cryostat, on a un résultat en 20 minutes, pour savoir si la tumeur est bénigne ou maligne, et si les marges sont saines, mais la qualité est moins bonne que la paraffine.</p>
<p><b>Coloration :</b> Les cellules sont transparentes, on les colore pour voir les structures. La coloration de base est l'<b>hématoxyline-éosine, HE</b> : l'hématoxyline colore les structures acides en bleu violet, noyau, ADN, ARN, on dit basophile, l'éosine colore les structures basiques en rose, cytoplasme, protéines, collagène, on dit acidophile ou éosinophile. C'est la coloration de routine, 90 pour cent des diagnostics se font en HE.</p>
<p><b>Colorations spéciales :</b> PAS, acide périodique Schiff, qui colore en rose magenta les glucides, glycogène, mucus, membranes basales, utile pour le diabète, les mycoses, les membranes. Trichrome de Masson, qui colore le collagène en bleu ou vert, le muscle en rouge, pour la fibrose. Perls, qui colore le fer en bleu, pour l'hémochromatose. Réticuline, qui colore les fibres de réticuline en noir, pour l'architecture du foie. Ziehl-Neelsen, qui colore les bacilles de la tuberculose en rouge, car ils résistent à la décoloration, bacilles acido-alcoolo-résistants.</p>
<p><b>Immunohistochimie, IHC :</b> On utilise un anticorps qui reconnaît une protéine précise, avec un marqueur coloré, pour identifier le type de cellule, cancer du sein HER2 positif, lymphome CD20 positif, ou un microbe, CMV, Helicobacter. C'est devenu indispensable en cancérologie, pour choisir le traitement ciblé.</p>
<p><b>Microscope optique :</b> Avec la lumière, grossissement jusqu'à 1000 fois, résolution de 0,2 micromètre, on voit les cellules, les noyaux, les tissus, mais pas les organites fins. <b>Microscope électronique :</b> Avec des électrons, grossissement jusqu'à 1 million de fois, résolution de 1 nanomètre, on voit les mitochondries, le réticulum, les ribosomes, les virus, mais la préparation est longue, le tissu est mort et fixé, et on ne voit qu'un tout petit fragment. En transmission, on voit l'intérieur, en balayage, on voit la surface en 3D.</p>
<p><b>Cytologie :</b> On étudie des cellules isolées, sans architecture, frottis du col de l'utérus, pour le dépistage du cancer du col, ponction d'un nodule thyroïdien, liquide pleural, urines. C'est plus rapide et moins invasif qu'une biopsie, mais moins précis, car on ne voit pas l'architecture.</p>

<h2>2. LA CELLULE - VUE D'ENSEMBLE</h2>
<p>La cellule est l'unité de base du vivant, environ 10 à 30 micromètres, avec un noyau, un cytoplasme, et une membrane. Le corps humain a environ 37 000 milliards de cellules, de plus de 200 types, toutes issues d'une seule cellule, l'oeuf fécondé, par division et différenciation.</p>
<p>La <b>membrane plasmique</b> est une double couche de phospholipides, avec des protéines, récepteurs, canaux, transporteurs, et du cholestérol, qui la stabilise. Elle est semi-perméable, elle protège, elle échange, elle communique, elle reconnaît. Au microscope électronique, elle apparaît comme 2 lignes sombres avec une ligne claire au milieu, trilamellaire.</p>
<p>Le <b>cytoplasme</b> est tout ce qui est entre la membrane et le noyau, avec le cytosol, liquide, et les organites. Le <b>noyau</b> contient l'ADN, sous forme de chromatine, avec un nucléole, qui fabrique les ribosomes, visible comme une tache sombre dans le noyau. La membrane nucléaire a des pores, qui laissent passer les ARNm et les protéines.</p>

<h2>3. LES ORGANITES</h2>
<p><b>Mitochondries :</b> En forme de haricot, avec une membrane externe lisse et une membrane interne repliée en crêtes, qui fabriquent l'ATP, déjà vu en biochimie. Elles sont nombreuses dans les cellules qui consomment beaucoup d'énergie, muscle, coeur, rein, foie. En HE, elles donnent au cytoplasme un aspect granuleux, éosinophile, rose.</p>
<p><b>Réticulum endoplasmique rugueux, RER :</b> Saccules aplatis, avec des ribosomes à leur surface, qui donnent un aspect rugueux, il fabrique les protéines destinées à être sécrétées, exportées, ou mises dans les membranes, et les protéines lysosomales. Il est très développé dans les cellules sécrétrices, plasmocytes qui fabriquent les anticorps, cellules pancréatiques qui fabriquent les enzymes digestives. En HE, le cytoplasme est basophile, bleu violet, car l'ARN des ribosomes attire l'hématoxyline.</p>
<p><b>Réticulum endoplasmique lisse, REL :</b> Tubules sans ribosomes, il fabrique les lipides, les stéroïdes, il détoxifie les médicaments dans le foie, il stocke le calcium dans le muscle, réticulum sarcoplasmique. Il est très développé dans les cellules qui fabriquent des stéroïdes, surrénale, gonades, et dans le foie.</p>
<p><b>Appareil de Golgi :</b> Empilement de saccules, en forme de croissant, près du noyau, il modifie, trie, emballe les protéines du RER, il ajoute des sucres, glycosylation, il fabrique les lysosomes, et les vésicules de sécrétion. En microscopie optique, il apparaît comme une zone claire, juxtanucléaire, car il ne se colore pas bien en HE.</p>
<p><b>Lysosomes :</b> Petites vésicules avec des enzymes digestives acides, qui digèrent les débris, les bactéries, les organites usés, autophagie. Un déficit en enzyme lysosomale donne une maladie de surcharge, déjà vu, Gaucher, Pompe, Tay-Sachs.</p>
<p><b>Peroxysomes :</b> Petites vésicules avec la catalase, qui détruit le peroxyde d'hydrogène, et qui oxydent les acides gras à très longue chaîne. Un déficit donne le syndrome de Zellweger, grave, avec atteinte cérébrale et hépatique.</p>
<p><b>Cytosquelette :</b> 3 types de filaments, qui donnent la forme, la rigidité, le mouvement. Microfilaments d'actine, 7 nanomètres, sous la membrane, pour la contraction, les microvillosités, les pseudopodes. Filaments intermédiaires, 10 nanomètres, kératine dans l'épithélium, vimentine dans le conjonctif, neurofilaments dans les neurones, desmine dans le muscle, ils résistent à la traction, et ils servent de marqueurs en immunohistochimie pour identifier l'origine d'un cancer. Microtubules, 25 nanomètres, tubuline, pour le transport, les cils, les flagelles, et le fuseau mitotique, cible des chimiothérapies, vincristine, paclitaxel.</p>
<p><b>Ribosomes :</b> Petites granulations, 2 sous-unités, qui fabriquent les protéines, libres dans le cytosol pour les protéines intracellulaires, ou liées au RER pour les protéines sécrétées.</p>
<p><b>Centrioles :</b> 2 cylindres perpendiculaires, qui organisent le fuseau mitotique et les cils.</p>
<p><b>Inclusions :</b> Glycogène, gouttelettes lipidiques, pigments, mélanine, lipofuscine, pigment de vieillissement, qui s'accumule dans les neurones et le coeur, et hémosidérine, fer, dans les macrophages après une hémorragie.</p>

<h2>4. LE NOYAU ET LE CYCLE CELLULAIRE</h2>
<p>Le noyau est le centre de commande, il contient l'ADN, sous forme de chromatine, décondensée pendant l'interphase, pour être lue, et condensée en chromosomes pendant la mitose, pour être répartie. Le nucléole, souvent unique, fabrique l'ARN ribosomique, il est gros dans les cellules qui fabriquent beaucoup de protéines.</p>
<p>La forme du noyau aide au diagnostic : noyau rond et régulier dans une cellule normale, noyau gros, irrégulier, hyperchromatique, très sombre, avec un gros nucléole, dans une cellule cancéreuse, car l'ADN est augmenté et l'activité est élevée. Le rapport nucléo-cytoplasmique, taille du noyau par rapport au cytoplasme, augmente dans le cancer.</p>
<p>Le <b>cycle cellulaire</b> a 4 phases : G1, croissance, S, synthèse de l'ADN, duplication, G2, préparation, M, mitose, division. La mitose a 4 étapes : prophase, condensation des chromosomes, métaphase, alignement, anaphase, séparation, télophase, reformation des noyaux, puis cytokinèse, séparation des cytoplasmes. On compte les mitoses sur une lame pour évaluer l'agressivité d'une tumeur, index mitotique, plus il y a de mitoses, plus la tumeur est agressive.</p>
<p>La <b>différenciation</b> est la spécialisation d'une cellule, elle perd sa capacité à se diviser pour fabriquer ses protéines spécifiques. Une cellule différenciée, neurone, muscle, ne se divise plus, ou très peu, d'où la difficulté de réparer le cerveau et le coeur. Une cellule souche, en revanche, peut se diviser et donner plusieurs types de cellules, elle est à l'origine du renouvellement, moelle, peau, intestin.</p>

<h2>5. MORT CELLULAIRE - APOPTOSE ET NÉCROSE</h2>
<p><b>L'apoptose</b> est une mort cellulaire programmée, propre, physiologique, pour éliminer les cellules usées, en excès, ou anormales, sans inflammation. La cellule se rétracte, son noyau se condense, pycnose, se fragmente, caryorrhexis, elle se divise en corps apoptotiques, qui sont mangés par les macrophages, sans libérer leur contenu. C'est essentiel dans le développement embryonnaire, disparition de la palmure entre les doigts, dans l'immunité, élimination des lymphocytes autoréactifs, et dans la lutte contre le cancer, par le gène p53, qui déclenche l'apoptose si l'ADN est trop abîmé. Quand l'apoptose est bloquée, les cellules cancéreuses survivent.</p>
<p><b>La nécrose</b> est une mort cellulaire pathologique, par agression, ischémie, toxique, infection, avec gonflement de la cellule, rupture de la membrane, libération du contenu, inflammation, et cicatrice. En histologie, on voit des cellules fantômes, sans noyau, avec un cytoplasme éosinophile, et un infiltrat inflammatoire. La nécrose de coagulation, la plus fréquente, dans l'infarctus, conserve l'architecture pendant quelques jours, la nécrose de liquéfaction, dans le cerveau, dissout le tissu, la nécrose caséeuse, dans la tuberculose, donne un aspect de fromage blanc, caséum.</p>
<p>La différence apoptose et nécrose est une question classique d'examen : apoptose, propre, programmée, sans inflammation, nécrose, sale, pathologique, avec inflammation.</p>

<h2>6. EXAMENS</h2>
<p><b>Biopsie et examen anatomopathologique :</b> Le diagnostic de certitude pour la plupart des cancers, avec le type, le grade, le stade, et les marges.</p>
<p><b>Cytologie :</b> Frottis du col, ponction, pour un diagnostic rapide, moins invasif.</p>
<p><b>Immunohistochimie :</b> Pour typer un cancer, pour choisir un traitement ciblé, HER2, CD20, PD-L1.</p>
<p><b>Microscopie électronique :</b> Pour certains diagnostics difficiles, maladies rénales, ciliopathies, tumeurs.</p>

<h2>7. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Une femme de 45 ans a un nodule du sein, de 2 centimètres, dur, irrégulier, découvert à la mammographie. On fait une biopsie à l'aiguille, sous échographie. Le compte-rendu d'anatomopathologie dit : carcinome canalaire infiltrant, grade 2, récepteurs aux oestrogènes positifs, récepteurs à la progestérone positifs, HER2 négatif, Ki67 à 20 pour cent, marges non évaluables sur biopsie.</p>
<p><b>Questions :</b></p>
<p>Q1 : Que signifient biopsie, carcinome, infiltrant, grade ?</p>
<p>Q2 : Que signifient les récepteurs et le Ki67, et quel est le traitement ?</p>
<p>Q3 : Pourquoi faut-il une chirurgie après la biopsie, et quel est le suivi ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : La biopsie est un prélèvement de tissu, avec une aiguille, pour l'examen au microscope, c'est le seul moyen de faire le diagnostic de cancer avec certitude.</b> Carcinome, cancer qui naît dans un épithélium, ici les canaux du sein, par opposition au sarcome, qui naît dans le conjonctif, et au lymphome, qui naît dans les lymphocytes. Infiltrant, la tumeur a traversé la membrane basale et envahi le tissu voisin, par opposition à in situ, qui reste dans le canal, sans invasion, avec un pronostic meilleur. Grade 2, différenciation intermédiaire, les cellules ressemblent encore un peu aux cellules normales, mais avec des atypies, grade 1 bien différencié, meilleur pronostic, grade 3 peu différencié, plus agressif.</p>
<p><b>R2 : Les récepteurs aux oestrogènes et à la progestérone positifs signifient que la tumeur dépend des hormones pour grandir, elle répondra à l'hormonothérapie, tamoxifène ou inhibiteur de l'aromatase, qui bloquent les oestrogènes.</b> HER2 négatif signifie que la tumeur ne surexprime pas la protéine HER2, elle ne répondra pas au trastuzumab, anti-HER2. Ki67 à 20 pour cent signifie que 20 pour cent des cellules sont en division, index de prolifération intermédiaire, plus il est élevé, plus la tumeur est agressive et plus elle répond à la chimiothérapie. Le traitement sera décidé en réunion multidisciplinaire, chirurgie, chimiothérapie, radiothérapie, hormonothérapie, selon la taille, les ganglions, et les récepteurs.</p>
<p><b>R3 : La biopsie ne permet pas d'évaluer les marges, c'est-à-dire si la tumeur a été enlevée en entier, ni les ganglions, ni la taille exacte.</b> Il faut une chirurgie, tumorectomie, enlèvement de la tumeur avec une marge de tissu sain, plus curage ganglionnaire, ou ganglion sentinelle, pour le stade, qui détermine le pronostic et le traitement. Le suivi sera clinique, mammographique, et biologique, avec surveillance des effets de l'hormonothérapie, bouffées de chaleur, thrombose, ostéoporose, et soutien psychologique. Le diagnostic précoce par mammographie est la clé, car un cancer du sein détecté tôt, de moins de 2 centimètres, sans ganglion, a un taux de guérison de plus de 90 pour cent.</p>

<h2>8. POINTS CLÉS À RETENIR</h2>
<p>✅ Histologie : fixation au formol, inclusion en paraffine, coupe de 3 à 5 micromètres, coloration HE, hématoxyline bleu violet pour le noyau, éosine rose pour le cytoplasme. Immunohistochimie pour typer.</p>
<p>✅ RER basophile, fabrique les protéines sécrétées, REL lipides et stéroïdes, Golgi modifie et emballe, lysosomes digèrent, mitochondries ATP, cytosquelette actine, filaments intermédiaires, microtubules.</p>
<p>✅ Noyau cancéreux : gros, irrégulier, hyperchromatique, gros nucléole, rapport nucléo-cytoplasmique augmenté, mitoses nombreuses.</p>
<p>✅ Apoptose : propre, programmée, sans inflammation, corps apoptotiques mangés par les macrophages. Nécrose : sale, pathologique, avec inflammation, nécrose de coagulation, de liquéfaction, caséeuse.</p>
<p>✅ Biopsie : diagnostic de certitude, avec type, grade, récepteurs, marges. Cytologie : cellules isolées, plus rapide, moins précise.</p>
<p>✅ Examen extemporané : congélation, résultat en 20 minutes pendant la chirurgie, pour les marges.</p>

<h2>9. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> L'hématoxyline colore en bleu violet : A) Le cytoplasme B) Le noyau, ADN et ARN C) Le collagène. Réponse : B</p>
<p><b>Q2 :</b> Le RER est très développé dans : A) Les cellules qui fabriquent des stéroïdes B) Les plasmocytes qui fabriquent des anticorps C) Les adipocytes. Réponse : B</p>
<p><b>Q3 :</b> L'apoptose se caractérise par : A) Inflammation B) Pas d'inflammation, mort programmée C) Rupture de la membrane. Réponse : B</p>
<p><b>Q4 :</b> La nécrose caséeuse est typique de : A) L'infarctus B) La tuberculose C) L'AVC. Réponse : B</p>
<p><b>Q5 :</b> L'examen extemporané se fait par : A) Paraffine B) Congélation, résultat en 20 minutes C) Cytologie seule. Réponse : B</p>
</div> 
{/* ============ HISTOLOGIE MODULE 2 : EPITHELIUMS ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🧱 HISTOLOGIE - MODULE 2 : LES EPITHELIUMS</h1>
<p style={{ textAlign: "center" }}>Module : Histologie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Définir un épithélium, ses caractères généraux</p>
<p>2. Classer les épithéliums de revêtement : simple, stratifié, pseudostratifié</p>
<p>3. Décrire les spécialisations apicales : microvillosités, cils, stéréocils</p>
<p>4. Décrire les jonctions intercellulaires et la membrane basale</p>
<p>5. Classer les épithéliums glandulaires : exocrines, endocrines</p>
<p>6. Répondre à un cas clinique de métaplasie et de cancer épithélial</p>

<h2>📖 INTRODUCTION</h2>
<p>Les épithéliums recouvrent toutes les surfaces du corps, peau, bouche, intestin, bronches, vaisseaux, et forment les glandes. Ils sont la première barrière contre le monde extérieur, ils absorbent, ils sécrètent, ils protègent. Ils sont aussi à l'origine de 90 pour cent des cancers, les carcinomes, car ils se renouvellent vite et sont exposés aux agressions, tabac, soleil, virus.</p>
<p>Reconnaître un épithélium sur une lame, c'est reconnaître son organe : un épithélium pavimenteux stratifié, c'est la peau ou l'oesophage, un épithélium cylindrique simple avec microvillosités, c'est l'intestin, un épithélium cylindrique cilié, c'est la trachée.</p>

<h2>1. CARACTÈRES GÉNÉRAUX DES ÉPITHÉLIUMS</h2>
<p>Un épithélium est un tissu formé de cellules jointives, sans vaisseaux sanguins, avasculaire, nourri par diffusion à partir du tissu conjonctif sous-jacent, avec très peu de substance intercellulaire, reposant sur une membrane basale, qui le sépare du conjonctif. Il est polarisé, avec un pôle apical, vers la lumière ou l'extérieur, et un pôle basal, vers la membrane basale, et des faces latérales, avec des jonctions.</p>
<p>Les épithéliums se renouvellent vite, par des cellules souches, dans la couche basale, qui se divisent, migrent, se différencient, et desquament, meurent et tombent. La peau se renouvelle en 28 jours, l'intestin en 3 à 5 jours, d'où la sensibilité de ces tissus à la chimiothérapie et à la radiothérapie, qui tuent les cellules qui se divisent vite.</p>
<p>On distingue les <b>épithéliums de revêtement</b>, qui recouvrent, peau, muqueuses, et les <b>épithéliums glandulaires</b>, qui sécrètent, glandes exocrines et endocrines, et les <b>épithéliums sensoriels</b>, rétine, olfaction, goût, qui reçoivent les stimuli.</p>

<h2>2. CLASSIFICATION DES ÉPITHÉLIUMS DE REVÊTEMENT</h2>
<p>On les classe selon le nombre de couches, et la forme des cellules de la couche superficielle.</p>
<p><b>Épithélium simple :</b> Une seule couche de cellules, qui repose sur la membrane basale. <b>Pavimenteux simple :</b> Cellules plates, pour les échanges, endothélium des vaisseaux, mésothélium du péritoine et de la plèvre, alvéoles pulmonaires. <b>Cubique simple :</b> Cellules cubiques, pour la sécrétion et l'absorption, tubules rénaux, petits canaux des glandes. <b>Cylindrique simple :</b> Cellules hautes, pour l'absorption et la sécrétion, intestin, estomac, avec des microvillosités ou des cils selon l'organe.</p>
<p><b>Épithélium stratifié :</b> Plusieurs couches, seule la couche basale touche la membrane basale, les autres s'empilent. <b>Pavimenteux stratifié :</b> Cellules plates en surface, pour la protection mécanique, peau, kératinisé, avec une couche cornée, et muqueuses, oesophage, bouche, vagin, non kératinisé, avec des cellules vivantes en surface. <b>Cylindrique stratifié :</b> Rare, grands canaux excréteurs des glandes, conjonctive.</p>
<p><b>Épithélium pseudostratifié :</b> Il semble stratifié, car les noyaux sont à des hauteurs différentes, mais toutes les cellules touchent la membrane basale, c'est un épithélium simple, avec des cellules de hauteurs différentes. Le plus connu est l'<b>épithélium respiratoire</b>, cylindrique pseudostratifié cilié, avec des cellules caliciformes à mucus, dans la trachée et les bronches, qui piège les poussières et les microbes dans le mucus, et les remonte vers le pharynx par les cils, tapis roulant mucociliaire.</p>
<p><b>Épithélium de transition, urothélium :</b> Spécial à la vessie, aux uretères, au bassinet, il change d'épaisseur selon que la vessie est vide ou pleine, avec des cellules en parapluie, en surface, qui s'étirent, et des cellules basales. Il est imperméable à l'urine, grâce à des plaques, uroplakines, et à des jonctions serrées.</p>
<p>La forme suit la fonction : simple pour échanger, absorber, sécréter, stratifié pour protéger, pseudostratifié cilié pour nettoyer, transitionnel pour s'étirer et être étanche.</p>

<h2>3. SPÉCIALISATIONS APICALES</h2>
<p><b>Microvillosités :</b> Petites expansions de la membrane, avec un axe d'actine, qui multiplient par 20 la surface d'absorption, dans l'intestin, bordure en brosse, et dans le rein, tubule proximal. Au microscope optique, elles donnent un aspect en brosse, strié, à la surface des cellules. Dans la maladie coeliaque, les microvillosités sont détruites, atrophie villositaire, malabsorption.</p>
<p><b>Cils vibratiles :</b> Expansions plus longues, avec un axe de microtubules, 9 plus 2, qui battent en coordination, pour déplacer le mucus dans les voies respiratoires, l'ovocyte dans la trompe, les spermatozoïdes avec leur flagelle, qui est un cil modifié. Dans la dyskinésie ciliaire primitive, syndrome de Kartagener, les cils ne battent pas, infections respiratoires chroniques, sinusites, otites, infertilité, et situs inversus, organes inversés, car les cils embryonnaires déterminent la latéralité.</p>
<p><b>Stéréocils :</b> Longues microvillosités, non mobiles, dans l'épididyme, pour l'absorption, et dans l'oreille interne, cellules ciliées, pour l'audition, qui se courbent avec les vibrations et ouvrent des canaux.</p>
<p><b>Pôle basal :</b> Invaginations de la membrane, avec des mitochondries, pour le transport actif, dans le rein, tubule distal, et les glandes salivaires.</p>

<h2>4. JONCTIONS ET MEMBRANE BASALE</h2>
<p>Les cellules épithéliales sont liées par des <b>jonctions</b>, qui assurent la cohésion et l'étanchéité.</p>
<p><b>Jonctions serrées, tight junctions :</b> Tout en haut, entre les cellules, elles ferment l'espace intercellulaire, elles empêchent le passage entre les cellules, voie paracellulaire, et elles maintiennent la polarité, en séparant le pôle apical du pôle basal. Elles sont très serrées dans l'intestin, le cerveau, la vessie, plus lâches dans le rein proximal, pour laisser passer l'eau. Dans la maladie coeliaque et les maladies inflammatoires, elles s'ouvrent, intestin perméable, leaky gut.</p>
<p><b>Jonctions adhérentes et desmosomes :</b> Elles lient mécaniquement les cellules, par des cadhérines, qui traversent la membrane et se lient à l'actine, pour les jonctions adhérentes, et aux filaments intermédiaires, kératine, pour les desmosomes, qui sont des boutons-pression, très résistants à la traction, dans la peau et le coeur. Dans le pemphigus, maladie auto-immune, des anticorps attaquent les desmogléines, les desmosomes lâchent, la peau se décolle en bulles.</p>
<p><b>Jonctions communicantes, gap junctions :</b> Canaux qui relient les cytoplasmes de 2 cellules, qui laissent passer les ions et les petites molécules, pour synchroniser les cellules, dans le coeur, le muscle lisse, le foie. Elles sont formées de connexines, une mutation donne des surdités, des neuropathies.</p>
<p><b>Hémidesmosomes :</b> Ils lient la cellule à la membrane basale, par des intégrines. Dans la pemphigoïde bulleuse, des anticorps attaquent les hémidesmosomes, la peau se décolle en bulles sous-épidermiques.</p>
<p><b>Membrane basale :</b> Lame fine, en dessous de l'épithélium, formée de collagène de type IV, de laminine, de protéoglycanes, visible en PAS, en rose magenta, et en microscopie électronique, avec une lame claire et une lame dense. Elle soutient, elle filtre, dans le rein, glomérule, elle guide la régénération, et elle est une barrière contre l'invasion tumorale, un carcinome in situ n'a pas traversé la membrane basale, un carcinome infiltrant l'a traversée.</p>

<h2>5. ÉPITHÉLIUMS GLANDULAIRES</h2>
<p>Une glande est un épithélium qui sécrète. On distingue les glandes <b>exocrines</b>, qui déversent leur produit à l'extérieur, par un canal, sueur, salive, enzymes digestives, lait, sébum, et les glandes <b>endocrines</b>, sans canal, qui déversent leur produit, hormone, directement dans le sang, thyroïde, surrénale, hypophyse, parathyroïde, et les glandes <b>mixtes</b>, pancréas, exocrine pour les enzymes, endocrine pour l'insuline et le glucagon, foie, exocrine pour la bile, endocrine pour de nombreuses protéines.</p>
<p>Les glandes exocrines se classent selon la forme de leur partie sécrétrice, tubuleuse, acineuse, en grappe, alvéolaire, et selon le mode de sécrétion. <b>Mérocrine :</b> La cellule libère son produit par exocytose, sans perdre de cytoplasme, la plupart des glandes, salivaires, pancréas, sueur. <b>Apocrine :</b> La cellule perd une partie de son cytoplasme apical, glande mammaire, glandes sudoripares apocrines. <b>Holocrine :</b> La cellule entière meurt et devient le produit, glande sébacée, sébum, avec renouvellement permanent.</p>
<p>Les cellules sécrétrices ont un RER très développé pour les protéines, ou un REL très développé pour les stéroïdes, un Golgi très développé, et des grains de sécrétion, visibles au microscope. Les cellules à mucus, caliciformes, ont un cytoplasme clair, avec des grains de mucus, et un noyau basal, aplati.</p>
<p>Les <b>cellules myoépithéliales</b>, autour des acini des glandes salivaires, mammaires, sudoripares, ont de l'actine, elles se contractent pour expulser la sécrétion.</p>

<h2>6. MÉTAPLASIE, DYSPLASIE, CANCER</h2>
<p>La <b>métaplasie</b> est le remplacement réversible d'un épithélium par un autre, mieux adapté à une agression chronique. Exemple : dans le tabagisme, l'épithélium respiratoire cylindrique cilié des bronches est remplacé par un épithélium pavimenteux stratifié, plus résistant à la fumée, mais sans cils, donc sans nettoyage, avec accumulation de mucus, et sans cellules caliciformes normales. C'est réversible si on arrête le tabac, mais si l'agression continue, la métaplasie peut évoluer vers la dysplasie, puis le cancer.</p>
<p>Dans le reflux gastro-oesophagien chronique, l'épithélium pavimenteux de l'oesophage est remplacé par un épithélium cylindrique de type intestinal, avec des cellules caliciformes, c'est l'oesophage de Barrett, métaplasie intestinale, qui augmente le risque d'adénocarcinome de l'oesophage.</p>
<p>La <b>dysplasie</b> est une prolifération anormale, avec des cellules atypiques, noyaux irréguliers, mitoses anormales, perte de la polarité, mais sans traverser la membrane basale. C'est une lésion précancéreuse, dysplasie légère, modérée, sévère, puis carcinome in situ, qui doit être surveillée et traitée.</p>
<p>Le <b>carcinome</b> est un cancer épithélial, qui a traversé la membrane basale, il envahit, il métastase par les lymphatiques, d'abord, et par le sang, ensuite. On le classe selon l'épithélium d'origine : carcinome épidermoïde, à partir d'un épithélium pavimenteux, peau, bouche, oesophage, col, adénocarcinome, à partir d'un épithélium glandulaire, sein, prostate, côlon, estomac, et carcinome à petites cellules, poumon, très agressif.</p>

<h2>7. EXAMENS</h2>
<p><b>Frottis du col :</b> Dépistage du cancer du col, avec recherche d'HPV, virus qui donne la dysplasie et le cancer, et vaccination anti-HPV.</p>
<p><b>Biopsie bronchique, digestive, cutanée :</b> Pour la métaplasie, la dysplasie, le cancer.</p>
<p><b>Immunohistochimie :</b> Cytokératines, filaments intermédiaires des épithéliums, pour prouver qu'une tumeur est un carcinome, et pour trouver son origine.</p>
<p><b>Endoscopie :</b> Pour voir les muqueuses, oesophage de Barrett, polypes, et biopsier.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un homme de 58 ans, fumeur depuis 30 ans, 1 paquet par jour, avec une toux chronique, des crachats, et des infections respiratoires à répétition, a une fibroscopie bronchique qui montre un épithélium pavimenteux stratifié à la place de l'épithélium respiratoire normal, avec des atypies, dysplasie modérée. Il a aussi un reflux gastro-oesophagien, avec une biopsie oesophagienne qui montre une métaplasie intestinale.</p>
<p><b>Questions :</b></p>
<p>Q1 : Explique la métaplasie bronchique et ses conséquences.</p>
<p>Q2 : Explique l'oesophage de Barrett et son risque.</p>
<p>Q3 : Quelle est la conduite, et la prévention ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Métaplasie pavimenteuse bronchique par tabagisme chronique.</b> La fumée agresse l'épithélium respiratoire cylindrique cilié, qui est fragile, il est remplacé par un épithélium pavimenteux stratifié, plus résistant, mais sans cils, donc le tapis roulant mucociliaire ne fonctionne plus, le mucus stagne, les microbes et les poussières ne sont plus éliminés, toux, crachats, infections à répétition, bronchite chronique. La dysplasie modérée signifie que les cellules métaplasiques ont déjà des atypies, c'est une lésion précancéreuse, avec un risque de carcinome épidermoïde bronchique, le cancer du poumon le plus lié au tabac.</p>
<p><b>R2 : Oesophage de Barrett, métaplasie intestinale de l'oesophage par reflux acide chronique.</b> L'acide gastrique agresse l'épithélium pavimenteux de l'oesophage, il est remplacé par un épithélium cylindrique de type intestinal, avec des cellules caliciformes, plus résistant à l'acide, mais avec un risque de dysplasie, puis d'adénocarcinome de l'oesophage, surtout si le reflux continue et si le patient fume et boit de l'alcool. C'est une lésion précancéreuse, qui impose une surveillance endoscopique régulière, avec biopsies.</p>
<p><b>R3 : Arrêt du tabac, le plus important, la métaplasie bronchique peut régresser si on arrête tôt, avant la dysplasie sévère, et le risque de cancer diminue avec le temps, même après 30 ans de tabagisme.</b> Traitement du reflux, IPP, en cure longue, perte de poids, éviter l'alcool, le tabac, les repas tardifs, surélever la tête du lit. Surveillance endoscopique bronchique et oesophagienne, avec biopsies, pour détecter une dysplasie sévère ou un carcinome in situ, qui peuvent être traités par endoscopie, résection, ou par chirurgie. Vaccination grippe et pneumocoque, kinésithérapie respiratoire, et soutien à l'arrêt du tabac, substituts nicotiniques, varénicline, consultation de tabacologie, avec l'entourage. Le patient doit comprendre que la métaplasie est réversible, mais que la dysplasie et le cancer ne le sont pas, et que l'arrêt du tabac est le seul traitement qui change vraiment le pronostic.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Épithélium : cellules jointives, avasculaire, sur membrane basale, polarisé, renouvellement rapide. Simple pour échanger, stratifié pour protéger, pseudostratifié cilié pour nettoyer, transitionnel pour s'étirer.</p>
<p>✅ Microvillosités absorption, cils mouvement, stéréocils audition. Jonctions serrées étanchéité, desmosomes cohésion, gap junctions communication, hémidesmosomes ancrage.</p>
<p>✅ Glandes exocrines avec canal, endocrines sans canal dans le sang, mixtes pancréas et foie. Sécrétion mérocrine, apocrine, holocrine.</p>
<p>✅ Métaplasie : remplacement réversible par un épithélium plus résistant, tabac, reflux. Dysplasie : atypies précancéreuses. Carcinome : cancer épithélial, qui a traversé la membrane basale.</p>
<p>✅ Pemphigus : anticorps anti-desmosomes, bulles. Pemphigoïde : anti-hémidesmosomes, bulles. Kartagener : cils immobiles, situs inversus.</p>
<p>✅ Oesophage de Barrett : métaplasie intestinale par reflux, risque d'adénocarcinome, surveillance endoscopique.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> L'épithélium de la trachée est : A) Pavimenteux stratifié B) Cylindrique pseudostratifié cilié C) Cubique simple. Réponse : B</p>
<p><b>Q2 :</b> Les microvillosités servent à : A) Bouger B) Augmenter la surface d'absorption C) Sécréter du mucus. Réponse : B</p>
<p><b>Q3 :</b> La métaplasie est : A) Un cancer B) Un remplacement réversible d'un épithélium par un autre C) Une inflammation. Réponse : B</p>
<p><b>Q4 :</b> Un carcinome in situ : A) A traversé la membrane basale B) N'a pas traversé la membrane basale C) A métastasé. Réponse : B</p>
<p><b>Q5 :</b> L'urothélium est : A) Un épithélium de transition B) Un épithélium pavimenteux C) Un épithélium cylindrique simple. Réponse : A</p>
</div>
 {/* ============ HISTOLOGIE MODULE 3 : TISSU CONJONCTIF ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🕸️ HISTOLOGIE - MODULE 3 : LE TISSU CONJONCTIF</h1>
<p style={{ textAlign: "center" }}>Module : Histologie | Niveau : 1ère Année | Durée : 55 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Définir un tissu conjonctif, ses 3 composants</p>
<p>2. Décrire les cellules conjonctives : fibroblastes, macrophages, mastocytes</p>
<p>3. Décrire les fibres : collagène, élastiques, réticuline</p>
<p>4. Décrire la substance fondamentale et les protéoglycanes</p>
<p>5. Classer les tissus conjonctifs : lâche, dense, adipeux, cartilagineux, osseux</p>
<p>6. Répondre à un cas clinique de cicatrisation et de maladie du collagène</p>

<h2>📖 INTRODUCTION</h2>
<p>Le tissu conjonctif est le tissu le plus répandu, il relie, il soutient, il protège, il nourrit, il défend. C'est le derme sous la peau, les tendons qui relient le muscle à l'os, les ligaments qui relient les os entre eux, les capsules des organes, le stroma qui soutient les glandes, le tissu adipeux qui stocke les graisses, le cartilage et l'os qui forment le squelette.</p>
<p>Contrairement à l'épithélium, il a peu de cellules, beaucoup de matrice extracellulaire, fibres et substance fondamentale, et il est vascularisé et innervé. Ses maladies, maladies du collagène, maladies auto-immunes, fibroses, sont parmi les plus fréquentes.</p>

<h2>1. LES 3 COMPOSANTS DU TISSU CONJONCTIF</h2>
<p>Un tissu conjonctif a 3 composants : des <b>cellules</b>, des <b>fibres</b>, et une <b>substance fondamentale</b>, qui remplit l'espace entre les cellules et les fibres, et qui est formée d'eau, de protéoglycanes, et de glycoprotéines d'adhésion, fibronectine, laminine.</p>
<p>La substance fondamentale est un gel hydraté, qui permet la diffusion des nutriments et des déchets, la migration des cellules, et qui résiste à la compression, grâce aux protéoglycanes, qui retiennent l'eau. Dans le cartilage, elle est très abondante et ferme, dans le tissu conjonctif lâche, elle est plus liquide.</p>
<p>La matrice extracellulaire n'est pas inerte, elle est fabriquée et dégradée en permanence par les cellules, elle guide la migration, la différenciation, la cicatrisation, et elle stocke des facteurs de croissance, qui sont libérés lors d'une lésion.</p>

<h2>2. LES CELLULES CONJONCTIVES</h2>
<p><b>Fibroblaste :</b> La cellule principale du tissu conjonctif, fusiforme, avec un noyau ovale, un RER très développé, car elle fabrique les fibres et la substance fondamentale, collagène, élastine, protéoglycanes. Au repos, on l'appelle fibrocyte, plus petit, moins actif. Dans la cicatrisation, il se multiplie, il fabrique du collagène, et il se transforme en myofibroblaste, avec de l'actine, qui contracte la plaie. Dans la fibrose, il fabrique trop de collagène, le tissu devient dur et ne fonctionne plus, cirrhose, fibrose pulmonaire.</p>
<p><b>Macrophage :</b> Grande cellule, avec un noyau en rein, des lysosomes, qui vient des monocytes du sang, et qui reste dans le tissu, histiocyte. Il mange les débris, les microbes, les cellules mortes, phagocytose, il présente les antigènes aux lymphocytes, il libère des cytokines, qui déclenchent l'inflammation et la cicatrisation. Dans le foie, on l'appelle cellule de Kupffer, dans le poumon, macrophage alvéolaire, dans le cerveau, microglie, dans l'os, ostéoclaste, qui résorbe l'os.</p>
<p><b>Mastocyte :</b> Cellule ronde, avec des grains basophiles, violets, qui contiennent de l'histamine, de l'héparine, des cytokines. Il est présent dans la peau, les muqueuses, autour des vaisseaux, il déclenche l'allergie et l'inflammation, en libérant l'histamine, qui dilate les vaisseaux, augmente la perméabilité, et donne prurit, oedème, bronchospasme. Dans la mastocytose, il prolifère et donne des bouffées, des diarrhées, des chocs anaphylactiques.</p>
<p><b>Plasmocyte :</b> Cellule qui fabrique les anticorps, dérivée du lymphocyte B, avec un noyau excentré, en roue de charrette, et un cytoplasme très basophile, bleu, car le RER est énorme. Il est présent dans les muqueuses, l'intestin, les ganglions, et il prolifère dans le myélome, cancer des plasmocytes, qui fabrique un anticorps monoclonal en excès.</p>
<p><b>Adipocyte :</b> Cellule qui stocke les triglycérides, en une grosse gouttelette, uniloculaire, dans le tissu adipeux blanc, avec un noyau périphérique, aplati, ou en plusieurs petites gouttelettes, multiloculaire, dans le tissu adipeux brun, avec beaucoup de mitochondries, pour fabriquer de la chaleur. Déjà vu en biochimie, tissu adipeux organe endocrine, leptine, adiponectine.</p>
<p><b>Autres cellules :</b> Lymphocytes, qui surveillent, polynucléaires, qui arrivent en cas d'infection, cellules mésenchymateuses, cellules souches du conjonctif, qui peuvent donner des fibroblastes, des adipocytes, des chondrocytes, des ostéoblastes.</p>

<h2>3. LES FIBRES</h2>
<p><b>Fibres de collagène :</b> Les plus abondantes, les plus résistantes à la traction, 1 gramme de collagène supporte 10 kilos. Elles sont formées de molécules de collagène, triple hélice, avec beaucoup de glycine et de proline, et de la vitamine C pour leur fabrication, d'où le scorbut sans vitamine C. Il existe 28 types de collagène, les plus importants : type I, le plus abondant, peau, os, tendon, dentine, type II, cartilage, type III, réticuline, tissu conjonctif lâche, vaisseaux, organes, type IV, membrane basale, en réseau, pas en fibres. En HE, le collagène est éosinophile, rose, en faisceaux ondulés. En trichrome de Masson, il est bleu ou vert. Au microscope électronique, il a une striation périodique, de 67 nanomètres, très caractéristique.</p>
<p><b>Fibres élastiques :</b> Formées d'élastine, avec des microfibrilles de fibrilline, elles s'étirent et reviennent, comme un élastique, dans la peau, les artères, les poumons, les ligaments jaunes de la colonne. En HE, elles sont pâles, difficiles à voir, en orcéine, elles sont brunes. Dans le syndrome de Marfan, la fibrilline est mutée, les fibres élastiques sont fragiles, anévrisme de l'aorte, luxation du cristallin, grande taille, doigts longs. Dans l'emphysème, l'élastine des poumons est détruite par les protéases, les alvéoles se distendent et ne reviennent plus.</p>
<p><b>Fibres de réticuline :</b> Collagène de type III, très fines, en réseau, qui soutiennent les organes, foie, rate, moelle, ganglions, et les vaisseaux. Elles sont visibles en coloration argentique, en noir, d'où le nom réticuline. Dans la fibrose hépatique, elles augmentent, puis le collagène de type I prend le dessus.</p>

<h2>4. CLASSIFICATION DES TISSUS CONJONCTIFS</h2>
<p><b>Tissu conjonctif lâche :</b> Le plus répandu, avec beaucoup de substance fondamentale, des fibres lâches, des cellules variées, dans le derme superficiel, autour des vaisseaux, des nerfs, des glandes, sous les muqueuses, chorion. Il permet la diffusion, la migration des cellules immunitaires, et l'oedème, car il retient l'eau.</p>
<p><b>Tissu conjonctif dense :</b> Avec beaucoup de fibres de collagène, peu de substance fondamentale, pour résister à la traction. <b>Dense régulier :</b> Fibres parallèles, dans les tendons, qui relient le muscle à l'os, et les ligaments, qui relient les os entre eux, et les aponévroses. <b>Dense irrégulier :</b> Fibres dans toutes les directions, dans le derme profond, les capsules des organes, la sclère de l'oeil, pour résister dans toutes les directions.</p>
<p><b>Tissu adipeux :</b> Tissu conjonctif spécialisé dans le stockage des graisses, blanc, uniloculaire, pour l'énergie et l'isolation, et brun, multiloculaire, pour la chaleur, chez le nouveau-né, avec la protéine UCP1, déjà vu en biochimie. L'obésité est une hypertrophie et une hyperplasie des adipocytes, avec inflammation, qui donne le syndrome métabolique.</p>
<p><b>Tissu cartilagineux :</b> Tissu conjonctif spécialisé, avec des chondrocytes, dans des logettes, et une matrice très hydratée, avec du collagène de type II et des protéoglycanes, qui résiste à la compression, sans vaisseaux, nourri par diffusion à partir du périchondre, membrane qui l'entoure. 3 types : hyalin, le plus répandu, cartilage articulaire, trachée, nez, bleu translucide, élastique, pavillon de l'oreille, épiglotte, avec des fibres élastiques, et fibreux, disques intervertébraux, ménisques, symphyse pubienne, avec beaucoup de collagène de type I, qui résiste à la traction et à la compression. Le cartilage ne cicatrise presque pas, car il n'a pas de vaisseaux, d'où l'arthrose, usure du cartilage articulaire, irréversible.</p>
<p><b>Tissu osseux :</b> Tissu conjonctif minéralisé, avec des ostéocytes, dans des ostéoplastes, et une matrice de collagène de type I et de sels de calcium, hydroxyapatite, qui résiste à la compression et à la traction. Il sera détaillé dans le module suivant, avec le sang.</p>

<h2>5. CICATRISATION</h2>
<p>La cicatrisation est la réparation d'un tissu conjonctif après une lésion, en 4 phases, qui se chevauchent.</p>
<p><b>Hémostase :</b> En minutes, caillot de fibrine, qui bouche la plaie et sert de matrice provisoire.</p>
<p><b>Inflammation :</b> Jours 1 à 3, afflux de polynucléaires, puis de macrophages, qui nettoient les débris et les microbes, et libèrent des facteurs de croissance, qui appellent les fibroblastes.</p>
<p><b>Prolifération :</b> Jours 3 à 21, angiogenèse, nouveaux vaisseaux, tissu de granulation, rouge, bourgeonnant, avec des fibroblastes, des macrophages, des vaisseaux, et du collagène de type III, puis contraction par les myofibroblastes, et réépithélialisation, l'épithélium recouvre la plaie.</p>
<p><b>Remodelage :</b> Mois 3 à 12, le collagène de type III est remplacé par du collagène de type I, plus résistant, les fibres se réorientent selon les contraintes, la cicatrice blanchit, mais elle ne retrouve jamais plus de 80 pour cent de la résistance initiale, et elle n'a ni poils, ni glandes sudoripares, ni élasticité normale.</p>
<p>Les troubles de la cicatrisation : retard, par dénutrition, diabète, corticoïdes, infection, tabac, qui diminue l'oxygénation, cicatrice hypertrophique, en relief, qui régresse, et chéloïde, qui dépasse la plaie, qui ne régresse pas, plus fréquente sur les peaux foncées, avec un traitement difficile, corticoïdes, chirurgie, laser.</p>

<h2>6. MALADIES DU TISSU CONJONCTIF</h2>
<p><b>Maladies génétiques du collagène :</b> Syndrome d'Ehlers-Danlos, hyperlaxité articulaire, peau extensible, fragilité vasculaire, par mutation du collagène, ostéogenèse imparfaite, maladie des os de verre, fractures à répétition, par mutation du collagène de type I, syndrome de Marfan, déjà vu, par mutation de la fibrilline.</p>
<p><b>Maladies auto-immunes du conjonctif, connectivites :</b> Lupus, polyarthrite rhumatoïde, sclérodermie, qui durcit la peau et les organes par fibrose, syndrome de Sjögren, qui assèche les yeux et la bouche, par destruction des glandes salivaires et lacrymales. Elles sont diagnostiquées par les anticorps antinucléaires, ANA, et traitées par corticoïdes et immunosuppresseurs.</p>
<p><b>Fibroses :</b> Excès de collagène, cirrhose du foie, fibrose pulmonaire, fibrose rénale, qui détruisent l'architecture et la fonction, irréversibles, avec des traitements qui ralentissent mais ne guérissent pas, sauf la greffe.</p>

<h2>7. EXAMENS</h2>
<p><b>Biopsie cutanée, musculaire, hépatique :</b> Pour la fibrose, les connectivites, les tumeurs conjonctives, sarcomes.</p>
<p><b>Immunohistochimie :</b> Vimentine, filament intermédiaire du conjonctif, pour prouver qu'une tumeur est un sarcome, par opposition à un carcinome, qui exprime les cytokératines.</p>
<p><b>Dosage des anticorps antinucléaires, ANA, anti-ADN, anti-CCP :</b> Pour les connectivites.</p>
<p><b>Génétique :</b> Pour les syndromes d'Ehlers-Danlos, Marfan, ostéogenèse imparfaite.</p>
<p><b>Élastographie :</b> Échographie qui mesure la dureté du foie, pour la fibrose, sans biopsie.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un homme de 45 ans, avec une cirrhose alcoolique, a une plaie de la jambe après un traumatisme, qui ne cicatrise pas depuis 2 mois, avec des bords décollés, un fond pâle, peu de tissu de granulation, et une infection à répétition. Il est dénutri, avec une albumine basse, une anémie, et il fume 1 paquet par jour. Il prend de la prednisone pour une hépatite alcoolique.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quelles sont les causes du retard de cicatrisation ?</p>
<p>Q2 : Explique les phases de la cicatrisation et ce qui bloque ici.</p>
<p>Q3 : Quelle est la prise en charge ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Retard de cicatrisation multifactoriel.</b> Dénutrition protéique, albumine basse, pas de substrat pour fabriquer du collagène. Cirrhose, le foie ne fabrique plus les protéines, les facteurs de coagulation, et l'immunité est diminuée. Corticoïdes, prednisone, qui bloquent les fibroblastes, la fabrication de collagène, et l'inflammation utile. Tabac, qui vasoconstricte, diminue l'oxygénation, et bloque les fibroblastes. Infection à répétition, qui maintient l'inflammation et détruit le collagène. Anémie, qui diminue l'oxygénation. Âge, 45 ans, moins de régénération.</p>
<p><b>R2 : La cicatrisation est bloquée en phase inflammatoire et en début de prolifération.</b> L'hémostase est perturbée par la cirrhose, le caillot est fragile. L'inflammation est prolongée par l'infection, les macrophages ne nettoient pas bien, car la dénutrition et les corticoïdes les freinent. La prolifération est bloquée, les fibroblastes ne se multiplient pas, car ils manquent de protéines, d'oxygène, et sont bloqués par les corticoïdes, le tissu de granulation est pâle, peu vascularisé, le collagène de type III n'est pas fabriqué, la plaie ne se contracte pas, et l'épithélium ne recouvre pas, car il n'a pas de support. Le remodelage ne peut pas commencer.</p>
<p><b>R3 : Prise en charge multidisciplinaire, en centre de cicatrisation.</b> Arrêter le tabac, le plus important, sevrage avec substituts nicotiniques. Renutrition, protéines, 1,5 gramme par kilo par jour, vitamines C, qui est indispensable pour le collagène, A, zinc, avec un diététicien. Diminuer la prednisone si possible, avec l'hépatologue, sans arrêter brutalement, déjà vu. Traiter l'infection, prélèvements, antibiotiques adaptés, pansements adaptés, débridement, enlèvement des tissus morts, pour relancer la cicatrisation. Contrôler la glycémie, l'oedème, avec compression si insuffisance veineuse, et protéger la plaie, avec des pansements humides, qui favorisent la cicatrisation, pas secs. Éducation : hygiène, éviter les traumatismes, vaccination tétanos, et suivi régulier, avec des photos pour mesurer la plaie. Si la plaie ne cicatrise pas malgré tout, greffe de peau, ou thérapie par pression négative, VAC, qui aspire l'exsudat et stimule la granulation, en milieu spécialisé.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Tissu conjonctif : peu de cellules, beaucoup de matrice, vascularisé, 3 composants, cellules, fibres, substance fondamentale.</p>
<p>✅ Fibroblaste fabrique le collagène, macrophage mange et présente, mastocyte histamine et allergie, plasmocyte anticorps, adipocyte graisse.</p>
<p>✅ Collagène type I peau, os, tendon, type II cartilage, type III réticuline, type IV membrane basale. Vitamine C indispensable, scorbut sans elle. Élastine, élasticité, Marfan fibrilline mutée.</p>
<p>✅ Conjonctif lâche diffusion, dense régulier tendon, dense irrégulier derme, adipeux stockage, cartilage sans vaisseaux, os minéralisé.</p>
<p>✅ Cicatrisation : hémostase, inflammation, prolifération, remodelage. Retard par dénutrition, diabète, corticoïdes, tabac, infection.</p>
<p>✅ Connectivites : lupus, polyarthrite, sclérodermie, auto-immunes, ANA positifs. Fibrose : excès de collagène, irréversible.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> La cellule qui fabrique le collagène est : A) Le macrophage B) Le fibroblaste C) Le mastocyte. Réponse : B</p>
<p><b>Q2 :</b> Le collagène de type II est dans : A) La peau B) Le cartilage C) La membrane basale. Réponse : B</p>
<p><b>Q3 :</b> Le syndrome de Marfan est une mutation de : A) Collagène type I B) Fibrilline C) Kératine. Réponse : B</p>
<p><b>Q4 :</b> Le cartilage ne cicatrise presque pas car : A) Il a trop de cellules B) Il n'a pas de vaisseaux C) Il a trop de collagène. Réponse : B</p>
<p><b>Q5 :</b> Le plasmocyte fabrique : A) Le collagène B) Les anticorps C) L'histamine. Réponse : B</p>
</div> 
{/* ============ HISTOLOGIE MODULE 4 : SANG ET MUSCLE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🩸 HISTOLOGIE - MODULE 4 : LE SANG, LA MOELLE ET LE MUSCLE</h1>
<p style={{ textAlign: "center" }}>Module : Histologie | Niveau : 1ère Année | Durée : 60 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire les cellules du sang : globules rouges, blancs, plaquettes</p>
<p>2. Expliquer l'hématopoïèse dans la moelle osseuse</p>
<p>3. Différencier muscle squelettique, cardiaque et lisse</p>
<p>4. Décrire la fibre musculaire, le sarcomère, la contraction</p>
<p>5. Reconnaître les anomalies sur un frottis sanguin</p>
<p>6. Répondre à un cas clinique de leucémie et de myopathie</p>

<h2>📖 INTRODUCTION</h2>
<p>Le sang est un tissu conjonctif liquide, avec des cellules qui circulent. Le muscle est un tissu qui se contracte. Ensemble, ils permettent l'oxygénation, la défense, et le mouvement. Leur histologie est la base de l'hématologie et de la myologie, avec le frottis sanguin, le myélogramme, et la biopsie musculaire, qui font le diagnostic des leucémies, des anémies, des myopathies.</p>
<p>Ce module te donne les images à reconnaître sur une lame, et les chiffres à connaître par coeur.</p>

<h2>1. LE SANG - COMPOSITION</h2>
<p>Le sang est composé de plasma, 55 pour cent, liquide, avec de l'eau, des protéines, albumine, immunoglobulines, facteurs de coagulation, des nutriments, des déchets, et d'éléments figurés, 45 pour cent, hématocrite, globules rouges, globules blancs, plaquettes.</p>
<p><b>Globules rouges, hématies :</b> 4,5 à 5,5 millions par microlitre, disques biconcaves, sans noyau, sans organites, avec de l'hémoglobine, qui transporte l'oxygène. Leur forme biconcave augmente la surface d'échange et leur permet de se déformer pour passer dans les capillaires. Ils vivent 120 jours, ils sont détruits dans la rate. Sur un frottis, ils sont roses, avec une pâleur centrale, qui représente un tiers du diamètre. Une anisocytose, taille inégale, une poïkilocytose, forme anormale, ou une pâleur centrale augmentée, hypochromie, orientent vers une anémie.</p>
<p><b>Globules blancs, leucocytes :</b> 4000 à 10 000 par microlitre, avec un noyau, pour la défense. <b>Polynucléaires neutrophiles :</b> 50 à 70 pour cent, noyau polylobé, 2 à 5 lobes, cytoplasme granuleux, ils mangent les bactéries, première ligne, ils augmentent dans les infections bactériennes. <b>Polynucléaires éosinophiles :</b> 1 à 3 pour cent, noyau bilobé, en lunettes, grains oranges, ils combattent les parasites et l'allergie, ils augmentent dans l'asthme, les allergies, les parasitoses. <b>Polynucléaires basophiles :</b> Moins de 1 pour cent, noyau masqué par des grains violets, ils libèrent l'histamine, comme les mastocytes. <b>Lymphocytes :</b> 20 à 40 pour cent, noyau rond, dense, cytoplasme fin, bleu, ils font l'immunité spécifique, B pour les anticorps, T pour la cytotoxicité, ils augmentent dans les infections virales, les leucémies lymphoïdes. <b>Monocytes :</b> 2 à 8 pour cent, les plus gros, noyau en rein, cytoplasme gris, ils deviennent des macrophages dans les tissus, ils augmentent dans les infections chroniques, la tuberculose.</p>
<p><b>Plaquettes, thrombocytes :</b> 150 000 à 400 000 par microlitre, petits fragments de cytoplasme, sans noyau, venus des mégacaryocytes de la moelle, qui font la première partie de la coagulation, le clou plaquettaire. Elles vivent 7 à 10 jours. Une thrombopénie donne des saignements, purpura, une thrombocytose donne des thromboses.</p>

<h2>2. HÉMATOPOÏÈSE - LA MOELLE OSSEUSE</h2>
<p>L'hématopoïèse est la fabrication des cellules du sang, dans la moelle osseuse rouge, chez l'adulte, dans les os plats, vertèbres, sternum, côtes, bassin, crâne, et dans les épiphyses des os longs. Chez l'enfant, toute la moelle est rouge, chez l'adulte, une partie devient jaune, graisseuse, mais elle peut redevenir rouge en cas de besoin, anémie, hémorragie.</p>
<p>La moelle a un stroma, tissu conjonctif avec des adipocytes, des fibroblastes, des vaisseaux sinusoïdes, et des îlots d'hématopoïèse, autour des vaisseaux. Les cellules souches hématopoïétiques, rares, se divisent et se différencient en 2 lignées : myéloïde, qui donne globules rouges, plaquettes, polynucléaires, monocytes, et lymphoïde, qui donne lymphocytes B et T, qui finissent leur maturation dans les ganglions et le thymus.</p>
<p>L'érythropoïèse, fabrication des globules rouges, est stimulée par l'érythropoïétine, EPO, fabriquée par le rein quand l'oxygène baisse, altitude, anémie, hémorragie. Elle dure 5 à 7 jours, avec perte du noyau, et libération de réticulocytes, jeunes globules rouges, qui gardent des restes d'ARN, et qui deviennent des hématies en 1 à 2 jours. Un taux élevé de réticulocytes signifie que la moelle répond, anémie hémolytique, hémorragie, un taux bas signifie que la moelle ne répond pas, aplasie, carence en fer, B12, folates.</p>
<p>La thrombopoïèse, fabrication des plaquettes, est stimulée par la thrombopoïétine, TPO, fabriquée par le foie, à partir des mégacaryocytes, cellules géantes, avec un noyau polylobé, qui fragmentent leur cytoplasme en plaquettes. La leucopoïèse, fabrication des blancs, est stimulée par les facteurs de croissance, G-CSF, GM-CSF, qui sont aussi utilisés en médicaments, pour sortir d'une neutropénie après chimiothérapie.</p>
<p>Le <b>myélogramme</b> est l'examen de la moelle, par ponction sternale ou iliaque, avec un frottis, pour compter les cellules, chercher des blastes, cellules immatures, dans les leucémies, des plasmocytes dans le myélome, des métastases. La <b>biopsie ostéo-médullaire</b>, BOM, prélève un fragment d'os et de moelle, pour l'architecture, la fibrose, l'envahissement.</p>

<h2>3. LE MUSCLE SQUELETTIQUE</h2>
<p>Le muscle squelettique est formé de fibres musculaires, cellules géantes, multinucléées, avec des noyaux périphériques, juste sous la membrane, et un cytoplasme, sarcoplasme, rempli de myofibrilles, qui sont des faisceaux de myofilaments, actine et myosine, organisés en sarcomères, l'unité de contraction.</p>
<p>Au microscope optique, en coupe longitudinale, on voit des striations transversales, d'où le nom muscle strié, avec des bandes claires, bande I, actine seule, et des bandes sombres, bande A, actine plus myosine, et une ligne Z, qui délimite le sarcomère. En coupe transversale, on voit des fibres polygonales, avec des noyaux périphériques, entourées d'endomysium, tissu conjonctif fin, regroupées en faisceaux, entourés de périmysium, et le muscle entier entouré d'épimysium.</p>
<p>Le <b>sarcomère</b> est entre 2 lignes Z, avec des filaments fins d'actine, attachés aux lignes Z, et des filaments épais de myosine, au centre, avec des têtes qui se lient à l'actine, qui tirent, qui glissent, avec de l'ATP et du calcium, c'est le glissement des filaments, déjà vu en physiologie. Au microscope électronique, on voit les ponts actine-myosine, les lignes Z, M, et les bandes H.</p>
<p>Les fibres musculaires sont de 2 types : <b>type I, lentes, rouges</b>, riches en mitochondries et en myoglobine, pour l'endurance, posture, et <b>type II, rapides, blanches</b>, riches en glycogène, pour la force et la vitesse, sprint. L'entraînement modifie la proportion et la taille, hypertrophie, mais pas le nombre de fibres.</p>
<p>La jonction neuromusculaire est la synapse entre le nerf moteur et la fibre, avec une plaque motrice, où l'acétylcholine libérée par le nerf ouvre des canaux sodiques, dépolarise la fibre, libère le calcium du réticulum sarcoplasmique, et déclenche la contraction. Dans la myasthénie, des anticorps bloquent les récepteurs à l'acétylcholine, fatigabilité, et dans le botulisme, la toxine bloque la libération d'acétylcholine, paralysie.</p>

<h2>4. MUSCLE CARDIAQUE ET MUSCLE LISSE</h2>
<p><b>Muscle cardiaque :</b> Fibres plus courtes, ramifiées, avec un seul noyau central, des striations moins nettes, et des disques intercalaires, jonctions qui relient les cellules, avec des desmosomes, pour la cohésion, et des gap junctions, pour la synchronisation, tout le coeur se contracte ensemble. Il est involontaire, automatique, avec des cellules pacemaker, qui se dépolarisent seules. En histologie, un infarctus donne une nécrose de coagulation, avec perte des striations, puis une cicatrice fibreuse, qui ne se contracte plus, d'où l'insuffisance cardiaque.</p>
<p><b>Muscle lisse :</b> Cellules fusiformes, avec un seul noyau central, allongé, sans striations, car l'actine et la myosine ne sont pas organisées en sarcomères, mais en réseaux, avec des corps denses. Il est dans les parois des organes creux, intestin, vaisseaux, utérus, bronches, vessie, involontaire, lent, soutenu, avec des contractions péristaltiques, contrôlé par le système nerveux autonome, les hormones, et les facteurs locaux. Dans l'utérus, il s'hypertrophie pendant la grossesse, et dans les vaisseaux, il régule la tension.</p>
<p>Les tumeurs musculaires : rhabdomyosarcome, cancer du muscle strié chez l'enfant, léiomyome, tumeur bénigne du muscle lisse de l'utérus, fibrome, très fréquente, et léiomyosarcome, malin, rare.</p>

<h2>5. FROTTIS SANGUIN - ANOMALIES À RECONNAÎTRE</h2>
<p><b>Anémie ferriprive :</b> Globules rouges petits, microcytes, pâles, hypochromes, avec une pâleur centrale augmentée, anisocytose.</p>
<p><b>Anémie mégaloblastique, B12 et folates :</b> Globules rouges grands, macrocytes, avec des polynucléaires hypersegmentés, plus de 5 lobes.</p>
<p><b>Drépanocytose :</b> Globules rouges en faucille, drépanocytes, déjà vu en biochimie.</p>
<p><b>Thalassémie :</b> Globules rouges petits, en cible, target cells, avec une pâleur centrale et un point central.</p>
<p><b>Leucémie aiguë :</b> Blastes, cellules immatures, avec un noyau large, un nucléole, un cytoplasme basophile, qui envahissent le sang et la moelle, avec une anémie, une thrombopénie, et des infections, par envahissement de la moelle.</p>
<p><b>Paludisme :</b> Parasites dans les globules rouges, anneaux, trophozoïtes, avec des points, en goutte épaisse et frottis.</p>
<p><b>Thrombopénie :</b> Peu de plaquettes, avec des saignements, purpura, pétéchies.</p>

<h2>6. EXAMENS</h2>
<p><b>Hémogramme, NFS :</b> Numération des globules rouges, blancs, plaquettes, hémoglobine, hématocrite, VGM, volume globulaire moyen, pour typer l'anémie, microcytaire, macrocytaire, normocytaire.</p>
<p><b>Frottis sanguin :</b> Pour la morphologie, les blastes, les parasites.</p>
<p><b>Myélogramme et biopsie ostéo-médullaire :</b> Pour les leucémies, les myélomes, les aplasies.</p>
<p><b>Biopsie musculaire :</b> Pour les myopathies, avec des colorations spéciales, et de l'immunohistochimie, dystrophine dans la myopathie de Duchenne.</p>
<p><b>CK, CPK, créatine kinase :</b> Enzyme musculaire, élevée dans les myopathies, les rhabdomyolyses, l'infarctus.</p>

<h2>7. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un garçon de 6 ans a depuis quelques mois des bleus à répétition, des saignements de nez, de la fièvre, une fatigue, et des douleurs osseuses. À l'examen, il est pâle, il a des ganglions, un foie et une rate gros. L'hémogramme montre une anémie, une thrombopénie, des globules blancs à 50 000, avec 80 pour cent de blastes. Le myélogramme montre une moelle envahie par des blastes lymphoïdes.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic le plus probable ?</p>
<p>Q2 : Explique les signes par l'envahissement de la moelle.</p>
<p>Q3 : Quel est le traitement et le pronostic ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Leucémie aiguë lymphoblastique, LAL, la leucémie la plus fréquente chez l'enfant.</b> Prolifération clonale de lymphoblastes, cellules immatures, qui envahissent la moelle et le sang, avec un pic entre 2 et 5 ans. Le diagnostic repose sur le myélogramme, plus de 20 pour cent de blastes, et l'immunophénotypage, qui précise B ou T, et la génétique, qui précise le pronostic.</p>
<p><b>R2 : Les blastes envahissent la moelle et empêchent la fabrication des cellules normales.</b> Anémie, par manque de globules rouges, pâleur, fatigue, essoufflement. Thrombopénie, par manque de plaquettes, bleus, saignements de nez, pétéchies. Neutropénie, par manque de polynucléaires, fièvre, infections. Douleurs osseuses, par distension de la moelle et infiltration du périoste. Ganglions, foie, rate gros, par infiltration par les blastes. Les blastes peuvent aussi infiltrer le système nerveux central, méninges, et les testicules, d'où les ponctions lombaires et le traitement préventif.</p>
<p><b>R3 : Urgence hématologique, hospitalisation en centre spécialisé, avec un protocole de chimiothérapie en plusieurs phases, induction, pour détruire les blastes, consolidation, pour éliminer les résidus, entretien, pendant 2 ans, avec des ponctions lombaires et des injections intrathécales pour prévenir l'atteinte méningée, et parfois greffe de moelle dans les formes à haut risque.</b> Le pronostic chez l'enfant est bon, avec plus de 85 pour cent de guérison, grâce aux protocoles modernes et au support, transfusions, antibiotiques, facteurs de croissance. Le suivi est long, avec surveillance des effets secondaires, infections, infertilité, cancers secondaires, troubles de la croissance, et soutien psychologique de l'enfant et de la famille, avec scolarité adaptée. La prévention n'existe pas, car la cause est le plus souvent inconnue, avec des facteurs génétiques et environnementaux.</p>

<h2>8. POINTS CLÉS À RETENIR</h2>
<p>✅ Sang : plasma 55 pour cent, hématocrite 45 pour cent. Globules rouges sans noyau, 120 jours, rate. Blancs : neutrophiles bactéries, éosinophiles parasites et allergie, basophiles histamine, lymphocytes virus, monocytes macrophages. Plaquettes 150 000 à 400 000, 7 à 10 jours.</p>
<p>✅ Moelle rouge, os plats, cellules souches, 2 lignées, myéloïde et lymphoïde. EPO rein pour les rouges, TPO foie pour les plaquettes, G-CSF pour les blancs. Réticulocytes, moelle qui répond.</p>
<p>✅ Muscle squelettique : fibres multinucléées, noyaux périphériques, strié, sarcomère entre 2 lignes Z, actine et myosine, glissement. Muscle cardiaque : 1 noyau central, disques intercalaires, gap junctions, synchronisé. Muscle lisse : fusiforme, 1 noyau central, sans striation, péristaltisme.</p>
<p>✅ Frottis : microcytes et hypochromie pour le fer, macrocytes et hypersegmentation pour B12 et folates, faucilles pour la drépanocytose, blastes pour la leucémie.</p>
<p>✅ Leucémie aiguë : blastes plus de 20 pour cent, moelle envahie, anémie, thrombopénie, neutropénie, LAL chez l'enfant, bon pronostic avec chimiothérapie.</p>
<p>✅ Myasthénie : anticorps anti-récepteurs à l'acétylcholine, fatigabilité. Botulisme : toxine bloque la libération d'acétylcholine, paralysie.</p>

<h2>9. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le globule blanc qui augmente dans les parasitoses est : A) Neutrophile B) Éosinophile C) Lymphocyte. Réponse : B</p>
<p><b>Q2 :</b> La moelle osseuse rouge chez l'adulte est dans : A) Les os longs B) Les os plats, vertèbres, bassin, sternum C) Les doigts. Réponse : B</p>
<p><b>Q3 :</b> Le muscle cardiaque a : A) Plusieurs noyaux périphériques B) Un noyau central, des disques intercalaires C) Pas de noyau. Réponse : B</p>
<p><b>Q4 :</b> Le sarcomère est entre : A) 2 bandes A B) 2 lignes Z C) 2 bandes I. Réponse : B</p>
<p><b>Q5 :</b> Un taux élevé de réticulocytes signifie : A) Moelle qui ne répond pas B) Moelle qui répond, hémolyse ou hémorragie C) Leucémie. Réponse : B</p>
</div>
{/* ============ HISTOLOGIE MODULE 5 : TUBE DIGESTIF ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🍽️ HISTOLOGIE - MODULE 5 : LE TUBE DIGESTIF</h1>
<p style={{ textAlign: "center" }}>Module : Histologie | Niveau : 1ère Année | Durée : 60 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire le plan d'organisation général du tube digestif en 4 couches</p>
<p>2. Décrire l'oesophage, l'estomac, l'intestin grêle, le côlon</p>
<p>3. Expliquer les villosités, les cryptes, les glandes digestives</p>
<p>4. Décrire le foie, le pancréas, les glandes salivaires</p>
<p>5. Reconnaître les lésions : gastrite, ulcère, maladie coeliaque, cancer colorectal</p>
<p>6. Répondre à un cas clinique de maladie coeliaque et de cancer du côlon</p>

<h2>📖 INTRODUCTION</h2>
<p>Le tube digestif est un tube de 8 mètres, de la bouche à l'anus, avec la même architecture de base, mais avec des adaptations à chaque étage : l'oesophage transporte, l'estomac digère, l'intestin absorbe, le côlon récupère l'eau. Les glandes annexes, foie, pancréas, salivaires, fabriquent les enzymes et la bile.</p>
<p>Son histologie explique les maladies les plus fréquentes : reflux, gastrite, ulcère, maladie coeliaque, maladie de Crohn, cancer colorectal, 2ème cancer le plus fréquent.</p>

<h2>1. PLAN GÉNÉRAL EN 4 COUCHES</h2>
<p>De l'intérieur vers l'extérieur, le tube digestif a 4 couches, tuniques.</p>
<p><b>Muqueuse :</b> La plus interne, en contact avec le contenu, avec un épithélium, un chorion, tissu conjonctif lâche avec des vaisseaux et des cellules immunitaires, et une muscularis mucosae, fine couche de muscle lisse, qui fait bouger la muqueuse. Elle sécrète, absorbe, défend.</p>
<p><b>Sous-muqueuse :</b> Tissu conjonctif dense, avec des vaisseaux, des nerfs, plexus de Meissner, et des glandes dans l'oesophage et le duodénum, qui soutient la muqueuse et la relie à la musculeuse.</p>
<p><b>Musculeuse :</b> 2 couches de muscle lisse, circulaire interne et longitudinale externe, avec entre les deux le plexus d'Auerbach, qui coordonne le péristaltisme. Dans l'estomac, il y a une 3ème couche, oblique, pour broyer.</p>
<p><b>Séreuse ou adventice :</b> La plus externe, séreuse, avec un mésothélium et du conjonctif, dans la cavité péritonéale, qui permet le glissement, ou adventice, tissu conjonctif, dans le thorax et le rétropéritoine, qui fixe l'organe.</p>
<p>Les variations de ce plan font le diagnostic : l'oesophage a un épithélium pavimenteux stratifié, l'estomac a des glandes, l'intestin a des villosités, le côlon a des cryptes sans villosités, l'appendice a beaucoup de tissu lymphoïde.</p>

<h2>2. OESOPHAGE ET ESTOMAC</h2>
<p><b>Oesophage :</b> Épithélium pavimenteux stratifié non kératinisé, pour résister au bol alimentaire, avec un chorion, des glandes muqueuses dans la sous-muqueuse, et une musculeuse avec du muscle strié dans le tiers supérieur, volontaire, et du muscle lisse dans les deux tiers inférieurs. Le sphincter inférieur, cardia, empêche le reflux. Dans le reflux chronique, l'épithélium pavimenteux est remplacé par un épithélium cylindrique, oesophage de Barrett, déjà vu, avec un risque d'adénocarcinome.</p>
<p><b>Estomac :</b> Épithélium cylindrique simple, avec des cryptes, fossettes, qui s'enfoncent dans le chorion, et des glandes gastriques, qui sécrètent. 3 types de cellules : <b>cellules à mucus</b>, qui protègent la muqueuse de l'acide, <b>cellules pariétales</b>, qui sécrètent l'acide chlorhydrique et le facteur intrinsèque pour la B12, avec beaucoup de mitochondries, éosinophiles, <b>cellules principales</b>, qui sécrètent le pepsinogène, précurseur de la pepsine, basophiles, avec un RER développé, et <b>cellules endocrines</b>, qui sécrètent la gastrine, dans l'antre, qui stimule l'acide.</p>
<p>La muqueuse gastrique est protégée par la barrière muco-bicarbonate, mucus alcalin, et par les prostaglandines, qui augmentent le flux sanguin et le mucus. Les AINS bloquent les prostaglandines, l'alcool et Helicobacter pylori détruisent la barrière, d'où la gastrite, l'ulcère, avec une perte de substance qui atteint la sous-muqueuse, et le cancer gastrique, si l'infection chronique persiste.</p>

<h2>3. INTESTIN GRÊLE - L'ABSORPTION</h2>
<p>L'intestin grêle, duodénum, jéjunum, iléon, est l'organe de l'absorption, avec 3 niveaux d'amplification de la surface, pour atteindre 200 mètres carrés, l'équivalent d'un court de tennis.</p>
<p><b>Plis circulaires, valvules conniventes :</b> Plis de la muqueuse et de la sous-muqueuse, visibles à l'oeil nu, qui ralentissent le bol et augmentent la surface.</p>
<p><b>Villosités :</b> Petites expansions de la muqueuse, de 0,5 à 1 millimètre, avec un épithélium cylindrique simple, avec des entérocytes, qui absorbent, avec une bordure en brosse, des microvillosités, et des cellules caliciformes, qui sécrètent du mucus, et un axe conjonctif, avec un capillaire sanguin et un chylifère, vaisseau lymphatique, qui absorbe les graisses. Les villosités sont hautes et fines dans le jéjunum, plus courtes dans l'iléon.</p>
<p><b>Cryptes de Lieberkühn :</b> Glandes tubuleuses, entre les villosités, qui s'enfoncent dans le chorion, avec des cellules souches, en bas, qui se divisent et migrent vers le haut, des cellules de Paneth, en bas, qui sécrètent des défensines, antibiotiques naturels, et des cellules endocrines, qui sécrètent des hormones digestives, sécrétine, cholécystokinine.</p>
<p>Le duodénum a des glandes de Brunner, dans la sous-muqueuse, qui sécrètent un mucus alcalin, pour neutraliser l'acide gastrique. L'iléon a des plaques de Peyer, amas lymphoïdes, qui surveillent les microbes, et qui sont la porte d'entrée de la fièvre typhoïde et de la tuberculose intestinale.</p>
<p>Dans la <b>maladie coeliaque</b>, le gluten, protéine du blé, déclenche une réaction immunitaire, qui détruit les villosités, atrophie villositaire, avec des cryptes hyperplasiques, la surface d'absorption s'effondre, malabsorption, diarrhée, amaigrissement, anémie, retard de croissance, et le diagnostic repose sur la biopsie duodénale, avec la sérologie, anticorps anti-transglutaminase, et le traitement est le régime sans gluten à vie, qui fait repousser les villosités.</p>

<h2>4. CÔLON, RECTUM, APPENDICE</h2>
<p><b>Côlon :</b> Pas de villosités, muqueuse lisse, avec des cryptes profondes, droites, avec beaucoup de cellules caliciformes, qui sécrètent du mucus pour lubrifier les selles, et des entérocytes qui absorbent l'eau et les électrolytes. La musculeuse a une couche longitudinale discontinue, en 3 bandelettes, taeniae coli, qui forment des haustrations, bosselures. Le côlon abrite le microbiote, qui fermente les fibres, fabrique des vitamines K et B, et des acides gras à chaîne courte, butyrate, qui nourrissent les cellules coliques.</p>
<p><b>Rectum :</b> Comme le côlon, mais avec des plis transversaux, et un plexus veineux, qui donne les hémorroïdes. <b>Canal anal :</b> Épithélium pavimenteux stratifié, avec un sphincter interne lisse, et externe strié, volontaire.</p>
<p><b>Appendice :</b> Petit diverticule du caecum, avec une lumière étroite, une muqueuse avec peu de cryptes, et un chorion avec beaucoup de follicules lymphoïdes, qui peuvent boucher la lumière, d'où l'appendicite, inflammation, douleur en fosse iliaque droite, fièvre, avec un risque de perforation et de péritonite.</p>
<p>Le <b>cancer colorectal</b> naît presque toujours d'un polype adénomateux, tumeur bénigne, qui dégénère en 5 à 10 ans, d'où l'intérêt de la coloscopie et de l'ablation des polypes, pour prévenir le cancer. L'adénocarcinome, cancer glandulaire, envahit la paroi en profondeur, puis les ganglions, puis le foie, par la veine porte, et le poumon. Le dépistage par test immunologique des selles, FIT, et coloscopie, à partir de 50 ans, sauve des vies.</p>

<h2>5. FOIE</h2>
<p>Le foie est la plus grosse glande du corps, avec une architecture unique, en lobules hexagonaux, avec une veine centrolobulaire au centre, et des espaces portes aux angles, avec une artère hépatique, une veine porte, et un canal biliaire, triade portale.</p>
<p>Les <b>hépatocytes</b> sont des cellules polygonales, avec un noyau central, un cytoplasme éosinophile, avec des organites, RER, REL, mitochondries, peroxysomes, et des inclusions de glycogène et de lipides. Ils sont disposés en travées, en rayons, autour de la veine centrolobulaire, avec des sinusoïdes, capillaires fenêtrés, entre les travées, où le sang de la veine porte, riche en nutriments, et de l'artère hépatique, riche en oxygène, se mélange, et où les hépatocytes échangent, absorption, sécrétion, détoxification.</p>
<p>Les <b>cellules de Kupffer</b>, macrophages, dans les sinusoïdes, mangent les bactéries et les globules rouges usés. Les <b>cellules étoilées, de Ito</b>, dans l'espace de Disse, entre les hépatocytes et les sinusoïdes, stockent la vitamine A, et en cas de lésion, elles fabriquent du collagène, fibrose, cirrhose. Les <b>canalicules biliaires</b>, entre les hépatocytes, collectent la bile, qui va vers les canaux biliaires, puis le canal hépatique, la vésicule biliaire, qui la concentre, puis le cholédoque, puis le duodénum.</p>
<p>Dans l'hépatite, les hépatocytes sont détruits, avec un infiltrat inflammatoire, dans la stéatose, ils sont remplis de graisses, vacuoles claires, dans la cirrhose, l'architecture est détruite, avec des nodules de régénération entourés de fibrose, et une hypertension portale, varices oesophagiennes, ascite, encéphalopathie.</p>

<h2>6. PANCRÉAS ET GLANDES SALIVAIRES</h2>
<p><b>Pancréas :</b> Glande mixte, exocrine, 98 pour cent, avec des acini, en grappes, qui fabriquent les enzymes digestives, trypsine, lipase, amylase, avec des cellules à RER très développé, basophiles, et des grains de zymogène, éosinophiles, et endocrine, 2 pour cent, îlots de Langerhans, avec des cellules bêta, insuline, au centre, et alpha, glucagon, en périphérie, déjà vu en biochimie. Dans la pancréatite, les enzymes sont activées dans le pancréas, autodigestion, nécrose, et dans le cancer du pancréas, adénocarcinome, très agressif, diagnostiqué tard, car il ne donne pas de symptômes précoces.</p>
<p><b>Glandes salivaires :</b> Parotide, sous-maxillaire, sublinguale, avec des acini séreux, qui fabriquent une salive fluide, avec de l'amylase, et muqueux, qui fabriquent une salive visqueuse, avec du mucus, et des canaux excréteurs, qui modifient la salive. Dans le syndrome de Sjögren, les glandes sont détruites par l'immunité, bouche et yeux secs, et dans les oreillons, la parotide est inflammée par le virus.</p>

<h2>7. EXAMENS</h2>
<p><b>Endoscopie avec biopsies :</b> Pour la gastrite, l'ulcère, la maladie coeliaque, le cancer, l'oesophage de Barrett.</p>
<p><b>Coloscopie avec polypectomie :</b> Pour le dépistage et le traitement du cancer colorectal.</p>
<p><b>Test immunologique des selles, FIT :</b> Pour le sang occulte, dépistage du cancer colorectal.</p>
<p><b>Sérologie anti-transglutaminase :</b> Pour la maladie coeliaque, confirmée par biopsie.</p>
<p><b>Biopsie hépatique, élastographie :</b> Pour la fibrose, la cirrhose.</p>
<p><b>Échographie, scanner, IRM :</b> Pour le pancréas, le foie, les voies biliaires.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Une fille de 8 ans a depuis 1 an des douleurs abdominales, des diarrhées, un ventre ballonné, un retard de croissance, avec une courbe qui stagne, et une anémie ferriprive qui ne répond pas au fer. Sa mère a une thyroïdite auto-immune. La sérologie anti-transglutaminase est très positive. La biopsie duodénale montre une atrophie villositaire totale, avec des cryptes hyperplasiques et une infiltration lymphocytaire.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic, et son mécanisme ?</p>
<p>Q2 : Explique les symptômes par l'atrophie villositaire.</p>
<p>Q3 : Quel est le traitement, et le suivi ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Maladie coeliaque, entéropathie auto-immune au gluten.</b> Le gluten, protéine du blé, de l'orge, du seigle, est modifié par la transglutaminase, il est présenté aux lymphocytes T, chez les personnes génétiquement prédisposées, HLA-DQ2 ou DQ8, qui déclenchent une réaction immunitaire, qui détruit les villosités, avec une infiltration lymphocytaire, et une hyperplasie des cryptes, qui essaient de compenser. C'est une maladie auto-immune, associée à d'autres maladies auto-immunes, thyroïdite, diabète de type 1, dermatite herpétiforme, éruption cutanée avec des bulles, qui répond aussi au régime sans gluten.</p>
<p><b>R2 : Les villosités sont la surface d'absorption, sans elles, la surface s'effondre, malabsorption généralisée.</b> Diarrhées, par malabsorption des graisses et des glucides, qui attirent l'eau, ventre ballonné, par fermentation, douleurs, par distension, retard de croissance, par manque de calories, de protéines, de vitamines, anémie ferriprive, par défaut d'absorption du fer dans le duodénum, qui ne répond pas au fer oral, car il n'est pas absorbé, ostéoporose, par défaut d'absorption du calcium et de la vitamine D, et troubles neurologiques, par carence en vitamines B. L'enfant peut aussi avoir une irritabilité, un retard pubertaire, et une petite taille.</p>
<p><b>R3 : Régime sans gluten strict, à vie, sans blé, orge, seigle, avec des farines de riz, maïs, sarrasin, et attention aux traces, aux sauces, aux médicaments, avec une diététicienne, et un soutien à l'école, avec un PAI, projet d'accueil individualisé.</b> Les villosités repoussent en 6 à 12 mois, les symptômes disparaissent en quelques semaines, la croissance reprend, l'anémie se corrige. Suivi : sérologie anti-transglutaminase, qui se normalise, bilan nutritionnel, fer, calcium, vitamine D, folates, B12, densité osseuse, et dépistage des maladies associées, thyroïde, diabète, et des apparentés au premier degré, qui ont un risque élevé, avec une sérologie. Si le régime n'est pas suivi, risque de complications, ostéoporose, infertilité, lymphome intestinal, très rare mais grave, et de cancers digestifs. Le patient doit comprendre que le régime n'est pas un choix, mais un traitement, à vie.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Tube digestif en 4 couches : muqueuse, sous-muqueuse, musculeuse, séreuse ou adventice. Plexus de Meissner dans la sous-muqueuse, d'Auerbach entre les 2 couches musculaires.</p>
<p>✅ Estomac : cellules pariétales acide et facteur intrinsèque, principales pepsinogène, à mucus protection. Ulcère par Helicobacter et AINS.</p>
<p>✅ Intestin : plis, villosités, microvillosités, 200 mètres carrés. Cryptes, cellules souches, Paneth défensines. Duodénum glandes de Brunner, iléon plaques de Peyer.</p>
<p>✅ Côlon : pas de villosités, cryptes avec cellules caliciformes, taeniae coli. Cancer colorectal à partir d'un polype adénomateux, dépistage FIT et coloscopie.</p>
<p>✅ Foie : lobule hexagonal, veine centrolobulaire, triade portale, hépatocytes en travées, sinusoïdes, Kupffer macrophages, Ito vitamine A et fibrose, canalicules biliaires.</p>
<p>✅ Maladie coeliaque : gluten, atrophie villositaire, malabsorption, régime sans gluten à vie, villosités repoussent.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> La cellule pariétale gastrique sécrète : A) Pepsinogène B) Acide et facteur intrinsèque C) Mucus. Réponse : B</p>
<p><b>Q2 :</b> La surface d'absorption de l'intestin est d'environ : A) 2 mètres carrés B) 200 mètres carrés C) 2000 mètres carrés. Réponse : B</p>
<p><b>Q3 :</b> Le côlon a : A) Des villosités B) Pas de villosités, des cryptes avec cellules caliciformes C) Des glandes de Brunner. Réponse : B</p>
<p><b>Q4 :</b> La maladie coeliaque se traite par : A) Antibiotiques B) Régime sans gluten à vie C) Corticoïdes. Réponse : B</p>
<p><b>Q5 :</b> La cellule de Kupffer est : A) Un hépatocyte B) Un macrophage du foie C) Une cellule de la bile. Réponse : B</p>
</div>
{/* ============ HISTOLOGIE MODULE 6 : RESPIRATOIRE URINAIRE NERVEUX ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🫁 HISTOLOGIE - MODULE 6 : RESPIRATOIRE, URINAIRE ET NERVEUX</h1>
<p style={{ textAlign: "center" }}>Module : Histologie | Niveau : 1ère Année | Durée : 60 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire l'appareil respiratoire : trachée, bronches, alvéoles, barrière alvéolo-capillaire</p>
<p>2. Décrire le rein : néphron, glomérule, tubules, appareil juxtaglomérulaire</p>
<p>3. Décrire les voies urinaires : uretère, vessie, urètre</p>
<p>4. Décrire le neurone, la glie, la myéline, la synapse</p>
<p>5. Reconnaître les lésions : pneumonie, glomérulonéphrite, sclérose en plaques</p>
<p>6. Répondre à un cas clinique de syndrome néphrotique et de sclérose en plaques</p>

<h2>📖 INTRODUCTION</h2>
<p>Trois organes, trois fonctions vitales : le poumon échange l'oxygène, le rein filtre le sang et fabrique l'urine, le cerveau commande tout. Leur histologie est très différente, mais elle repose sur le même principe : une architecture qui maximise les échanges, avec une barrière fine, alvéole, glomérule, synapse, et des cellules spécialisées, pneumocytes, podocytes, neurones.</p>
<p>Ce module te donne les 3 barrières à connaître par coeur pour l'examen.</p>

<h2>1. APPAREIL RESPIRATOIRE - VOIES AÉRIENNES</h2>
<p>Les voies aériennes conduisent l'air, le réchauffent, l'humidifient, le filtrent, et les alvéoles échangent l'oxygène et le dioxyde de carbone.</p>
<p><b>Fosses nasales :</b> Épithélium respiratoire, cylindrique pseudostratifié cilié, avec des cellules caliciformes, dans la partie respiratoire, et épithélium olfactif, avec des neurones olfactifs, dans la partie supérieure, pour l'odorat. Le mucus piège les poussières, les cils les remontent.</p>
<p><b>Trachée et bronches :</b> Épithélium respiratoire, avec un chorion, des glandes séromuqueuses, et des anneaux de cartilage hyalin, en C, qui maintiennent la trachée ouverte, avec du muscle lisse en arrière, qui permet de tousser. Les bronches se divisent en bronches lobaires, segmentaires, puis en bronchioles, qui n'ont plus de cartilage, mais du muscle lisse, qui se contracte dans l'asthme, et un épithélium qui devient cubique, puis pavimenteux, avec des cellules de Clara, qui sécrètent du surfactant et détoxifient.</p>
<p><b>Poumon :</b> Lobules, avec des bronchioles respiratoires, des canaux alvéolaires, et des alvéoles, petits sacs, de 200 micromètres, où se fait l'échange. La paroi alvéolaire est très fine, avec des capillaires, et 2 types de pneumocytes. <b>Pneumocytes de type I :</b> Cellules plates, qui recouvrent 95 pour cent de la surface, pour l'échange, très fines, 0,2 micromètre. <b>Pneumocytes de type II :</b> Cellules cubiques, qui fabriquent le surfactant, qui diminue la tension superficielle et empêche les alvéoles de se collaber, et qui se divisent pour remplacer les type I. Dans la maladie des membranes hyalines du prématuré, il n'y a pas assez de surfactant, les alvéoles se collabent, détresse respiratoire, traitement par surfactant exogène.</p>
<p><b>Barrière alvéolo-capillaire :</b> En 4 couches, surfactant, pneumocyte de type I, membrane basale fusionnée, endothélium capillaire, avec un total de 0,5 micromètre, pour que l'oxygène diffuse vite. Dans l'oedème pulmonaire, du liquide s'accumule dans l'interstitium, la barrière s'épaissit, l'oxygène ne passe plus, dyspnée. Dans l'emphysème, les parois alvéolaires sont détruites, la surface d'échange s'effondre.</p>
<p><b>Plèvre :</b> Mésothélium, qui recouvre le poumon et la paroi, avec un liquide qui permet le glissement. Dans la pleurésie, du liquide s'accumule, dans le pneumothorax, de l'air s'accumule, le poumon se collabe.</p>

<h2>2. REIN - LE NÉPHRON</h2>
<p>Le rein a 1 million de néphrons, chacun avec un glomérule, qui filtre, et un tubule, qui réabsorbe et sécrète.</p>
<p><b>Glomérule :</b> Peloton de capillaires fenêtrés, entouré par la capsule de Bowman, avec 2 feuillets, pariétal, pavimenteux simple, et viscéral, avec des podocytes, cellules avec des prolongements, pédicelles, qui s'entrelacent et laissent des fentes de filtration. La <b>barrière de filtration glomérulaire</b> a 3 couches : endothélium fenêtré, membrane basale glomérulaire, épaisse, avec du collagène de type IV et des charges négatives, qui repoussent les protéines, et fentes de filtration entre les pédicelles, avec un diaphragme, néphrine. Elle laisse passer l'eau, les ions, le glucose, l'urée, mais pas les protéines, ni les cellules. Dans le syndrome néphrotique, la barrière est abîmée, les protéines passent, protéinurie massive, oedèmes, albumine basse, hyperlipidémie.</p>
<p><b>Tubule contourné proximal :</b> Cellules cubiques, avec une bordure en brosse, microvillosités, pour réabsorber 65 pour cent du filtrat, glucose, acides aminés, sodium, eau, avec des mitochondries, éosinophiles. C'est le site de la réabsorption du glucose, par le SGLT2, déjà vu en pharmacologie, et de la toxicité de nombreux médicaments.</p>
<p><b>Anse de Henlé :</b> Segment fin, avec des cellules plates, pour la concentration des urines, avec le système à contre-courant, et le furosémide qui agit sur la branche ascendante large.</p>
<p><b>Tubule contourné distal :</b> Cellules cubiques, sans bordure en brosse, avec des invaginations basales, pour réabsorber le sodium, avec le cotransporteur NaCl, bloqué par les thiazidiques, et le calcium, sous l'action de la parathormone.</p>
<p><b>Tubule collecteur :</b> Cellules principales, qui réabsorbent le sodium sous l'action de l'aldostérone, et l'eau sous l'action de l'ADH, avec des aquaporines, et cellules intercalées, qui sécrètent des protons et du potassium, pour l'équilibre acido-basique.</p>
<p><b>Appareil juxtaglomérulaire :</b> Au point où le tubule distal touche le glomérule, avec 3 éléments : macula densa, cellules du tubule distal, qui détectent le sodium, cellules juxtaglomérulaires, dans la paroi de l'artériole afférente, qui fabriquent la rénine, et cellules mésangiales extraglomérulaires. Il régule la tension et la filtration, déjà vu en physiologie.</p>
<p><b>Interstitium :</b> Tissu conjonctif, avec des fibroblastes qui fabriquent l'érythropoïétine, EPO, dans le cortex, et des vaisseaux, vasa recta, qui maintiennent le gradient de concentration dans la médullaire.</p>

<h2>3. VOIES URINAIRES</h2>
<p><b>Uretère, bassinet, calices :</b> Épithélium de transition, urothélium, avec un chorion, et une musculeuse avec 2 couches de muscle lisse, qui propulse l'urine par péristaltisme, vers la vessie. Dans les calculs rénaux, l'uretère se spasme, colique néphrétique, douleur atroce, en coup de poignard, dans le flanc, qui irradie vers l'aine.</p>
<p><b>Vessie :</b> Urothélium, avec des cellules en parapluie, qui s'étirent quand la vessie se remplit, avec un chorion, et une musculeuse épaisse, détrusor, avec 3 couches, qui se contracte pour uriner, sous contrôle parasympathique, et un sphincter interne lisse, et externe strié, volontaire. Dans la cystite, la muqueuse est inflammée, avec des polynucléaires, douleurs, brûlures, envies fréquentes. Dans le cancer de la vessie, l'urothélium prolifère, avec des papilles, et du sang dans les urines, hématurie, surtout chez le fumeur.</p>
<p><b>Urètre :</b> Chez la femme, court, 4 centimètres, épithélium de transition puis pavimenteux, d'où les cystites fréquentes, par contamination. Chez l'homme, long, 20 centimètres, avec une partie prostatique, membraneuse, et spongieuse, épithélium de transition, puis cylindrique, puis pavimenteux, avec des glandes, qui sécrètent du mucus.</p>

<h2>4. SYSTÈME NERVEUX - NEURONE ET GLIE</h2>
<p><b>Neurone :</b> Cellule qui reçoit, intègre, et transmet l'information, avec un corps cellulaire, péricaryon, avec un noyau rond, un nucléole, un RER très développé, corps de Nissl, basophile, car il fabrique beaucoup de protéines, des neurofilaments, et des dendrites, courtes, ramifiées, qui reçoivent, et un axone, long, unique, qui transmet, avec une gaine de myéline, ou sans.</p>
<p>Les neurones sont de 3 types : <b>multipolaires</b>, les plus fréquents, avec plusieurs dendrites et un axone, motoneurones, neurones du cerveau, <b>bipolaires</b>, avec une dendrite et un axone, rétine, olfaction, <b>unipolaires</b>, ou pseudounipolaires, avec un seul prolongement qui se divise en 2, ganglions sensitifs, qui transmettent la sensibilité.</p>
<p><b>Glie :</b> Cellules de soutien, 10 fois plus nombreuses que les neurones. <b>Astrocytes :</b> En étoile, avec des prolongements qui entourent les vaisseaux, pieds astrocytaires, qui forment la barrière hémato-encéphalique, qui nourrissent les neurones, qui captent le glutamate, et qui cicatrisent, gliose, après une lésion. <b>Oligodendrocytes :</b> Dans le système nerveux central, ils fabriquent la myéline, un oligodendrocyte myélinise plusieurs axones. <b>Cellules de Schwann :</b> Dans le système nerveux périphérique, une cellule myélinise un seul segment d'axone. <b>Microglie :</b> Macrophages du cerveau, qui mangent les débris et les microbes, et qui s'activent dans les maladies neurodégénératives. <b>Épendymocytes :</b> Qui tapissent les ventricules et fabriquent le liquide céphalorachidien.</p>
<p><b>Myéline :</b> Gaine lipidique, qui isole l'axone et accélère la conduction, par sauts, conduction saltatoire, de noeud de Ranvier en noeud de Ranvier, où la membrane est à nu, avec des canaux sodiques. Dans la sclérose en plaques, l'immunité détruit la myéline, démyélinisation, avec des plaques, sclérose, dans la substance blanche, qui ralentissent la conduction, avec des poussées et des rémissions, troubles visuels, moteurs, sensitifs. Dans la neuropathie périphérique, la myéline des cellules de Schwann est détruite, syndrome de Guillain-Barré, paralysie ascendante.</p>
<p><b>Synapse :</b> Jonction entre 2 neurones, avec un bouton présynaptique, avec des vésicules de neurotransmetteurs, une fente synaptique, de 20 nanomètres, et une membrane postsynaptique, avec des récepteurs. Le neurotransmetteur est libéré, il se lie au récepteur, il ouvre un canal, il dépolarise ou hyperpolarise le neurone postsynaptique. C'est la cible de la plupart des psychotropes, antidépresseurs, neuroleptiques, benzodiazépines, déjà vu en pharmacologie.</p>
<p><b>Substance grise et blanche :</b> Substance grise, corps des neurones, dendrites, synapses, dans le cortex et les noyaux, substance blanche, axones myélinisés, qui relient les régions. Dans la moelle épinière, c'est l'inverse, substance grise au centre, en H, blanche en périphérie.</p>

<h2>5. EXAMENS</h2>
<p><b>Biopsie rénale :</b> Pour le syndrome néphrotique, les glomérulonéphrites, avec microscopie optique, immunofluorescence, et électronique, pour voir la membrane basale et les dépôts.</p>
<p><b>Protéinurie des 24 heures, albuminurie :</b> Pour la barrière de filtration, déjà vu.</p>
<p><b>Scanner, IRM cérébrale :</b> Pour la sclérose en plaques, plaques en hypersignal, avec injection de gadolinium pour les plaques actives.</p>
<p><b>Ponction lombaire :</b> Pour la sclérose en plaques, bandes oligoclonales, et pour les méningites, avec analyse du liquide céphalorachidien.</p>
<p><b>Électromyogramme, EMG :</b> Pour les neuropathies, les myopathies, avec vitesse de conduction, ralentie si démyélinisation.</p>
<p><b>Biopsie musculaire et nerveuse :</b> Pour les myopathies et les neuropathies.</p>

<h2>6. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un enfant de 5 ans a depuis 2 semaines des oedèmes des paupières le matin, puis des jambes, un ventre qui gonfle, avec de l'ascite, et des urines mousseuses. Il est fatigué, il a pris 3 kilos en 2 semaines. Le bilan montre une protéinurie massive, 5 grammes par jour, une albumine basse, 18 grammes par litre, un cholestérol élevé, et une fonction rénale normale. La biopsie rénale montre une glomérulonéphrite à lésions minimes, avec une fusion des pédicelles des podocytes, sans dépôt, sans inflammation.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic, et son mécanisme ?</p>
<p>Q2 : Explique les oedèmes, l'hyperlipidémie, et les urines mousseuses.</p>
<p>Q3 : Quel est le traitement, et le pronostic ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Syndrome néphrotique à lésions minimes, la cause la plus fréquente de syndrome néphrotique chez l'enfant.</b> La barrière de filtration glomérulaire est abîmée, surtout au niveau des podocytes, dont les pédicelles fusionnent, effacement, et dont le diaphragme de filtration, néphrine, ne fonctionne plus, sans inflammation, sans dépôt, d'où le nom lésions minimes, car en microscopie optique, le glomérule semble normal, il faut la microscopie électronique pour voir la fusion des pédicelles. La cause est le plus souvent idiopathique, immunologique, avec des facteurs circulants qui attaquent les podocytes, parfois après une infection virale ou une allergie.</p>
<p><b>R2 : Les protéines, surtout l'albumine, passent dans les urines, protéinurie massive, 5 grammes, les urines moussent, car les protéines font mousser, comme du savon.</b> L'albumine sanguine chute, à 18, la pression oncotique, qui retient l'eau dans les vaisseaux, chute, l'eau sort dans les tissus, oedèmes, d'abord des paupières, car la peau y est fine, puis des jambes, puis ascite, dans le péritoine, et épanchements pleuraux. Le foie compense en fabriquant plus de protéines, dont des lipoprotéines, d'où l'hyperlipidémie, avec un cholestérol élevé, et un risque de thrombose, car il fabrique aussi des facteurs de coagulation, et perd des anticoagulants dans les urines. L'enfant est aussi plus sensible aux infections, car il perd des immunoglobulines dans les urines.</p>
<p><b>R3 : Traitement par corticoïdes, prednisone, à forte dose, pendant 4 à 6 semaines, puis décroissance, avec une réponse dans 90 pour cent des cas chez l'enfant, les oedèmes disparaissent, la protéinurie se normalise.</b> En cas de rechutes fréquentes ou de corticodépendance, immunosuppresseurs, cyclophosphamide, ciclosporine, tacrolimus, lévamisole, en milieu spécialisé, avec surveillance de la tension, de la glycémie, des infections. Régime pauvre en sel, diurétiques pour les oedèmes, mais avec prudence, car le volume sanguin est déjà bas, et anticoagulation si thrombose. Le pronostic est excellent chez l'enfant, avec une guérison dans la plupart des cas à l'adolescence, et une fonction rénale normale à long terme, contrairement au syndrome néphrotique de l'adulte, qui est plus souvent dû à une glomérulonéphrite avec dépôts, avec un risque d'insuffisance rénale. Le suivi est long, avec des rechutes possibles, surtout en cas d'infection, et un soutien psychologique de l'enfant et de la famille, car les corticoïdes donnent une prise de poids, un visage lunaire, et des troubles de l'humeur.</p>

<h2>7. POINTS CLÉS À RETENIR</h2>
<p>✅ Poumon : épithélium respiratoire, cartilage en C, bronchioles sans cartilage, alvéoles, pneumocytes I pour l'échange, II pour le surfactant, barrière alvéolo-capillaire 0,5 micromètre.</p>
<p>✅ Rein : néphron, glomérule, barrière de filtration en 3 couches, endothélium fenêtré, membrane basale, fentes des podocytes, néphrine. Tubule proximal bordure en brosse, anse de Henlé, distal, collecteur, ADH et aldostérone. Appareil juxtaglomérulaire, rénine.</p>
<p>✅ Vessie : urothélium, cellules en parapluie, détrusor. Uretère : urothélium, péristaltisme.</p>
<p>✅ Neurone : corps, dendrites, axone, corps de Nissl. Glie : astrocytes barrière, oligodendrocytes myéline centrale, Schwann myéline périphérique, microglie macrophages. Myéline, conduction saltatoire, noeuds de Ranvier.</p>
<p>✅ Sclérose en plaques : démyélinisation centrale, plaques, poussées et rémissions. Guillain-Barré : démyélinisation périphérique, paralysie ascendante.</p>
<p>✅ Syndrome néphrotique : protéinurie massive, hypoalbuminémie, oedèmes, hyperlipidémie. Lésions minimes chez l'enfant, fusion des pédicelles, corticoïdes, excellent pronostic.</p>

<h2>8. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le surfactant est fabriqué par : A) Pneumocytes I B) Pneumocytes II C) Cellules de Clara. Réponse : B</p>
<p><b>Q2 :</b> La barrière de filtration glomérulaire a : A) 1 couche B) 3 couches C) 5 couches. Réponse : B</p>
<p><b>Q3 :</b> La myéline du système nerveux central est fabriquée par : A) Schwann B) Oligodendrocytes C) Astrocytes. Réponse : B</p>
<p><b>Q4 :</b> Le syndrome néphrotique associe : A) Protéinurie, hypoalbuminémie, oedèmes B) Hématurie, hypertension C) Anurie, fièvre. Réponse : A</p>
<p><b>Q5 :</b> L'urothélium est dans : A) La trachée B) La vessie et l'uretère C) L'intestin. Réponse : B</p>
</div>
{/* ============ HISTOLOGIE MODULE 7 : ENDOCRINE PEAU ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🧴 HISTOLOGIE - MODULE 7 : ENDOCRINE, REPRODUCTEUR, PEAU ET LYMPHOIDE</h1>
<p style={{ textAlign: "center" }}>Module : Histologie | Niveau : 1ère Année | Durée : 60 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire les glandes endocrines : thyroïde, surrénale, hypophyse, pancréas</p>
<p>2. Décrire l'appareil reproducteur masculin et féminin</p>
<p>3. Décrire la peau : épiderme, derme, annexes</p>
<p>4. Décrire le système lymphoïde : ganglion, rate, thymus, MALT</p>
<p>5. Reconnaître les lésions : goitre, mélanome, lymphome</p>
<p>6. Répondre à un cas clinique de cancer du sein et de mélanome</p>

<h2>📖 INTRODUCTION</h2>
<p>Ce dernier module d'histologie te donne les organes qui restent : les glandes qui fabriquent les hormones, les organes qui fabriquent les gamètes, la peau qui nous protège, et le système immunitaire qui nous défend. C'est la base de l'endocrinologie, de la gynécologie, de la dermatologie, et de l'hématologie.</p>
<p>Après ce module, tu auras fait tout le programme d'histologie de 1ère année, avec 7 modules, et tu pourras reconnaître n'importe quelle lame d'examen.</p>

<h2>1. GLANDES ENDOCRINES</h2>
<p>Les glandes endocrines n'ont pas de canal, elles déversent leurs hormones directement dans le sang, elles sont très vascularisées, avec des capillaires fenêtrés, et leurs cellules sont organisées en cordons, en îlots, ou en follicules, autour des vaisseaux.</p>
<p><b>Hypophyse :</b> Petite glande, à la base du cerveau, avec 2 parties, antéhypophyse, adénohypophyse, épithéliale, qui fabrique 6 hormones, GH, prolactine, TSH, ACTH, FSH, LH, avec des cellules acidophiles, GH et prolactine, basophiles, TSH, ACTH, FSH, LH, et chromophobes, et posthypophyse, neurohypophyse, nerveuse, qui stocke et libère l'ADH et l'ocytocine, fabriquées dans l'hypothalamus. Dans l'adénome hypophysaire, tumeur bénigne, la glande grossit, elle comprime le chiasma optique, troubles visuels, et elle sécrète trop d'une hormone, acromégalie pour la GH, maladie de Cushing pour l'ACTH, hyperprolactinémie pour la prolactine.</p>
<p><b>Thyroïde :</b> Glande en papillon, dans le cou, avec des follicules, sphères, avec une paroi de cellules folliculaires, qui fabriquent la thyroglobuline, et un centre, colloïde, qui stocke la thyroglobuline iodée, pour fabriquer T3 et T4. Entre les follicules, des cellules C, parafolliculaires, qui fabriquent la calcitonine. Dans l'hypothyroïdie, les follicules sont petits, avec peu de colloïde, dans l'hyperthyroïdie, maladie de Basedow, ils sont hyperplasiques, avec des papilles, et dans le goitre, ils sont gros, avec beaucoup de colloïde. Dans le cancer papillaire de la thyroïde, le plus fréquent, les cellules ont des noyaux en verre dépoli, avec des incisures, et des psammomes, calcifications en couches d'oignon.</p>
<p><b>Parathyroïdes :</b> 4 petites glandes, derrière la thyroïde, avec des cellules principales, qui fabriquent la parathormone, PTH, et des cellules oxyphiles, plus grosses, éosinophiles. Dans l'hyperparathyroïdie, adénome, la PTH est trop élevée, hypercalcémie, calculs rénaux, ostéoporose, fatigue.</p>
<p><b>Surrénale :</b> 2 parties, cortex, 90 pour cent, et médullaire, 10 pour cent. <b>Cortex :</b> 3 zones, glomérulée, en amas, qui fabrique l'aldostérone, minéralocorticoïde, fasciculée, en cordons, cellules avec beaucoup de lipides, spongiocytes, qui fabriquent le cortisol, glucocorticoïde, et réticulée, en réseau, qui fabrique les androgènes. <b>Médullaire :</b> Cellules chromaffines, qui fabriquent l'adrénaline et la noradrénaline, avec des grains, qui se colorent en brun avec le chrome, réaction chromaffine. Dans la maladie d'Addison, insuffisance surrénalienne, le cortex est détruit, par auto-immunité, hypotension, hyperpigmentation, par excès d'ACTH, qui stimule la mélanine. Dans le phéochromocytome, tumeur de la médullaire, l'adrénaline est sécrétée en excès, crises d'hypertension, palpitations, sueurs, maux de tête.</p>
<p><b>Pancréas endocrine :</b> Îlots de Langerhans, déjà vu, bêta insuline au centre, alpha glucagon en périphérie, delta somatostatine, PP polypeptide pancréatique.</p>

<h2>2. APPAREIL REPRODUCTEUR MASCULIN</h2>
<p><b>Testicule :</b> Avec des lobules, des tubes séminifères, où se fait la spermatogenèse, avec des cellules germinales, qui se divisent, spermatogonies, spermatocytes, spermatides, spermatozoïdes, et des cellules de Sertoli, qui nourrissent, soutiennent, et forment la barrière hémato-testiculaire, qui protège les spermatozoïdes du système immunitaire. Entre les tubes, du tissu conjonctif, avec des cellules de Leydig, qui fabriquent la testostérone, sous l'action de la LH, avec un REL très développé. Dans la cryptorchidie, testicule non descendu, la spermatogenèse est bloquée par la température, infertilité, et risque de cancer, séminome, d'où la descente chirurgicale avant 2 ans.</p>
<p><b>Voies génitales :</b> Épididyme, où les spermatozoïdes mûrissent, avec un épithélium cylindrique pseudostratifié, avec des stéréocils, canal déférent, avec une musculeuse épaisse, pour propulser, vésicules séminales, prostate, qui fabriquent le liquide séminal, avec des glandes tubulo-alvéolaires, et un stroma fibromusculaire, qui grossit avec l'âge, hyperplasie bénigne de la prostate, et qui peut devenir cancéreuse, adénocarcinome, avec un PSA élevé.</p>
<p><b>Pénis :</b> 2 corps caverneux, et un corps spongieux, avec des espaces vasculaires, qui se remplissent de sang pour l'érection, sous contrôle parasympathique, avec du monoxyde d'azote, NO, déjà vu en biochimie, cible du sildénafil, Viagra, qui bloque la phosphodiestérase 5, et prolonge l'érection.</p>

<h2>3. APPAREIL REPRODUCTEUR FÉMININ</h2>
<p><b>Ovaire :</b> Avec un cortex, qui contient les follicules, et une médullaire, vasculaire. Les follicules évoluent : primordial, avec un ovocyte et une couche de cellules folliculaires plates, primaire, avec des cellules cubiques, secondaire, avec plusieurs couches et une zone pellucide, tertiaire, avec une cavité, antrum, rempli de liquide, et de Graaf, mature, qui ovule. Après l'ovulation, le follicule devient le corps jaune, qui fabrique la progestérone, pour préparer l'utérus, puis il dégénère en corps blanc, si pas de grossesse. Dans le syndrome des ovaires polykystiques, SOPK, il y a beaucoup de follicules bloqués, avec une hyperandrogénie, acné, hirsutisme, et une anovulation, infertilité.</p>
<p><b>Trompe :</b> Avec un épithélium cylindrique cilié, qui transporte l'ovocyte vers l'utérus, et un épithélium sécrétoire, qui nourrit l'embryon. Dans la grossesse extra-utérine, l'embryon s'implante dans la trompe, rupture, hémorragie, urgence.</p>
<p><b>Utérus :</b> 3 couches, endomètre, muqueuse, qui se renouvelle à chaque cycle, avec des glandes tubuleuses, qui sécrètent, et un stroma, myomètre, muscle lisse épais, qui se contracte à l'accouchement, et périmètre, séreuse. L'endomètre a 2 couches, fonctionnelle, qui desquame à chaque règle, et basale, qui régénère. Dans l'endométriose, l'endomètre est en dehors de l'utérus, ovaires, péritoine, douleurs, infertilité. Dans le cancer de l'endomètre, les glandes prolifèrent, avec des atypies, saignements après la ménopause.</p>
<p><b>Col de l'utérus :</b> Avec une zone de jonction, entre l'épithélium cylindrique de l'endocol, et l'épithélium pavimenteux de l'exocol, zone de transformation, où naissent les dysplasies et les cancers, par le papillomavirus, HPV, d'où le frottis et la vaccination anti-HPV. <b>Vagin :</b> Épithélium pavimenteux stratifié non kératinisé, avec du glycogène, qui est fermenté par les lactobacilles, pH acide, qui protège.</p>
<p><b>Sein :</b> Glande apocrine modifiée, avec des lobules, acini, qui fabriquent le lait, et des canaux galactophores, qui le transportent vers le mamelon, avec des cellules myoépithéliales, qui se contractent sous l'action de l'ocytocine, réflexe d'éjection. Dans le cancer du sein, le plus fréquent chez la femme, le carcinome canalaire, déjà vu, naît dans les canaux, avec des récepteurs hormonaux et HER2, qui guident le traitement. Le dépistage par mammographie, à partir de 50 ans, sauve des vies.</p>

<h2>4. PEAU</h2>
<p>La peau est le plus grand organe, 2 mètres carrés, avec 3 couches, épiderme, derme, hypoderme.</p>
<p><b>Épiderme :</b> Épithélium pavimenteux stratifié kératinisé, avec 5 couches, de la profondeur vers la surface : basale, avec des cellules souches, qui se divisent, et des mélanocytes, qui fabriquent la mélanine, qui protège des UV, épineuse, avec des desmosomes, qui donnent un aspect en épines, granuleuse, avec des grains de kératohyaline, claire, dans la peau épaisse, paume, plante, et cornée, avec des cellules mortes, kératinisées, qui desquament, qui forment la barrière. La peau épaisse, paume, plante, a une couche cornée épaisse, et pas de poils, la peau fine, le reste, a une couche cornée fine, et des poils.</p>
<p><b>Derme :</b> Tissu conjonctif, avec un derme papillaire, lâche, avec des papilles, qui nourrissent l'épiderme, et un derme réticulaire, dense, avec du collagène et des fibres élastiques, qui donnent la résistance et l'élasticité, avec des vaisseaux, des nerfs, des glandes sudoripares, eccrines, qui fabriquent la sueur, et apocrines, dans les aisselles, et sébacées, qui fabriquent le sébum, avec les poils.</p>
<p><b>Hypoderme :</b> Tissu adipeux, qui isole, protège, stocke l'énergie.</p>
<p><b>Annexes :</b> Poils, avec un follicule, une matrice, qui fabrique le poil, et une papille, avec des vaisseaux, ongles, avec une matrice, qui fabrique la kératine dure, glandes sudoripares, qui régulent la température, glandes sébacées, qui lubrifient.</p>
<p>Les maladies de la peau : psoriasis, hyperprolifération de l'épiderme, avec des squames, eczéma, inflammation, avec des vésicules, mélanome, cancer des mélanocytes, le plus agressif, avec une tache asymétrique, bords irréguliers, couleur hétérogène, diamètre plus de 6 millimètres, évolution, règle ABCDE, à biopsier en urgence, car il métastase vite, carcinome basocellulaire, le plus fréquent, qui ne métastase presque jamais, et carcinome épidermoïde, lié au soleil, qui métastase.</p>

<h2>5. SYSTÈME LYMPHOÏDE</h2>
<p>Le système lymphoïde défend le corps, avec des organes primaires, où les lymphocytes naissent et mûrissent, moelle osseuse, pour les B, et thymus, pour les T, et des organes secondaires, où ils rencontrent les antigènes, ganglions, rate, MALT, tissu lymphoïde associé aux muqueuses, amygdales, plaques de Peyer, appendice.</p>
<p><b>Ganglion lymphatique :</b> Petit organe, en haricot, avec une capsule, un cortex, avec des follicules lymphoïdes, B, avec un centre germinatif, clair, où les B se multiplient et mutent, et une paracorticale, T, et une médullaire, avec des cordons et des sinus, où la lymphe circule. Dans une infection, le ganglion grossit, adénopathie, avec des follicules hyperplasiques, dans un lymphome, cancer des lymphocytes, l'architecture est détruite, avec des cellules anormales, et dans une métastase, des cellules cancéreuses envahissent le ganglion.</p>
<p><b>Rate :</b> Avec une pulpe blanche, lymphoïde, autour des artérioles, manchons, et une pulpe rouge, avec des sinusoïdes, qui filtre le sang, qui détruit les globules rouges usés, et qui stocke les plaquettes. Dans la drépanocytose, la rate grossit puis s'atrophie, par infarctus, et dans la mononucléose, elle grossit, avec un risque de rupture.</p>
<p><b>Thymus :</b> Dans le thorax, devant le coeur, avec un cortex, dense en lymphocytes T immatures, et une médullaire, avec des corpuscules de Hassall, en couches d'oignon, qui éduquent les T à ne pas attaquer le soi, tolérance. Il est actif chez l'enfant, il involue à la puberté, il est remplacé par de la graisse. Dans la myasthénie, le thymus est hyperplasique ou tumoral, thymome, et il fabrique des anticorps anti-récepteurs à l'acétylcholine.</p>
<p><b>MALT :</b> Tissu lymphoïde diffus, dans les muqueuses, intestin, bronches, qui surveille les microbes, avec des amygdales, qui forment l'anneau de Waldeyer, dans le pharynx, et qui s'infectent, angines, et qui peuvent donner un lymphome du MALT, lié à Helicobacter pylori dans l'estomac, qui régresse avec les antibiotiques.</p>

<h2>6. EXAMENS</h2>
<p><b>Frottis du col, mammographie, PSA :</b> Dépistage des cancers du col, du sein, de la prostate.</p>
<p><b>Biopsie cutanée, ganglionnaire :</b> Pour le mélanome, le lymphome, avec immunohistochimie.</p>
<p><b>Dosages hormonaux :</b> TSH, T4, cortisol, testostérone, oestrogènes, prolactine, pour les glandes endocrines.</p>
<p><b>Échographie thyroïdienne, testiculaire :</b> Pour les nodules, les tumeurs.</p>

<h2>7. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Une femme de 32 ans, avec une peau claire, qui s'expose beaucoup au soleil, a une tache sur le dos, qui a changé en 6 mois, elle est devenue asymétrique, avec des bords irréguliers, 2 couleurs, marron et noir, un diamètre de 9 millimètres, et elle saigne parfois. Sa mère a eu un mélanome. La dermoscopie montre un réseau atypique, et la biopsie montre un mélanome, avec une épaisseur de Breslow de 1,2 millimètre, sans ulcération.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quels sont les signes qui doivent faire penser à un mélanome ?</p>
<p>Q2 : Explique la règle ABCDE et l'indice de Breslow.</p>
<p>Q3 : Quel est le traitement, et la prévention ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Mélanome, cancer des mélanocytes, le cancer de la peau le plus agressif.</b> Les signes d'alarme sont la règle ABCDE, et l'antécédent familial, et l'exposition solaire, surtout les coups de soleil dans l'enfance, qui augmentent le risque. La tache qui change, qui saigne, qui démange, est suspecte, il faut la biopsier en urgence, sans attendre, car le mélanome métastase vite, par les lymphatiques et le sang, vers les ganglions, le poumon, le foie, le cerveau.</p>
<p><b>R2 : Règle ABCDE : A, asymétrie, la tache n'est pas symétrique, B, bords irréguliers, dentelés, C, couleur hétérogène, marron, noir, rouge, blanc, D, diamètre plus de 6 millimètres, comme une gomme de crayon, E, évolution, changement de taille, de couleur, de forme, saignement.</b> L'indice de Breslow est l'épaisseur de la tumeur, en millimètres, mesurée au microscope, du sommet à la base, c'est le facteur pronostique le plus important, plus la tumeur est épaisse, plus le risque de métastase est élevé. Ici, 1,2 millimètre, sans ulcération, stade intermédiaire, avec un pronostic encore bon si on l'enlève en entier. L'ulcération, perte de l'épiderme, aggrave le pronostic.</p>
<p><b>R3 : Chirurgie, exérèse large, avec une marge de peau saine, de 1 centimètre pour 1,2 millimètre, et ganglion sentinelle, pour chercher une métastase ganglionnaire, avec un examen anatomopathologique complet.</b> Si le ganglion sentinelle est positif, curage ganglionnaire, et traitement adjuvant, immunothérapie, anti-PD1, ou thérapie ciblée, anti-BRAF, si la tumeur a une mutation BRAF, en milieu spécialisé. Suivi : examen de la peau tous les 3 à 6 mois, surveillance des ganglions, scanner, et éducation. Prévention : protection solaire, crème indice 50, chapeau, vêtements, éviter le soleil entre 11 heures et 16 heures, ne jamais utiliser les cabines de bronzage, surtout avant 18 ans, auto-examen de la peau tous les mois, avec des photos, et consultation en dermatologie pour les personnes à risque, peau claire, beaucoup de grains de beauté, antécédents familiaux, avec une dermoscopie annuelle. Le mélanome détecté tôt, de moins de 0,8 millimètre, a un taux de guérison de plus de 95 pour cent, d'où l'importance du dépistage.</p>

<h2>8. POINTS CLÉS À RETENIR</h2>
<p>✅ Endocrines : sans canal, très vascularisées, cordons, îlots, follicules. Thyroïde follicules avec colloïde, surrénale cortex 3 zones, médullaire chromaffine, hypophyse antérieure 6 hormones, postérieure ADH et ocytocine.</p>
<p>✅ Testicule : tubes séminifères, Sertoli barrière, Leydig testostérone. Ovaire : follicules, corps jaune progestérone. Utérus : endomètre qui desquame, myomètre, col zone de jonction, HPV, frottis. Sein : lobules, canaux, cancer canalaire, récepteurs.</p>
<p>✅ Peau : épiderme 5 couches, basale, épineuse, granuleuse, claire, cornée, mélanocytes, derme papillaire et réticulaire, hypoderme adipeux. Mélanome ABCDE, Breslow, exérèse large.</p>
<p>✅ Lymphoïde : ganglion cortex B, paracorticale T, médullaire, rate pulpe blanche et rouge, thymus cortex et médullaire, corpuscules de Hassall, MALT.</p>
<p>✅ Goitre thyroïde, Addison surrénale, phéochromocytome médullaire, acromégalie hypophyse, SOPK ovaire, endométriose, fibrome utérin, à revoir.</p>
<p>✅ Vaccination anti-HPV, frottis, mammographie, PSA, dépistage des cancers hormonaux.</p>

<h2>9. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> La cellule de Leydig fabrique : A) Les spermatozoïdes B) La testostérone C) L'insuline. Réponse : B</p>
<p><b>Q2 :</b> La zone fasciculée de la surrénale fabrique : A) Aldostérone B) Cortisol C) Adrénaline. Réponse : B</p>
<p><b>Q3 :</b> La règle ABCDE du mélanome inclut : A) Âge B) Asymétrie, bords, couleur, diamètre, évolution C) Allergie. Réponse : B</p>
<p><b>Q4 :</b> Le corpuscule de Hassall est dans : A) La rate B) Le thymus C) Le ganglion. Réponse : B</p>
<p><b>Q5 :</b> Le cancer du col naît le plus souvent dans : A) L'endomètre B) La zone de jonction, par HPV C) L'ovaire. Réponse : B</p>
</div>
  {/* ============ EMBRYOLOGIE MODULE 1 : FÉCONDATION GASTRULATION ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🥚 EMBRYOLOGIE - MODULE 1 : DE LA FÉCONDATION À LA GASTRULATION</h1>
<p style={{ textAlign: "center" }}>Module : Embryologie | Niveau : 1ère Année | Durée : 60 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire la fécondation, la segmentation, la morula, le blastocyste</p>
<p>2. Expliquer l'implantation et la formation des annexes</p>
<p>3. Décrire la gastrulation et les 3 feuillets embryonnaires</p>
<p>4. Lister les dérivés de chaque feuillet</p>
<p>5. Expliquer les grossesses gémellaires et les malformations précoces</p>
<p>6. Répondre à un cas clinique de grossesse extra-utérine et de môle</p>

<h2>📖 INTRODUCTION</h2>
<p>L'embryologie raconte les 8 premières semaines de ta vie, de 1 cellule à un embryon de 3 centimètres, avec tous ses organes déjà formés. C'est la période la plus dangereuse, 15 pour cent des grossesses s'arrêtent par fausse couche, le plus souvent par une anomalie chromosomique, et la période la plus sensible aux médicaments, aux virus, à l'alcool, tératogènes.</p>
<p>Comprendre la gastrulation, c'est comprendre d'où vient chaque organe, et pourquoi certaines malformations touchent plusieurs organes à la fois.</p>

<h2>1. FÉCONDATION</h2>
<p>La fécondation a lieu dans la trompe, ampoule, dans les 24 heures après l'ovulation. Un seul spermatozoïde féconde l'ovocyte, grâce à 3 blocages : réaction acrosomique, qui perce la zone pellucide, réaction corticale, qui durcit la zone pellucide et empêche les autres spermatozoïdes, polyspermie, et fusion des pronuclei, mâle et femelle, qui donnent un zygote à 46 chromosomes.</p>
<p>Le sexe est déterminé à la fécondation, XX fille, XY garçon, par le spermatozoïde. Le zygote est totipotent, il peut donner un embryon entier et les annexes, placenta.</p>
<p>La fécondation in vitro, FIV, reproduit ce processus en laboratoire, avec une ponction d'ovocytes, une fécondation, une culture de 3 à 5 jours, et un transfert de 1 à 2 embryons dans l'utérus. L'ICSI, injection d'un seul spermatozoïde dans l'ovocyte, est utilisée en cas d'infertilité masculine sévère.</p>

<h2>2. SEGMENTATION, MORULA, BLASTOCYSTE</h2>
<p>Le zygote se divise, segmentation, en 2, 4, 8, 16 cellules, blastomères, en descendant dans la trompe, sans augmenter de taille, car il est toujours dans la zone pellucide. À 16 cellules, jour 3, on a la <b>morula</b>, en forme de mûre, avec des cellules externes, qui donneront le placenta, et internes, qui donneront l'embryon.</p>
<p>À jour 5, la morula devient le <b>blastocyste</b>, avec une cavité, blastocèle, une couche externe, trophoblaste, qui donnera le placenta, et un bouton embryonnaire, masse cellulaire interne, qui donnera l'embryon. La zone pellucide se rompt, éclosion, hatching, et le blastocyste peut s'implanter.</p>
<p>La compaction, à 8 cellules, est le moment où les blastomères se serrent, avec des jonctions, et deviennent polarisés. Si la division se fait en 2 blastocystes séparés, on aura des jumeaux monozygotes, identiques.</p>

<h2>3. IMPLANTATION</h2>
<p>L'implantation a lieu à jour 6 à 7, dans l'endomètre, en phase sécrétoire, sous l'action de la progestérone, avec une fenêtre d'implantation, jours 20 à 24 du cycle. Le trophoblaste s'accroche, il envahit l'endomètre, il détruit les vaisseaux maternels, pour se nourrir, avec une réaction déciduale, l'endomètre devient la décidue.</p>
<p>Le trophoblaste se divise en 2 couches : <b>cytotrophoblaste</b>, interne, avec des cellules qui se divisent, et <b>syncytiotrophoblaste</b>, externe, sans limites cellulaires, qui envahit, qui sécrète l'hCG, hormone chorionique gonadotrope, qui maintient le corps jaune, qui fabrique la progestérone, et qui est dosée dans les tests de grossesse, urinaires et sanguins. L'hCG double toutes les 48 heures en début de grossesse normale, si elle ne monte pas, il faut penser à une grossesse extra-utérine ou à une fausse couche.</p>
<p>Les annexes se forment : <b>amnios</b>, qui entoure l'embryon, avec du liquide amniotique, qui protège, qui permet les mouvements, et qui est avalé par le foetus, <b>vésicule vitelline</b>, qui nourrit au début, qui fabrique les premières cellules sanguines, et les cellules germinales primordiales, qui migreront vers les gonades, <b>allantoïde</b>, qui donnera les vaisseaux ombilicaux, et <b>chorion</b>, qui donnera le placenta.</p>
<p>Le <b>placenta</b> se forme à partir du trophoblaste et de l'endomètre, avec des villosités choriales, qui baignent dans le sang maternel, dans la chambre intervilleuse, sans mélange du sang maternel et foetal, avec une barrière placentaire, qui laisse passer l'oxygène, les nutriments, les anticorps, IgG, et malheureusement, certains virus, médicaments, alcool, toxoplasme. Le placenta fabrique aussi des hormones, hCG, progestérone, oestrogènes, lactogène placentaire, qui préparent le sein.</p>

<h2>4. GASTRULATION - LES 3 FEUILLETS</h2>
<p>La gastrulation, semaine 3, est l'événement le plus important de l'embryologie. Le disque embryonnaire, à 2 feuillets, épiblaste et hypoblaste, devient un embryon à 3 feuillets, par la ligne primitive, qui apparaît dans l'épiblaste, à l'extrémité caudale, et qui donne la ligne médiane, l'axe de l'embryon.</p>
<p>Les cellules de l'épiblaste migrent vers la ligne primitive, elles s'invaginent, elles se délaminent, et elles forment 3 feuillets.</p>
<p><b>Ectoderme :</b> Le feuillet externe, qui donnera la peau, l'épiderme, les poils, les ongles, le système nerveux, cerveau, moelle, nerfs, la rétine, le cristallin, l'oreille interne, les dents, émail, et les crêtes neurales, qui donneront les mélanocytes, les ganglions sensitifs, les surrénales médullaires, les cellules de Schwann.</p>
<p><b>Mésoderme :</b> Le feuillet moyen, qui donnera le muscle, squelettique, cardiaque, lisse, l'os, le cartilage, le tissu conjonctif, le sang, la moelle, les vaisseaux, le coeur, le rein, les gonades, les conduits génitaux, le derme, la dentine, le péritoine.</p>
<p><b>Endoderme :</b> Le feuillet interne, qui donnera le revêtement du tube digestif, de la bouche à l'anus, les glandes digestives, foie, pancréas, les voies respiratoires, poumon, et la thyroïde, les parathyroïdes, le thymus, la vessie, l'urètre.</p>
<p>Un moyen mnémotechnique : Ecto, c'est dehors, peau et nerfs, Endo, c'est dedans, tube et glandes, Méso, c'est au milieu, tout le reste, muscle, os, sang, coeur, rein.</p>
<p>La <b>notochorde</b>, ou chorde, est une tige, qui se forme à partir de la ligne primitive, qui induit la formation du tube neural, et qui deviendra le noyau pulpeux des disques intervertébraux. Si la ligne primitive persiste, après la naissance, elle donne un tératome sacro-coccygien, tumeur avec des tissus des 3 feuillets, cheveux, dents, os, dans le sacrum, chez le nouveau-né.</p>

<h2>5. NEURULATION ET PLICATURE</h2>
<p>La <b>neurulation</b>, semaine 3 à 4, est la formation du tube neural, à partir de l'ectoderme, sous l'action de la notochorde. La plaque neurale s'épaissit, elle se creuse en gouttière, elle se ferme en tube, du milieu vers les extrémités, avec un neuropore antérieur, qui se ferme à jour 25, et postérieur, à jour 27. Si le tube ne se ferme pas, on a une <b>anencéphalie</b>, absence de cerveau, incompatible avec la vie, ou un <b>spina bifida</b>, défaut de fermeture postérieur, avec une moelle exposée, myéloméningocèle, ou cachée, spina bifida occulta, avec une touffe de poils, un lipome, dans le bas du dos. L'acide folique, vitamine B9, pris avant la conception et pendant le 1er mois, réduit de 70 pour cent le risque de défaut de fermeture du tube neural, d'où la supplémentation systématique chez toutes les femmes en âge de procréer.</p>
<p>La <b>plicature</b>, semaine 4, est le repliement de l'embryon, dans les 2 sens, longitudinal, tête et queue se replient, et transversal, les bords se replient, qui transforme le disque plat en un embryon cylindrique, avec un tube digestif à l'intérieur, un coeur en avant, et un cordon ombilical, qui relie l'embryon au placenta. Si la plicature est incomplète, on a une gastroschisis, intestin dehors, à côté du cordon, ou un omphalocèle, intestin dans le cordon, avec une membrane, avec un risque de trisomie.</p>

<h2>6. GROSSESSES GÉMELLAIRES</h2>
<p><b>Jumeaux dizygotes, faux jumeaux :</b> 2 ovocytes, 2 spermatozoïdes, 2 placentas, 2 poches, dichoriaux, diamniotiques, frère et soeur, qui se ressemblent comme des frères et soeurs, avec 50 pour cent de gènes en commun. Ils sont plus fréquents avec l'âge, la stimulation ovarienne, la FIV.</p>
<p><b>Jumeaux monozygotes, vrais jumeaux :</b> 1 ovocyte, 1 spermatozoïde, 1 zygote qui se divise. Si la division est à jour 1 à 3, 2 placentas, 2 poches, si à jour 4 à 8, 1 placenta, 2 poches, monochoriaux, diamniotiques, le plus fréquent, avec un risque de syndrome transfuseur-transfusé, un jumeau donne son sang à l'autre, par des anastomoses placentaires, un devient gros, l'autre petit, si à jour 9 à 12, 1 placenta, 1 poche, monochoriaux, monoamniotiques, avec un risque de noeud de cordon, si après jour 13, jumeaux siamois, conjoints, qui partagent un organe, avec une chirurgie très difficile.</p>
<p>La détermination du chorion, nombre de placentas, se fait par échographie, à 11 à 13 semaines, c'est le plus important pour le suivi, car les grossesses monochoriales sont à haut risque.</p>

<h2>7. EXAMENS</h2>
<p><b>Dosage bêta-hCG sanguin :</b> Pour confirmer la grossesse, suivre son évolution, diagnostiquer une grossesse extra-utérine, une môle, avec une hCG très élevée.</p>
<p><b>Échographie :</b> Pour voir le sac gestationnel, à 5 semaines, l'embryon, l'activité cardiaque, à 6 semaines, la clarté nucale, à 12 semaines, pour le dépistage de la trisomie 21, et la morphologie, à 22 semaines.</p>
<p><b>Dépistage prénatal :</b> Test sanguin, marqueurs sériques, et ADN foetal circulant, DPNI, pour la trisomie 21, 18, 13, avec confirmation par amniocentèse ou biopsie du trophoblaste, qui prélèvent des cellules foetales pour le caryotype.</p>
<p><b>Acide folique :</b> 0,4 milligramme par jour, avant la conception et pendant les 3 premiers mois, pour toutes les femmes, 5 milligrammes si antécédent de défaut du tube neural.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Une femme de 28 ans, avec 6 semaines d'aménorrhée, a des douleurs pelviennes, des saignements vaginaux, et un malaise. Le test de grossesse est positif, avec une bêta-hCG à 1500, qui ne double pas en 48 heures. L'échographie ne montre pas de sac dans l'utérus, mais une masse dans la trompe droite, avec du liquide dans le péritoine. Elle a un antécédent de salpingite, infection de la trompe, par Chlamydia.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic le plus probable ?</p>
<p>Q2 : Explique pourquoi l'implantation a eu lieu dans la trompe.</p>
<p>Q3 : Quel est le traitement en urgence ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Grossesse extra-utérine, GEU, tubaire droite, rompue, avec hémopéritoine, urgence vitale.</b> L'implantation a eu lieu dans la trompe, et non dans l'utérus, l'embryon ne peut pas se développer, la trompe se rompt, avec une hémorragie interne, qui donne le malaise, la douleur, et le liquide dans le péritoine. La bêta-hCG ne double pas, car la grossesse n'évolue pas normalement, et l'échographie ne montre pas de sac dans l'utérus, avec une masse annexielle, ce qui confirme la GEU.</p>
<p><b>R2 : La trompe est abîmée par la salpingite, à Chlamydia, qui détruit les cils de l'épithélium tubaire, et qui donne des adhérences, qui bloquent la progression de l'embryon, qui reste dans la trompe et s'implante là.</b> Les autres facteurs de risque sont le tabac, qui paralyse les cils, le stérilet, qui empêche l'implantation utérine mais pas tubaire, la chirurgie tubaire, la FIV, et un antécédent de GEU. L'embryon s'implante à jour 6 à 7, quel que soit l'endroit, car le trophoblaste est invasif, il envahit la trompe, qui n'est pas faite pour s'étirer comme l'utérus, d'où la rupture, vers 6 à 8 semaines.</p>
<p><b>R3 : Urgence, hospitalisation, avec 2 voies veineuses, bilan sanguin, groupe, et réanimation si choc.</b> Si la patiente est stable, avec une hCG basse et une masse petite, méthotrexate, qui bloque la division des cellules trophoblastiques, en injection, avec surveillance de l'hCG, qui doit baisser. Si elle est instable, avec une rupture et un hémopéritoine, chirurgie en urgence, coelioscopie, salpingectomie, ablation de la trompe, ou salpingotomie, ouverture et aspiration, si la patiente veut encore des enfants et si l'autre trompe est abîmée, avec transfusion si besoin. Après une GEU, le risque de récidive est de 10 pour cent, avec un suivi, une échographie précoce à 6 semaines à la prochaine grossesse, et un traitement des infections génitales, dépistage Chlamydia, pour protéger l'autre trompe. La patiente doit comprendre que la grossesse n'est pas viable, et qu'il faut agir vite, pour sauver sa vie et sa fertilité.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Fécondation dans la trompe, ampoule, 1 spermatozoïde, réaction corticale, zygote 46 chromosomes. Segmentation, morula jour 3, blastocyste jour 5, implantation jour 6 à 7.</p>
<p>✅ Trophoblaste placenta, masse cellulaire interne embryon. Syncytiotrophoblaste sécrète hCG, qui maintient le corps jaune. Barrière placentaire, pas de mélange des sangs.</p>
<p>✅ Gastrulation semaine 3, ligne primitive, 3 feuillets. Ecto peau et nerfs, Méso muscle, os, sang, coeur, rein, Endo tube et glandes. Notochorde induit le tube neural.</p>
<p>✅ Neurulation, fermeture du tube neural jour 25 et 27, acide folique prévient le spina bifida et l'anencéphalie. Plicature, embryon cylindrique, gastroschisis et omphalocèle si incomplète.</p>
<p>✅ Jumeaux monozygotes selon le jour de division, dichoriaux, monochoriaux, siamois après jour 13. Dizygotes 2 ovocytes, 2 placentas.</p>
<p>✅ GEU tubaire, salpingite, Chlamydia, hCG qui ne double pas, pas de sac dans l'utérus, rupture, hémopéritoine, urgence, méthotrexate ou chirurgie.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> La fécondation a lieu dans : A) L'utérus B) L'ampoule tubaire C) L'ovaire. Réponse : B</p>
<p><b>Q2 :</b> L'hCG est sécrétée par : A) Le corps jaune B) Le syncytiotrophoblaste C) L'hypophyse. Réponse : B</p>
<p><b>Q3 :</b> Le coeur dérive de : A) Ectoderme B) Mésoderme C) Endoderme. Réponse : B</p>
<p><b>Q4 :</b> Le tube neural se ferme à : A) Jour 10 B) Jour 25 et 27 C) Semaine 10. Réponse : B</p>
<p><b>Q5 :</b> L'acide folique prévient : A) La trisomie 21 B) Les défauts de fermeture du tube neural C) La GEU. Réponse : B</p>
</div>
{/* ============ EMBRYOLOGIE MODULE 2 : ORGANOGENÈSE ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🫀 EMBRYOLOGIE - MODULE 2 : L'ORGANOGENÈSE - COEUR, POUMON, TUBE DIGESTIF</h1>
<p style={{ textAlign: "center" }}>Module : Embryologie | Niveau : 1ère Année | Durée : 60 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire le développement du coeur, de tube à 4 cavités</p>
<p>2. Expliquer la circulation foetale et les 3 shunts</p>
<p>3. Décrire le développement du poumon et du tube digestif</p>
<p>4. Expliquer les malformations : cardiopathies, hernie diaphragmatique, atrésie</p>
<p>5. Décrire le développement du système urinaire et génital</p>
<p>6. Répondre à un cas clinique de cardiopathie congénitale et de hernie diaphragmatique</p>

<h2>📖 INTRODUCTION</h2>
<p>L'organogenèse, semaines 4 à 8, est la fabrication des organes, à partir des 3 feuillets. C'est la période la plus sensible aux tératogènes, médicaments, virus, alcool, car une agression à ce moment peut donner une malformation majeure, alors que la même agression plus tard ne donnera qu'un retard de croissance.</p>
<p>Le coeur est le premier organe à fonctionner, à jour 22, car l'embryon a besoin de sang pour grandir, et le poumon est le dernier à mûrir, à 35 semaines, avec le surfactant, d'où la prématurité.</p>

<h2>1. DÉVELOPPEMENT DU COEUR</h2>
<p>Le coeur naît de 2 tubes, qui fusionnent en 1 tube cardiaque, à jour 22, qui commence à battre, avec une circulation dans un seul sens, oreillette, ventricule, bulbe, tronc artériel. Le tube se replie, boucle cardiaque, à droite, et se cloisonne, en 4 cavités, par des septa, des coussins endocardiques, et des valves.</p>
<p><b>Cloisonnement des oreillettes :</b> Le septum primum descend, il laisse un ostium primum, puis un ostium secundum, et le septum secundum descend, il laisse le foramen ovale, qui permet au sang de passer de l'oreillette droite à gauche, chez le foetus, pour court-circuiter le poumon. À la naissance, le foramen ovale se ferme, par augmentation de la pression gauche.</p>
<p><b>Cloisonnement des ventricules :</b> Le septum interventriculaire monte, il laisse un foramen interventriculaire, qui se ferme par les coussins endocardiques, à semaine 7. Si le foramen ne se ferme pas, on a une <b>communication interventriculaire, CIV</b>, la cardiopathie congénitale la plus fréquente, avec un souffle, une insuffisance cardiaque, et un shunt gauche-droite, qui envoie trop de sang au poumon.</p>
<p><b>Cloisonnement du tronc artériel :</b> Le septum aortico-pulmonaire, en spirale, sépare l'aorte et l'artère pulmonaire, en tournant, pour que l'aorte soit en arrière et à droite, et la pulmonaire en avant et à gauche. Si le septum ne tourne pas, on a une <b>transposition des gros vaisseaux</b>, l'aorte naît du ventricule droit, et la pulmonaire du ventricule gauche, incompatible avec la vie sans mélange, avec une cyanose dès la naissance, urgence, prostaglandines pour garder le canal artériel ouvert, et chirurgie, switch artériel.</p>
<p><b>Tétralogie de Fallot :</b> 4 anomalies, par déplacement antérieur du septum, CIV, sténose pulmonaire, aorte à cheval sur la CIV, hypertrophie du ventricule droit, avec une cyanose, des malaises, des crises, enfant qui s'accroupit pour augmenter les résistances et diminuer le shunt, et une chirurgie, correction complète, à 6 à 12 mois.</p>

<h2>2. CIRCULATION FOETALE</h2>
<p>Chez le foetus, le poumon ne fonctionne pas, il est rempli de liquide, et le placenta fait les échanges. Le sang oxygéné vient du placenta, par la veine ombilicale, il passe par le <b>canal veineux d'Arantius</b>, qui court-circuite le foie, il va dans la veine cave inférieure, puis dans l'oreillette droite, puis par le <b>foramen ovale</b>, il passe dans l'oreillette gauche, puis le ventricule gauche, puis l'aorte, vers le cerveau et le corps. Le sang peu oxygéné, qui revient du corps, va dans l'oreillette droite, puis le ventricule droit, puis l'artère pulmonaire, puis par le <b>canal artériel</b>, de Botal, il passe dans l'aorte descendante, pour retourner au placenta, par les artères ombilicales.</p>
<p>À la naissance, 3 changements : le cordon est clampé, le placenta ne fonctionne plus, le poumon se déploie, la résistance pulmonaire chute, la pression gauche augmente, le foramen ovale se ferme, le canal artériel se ferme, par la baisse des prostaglandines et l'augmentation de l'oxygène, et le canal veineux se ferme, il devient le ligament rond du foie.</p>
<p>Si le canal artériel reste ouvert, <b>persistance du canal artériel, PCA</b>, surtout chez le prématuré, avec un souffle, une insuffisance cardiaque, et un traitement par indométhacine, qui bloque les prostaglandines, ou par fermeture par cathétérisme ou chirurgie. Si le foramen ovale reste ouvert, foramen ovale perméable, FOP, il est le plus souvent asymptomatique, mais il peut laisser passer un caillot, AVC paradoxal, chez le jeune.</p>

<h2>3. DÉVELOPPEMENT DU POUMON ET DU DIAPHRAGME</h2>
<p>Le poumon naît d'un bourgeon, diverticule laryngo-trachéal, à semaine 4, qui se divise en 2 bronches souches, droite avec 3 lobes, gauche avec 2 lobes, puis en bronches, bronchioles, et alvéoles, jusqu'à 23 divisions. Le poumon droit a 3 lobes, le gauche 2, avec un espace pour le coeur.</p>
<p>Le poumon mûrit en 4 phases, avec une phase sacculaire, à 24 à 36 semaines, où les alvéoles se forment, et une phase alvéolaire, de 36 semaines à 8 ans, où les alvéoles se multiplient, de 50 millions à 300 millions. Le surfactant est fabriqué par les pneumocytes de type II, à partir de 24 semaines, et en quantité suffisante à 35 semaines, d'où la détresse respiratoire du prématuré avant 35 semaines, avec des membranes hyalines, traitée par surfactant exogène et corticoïdes anténataux, qui accélèrent la maturation.</p>
<p>Le <b>diaphragme</b> se forme à partir de 4 éléments, septum transversum, membranes pleuro-péricardiques, mésentère oesophagien, et paroi, qui fusionnent à semaine 8, et qui ferment le canal pleuro-péritonéal. Si le canal ne se ferme pas, à gauche, le plus souvent, on a une <b>hernie diaphragmatique congénitale</b>, avec l'intestin et l'estomac qui montent dans le thorax, qui compriment le poumon, hypoplasie pulmonaire, avec une détresse respiratoire dès la naissance, un ventre creux, et un thorax bombé, urgence, intubation, chirurgie après stabilisation, avec un pronostic qui dépend de la taille de la hernie et de l'hypoplasie pulmonaire.</p>

<h2>4. DÉVELOPPEMENT DU TUBE DIGESTIF</h2>
<p>Le tube digestif naît de l'endoderme, avec 3 parties : intestin antérieur, qui donnera pharynx, oesophage, estomac, duodénum, foie, pancréas, voies biliaires, intestin moyen, qui donnera intestin grêle, caecum, côlon ascendant, avec l'artère mésentérique supérieure, et intestin postérieur, qui donnera côlon descendant, sigmoïde, rectum, avec l'artère mésentérique inférieure.</p>
<p>Le foie naît d'un bourgeon, à semaine 4, qui envahit le septum transversum, qui donnera le diaphragme, et qui forme les hépatocytes et les voies biliaires. Le pancréas naît de 2 bourgeons, dorsal et ventral, qui fusionnent, à semaine 7, et qui donnent le pancréas, avec le canal de Wirsung. Si les bourgeons ne fusionnent pas, pancréas divisum, avec des pancréatites à répétition.</p>
<p>L'intestin moyen fait une <b>hernie physiologique</b>, à semaine 6, il sort dans le cordon, car l'abdomen est trop petit, il tourne de 270 degrés, rotation, et il rentre à semaine 10. Si la rotation est incomplète, malrotation, avec un risque de volvulus, torsion de l'intestin sur son mésentère, qui coupe les vaisseaux, nécrose, urgence chirurgicale, avec des vomissements bilieux, verts, chez le nouveau-né, à ne jamais manquer.</p>
<p>Les malformations digestives : <b>atrésie de l'oesophage</b>, l'oesophage se termine en cul-de-sac, avec une fistule vers la trachée, le nouveau-né salive beaucoup, il tousse quand il boit, avec un risque de pneumonie d'inhalation, <b>atrésie duodénale</b>, avec des vomissements bilieux, et une image en double bulle, à la radiographie, associée à la trisomie 21, <b>maladie de Hirschsprung</b>, absence de ganglions nerveux dans le côlon, mégacôlon, constipation sévère dès la naissance, retard d'élimination du méconium, avec une chirurgie, ablation du segment sans ganglions.</p>

<h2>5. DÉVELOPPEMENT URINAIRE ET GÉNITAL</h2>
<p>Le rein définitif, métanéphros, naît de 2 éléments, le bourgeon urétéral, qui donnera l'uretère, le bassinet, les calices, et les tubes collecteurs, et le blastème métanéphrique, qui donnera les glomérules et les tubules. Ils s'induisent mutuellement, si l'un manque, l'autre ne se développe pas, agénésie rénale. Le rein monte de la région pelvienne vers la région lombaire, à semaine 6 à 9, en tournant, si les 2 reins fusionnent en bas, rein en fer à cheval, avec un risque de calculs et d'infections.</p>
<p>Les gonades sont indifférenciées, à semaine 6, avec des crêtes génitales, qui peuvent donner un testicule ou un ovaire, selon le chromosome Y, avec le gène SRY, qui déclenche la différenciation testiculaire, avec des cellules de Sertoli, qui fabriquent l'AMH, hormone anti-müllérienne, qui fait régresser les canaux de Müller, et des cellules de Leydig, qui fabriquent la testostérone, qui développe les canaux de Wolff, en épididyme, canal déférent, vésicules séminales, et les organes génitaux externes masculins. Sans testostérone, sans AMH, l'embryon se développe en fille, avec des canaux de Müller, qui donnent les trompes, l'utérus, le vagin supérieur, et des organes génitaux externes féminins.</p>
<p>Les anomalies de la différenciation sexuelle, DSD, sont des urgences diagnostiques, avec un nouveau-né avec des organes génitaux ambigus, il faut déterminer le sexe chromosomique, hormonal, et anatomique, avec une équipe multidisciplinaire, et ne jamais annoncer un sexe trop vite, sans bilan.</p>
<p>Les malformations urinaires : <b>hypospadias</b>, l'urètre s'ouvre en dessous du pénis, avec une courbure, <b>cryptorchidie</b>, testicule non descendu, déjà vu, <b>extrophie vésicale</b>, la vessie est dehors, avec une paroi abdominale ouverte, et <b>reflux vésico-urétéral</b>, l'urine remonte vers le rein, infections à répétition, cicatrices rénales.</p>

<h2>6. EXAMENS</h2>
<p><b>Échographie morphologique, 22 semaines :</b> Pour dépister les cardiopathies, les hernies diaphragmatiques, les malformations digestives, urinaires.</p>
<p><b>Échocardiographie foetale :</b> Pour préciser une cardiopathie, avec un cardiopédiatre.</p>
<p><b>IRM foetale :</b> Pour le poumon, le cerveau, en complément de l'échographie.</p>
<p><b>Amniocentèse, biopsie du trophoblaste :</b> Pour le caryotype, en cas de malformation associée.</p>

<h2>7. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Un nouveau-né, à terme, a dès la naissance une détresse respiratoire, avec une cyanose, un thorax bombé à gauche, un ventre creux, et des bruits de l'intestin dans le thorax, à l'auscultation. La radiographie montre des anses intestinales dans le thorax gauche, avec un coeur dévié à droite. La mère n'a pas eu d'échographie morphologique.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Explique la malformation et ses conséquences.</p>
<p>Q3 : Quelle est la prise en charge en urgence ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Hernie diaphragmatique congénitale, gauche, avec hypoplasie pulmonaire.</b> Le canal pleuro-péritonéal ne s'est pas fermé à gauche, à semaine 8, l'intestin et l'estomac sont montés dans le thorax, ils ont comprimé le poumon gauche, qui n'a pas pu grandir, hypoplasie, et ils ont dévié le coeur à droite. Le diagnostic se fait normalement à l'échographie morphologique, à 22 semaines, avec un suivi en centre spécialisé, et un accouchement en centre avec réanimation néonatale.</p>
<p><b>R2 : Le diaphragme ne se ferme pas, l'intestin monte, le poumon ne se développe pas, avec une hypoplasie, et une hypertension pulmonaire, qui empêche le sang d'aller dans le poumon, avec un shunt droite-gauche, qui maintient la cyanose, même avec de l'oxygène.</b> Le ventre est creux, car l'intestin est dans le thorax, le thorax est bombé, avec des bruits intestinaux, et le coeur est dévié. La détresse respiratoire est immédiate, avec une cyanose, qui ne répond pas bien à l'oxygène, car le poumon est hypoplasique et hypertendu.</p>
<p><b>R3 : Urgence, intubation immédiate, avec une ventilation douce, pour ne pas barotraumatiser le poumon hypoplasique, avec un tube orotrachéal, pas de ventilation au masque, qui gonfle l'estomac et comprime encore plus le poumon, avec une sonde gastrique, qui vide l'estomac et décomprime le thorax.</b> Pas de chirurgie en urgence, d'abord stabiliser, en réanimation néonatale, avec de l'oxygène, du monoxyde d'azote inhalé, pour dilater les vaisseaux pulmonaires, et parfois ECMO, oxygénation par membrane extracorporelle, qui remplace le poumon, le temps que l'hypertension pulmonaire baisse. Chirurgie, fermeture du diaphragme, avec une prothèse si la hernie est grande, après 24 à 48 heures de stabilisation, avec un pronostic qui dépend de la taille de la hernie, de l'hypoplasie pulmonaire, et des malformations associées, coeur, trisomie. Suivi long, avec surveillance du reflux, des troubles respiratoires, et du développement.</p>

<h2>8. POINTS CLÉS À RETENIR</h2>
<p>✅ Coeur : tube à jour 22, boucle, cloisonnement, septum primum et secundum, foramen ovale, septum interventriculaire, septum aortico-pulmonaire en spirale. CIV la plus fréquente, tétralogie de Fallot 4 anomalies, transposition urgence.</p>
<p>✅ Circulation foetale : 3 shunts, canal veineux, foramen ovale, canal artériel, pour court-circuiter le foie et le poumon. À la naissance, fermeture des 3 shunts. PCA prématuré, indométhacine.</p>
<p>✅ Poumon : bourgeon à semaine 4, surfactant à 35 semaines, prématurité, membranes hyalines. Diaphragme 4 éléments, hernie gauche, hypoplasie pulmonaire, intubation, pas de masque.</p>
<p>✅ Tube digestif : intestin antérieur, moyen, postérieur, hernie physiologique semaine 6 à 10, rotation 270 degrés, malrotation, volvulus, vomissements bilieux, urgence. Hirschsprung, pas de ganglions, mégacôlon.</p>
<p>✅ Urinaire et génital : rein métanéphros, bourgeon urétéral et blastème, montée, SRY, testicule, AMH, testostérone, Müller et Wolff, sans testostérone, fille.</p>
<p>✅ Organogenèse semaines 4 à 8, période la plus sensible aux tératogènes, médicaments, virus, alcool.</p>

<h2>9. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> La cardiopathie congénitale la plus fréquente est : A) Tétralogie de Fallot B) Communication interventriculaire C) Transposition. Réponse : B</p>
<p><b>Q2 :</b> Le canal artériel relie : A) Aorte et artère pulmonaire B) Veine ombilicale et veine cave C) Oreillette droite et gauche. Réponse : A</p>
<p><b>Q3 :</b> Le surfactant est suffisant à : A) 24 semaines B) 35 semaines C) 40 semaines. Réponse : B</p>
<p><b>Q4 :</b> Un vomissement bilieux chez un nouveau-né doit faire penser à : A) Reflux B) Malrotation avec volvulus C) Colique. Réponse : B</p>
<p><b>Q5 :</b> Le gène SRY est sur : A) Chromosome X B) Chromosome Y C) Chromosome 21. Réponse : B</p>
</div>
</div>


);
}
  if (page === "anatomie") {
  const planches = [
    { titre: "🦴 Squelette", desc: "Crâne, Côtes, Fémur, Tibia...", img: "/anatomie/squelette.jpg" },
    { titre: "💪 Muscles", desc: "Biceps, Quadriceps, Abdominaux...", img: "/anatomie/muscles.jpg" },
    { titre: "❤️ Cœur", desc: "Oreillettes, Ventricules, Aorte...", img: "/anatomie/coeur.jpg" },
    { titre: "🫁 Poumons", desc: "Trachée, Bronches, Alvéoles...", img: "/anatomie/poumons.jpg" },
    { titre: "🧠 Cerveau", desc: "Lobes, Cervelet, Tronc cérébral...", img: "/anatomie/cerveau.jpg" },
    { titre: "🫃 Digestion", desc: "Estomac, Foie, Intestins...", img: "/anatomie/digestion.jpg" },
  ];
  return (
    <div style={{ maxWidth: 480, margin: "0 auto", padding: 20, fontFamily: "sans-serif" }}>
      <button onClick={() => go("home")} style={{ border: "none", background: "none", fontSize: 20 }}>← {lang === "fr" ? "Retour" : "Back"}</button>
      <h1 style={{ textAlign: "center" }}>🦴 Anatomie</h1>
      <p style={{ textAlign: "center", color: "#555" }}>Atlas - 6 planches en français</p>
      {planches.map((p) => (
        <div key={p.titre} style={{ background: "white", padding: 15, borderRadius: 15, marginTop: 15 }}>
          <img src={p.img} style={{ width: "100%", borderRadius: 10 }} />
          <h2 style={{ margin: "10px 0 5px" }}>{p.titre}</h2>
          <p style={{ margin: 0, color: "#555" }}>{p.desc}</p>
        </div>
      ))}
    </div>
  );
}
  if (page === "simu") {
    if (fini) return (
      <div style={{ maxWidth: 480, margin: "0 auto", padding: 20, fontFamily: "sans-serif", textAlign: "center", background: "#f0f9ff", minHeight: "100vh" }}>
        <h1>🎉 {T.termine}</h1>
        <p style={{ fontSize: 28, fontWeight: "bold" }}>{T.score} : {score} / {CAS.length}</p>
        <p style={{ fontSize: 18 }}>{score >= 25 ? T.excellent : score >= 15 ? T.bien : T.recommence}</p>
        <button onClick={resetSimu} style={{ ...btn, textAlign: "center", background: "#0284c7", color: "#fff" }}>{T.recommencer}</button>
        <button onClick={() => go("home")} style={{ ...btn, textAlign: "center" }}>{T.accueil}</button>
      </div>
    );
    return (
      <div style={{ maxWidth: 480, margin: "0 auto", padding: 20, fontFamily: "sans-serif", background: "#f0f9ff", minHeight: "100vh" }}>
        <button onClick={() => go("home")} style={{ border: "none", background: "none", fontSize: 16, cursor: "pointer" }}>{T.retour}</button>
        <p style={{ textAlign: "right", fontWeight: "bold" }}>{T.score} : {score} | {T.question} {idx + 1}/{CAS.length}</p>
        <div style={card}>
          <h2 style={{ margin: 0 }}>{cas.t}</h2>
          <p style={{ fontSize: 17, lineHeight: 1.5 }}>{cas.s}</p>
        </div>
        {cas.o.map((opt, i) => {
          let bg = "#fff";
          if (choix !== null) { if (i === cas.r) bg = "#dcfce7"; else if (i === choix) bg = "#fee2e2"; }
          return <button key={i} onClick={() => repondre(i)} style={{ ...btn, background: bg }}>{opt}</button>;
        })}
        {choix !== null && (
          <div style={card}>
            <p style={{ fontWeight: "bold", margin: 0 }}>{choix === cas.r ? T.bravo : T.faux + " " + cas.o[cas.r]}</p>
            <p>{cas.e}</p>
            <button onClick={next} style={{ ...btn, textAlign: "center", background: "#0284c7", color: "#fff" }}>{idx + 1 >= CAS.length ? T.voirScore : T.suivant}</button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 480, margin: "0 auto", padding: 20, fontFamily: "sans-serif", background: "#f0f9ff", minHeight: "100vh" }}>
      <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
        <button onClick={() => setLang("fr")} style={{ padding: "8px 18px", borderRadius: 20, border: "none", background: lang === "fr" ? "#0284c7" : "#e5e7eb", color: lang === "fr" ? "#fff" : "#000", fontWeight: "bold" }}>🇫🇷 FR</button>
        <button onClick={() => setLang("en")} style={{ padding: "8px 18px", borderRadius: 20, border: "none", background: lang === "en" ? "#0284c7" : "#e5e7eb", color: lang === "en" ? "#fff" : "#000", fontWeight: "bold" }}>🇬🇧 EN</button>
      </div>
      <h1 style={{ textAlign: "center", fontSize: 36, marginBottom: 0 }}>🩺 {T.titre}</h1>
      <p style={{ textAlign: "center", color: "#555", fontSize: 16 }}>{T.sous}</p>
      <div style={{ background: "#fffbeb", padding: 16, borderRadius: 16, marginTop: 16, border: "1px solid #fde68a" }}>
        <p style={{ margin: 0, fontWeight: "bold" }}>💡 {lang === "fr" ? "Conseil du jour" : "Tip of the day"}</p>
        <p style={{ margin: "8px 0 0", lineHeight: 1.5 }}>{CONSEILS[lang][new Date().getDate() % 30]}</p>
        <button onClick={() => go("conseil")} style={{ border: "none", background: "none", color: "#d97706", fontWeight: "bold", marginTop: 8, cursor: "pointer" }}>{lang === "fr" ? "Voir tous les conseils →" : "See all tips →"}</button>
      </div>
      <p style={{ fontWeight: "bold", marginTop: 20 }}>{T.choisir}</p>
      <button onClick={() => go("simu")} style={btn}><span style={{ fontSize: 22 }}>{T.simu}</span><br /><span style={{ fontWeight: "normal", color: "#666", fontSize: 13 }}>{T.simuDesc}</span></button>
      <button onClick={() => go("urgence")} style={btn}><span style={{ fontSize: 22 }}>{T.urgence}</span><br /><span style={{ fontWeight: "normal", color: "#666", fontSize: 13 }}>{T.urgenceDesc}</span></button>
    
      <button onClick={() => go("conseil")} style={btn}><span style={{ fontSize: 22 }}>{T.conseil}</span><br /><span style={{ fontWeight: "normal", color: "#666", fontSize: 13 }}>{T.conseilDesc}</span></button>
    <button onClick={() => go("medicaments")} style={btn}><span style={{ fontSize: 22 }}>💊</span><br /><span style={{ fontWeight: "bold", fontSize: 12 }}>{lang === "fr" ? "Médicaments" : "Medicines"}</span></button>
    <button onClick={() => go("maladies")} style={btn}><span style={{ fontSize: 22 }}>📚 100 Maladies</span><br /><span style={{ fontWeight: "normal", color: "#666", fontSize: 13 }}>Symptômes, traitement, prévention</span></button><button onClick={() => go("medicaments")} style={btn}><span style={{ fontSize: 22 }}>💊</span><br /><span style={{ fontWeight: "bold", fontSize: 12 }}>{lang === "fr" ? "Médicaments" : "Medicines"}</span></button>
<button onClick={() => go("anatomie")} style={btn}><span style={{ fontSize: 22 }}>🦴</span><br /><span style={{ fontWeight: "bold", fontSize: 12 }}>{lang === "fr" ? "Anatomie" : "Anatomy"}</span></button>
<button onClick={() => go("physiologie")} style={btn}><span style={{ fontSize: 22 }}>⚙️</span><br /><span style={{ fontWeight: "bold", fontSize: 12 }}>{lang === "fr" ? "Physiologie" : "Physiology"}</span></button>
<button onClick={() => go("cours")} style={btn}><span style={{ fontSize: 22 }}>📚</span><br /><span style={{ fontWeight: "bold", fontSize: 12 }}>{lang === "fr" ? "Cours" : "Courses"}</span></button>
      <p style={{ textAlign: "center", color: "#888", fontSize: 11, marginTop: 30 }}>{lang === "fr" ? "Apprentissage uniquement - Ne remplace pas un médecin." : "Learning only - Does not replace a doctor."}</p>
    </div>
  );
}
const MALADIES = [
  { nom: "1. Paludisme", sym: "Fièvre, frissons, maux de tête, sueurs, fatigue, vomissements.", cause: "Piqûre de moustique infecté (parasite Plasmodium).", trait: "Test palu + médicaments antipaludiques (Coartem) pendant 3 jours. Repos, beaucoup d'eau.", danger: "Si fièvre + confusion, convulsions, ou enfant qui ne boit plus = HÔPITAL VITE.", prev: "Dormir sous moustiquaire, anti-moustique, éliminer eaux stagnantes." },
  { nom: "2. Grippe", sym: "Fièvre, toux, mal de gorge, courbatures, fatigue, nez qui coule.", cause: "Virus de la grippe, transmis par toux et contact.", trait: "Repos, eau, paracétamol. Pas d'antibiotique, c'est un virus.", danger: "Si difficulté à respirer, fièvre > 3 jours, bébé ou personne âgée = centre.", prev: "Se laver les mains, éviter contact avec malades, bien manger." },
  { nom: "3. Diarrhée", sym: "Selles liquides plusieurs fois, crampes ventre, parfois fièvre.", cause: "Eau ou nourriture sale, virus, bactérie.", trait: "SRO petit à petit, eau, riz, banane. Pas de lait.", danger: "Si sang dans selles, déshydratation, enfant fatigué = HÔPITAL.", prev: "Eau propre, laver mains, bien cuire nourriture." },
  { nom: "4. Diabète", sym: "Soif énorme, urine beaucoup, fatigue, vision floue, plaies qui cicatrisent mal.", cause: "Trop de sucre dans le sang, pancréas ne fait plus assez d'insuline.", trait: "Moins de sucre, marche chaque jour, médicaments ou insuline selon médecin. Contrôle régulier.", danger: "Si inconscient, haleine fruitée, vomit = URGENCE.", prev: "Moins de sucre, sport, poids normal, contrôle sucre 1x/an." },
  { nom: "5. Hypertension", sym: "Souvent rien ! Parfois mal de tête, vertige, vision floue, saignement nez.", cause: "Trop de sel, stress, surpoids, âge, manque de sport.", trait: "Moins de sel, marche, médicaments tous les jours si médecin prescrit. Ne jamais arrêter seul.", danger: "Si mal de tête forte + vision floue + tension 18/11 = HÔPITAL VITE.", prev: "Moins de sel, sport, pas de tabac, contrôle tension 1x/an." },
  { nom: "6. Asthme", sym: "Respiration sifflante, toux, poitrine serrée, difficulté à respirer surtout la nuit.", cause: "Allergie, poussière, fumée, froid. Bronches qui se resserrent.", trait: "Inhalateur (Ventoline) en crise. Éviter poussière et fumée. Traitement de fond si médecin.", danger: "Si ne peut plus parler, lèvres bleues, inhalateur ne marche pas = URGENCE.", prev: "Maison propre sans poussière, pas de fumée, pas d'animaux si allergie." },
  { nom: "7. Anémie", sym: "Fatigue, pâleur, vertige, coeur qui bat vite, ongles cassants.", cause: "Manque de fer, manque de sang, mauvaise alimentation, palu.", trait: "Fer + jus d'orange pendant 2-3 mois. Manger légumes verts, viande, haricots.", danger: "Si essoufflement au repos, évanouissement = centre.", prev: "Manger fer, vitamine C, traiter palu, vermifuge." },
  { nom: "8. Infection urinaire", sym: "Brûlure quand on urine, envie d'uriner souvent, urine trouble ou qui sent fort.", cause: "Bactérie qui monte dans l'urine. Manque d'hygiène, retenir urine.", trait: "Boire beaucoup d'eau. Antibiotique sur ordonnance. Finir traitement.", danger: "Si fièvre + mal au dos / rein = centre vite.", prev: "Boire 2L eau, ne pas retenir urine, hygiène." },
  { nom: "9. Angine", sym: "Mal de gorge fort, difficulté à avaler, fièvre, ganglions.", cause: "Virus ou bactérie (streptocoque).", trait: "Eau chaude + miel, paracétamol, repos. Antibiotique seulement si bactérie et ordonnance.", danger: "Si ne peut plus avaler, ne peut plus respirer, cou gonflé = URGENCE.", prev: "Laver mains, ne pas partager verre, éviter froid." },
  { nom: "10. Otite", sym: "Douleur oreille forte, fièvre, parfois pus qui sort, audition moins bonne.", cause: "Infection après rhume, eau dans oreille.", trait: "Paracétamol, ne rien mettre dans oreille. Antibiotique si médecin prescrit.", danger: "Si fièvre forte + gonflement derrière oreille = centre.", prev: "Bien soigner rhume, sécher oreilles après bain." },
  { nom: "11. Tuberculose", sym: "Toux > 2 semaines, crache du sang, sueurs la nuit, perte de poids, fièvre le soir.", cause: "Bactérie transmise par toux d'une personne malade.", trait: "Traitement 6 mois GRATUIT au centre. Il faut finir les 6 mois, sinon ça revient pire.", danger: "Si crache beaucoup de sang, difficulté à respirer = HÔPITAL.", prev: "Aérer maison, mettre main devant bouche quand on tousse, dépistage." },
  { nom: "12. Hépatite B", sym: "Souvent rien au début. Puis fatigue, yeux jaunes, urine foncée, mal au ventre.", cause: "Virus transmis par sang, rapports sexuels, de mère à bébé.", trait: "Pas de traitement qui guérit toujours, mais suivi médecin + vaccin pour protéger les autres. Pas d'alcool.", danger: "Si yeux très jaunes + confusion = HÔPITAL.", prev: "Vaccin hépatite B, ne pas partager rasoir / aiguille, préservatif." },
  { nom: "13. VIH / SIDA", sym: "Souvent rien pendant des années. Puis fatigue, fièvre, diarrhée, perte de poids, infections.", cause: "Virus transmis par sang et rapports sexuels non protégés.", trait: "Traitement ARV tous les jours à vie, gratuit au centre. Avec traitement, on vit normalement.", danger: "Si infection grave, fièvre qui ne passe pas = centre.", prev: "Préservatif, test régulier, ne pas partager aiguille." },
  { nom: "14. Choléra", sym: "Diarrhée eau de riz très abondante, vomissements, déshydratation rapide.", cause: "Eau sale contaminée par bactérie choléra.", trait: "SRO en grande quantité, eau propre. Aller VITE au centre, c'est urgent.", danger: "Déshydratation en quelques heures = MORT si pas traité. HÔPITAL VITE.", prev: "Eau bouillie / chlorée, laver mains, pas de nourriture de rue douteuse." },
  { nom: "15. Fièvre typhoïde", sym: "Fièvre qui monte lentement, mal de tête, mal au ventre, constipation ou diarrhée.", cause: "Bactérie dans eau / nourriture sale.", trait: "Antibiotique sur ordonnance. Repos, eau, nourriture légère.", danger: "Si mal au ventre très fort + confusion = HÔPITAL.", prev: "Eau propre, laver mains, bien cuire aliments." },
  { nom: "16. Rougeole", sym: "Fièvre forte, toux, yeux rouges, boutons rouges partout qui commencent au visage.", cause: "Virus très contagieux par toux.", trait: "Repos, eau, vitamine A. Pas d'antibiotique. Surveiller yeux et respiration.", danger: "Si difficulté à respirer, convulsions, bébé = HÔPITAL.", prev: "VACCIN rougeole pour tous les enfants, c'est gratuit." },
  { nom: "17. Varicelle", sym: "Boutons qui grattent partout avec eau dedans, fièvre, fatigue.", cause: "Virus varicelle, très contagieux.", trait: "Ne pas gratter, couper ongles, paracétamol. Pas d'aspirine. Lotion calmante.", danger: "Si boutons infectés avec pus, fièvre forte, femme enceinte = centre.", prev: "Éviter contact avec malade, laver mains." },
  { nom: "18. Eczéma", sym: "Peau sèche, rouge, qui gratte beaucoup, parfois croûtes.", cause: "Allergie, peau sèche, savon agressif, poussière.", trait: "Crème hydratante, éviter savon fort, ne pas gratter. Crème médecin si grave.", danger: "Si peau avec pus, fièvre = infection, va au centre.", prev: "Hydrater peau, savon doux, vêtements coton." },
  { nom: "19. Gale", sym: "Grattage intense surtout la nuit, petits boutons entre doigts, poignets.", cause: "Petit parasite dans la peau, transmis par contact peau à peau.", trait: "Traitement spécial (benzyl benzoate) sur tout le corps + laver tous les vêtements et draps à l'eau chaude.", danger: "Si peau infectée avec pus = centre.", prev: "Ne pas partager vêtements / lit, laver draps." },
  { nom: "20. Vers intestinaux", sym: "Mal au ventre, démangeaison anus la nuit, perte de poids, fatigue.", cause: "Vers dans intestins, par mains sales, nourriture sale, marcher pieds nus.", trait: "Vermifuge (Albendazole) 1 fois, à renouveler. Toute la famille doit se traiter.", danger: "Si gros ventre + vomit des vers = centre.", prev: "Laver mains, porter chaussures, bien cuire viande, vermifuge 2x/an." },
];const MALADIES2 = [
  { nom: "21. Migraine", sym: "Mal de tête très fort d'un côté, nausée, vomit, yeux sensibles à la lumière.", cause: "Stress, manque de sommeil, fatigue, certains aliments, hormones.", trait: "Repos dans noir et calme, paracétamol, eau. Éviter bruit et lumière.", danger: "Si mal de tête brutal jamais vu + faiblesse bras + parle bizarre = URGENCE AVC.", prev: "Dormir assez, moins de stress, éviter écrans tard, boire eau." },
  { nom: "22. Sinusite", sym: "Mal de tête, nez bouché, douleur visage, pus dans nez, fièvre légère.", cause: "Infection après rhume, allergie.", trait: "Eau salée pour nez, paracétamol, vapeur chaude. Antibiotique seulement si médecin.", danger: "Si gonflement oeil, vision trouble, fièvre forte = centre.", prev: "Bien soigner rhume, éviter poussière, boire eau." },
  { nom: "23. Bronchite", sym: "Toux forte avec glaires, essoufflement, fièvre, fatigue.", cause: "Virus ou bactérie, tabac, poussière, froid.", trait: "Repos, eau, paracétamol. Pas d'antibiotique si virus. Arrêter tabac.", danger: "Si difficulté à respirer, sang dans toux, fièvre > 3 jours = centre.", prev: "Pas de tabac, éviter fumée, masque si poussière." },
  { nom: "24. Pneumonie", sym: "Fièvre forte, toux avec glaires, douleur poitrine, respiration rapide.", cause: "Bactérie ou virus qui infecte les poumons.", trait: "Antibiotique sur ordonnance, repos, eau. Souvent besoin d'hôpital.", danger: "Si respiration très difficile, lèvres bleues = HÔPITAL VITE.", prev: "Vaccin, pas de tabac, soigner rhume vite." },
  { nom: "25. Gastrite / Ulcère", sym: "Brûlure estomac, mal au ventre après manger, nausée, parfois vomit sang.", cause: "Trop d'acide, bactérie H. pylori, anti-inflammatoires, stress, alcool.", trait: "Oméprazole, manger léger, pas d'alcool, pas de piment. Traitement H. pylori si médecin.", danger: "Si vomit sang, selles noires, mal ventre insupportable = HÔPITAL.", prev: "Manger à heure fixe, pas d'alcool, pas de tabac, moins de piment." },
  { nom: "26. Constipation", sym: "Difficulté à aller aux toilettes, selles dures, mal au ventre, ballonnement.", cause: "Manque d'eau, manque de fibres, manque de sport, certains médicaments.", trait: "Boire 2L eau, manger fruits, légumes, marcher. Pas de laxatif tous les jours.", danger: "Si mal ventre fort + vomit + pas de gaz = HÔPITAL.", prev: "Eau, fibres, sport, aller aux toilettes quand envie vient." },
  { nom: "27. Hémorroïdes", sym: "Douleur anus, saignement après toilettes, démangeaison, boule à l'anus.", cause: "Constipation, rester assis longtemps, grossesse.", trait: "Eau, fibres, ne pas rester longtemps aux toilettes, crème si médecin.", danger: "Si saignement beaucoup, douleur insupportable = centre.", prev: "Eau, fibres, sport, ne pas forcer aux toilettes." },
  { nom: "28. Infection vaginale / Mycose", sym: "Démangeaison intime, pertes blanches, brûlure, odeur.", cause: "Champignon ou bactérie, humidité, antibiotique, manque d'hygiène.", trait: "Traitement ovule / crème sur ordonnance. Hygiène douce, sous-vêtements coton.", danger: "Si fièvre + mal bas ventre + pertes avec sang = centre.", prev: "Sous-vêtements coton, pas de savon agressif, changer après sport." },
  { nom: "29. Cystite déjà ? - Voir 8", sym: "Voir Infection urinaire n°8.", cause: "Voir n°8.", trait: "Voir n°8.", danger: "Voir n°8.", prev: "Voir n°8." },
  { nom: "29. Prostatite / Prostate", sym: "Difficulté à uriner, envie souvent la nuit, mal bas ventre, fièvre.", cause: "Infection ou prostate qui grossit avec l'âge chez l'homme.", trait: "Médecin + antibiotique si infection. Boire eau. Ne pas retenir urine.", danger: "Si ne peut plus uriner du tout = URGENCE.", prev: "Contrôle prostate après 50 ans, boire eau, pas de tabac." },
  { nom: "30. Calcul rénal", sym: "Douleur très forte dos / côté, qui va vers ventre, vomit, sang dans urine.", cause: "Petits cailloux dans rein, manque d'eau, trop de sel.", trait: "Boire beaucoup d'eau, antidouleur. Médecin pour voir taille du calcul.", danger: "Si fièvre + ne peut plus uriner = HÔPITAL VITE.", prev: "Boire 2-3L eau par jour, moins de sel, moins de soda." },
  { nom: "31. Appendicite", sym: "Douleur ventre bas droit, fièvre, vomit, perte d'appétit.", cause: "Appendice infecté et bouché.", trait: "RIEN à manger. Aller VITE à l'hôpital. Opération nécessaire.", danger: "Si appendice éclate = danger mortel. HÔPITAL VITE.", prev: "Pas de prévention, mais consulter vite si douleur bas droit." },
  { nom: "32. Hernie", sym: "Boule au ventre ou à l'aine qui sort quand on tousse ou porte lourd.", cause: "Muscle faible, port de charges lourdes, toux chronique.", trait: "Médecin pour voir. Souvent opération. Ne pas porter lourd.", danger: "Si boule dure + douleur forte + vomit = URGENCE, hernie coincée.", prev: "Ne pas porter trop lourd, soigner toux, poids normal." },
  { nom: "33. Arthrite / Rhumatisme", sym: "Douleur articulations, gonflement, raideur le matin.", cause: "Inflammation articulations, âge, infection, froid.", trait: "Repos, antidouleur, chaud sur articulation. Médecin pour traitement long.", danger: "Si articulation rouge + fièvre = infection, centre vite.", prev: "Bouger chaque jour, poids normal, éviter froid humide." },
  { nom: "34. Lombalgie / Mal de dos", sym: "Douleur bas du dos, difficulté à se lever, parfois douleur dans jambe.", cause: "Mauvaise posture, port lourd, manque de sport, matelas mou.", trait: "Repos 1-2 jours, paracétamol, chaud, puis marcher doucement. Pas de repos total long.", danger: "Si jambes ne bougent plus, ne contrôle plus urine = HÔPITAL.", prev: "Bonne posture, porter avec jambes, sport, bon matelas." },
  { nom: "35. Allergie", sym: "Éternuements, yeux qui grattent, boutons, nez qui coule.", cause: "Poussière, pollen, animaux, certains aliments, médicaments.", trait: "Éviter allergène, antihistaminique. Crème si boutons.", danger: "Si visage gonfle + respiration difficile = URGENCE ALLERGIE.", prev: "Maison propre, pas de poussière, identifier allergène." },
  { nom: "36. Conjonctivite", sym: "Oeil rouge, qui gratte, qui colle le matin, larmes.", cause: "Virus, bactérie, allergie, poussière.", trait: "Laver oeil à l'eau propre, ne pas frotter, ne pas partager serviette. Gouttes si médecin.", danger: "Si vision floue, douleur forte oeil = centre.", prev: "Laver mains, ne pas partager serviette, pas de maquillage partagé." },
  { nom: "37. Carie dentaire", sym: "Douleur dent, trou dans dent, sensibilité au froid / chaud, mauvaise haleine.", cause: "Sucre + bactéries qui attaquent dent.", trait: "Dentiste pour soigner. Paracétamol en attendant. Ne pas mettre aspirine sur dent.", danger: "Si joue gonflée + fièvre = abcès, dentiste VITE.", prev: "Brosser 2x/jour, moins de sucre, dentiste 1x/an." },
  { nom: "38. Gingivite", sym: "Gencives rouges, qui saignent quand on brosse, mauvaise haleine.", cause: "Plaque dentaire, manque de brossage.", trait: "Brossage doux 2x/jour, bain de bouche, dentiste pour détartrage.", danger: "Si dent bouge, pus = dentiste.", prev: "Brossage 2x/jour, fil dentaire." },
  { nom: "39. Dépression", sym: "Tristesse qui dure, plus envie de rien, fatigue, sommeil perturbé, perte d'appétit.", cause: "Stress, deuil, problèmes, isolement, manque de soutien.", trait: "Parler à quelqu'un de confiance, médecin, ne pas rester seul. Traitement si médecin prescrit.", danger: "Si pensées de se faire du mal = PARLER VITE à quelqu'un / médecin / centre.", prev: "Parler, sport, dormir, rester entouré, ne pas s'isoler." },
  { nom: "40. Insomnie", sym: "Difficulté à s'endormir, réveils la nuit, fatigue le jour.", cause: "Stress, café tard, téléphone la nuit, bruit, anxiété.", trait: "Pas d'écran 1h avant dormir, pas de café après 16h, chambre calme et sombre. Routine fixe.", danger: "Si somnolence au volant, hallucinations = médecin.", prev: "Heure de coucher fixe, pas d'écran, sport le jour, pas de café tard." },
];const MALADIES3 = [
  { nom: "41. Épilepsie", sym: "Convulsions, perte de connaissance, tremblements, parfois regard fixe.", cause: "Problème électrique dans le cerveau, fièvre chez enfant, blessure tête.", trait: "Traitement tous les jours sans oublier. Ne pas arrêter seul. Éviter manque de sommeil.", danger: "Si convulsion > 5 min, ou plusieurs d'affilée = URGENCE.", prev: "Prendre traitement chaque jour, dormir assez, éviter alcool." },
  { nom: "42. AVC - Accident Vasculaire Cérébral", sym: "Bouche déformée, bras ne bouge plus, parle bizarre, mal de tête brutal.", cause: "Caillot ou saignement dans le cerveau. Tension haute, tabac, diabète.", trait: "HÔPITAL VITE, chaque minute compte. Ne rien donner à manger. Noter l'heure de début.", danger: "URGENCE VITALE. Appelle urgence immédiatement.", prev: "Contrôler tension, pas de tabac, moins de sel, sport." },
  { nom: "43. Crise cardiaque", sym: "Douleur forte poitrine, qui va dans bras gauche, sueur, essoufflement, nausée.", cause: "Coeur qui ne reçoit plus assez de sang, artère bouchée.", trait: "Appeler urgence VITE. Faire asseoir. Ne pas laisser conduire. Ne rien donner.", danger: "URGENCE VITALE.", prev: "Pas de tabac, moins de gras, sport, contrôler tension et sucre." },
  { nom: "44. Cancer du sein", sym: "Boule dans le sein, sein qui change de forme, écoulement mamelon, peau qui rentre.", cause: "Cellules qui grandissent anormalement. Risque plus après 40 ans, famille.", trait: "Médecin + mammographie. Traitement selon stade. Plus c'est tôt, plus ça guérit.", danger: "Si boule qui grossit vite, saignement = médecin VITE.", prev: "Palper seins 1x/mois, mammographie après 40 ans, pas de tabac." },
  { nom: "45. Cancer du col de l'utérus", sym: "Souvent rien au début. Puis saignement après rapport, pertes avec sang, mal bas ventre.", cause: "Virus HPV transmis par rapports sexuels.", trait: "Frottis / dépistage au centre. Vaccin HPV pour filles. Traitement si tôt.", danger: "Si saignement abondant = centre vite.", prev: "Vaccin HPV, frottis régulier, préservatif." },
  { nom: "46. Drépanocytose", sym: "Crises de douleurs os, fatigue, pâleur, yeux jaunes, infections fréquentes.", cause: "Maladie du sang héréditaire, globules rouges en forme de faucille.", trait: "Boire beaucoup d'eau, acide folique, éviter froid et fatigue. Suivi au centre.", danger: "Si douleur insupportable, fièvre, respiration difficile = HÔPITAL.", prev: "Test avant mariage, boire eau, éviter infections, suivi régulier." },
  { nom: "47. Kwashiorkor / Malnutrition", sym: "Ventre gonflé, cheveux roux, pieds gonflés, retard de croissance, fatigue.", cause: "Manque de protéines et de nourriture, sevrage brutal.", trait: "Nourriture riche : oeuf, poisson, haricots, lait. Suivi au centre nutritionnel.", danger: "Si enfant ne mange plus, gonflement + fièvre = HÔPITAL.", prev: "Allaitement 6 mois, puis nourriture variée, vermifuge." },
  { nom: "48. Marasme", sym: "Enfant très maigre, peau sur les os, visage vieux, faim constante.", cause: "Manque total de nourriture, calories insuffisantes.", trait: "Re-nutrition progressive au centre. Petits repas fréquents.", danger: "Si enfant ne boit plus, inconscient = HÔPITAL VITE.", prev: "Allaitement, nourriture suffisante, suivi poids au centre." },
  { nom: "49. Rachitisme", sym: "Jambes arquées, retard de croissance, os mous, fontanelle qui ne se ferme pas.", cause: "Manque de vitamine D et calcium, manque de soleil.", trait: "Vitamine D, calcium, soleil 15 min matin, lait, poisson.", danger: "Si convulsions, difficulté à marcher = centre.", prev: "Soleil matin, lait, poisson, vitamine D bébé." },
  { nom: "50. Goitre / Problème thyroïde", sym: "Cou gonflé, fatigue ou nervosité, prise ou perte de poids, coeur rapide.", cause: "Manque d'iode, thyroïde qui travaille trop ou pas assez.", trait: "Médecin + prise de sang. Médicament thyroïde tous les jours.", danger: "Si coeur très rapide + confusion = HÔPITAL.", prev: "Sel iodé, poisson, suivi médecin." },
  { nom: "51. Ulcère de la jambe", sym: "Plaie sur jambe qui ne guérit pas, qui suinte, douleur.", cause: "Mauvaise circulation, diabète, varices.", trait: "Nettoyer, pansement propre, médecin. Contrôler sucre si diabétique.", danger: "Si plaie noire, odeur forte, fièvre = HÔPITAL.", prev: "Marcher, ne pas rester debout longtemps, contrôler sucre." },
  { nom: "52. Varices", sym: "Veines bleues gonflées sur jambes, lourdeur, douleur le soir.", cause: "Mauvaise circulation, rester debout longtemps, grossesse.", trait: "Marcher, surélever jambes, bas de contention si médecin. Pas de longue station debout.", danger: "Si veine rouge + dure + douleur = centre vite, caillot possible.", prev: "Marcher, bouger, éviter debout longtemps." },
  { nom: "53. Pied diabétique", sym: "Plaie au pied qui ne guérit pas, pied engourdi, parfois noir.", cause: "Diabète + mauvaise circulation + nerfs abîmés.", trait: "Ne jamais marcher pieds nus. Laver pieds, sécher. Médecin VITE si plaie.", danger: "Si pied noir, odeur, fièvre = HÔPITAL VITE, risque amputation.", prev: "Regarder pieds chaque jour, chaussures fermées, contrôler sucre." },
  { nom: "54. Tétanos", sym: "Mâchoire bloquée, ne peut plus ouvrir bouche, spasmes, fièvre.", cause: "Bactérie dans plaie sale, clou rouillé, terre.", trait: "HÔPITAL VITE. Vaccin tétanos + soin plaie.", danger: "URGENCE VITALE si mâchoire bloquée.", prev: "VACCIN tétanos, nettoyer toute plaie, ne pas mettre terre sur plaie." },
  { nom: "55. Rage", sym: "Après morsure animal : fièvre, agitation, peur de l'eau, salive, paralysie.", cause: "Virus rage transmis par morsure chien / chat / singe infecté.", trait: "Laver plaie à l'eau + savon 15 min, aller VITE au centre pour vaccin rage. Ne pas attendre symptômes.", danger: "Une fois symptômes = MORTEL. Vaccin avant symptômes obligatoire.", prev: "Vacciner chiens, ne pas approcher animaux inconnus, laver morsure vite." },
  { nom: "56. Méningite", sym: "Fièvre forte, mal de tête terrible, cou raide, vomit, taches rouges sur peau.", cause: "Infection des membranes du cerveau, bactérie ou virus.", trait: "HÔPITAL VITE. Antibiotique urgent. Ne pas attendre.", danger: "URGENCE VITALE, peut tuer en quelques heures.", prev: "Vaccin méningite, éviter contact avec malade, aérer." },
  { nom: "57. Hépatite A", sym: "Fièvre, fatigue, yeux jaunes, urine foncée, mal au ventre.", cause: "Virus dans eau / nourriture sale.", trait: "Repos, eau, pas d'alcool, pas de médicaments qui fatiguent le foie. Ça guérit seul.", danger: "Si confusion, saignement = HÔPITAL.", prev: "Eau propre, laver mains, vaccin hépatite A." },
  { nom: "58. Dengue", sym: "Fièvre forte brutale, mal de tête derrière yeux, douleurs articulations, boutons.", cause: "Piqûre moustique tigre le jour.", trait: "Paracétamol, eau, repos. PAS d'aspirine ni ibuprofène. Surveiller saignement.", danger: "Si saignement gencives, vomit sang, douleur ventre forte = HÔPITAL.", prev: "Anti-moustique, moustiquaire, éliminer eaux stagnantes." },
  { nom: "59. Chikungunya", sym: "Fièvre + douleurs articulations très fortes, qui durent longtemps.", cause: "Piqûre moustique.", trait: "Paracétamol, repos, eau. Douleurs peuvent durer des semaines.", danger: "Si bébé, femme enceinte, personne âgée avec fièvre = centre.", prev: "Anti-moustique, moustiquaire, eaux stagnantes." },
  { nom: "60. COVID-19", sym: "Fièvre, toux, fatigue, perte de goût / odorat, mal de gorge.", cause: "Virus transmis par toux, contact.", trait: "Repos, eau, paracétamol. Isoler 5 jours. Surveiller respiration.", danger: "Si difficulté à respirer, lèvres bleues = HÔPITAL.", prev: "Laver mains, masque si malade, vaccin, aérer." },
];const MALADIES4 = [
  { nom: "61. Rhume", sym: "Nez qui coule, éternuements, mal de gorge léger, toux légère.", cause: "Virus rhume, transmis par toux et mains.", trait: "Repos, eau, paracétamol si fièvre. Pas d'antibiotique.", danger: "Si fièvre forte > 3 jours, difficulté à respirer = centre.", prev: "Laver mains, éviter contact malade, bien manger." },
  { nom: "62. Laryngite", sym: "Voix cassée ou perdue, toux sèche, mal de gorge.", cause: "Virus, cri, fumée, froid.", trait: "Repos voix, eau chaude + miel, pas de cri. Paracétamol.", danger: "Si difficulté à respirer, surtout chez enfant = HÔPITAL.", prev: "Pas de cri, pas de fumée, boire eau." },
  { nom: "63. Amygdalite", sym: "Mal de gorge très fort, amygdales rouges et gonflées, fièvre.", cause: "Virus ou bactérie.", trait: "Eau chaude, paracétamol, repos. Antibiotique si bactérie et ordonnance.", danger: "Si ne peut plus avaler, cou gonflé = centre.", prev: "Laver mains, ne pas partager verre." },
  { nom: "64. Poux", sym: "Démangeaison tête, petits oeufs blancs collés aux cheveux.", cause: "Petits insectes qui passent de tête à tête.", trait: "Shampooing anti-poux + peigne fin. Laver bonnets, draps. Refaire après 7 jours.", danger: "Si plaies infectées avec pus = centre.", prev: "Ne pas partager peigne / bonnet, vérifier cheveux enfants." },
  { nom: "65. Teigne / Mycose peau", sym: "Rond rouge qui gratte, cheveux qui tombent par rond, peau qui pèle.", cause: "Champignon transmis par contact, animaux, serviette.", trait: "Crème antifongique 2-3 semaines. Ne pas arrêter tôt. Laver vêtements.", danger: "Si très étendu, visage = médecin.", prev: "Ne pas partager serviette, laver vêtements, éviter animaux malades." },
  { nom: "66. Pied d'athlète", sym: "Démangeaison entre orteils, peau qui pèle, odeur.", cause: "Champignon, humidité, chaussures fermées.", trait: "Crème antifongique, sécher pieds, changer chaussettes chaque jour.", danger: "Si pied gonflé + pus = centre.", prev: "Sécher pieds, sandales, ne pas partager chaussures." },
  { nom: "67. Furoncle / Abcès", sym: "Bouton rouge, douloureux, gonflé, avec pus blanc.", cause: "Bactérie dans peau, manque d'hygiène.", trait: "Ne pas percer avec mains sales. Compresse chaude. Médecin si gros. Antibiotique si médecin.", danger: "Si fièvre + furoncle sur visage = centre VITE.", prev: "Laver peau, ne pas gratter boutons, hygiène." },
  { nom: "68. Cellulite / Erysipèle", sym: "Peau rouge, chaude, gonflée, douloureuse, fièvre.", cause: "Bactérie qui entre par petite plaie.", trait: "Médecin VITE, antibiotique. Surélever membre.", danger: "Si rougeur qui s'étend vite + fièvre = HÔPITAL.", prev: "Soigner toute plaie, même petite, laver." },
  { nom: "69. Zona", sym: "Brûlure + boutons en bande sur un côté du corps, douleur forte.", cause: "Virus varicelle qui se réveille.", trait: "Médecin vite, antiviral si pris tôt. Paracétamol. Ne pas gratter.", danger: "Si zona sur oeil, visage = HÔPITAL VITE.", prev: "Vaccin zona après 50 ans, bonne immunité, repos." },
  { nom: "70. Herpès labial", sym: "Petits boutons avec eau sur lèvre, qui brûlent, qui reviennent.", cause: "Virus herpès, stress, fatigue, soleil.", trait: "Crème antivirale tôt, ne pas toucher, ne pas embrasser bébé.", danger: "Si bébé a herpès, ou oeil touché = médecin.", prev: "Ne pas partager verre / rouge à lèvres, éviter stress." },
  { nom: "71. Oreillons", sym: "Joue gonflée d'un ou deux côtés, fièvre, douleur à mâcher.", cause: "Virus oreillons, très contagieux.", trait: "Repos, paracétamol, eau, nourriture molle. Isoler 5 jours.", danger: "Si garçon avec douleur testicules, ou mal de tête fort = centre.", prev: "VACCIN ROR pour enfants." },
  { nom: "72. Coqueluche", sym: "Toux en quintes très fortes, qui coupe la respiration, vomit après toux.", cause: "Bactérie, très contagieuse.", trait: "Médecin + antibiotique. Repos. Surveiller bébé de près.", danger: "Si bébé qui tousse + devient bleu = HÔPITAL VITE.", prev: "VACCIN coqueluche bébé, éviter contact avec bébé si on tousse." },
  { nom: "73. Diphtérie", sym: "Mal de gorge, membrane blanche dans gorge, fièvre, cou gonflé.", cause: "Bactérie diphtérie.", trait: "HÔPITAL VITE. Traitement spécial + isolement.", danger: "URGENCE, peut bloquer respiration.", prev: "VACCIN DTC pour enfants." },
  { nom: "74. Poliomyélite", sym: "Fièvre, puis jambe ou bras qui ne bouge plus, paralysie.", cause: "Virus polio, transmis par eau sale.", trait: "Pas de traitement qui guérit paralysie, mais kiné + suivi. Hôpital.", danger: "Si paralysie brutale = HÔPITAL VITE.", prev: "VACCIN polio pour tous les bébés, eau propre." },
  { nom: "75. Syphilis", sym: "Au début : bouton indolore sur sexe. Puis boutons mains / pieds, fièvre.", cause: "Bactérie transmise par rapports sexuels.", trait: "Antibiotique (pénicilline) au centre. Tester partenaire aussi.", danger: "Si femme enceinte = risque bébé, centre VITE.", prev: "Préservatif, test régulier, fidélité / protection." },
  { nom: "76. Gonorrhée / Chaude-pisse", sym: "Brûlure en urinant, pus qui sort du sexe, mal bas ventre.", cause: "Bactérie transmise par rapports sexuels.", trait: "Antibiotique au centre. Traiter partenaire aussi. Ne pas se soigner seul.", danger: "Si fièvre + mal ventre fort = centre.", prev: "Préservatif, test, ne pas partager partenaire sans protection." },
  { nom: "77. Candidose buccale / Muguet", sym: "Plaques blanches dans bouche, langue, douleur à manger, surtout bébé.", cause: "Champignon Candida, antibiotique, bébé, immunité faible.", trait: "Antifongique bouche sur ordonnance. Hygiène bouche, stériliser biberon.", danger: "Si bébé ne boit plus = centre.", prev: "Stériliser biberons, hygiène bouche." },
  { nom: "78. Anxiété", sym: "Coeur qui bat vite, peur, sueur, tremblement, difficulté à dormir, boule ventre.", cause: "Stress, problèmes, manque de sommeil, café.", trait: "Respiration lente, sport, parler à quelqu'un, moins de café. Médecin si ça dure.", danger: "Si douleur poitrine + essoufflement = vérifier coeur d'abord, HÔPITAL.", prev: "Sport, sommeil, respiration, parler, moins de café." },
  { nom: "79. Hypertension de grossesse / Pré-éclampsie", sym: "Femme enceinte : tension haute, gonflement visage / mains, mal de tête, vision floue.", cause: "Grossesse + tension qui monte, surtout 1ère grossesse.", trait: "HÔPITAL VITE. Repos, suivi. Ne pas attendre accouchement à la maison.", danger: "URGENCE, danger maman + bébé. Convulsions possibles.", prev: "Consultations prénatales, contrôler tension chaque visite." },
  { nom: "80. Anémie de grossesse", sym: "Femme enceinte fatiguée, pâle, vertige, essoufflement.", cause: "Manque de fer, bébé prend fer de maman.", trait: "Fer + acide folique chaque jour. Manger légumes verts, viande, haricots.", danger: "Si évanouissement, saignement = HÔPITAL.", prev: "Fer pendant grossesse, bonne alimentation, consultations." },
];const MALADIES5 = [
  { nom: "81. Jaunisse / Ictère", sym: "Yeux jaunes, peau jaune, urine foncée, selles claires, fatigue.", cause: "Foie malade, hépatite, palu, calcul bile.", trait: "Médecin pour trouver cause. Repos, pas d'alcool, eau.", danger: "Si confusion, saignement, bébé jaune = HÔPITAL.", prev: "Vaccin hépatite, pas d'alcool, eau propre, moustiquaire." },
  { nom: "82. Cirrhose du foie", sym: "Ventre gonflé, jambes gonflées, fatigue, yeux jaunes, saignement facile.", cause: "Alcool longtemps, hépatite B/C non traitée.", trait: "Arrêter alcool TOTALEMENT. Médecin + régime. Pas de médicaments sans avis.", danger: "Si vomit sang, confusion = HÔPITAL VITE.", prev: "Pas d'alcool, vaccin hépatite B, traiter hépatite." },
  { nom: "83. Insuffisance rénale", sym: "Fatigue, gonflement pieds, urine peu ou beaucoup, nausée, démangeaison.", cause: "Diabète, tension haute non traitée, infection rein.", trait: "Médecin + régime sans sel, boire selon médecin, dialyse si grave.", danger: "Si ne urine plus, essoufflement = HÔPITAL.", prev: "Contrôler tension et sucre, boire eau, pas d'automédication." },
  { nom: "84. Cataracte", sym: "Vision floue comme à travers brouillard, éblouissement au soleil, lunettes ne marchent plus.", cause: "Âge, diabète, soleil, blessure oeil.", trait: "Opération simple qui redonne la vue, au centre ophtalmo. Lunettes ne suffisent pas.", danger: "Si oeil rouge + douleur forte = centre.", prev: "Lunettes de soleil, contrôler sucre, protéger yeux." },
  { nom: "85. Glaucome", sym: "Souvent rien au début, puis vision qui se rétrécit, mal de tête, voir des halos.", cause: "Pression trop haute dans l'oeil, qui abîme nerf.", trait: "Gouttes tous les jours à vie. Contrôle ophtalmo régulier. Ne pas arrêter.", danger: "Si douleur oeil brutale + vomit + vision floue = URGENCE.", prev: "Contrôle yeux après 40 ans, surtout si famille." },
  { nom: "86. Surdité / Perte audition", sym: "Entend moins bien, demande de répéter, télé très fort.", cause: "Âge, bruit fort, infection oreille, bouchon cérumen.", trait: "Médecin ORL. Ne pas mettre coton-tige. Appareil auditif si besoin.", danger: "Si surdité brutale d'un coup = centre VITE.", prev: "Pas de coton-tige, protéger oreilles du bruit fort." },
  { nom: "87. Parkinson", sym: "Tremblement mains au repos, marche lente, raideur, visage sans expression.", cause: "Cerveau qui manque de dopamine, surtout après 60 ans.", trait: "Médicaments tous les jours, kiné, marche. Suivi neurologue.", danger: "Si chute, ne peut plus avaler = centre.", prev: "Pas de prévention sûre, mais sport, bonne alimentation." },
  { nom: "88. Alzheimer / Démence", sym: "Oublie beaucoup, se perd, répète, ne reconnaît plus proches, changement humeur.", cause: "Cerveau qui vieillit anormalement, après 65 ans souvent.", trait: "Pas de guérison, mais médicaments qui ralentissent + accompagnement, patience, routine.", danger: "Si se perd, ne mange plus, agressivité = médecin.", prev: "Lire, parler, sport, rester actif, bonne alimentation." },
  { nom: "89. Schizophrénie", sym: "Entend des voix, croit des choses fausses, se retire, parle seul.", cause: "Maladie du cerveau, stress, parfois drogue. Ce n'est PAS sorcellerie.", trait: "Médicaments + suivi psychiatre régulier. Soutien famille, pas de moqueries.", danger: "Si danger pour lui ou autres = HÔPITAL / centre.", prev: "Pas de drogue, soutien, traitement régulier." },
  { nom: "90. Toxicomanie / Drogue", sym: "Besoin toujours plus, ne peut pas arrêter, argent perdu, changement comportement.", cause: "Drogue, alcool, tabac, jeu. Cerveau dépendant.", trait: "Parler, aide centre d'addiction, soutien famille. Ne pas juger, accompagner.", danger: "Si overdose, inconscient, convulsions = URGENCE.", prev: "Ne pas essayer, parler aux jeunes, sport, entouré." },
  { nom: "91. Alcoolisme", sym: "Boit tous les jours, ne peut pas s'arrêter, tremble le matin, problèmes famille / travail.", cause: "Dépendance alcool.", trait: "Arrêt progressif avec médecin, soutien, groupe d'aide. Ne pas arrêter brutal seul si gros buveur.", danger: "Si vomit sang, confusion, convulsions après arrêt = HÔPITAL.", prev: "Ne pas boire tous les jours, limiter, parler." },
  { nom: "92. Obésité", sym: "Poids très élevé, essoufflement, douleur genoux, fatigue, ronflement.", cause: "Trop manger, trop de sucre / gras, manque de sport.", trait: "Moins de sucre / gras, marche 30 min/jour, eau, manger lentement. Médecin pour suivi.", danger: "Si douleur poitrine, essoufflement au repos = centre.", prev: "Sport, eau, légumes, moins de soda, pas de grignotage." },
  { nom: "93. Cholestérol élevé", sym: "Souvent rien ! On le découvre par prise de sang.", cause: "Trop de gras, fritures, manque de sport, famille.", trait: "Moins de gras, plus de légumes, sport, médicaments si médecin.", danger: "Si douleur poitrine = vérifier coeur.", prev: "Moins de fritures, sport, prise de sang 1x/an après 40 ans." },
  { nom: "94. Goutte", sym: "Douleur très forte gros orteil, rouge, gonflé, surtout la nuit.", cause: "Trop d'acide urique, viande, alcool, bière.", trait: "Médecin + médicament. Boire beaucoup d'eau. Moins de viande et alcool.", danger: "Si fièvre + articulation rouge = centre.", prev: "Moins de viande rouge, pas de bière, boire eau." },
  { nom: "95. Sciatique", sym: "Douleur qui part du bas du dos et descend dans la jambe, fourmillement.", cause: "Nerf coincé dans le dos, hernie discale.", trait: "Repos 1-2 jours, antidouleur, puis marcher doucement. Kiné.", danger: "Si jambe ne bouge plus, ne contrôle plus urine = HÔPITAL.", prev: "Bonne posture, sport, ne pas porter lourd avec dos." },
  { nom: "96. Entorse cheville", sym: "Cheville gonflée, bleue, douleur, difficulté à marcher après torsion.", cause: "Torsion, chute, sport.", trait: "Glace, repos, surélever, bandage. Ne pas marcher dessus 2-3 jours.", danger: "Si pied froid, bleu, ne sent plus = HÔPITAL.", prev: "Bonnes chaussures, échauffement sport." },
  { nom: "97. Brûlure d'estomac / Reflux", sym: "Brûlure qui monte dans poitrine après manger, goût acide, toux la nuit.", cause: "Acide qui remonte, trop manger, gras, allongé après manger.", trait: "Manger léger, ne pas s'allonger après manger, oméprazole si médecin.", danger: "Si douleur poitrine + essoufflement = vérifier coeur d'abord.", prev: "Petits repas, pas de gras tard, surélever tête lit." },
  { nom: "98. Intoxication alimentaire", sym: "Vomit, diarrhée, mal au ventre, fièvre, après avoir mangé.", cause: "Nourriture avariée, bactérie.", trait: "Boire SRO, eau, repos. Ne pas manger lourd. Laisser vomir si besoin.", danger: "Si sang, déshydratation, bébé / âgé = HÔPITAL.", prev: "Bien cuire, ne pas manger nourriture restée dehors, laver mains." },
  { nom: "99. Piqûre d'insecte / Moustique", sym: "Bouton rouge qui gratte, gonflement, parfois fièvre.", cause: "Piqûre moustique, abeille, fourmi.", trait: "Ne pas gratter, laver, glace, antihistaminique si gratte beaucoup.", danger: "Si visage gonfle + respiration difficile = URGENCE ALLERGIE.", prev: "Moustiquaire, anti-moustique, vêtements longs le soir." },
  { nom: "100. Fatigue chronique / Surmenage", sym: "Fatigue qui ne passe pas même après dormir, mal de tête, irritabilité.", cause: "Trop de travail, manque de sommeil, stress, anémie, palu.", trait: "Dormir 8h, repos, sport doux, vérifier fer / palu / sucre au centre.", danger: "Si fatigue + perte de poids + fièvre = centre pour bilan.", prev: "Dormir, pauses, sport, bonne alimentation, parler." },
];const TOUTES_MALADIES = [...MALADIES, ...MALADIES2, ...MALADIES3, ...MALADIES4, ...MALADIES5];
