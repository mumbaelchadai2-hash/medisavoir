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

{/* ============ COURS N°1 : LE COEUR ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>❤️ COURS N°1 : LE COEUR</h1>
<p style={{ textAlign: "center" }}>Module : Cardiologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire l'anatomie complète du coeur avec les 4 cavités et les 4 valves</p>
<p>2. Expliquer le trajet du sang, étape par étape, du corps vers le corps</p>
<p>3. Expliquer le cycle cardiaque : systole et diastole</p>
<p>4. Lire un ECG de base et reconnaître un ECG normal</p>
<p>5. Reconnaître les signes d'un infarctus et d'une insuffisance cardiaque</p>
<p>6. Répondre à un cas clinique d'infarctus</p>

<h2>📖 INTRODUCTION</h2>
<p>Le coeur est l'organe le plus important du corps. Il bat environ 100 000 fois par jour, 3 milliards de fois dans une vie. Il pompe 5 litres de sang par minute, 7 500 litres par jour. Sans lui, aucun organe ne reçoit d'oxygène.</p>
<p>Pour comprendre les maladies du coeur - infarctus, insuffisance cardiaque, hypertension - il faut d'abord comprendre parfaitement comment il fonctionne normalement. C'est ce qu'on va faire dans ce cours, en détail.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>Le coeur est une pompe musculaire creuse</b>, située dans le thorax, entre les 2 poumons, derrière le sternum, légèrement à gauche. Il pèse environ 250g chez la femme, 300g chez l'homme. Sa taille = environ la taille du poing de la personne.</p>
<p>Il a 2 fonctions principales :</p>
<p><b>- Fonction pompe :</b> Il pousse le sang dans tout le corps.</p>
<p><b>- Fonction de séparation :</b> Il sépare le sang riche en oxygène (sang rouge, à gauche) du sang pauvre en oxygène (sang bleu, à droite). Ces 2 sangs ne doivent jamais se mélanger.</p>

<h2>2. ANATOMIE DÉTAILLÉE</h2>
<p><b>2.1 Les 4 cavités :</b></p>
<p><b>- Oreillette Droite (OD) :</b> Reçoit le sang veineux du corps par 2 grosses veines : la veine cave supérieure (haut du corps) et la veine cave inférieure (bas du corps). C'est du sang bleu, pauvre en O2, riche en CO2.</p>
<p><b>- Ventricule Droit (VD) :</b> Reçoit le sang de l'OD. Il l'envoie vers les poumons par l'artère pulmonaire. Sa paroi est fine (3-4 mm) car il pousse juste jusqu'aux poumons, qui sont proches.</p>
<p><b>- Oreillette Gauche (OG) :</b> Reçoit le sang rouge des poumons par 4 veines pulmonaires. C'est du sang riche en O2.</p>
<p><b>- Ventricule Gauche (VG) :</b> Le plus important. Reçoit le sang de l'OG. Il l'envoie dans tout le corps par l'aorte. Sa paroi est très épaisse (10-12 mm) car il doit pousser très fort, jusqu'au bout des pieds.</p>
<p><b>2.2 Les 4 valves - Les portes :</b></p>
<p>Les valves empêchent le sang de revenir en arrière. Elles s'ouvrent et se ferment comme des portes.</p>
<p><b>- Valve Tricuspide :</b> Entre OD et VD. 3 feuillets.</p>
<p><b>- Valve Mitrale :</b> Entre OG et VG. 2 feuillets. C'est la plus importante en pathologie.</p>
<p><b>- Valve Pulmonaire :</b> Entre VD et artère pulmonaire.</p>
<p><b>- Valve Aortique :</b> Entre VG et aorte.</p>
<p><b>2.3 Les 3 couches du coeur :</b></p>
<p><b>- Péricarde :</b> Sac externe qui protège. Si liquide dedans = péricardite.</p>
<p><b>- Myocarde :</b> Muscle lui-même. C'est lui qui se contracte. Infarctus = myocarde qui meurt.</p>
<p><b>- Endocarde :</b> Couche interne, en contact avec le sang. Endocardite = infection de l'endocarde.</p>
<p><b>2.4 Les artères coronaires - Le coeur se nourrit lui-même :</b></p>
<p>Le coeur a besoin de sang pour lui-même. Il est nourri par 2 artères coronaires : coronaire droite et coronaire gauche, qui naissent de l'aorte. Si une coronaire se bouche = infarctus.</p>

<h2>3. PHYSIOPATHOLOGIE - LE CYCLE CARDIAQUE DÉTAILLÉ</h2>
<p><b>Le cycle cardiaque = 1 battement = 0,8 seconde. Il a 2 phases :</b></p>
<p><b>3.1 La Diastole - Le coeur se remplit (0,5 sec) :</b></p>
<p>Le muscle se relâche. Les oreillettes se remplissent de sang. Puis les valves mitrale et tricuspide s'ouvrent, le sang tombe dans les ventricules. Les ventricules se remplissent à 80% passivement, 20% par contraction des oreillettes. C'est la phase de repos.</p>
<p><b>3.2 La Systole - Le coeur éjecte (0,3 sec) :</b></p>
<p>Les ventricules se contractent très fort. La pression monte. Les valves mitrale et tricuspide se ferment = B1, le premier bruit du coeur, "BOUM". Puis les valves aortique et pulmonaire s'ouvrent, le sang est éjecté : à droite vers les poumons, à gauche vers tout le corps. Puis les valves aortique et pulmonaire se ferment = B2, le deuxième bruit, "TAC".</p>
<p><b>Donc quand tu écoutes au stéthoscope : BOUM - TAC, BOUM - TAC. C'est B1 - B2.</b></p>
<p><b>3.3 Le trajet complet du sang - À apprendre par coeur :</b></p>
<p>Étape 1 : Sang bleu du corps -&gt; Veines caves -&gt; Oreillette Droite</p>
<p>Étape 2 : Oreillette Droite -&gt; Valve Tricuspide -&gt; Ventricule Droit</p>
<p>Étape 3 : Ventricule Droit -&gt; Valve Pulmonaire -&gt; Artère Pulmonaire -&gt; Poumons</p>
<p>Étape 4 : Dans les poumons : le sang perd son CO2, il prend de l'O2, il devient rouge.</p>
<p>Étape 5 : Sang rouge des poumons -&gt; Veines Pulmonaires -&gt; Oreillette Gauche</p>
<p>Étape 6 : Oreillette Gauche -&gt; Valve Mitrale -&gt; Ventricule Gauche</p>
<p>Étape 7 : Ventricule Gauche -&gt; Valve Aortique -&gt; Aorte -&gt; Tout le corps</p>
<p>Étape 8 : Dans le corps : les organes prennent l'O2, rejettent le CO2, le sang redevient bleu, et retour à l'Étape 1.</p>
<p><b>3.4 Le système électrique - Pourquoi le coeur bat tout seul :</b></p>
<p>Le coeur a son propre pacemaker : le noeud sinusal, dans l'oreillette droite. Il envoie un signal électrique 60 à 100 fois par minute. Ce signal se propage : oreillettes -&gt; noeud AV -&gt; faisceau de His -&gt; fibres de Purkinje -&gt; ventricules. C'est ce signal qu'on enregistre sur l'ECG.</p>

<h2>4. SIGNES CLINIQUES - CE QUE LE PATIENT RESSENT</h2>
<p><b>Douleur thoracique :</b> Serrement, poids sur la poitrine, qui irradie vers le bras gauche, la mâchoire, le dos. Durée {'>'} 20 min = infarctus jusqu'à preuve du contraire.</p>
<p><b>Essoufflement (Dyspnée) :</b> D'abord à l'effort, puis au repos, puis la nuit (orthopnée). Le patient dort avec 2-3 oreillers = signe d'insuffisance cardiaque.</p>
<p><b>Oedèmes :</b> Jambes qui gonflent le soir, chaussures qui serrent. C'est le coeur droit qui ne pousse plus assez.</p>
<p><b>Palpitations :</b> Coeur qui bat trop vite, trop fort, irrégulier. Le patient sent son coeur.</p>
<p><b>Fatigue :</b> Le coeur ne pompe plus assez, les muscles manquent d'O2.</p>
<p><b>Syncope :</b> Perte de connaissance brève = coeur qui s'arrête quelques secondes ou trouble du rythme.</p>

<h2>5. EXAMENS - CE QU'ON DEMANDE</h2>
<p><b>ECG - Électrocardiogramme :</b> L'examen de base. Il enregistre l'électricité du coeur. Il montre : rythme, infarctus, hypertrophie. Normal = P + QRS + T.</p>
<p><b>Échographie cardiaque :</b> Échographie du coeur. On voit les cavités, les valves, si le coeur se contracte bien. Fraction d'éjection normale = 55-70%. Si {'<'} 40% = insuffisance cardiaque.</p>
<p><b>Troponine - Prise de sang :</b> Protéine qui sort du myocarde quand il meurt. Si troponine haute = infarctus. C'est l'examen qui confirme l'infarctus.</p>
<p><b>Radio thorax :</b> On voit si le coeur est gros, si les poumons sont pleins d'eau.</p>
<p><b>Coronarographie :</b> On injecte un produit dans les coronaires pour voir si elles sont bouchées. C'est l'examen avant angioplastie.</p>

<h2>6. TRAITEMENT - SELON LA MALADIE</h2>
<p><b>Infarctus :</b> Urgence. Aspirine 300mg à croquer + secours + désobstruer la coronaire en moins de 90 min (angioplastie ou fibrinolyse) + repos + traitement à vie (Aspirine + Plavix + Bêtabloquant + Statine).</p>
<p><b>Insuffisance cardiaque :</b> Diurétiques (Furosémide) pour enlever l'eau + IEC (Coversyl) + Bêtabloquant (Bisoprolol) + régime sans sel + pesée tous les jours.</p>
<p><b>Hypertension :</b> Régime sans sel + sport + arrêt tabac + médicaments à vie, ne jamais arrêter.</p>
<p><b>Trouble du rythme :</b> Bêtabloquant pour ralentir + anticoagulant si fibrillation pour éviter AVC + parfois pacemaker.</p>

<h2>7. COMPLICATIONS - SI ON NE TRAITE PAS</h2>
<p>Infarctus non traité = mort du muscle = coeur qui ne pompe plus = insuffisance cardiaque = mort.</p>
<p>Hypertension non traitée = AVC, infarctus, insuffisance rénale, cécité.</p>
<p>Fibrillation non traitée = caillot dans le coeur = AVC.</p>
<p>Insuffisance cardiaque non traitée = oedème pulmonaire = le patient se noie dans son eau = mort.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Monsieur Karim, 58 ans, diabétique, fumeur, vient aux urgences à 2h du matin pour douleur thoracique depuis 1 heure. Il décrit un poids énorme sur la poitrine, qui irradie vers le bras gauche et la mâchoire. Il sue beaucoup, il a des nausées. Il a déjà eu une douleur de 5 min il y a 3 jours en montant les escaliers, mais elle est passée.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic le plus probable ? Pourquoi ?</p>
<p>Q2 : Quels examens tu demandes en urgence ?</p>
<p>Q3 : Quel est ton traitement en urgence ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Infarctus du myocarde.</b> Pourquoi ? Homme 58 ans + facteurs de risque (diabète + tabac) + douleur typique (poids, irradiation bras gauche, mâchoire, {'>'} 20 min, sueurs, nausées) + douleur il y a 3 jours = angor d'effort = signe avant-coureur. C'est un infarctus jusqu'à preuve du contraire.</p>
<p><b>R2 : ECG en moins de 10 min + Troponine + Bilan (glycémie, ionogramme) + Voie veineuse + Scope.</b> L'ECG va montrer un sus-décalage ST. La troponine va monter après 3-4h.</p>
<p><b>R3 : Appeler cardiologue + Aspirine 300mg à croquer + Oxygène si saturation moins de 90% + Morphine si douleur + Aller vite en salle de cathétérisme pour déboucher la coronaire. Temps = muscle. Chaque minute perdue = muscle perdu.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Le coeur = 4 cavités, 4 valves, ne jamais mélanger sang rouge et bleu.</p>
<p>✅ Trajet du sang : Corps - OD - VD - Poumons - OG - VG - Aorte - Corps.</p>
<p>✅ B1 = fermeture mitrale/tricuspide, B2 = fermeture aortique/pulmonaire.</p>
<p>✅ Douleur thoracique {'>'} 20 min + irradiation = infarctus = ECG + Troponine.</p>
<p>✅ Fraction d'éjection normale = 55-70%.</p>
<p>✅ Temps = muscle dans l'infarctus.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le ventricule gauche envoie le sang vers : A) Les poumons B) L'aorte C) L'oreillette droite. Réponse : B</p>
<p><b>Q2 :</b> La valve entre OG et VG s'appelle : A) Tricuspide B) Mitrale C) Aortique. Réponse : B</p>
<p><b>Q3 :</b> B1 correspond à : A) Fermeture aortique B) Fermeture mitrale/tricuspide C) Ouverture mitrale. Réponse : B</p>
<p><b>Q4 :</b> La troponine haute signifie : A) Infection B) Mort du myocarde C) Anémie. Réponse : B</p>
<p><b>Q5 :</b> Douleur thoracique + sueurs + bras gauche = : A) Gastrite B) Infarctus C) Pneumonie. Réponse : B</p>
</div>

{/* ============ COURS N°2 : LES POUMONS ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🫁 COURS N°2 : LES POUMONS</h1>
<p style={{ textAlign: "center" }}>Module : Pneumologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire l'anatomie complète de l'appareil respiratoire, du nez aux alvéoles</p>
<p>2. Expliquer la mécanique ventilatoire : comment on inspire et on expire</p>
<p>3. Expliquer les échanges gazeux dans l'alvéole, en détail</p>
<p>4. Reconnaître les signes d'une pneumonie, d'un asthme, d'un pneumothorax</p>
<p>5. Interpréter une saturation et une gazométrie de base</p>
<p>6. Répondre à un cas clinique de pneumonie</p>

<h2>📖 INTRODUCTION</h2>
<p>On respire environ 20 000 fois par jour, sans y penser. Chaque respiration apporte de l'oxygène à toutes les cellules et enlève le dioxyde de carbone. Si on arrête de respirer 4 minutes, le cerveau meurt. Les poumons sont donc vitaux.</p>
<p>Pour comprendre l'asthme, la pneumonie, la tuberculose, il faut d'abord comprendre comment on respire normalement. C'est ce qu'on va faire.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>L'appareil respiratoire a 2 fonctions :</b></p>
<p><b>- Ventilation :</b> Faire entrer l'air dans les poumons et le faire sortir.</p>
<p><b>- Hématose :</b> Dans les alvéoles, l'oxygène passe de l'air vers le sang, et le CO2 passe du sang vers l'air.</p>
<p>Il est divisé en 2 parties : les voies aériennes supérieures (nez, pharynx, larynx) qui filtrent, réchauffent et humidifient l'air, et les voies aériennes inférieures (trachée, bronches, bronchioles, alvéoles) où se font les échanges.</p>

<h2>2. ANATOMIE DÉTAILLÉE</h2>
<p><b>2.1 Du nez aux alvéoles :</b></p>
<p><b>- Nez :</b> Filtre les poussières avec les poils, réchauffe l'air. C'est la meilleure voie pour respirer, pas la bouche.</p>
<p><b>- Pharynx :</b> Carrefour entre air et nourriture. C'est là que se fait la fausse route.</p>
<p><b>- Larynx :</b> Contient les cordes vocales = la voix. L'épiglotte ferme le larynx quand on avale pour ne pas avaler de travers.</p>
<p><b>- Trachée :</b> Tube de 12 cm, avec des anneaux de cartilage qui le gardent ouvert.</p>
<p><b>- Bronches :</b> La trachée se divise en 2 : bronche droite (plus large, plus verticale = corps étrangers vont plus souvent à droite) et bronche gauche. Puis elles se divisent 23 fois, de plus en plus petites.</p>
<p><b>- Bronchioles :</b> Tout petits tubes, sans cartilage, avec du muscle. Dans l'asthme, ce muscle se contracte = bronches se ferment.</p>
<p><b>- Alvéoles :</b> 300 millions de petits sacs. C'est là que se font les échanges. Si on les déplie, surface = 70 m2, comme un terrain de tennis. Paroi très fine (0,5 micromètre) pour laisser passer les gaz.</p>
<p><b>2.2 Les 2 poumons :</b></p>
<p><b>- Poumon droit :</b> 3 lobes. Plus gros.</p>
<p><b>- Poumon gauche :</b> 2 lobes, plus petit, car il laisse la place au coeur.</p>
<p><b>- Plèvre :</b> 2 feuillets qui entourent chaque poumon, avec un peu de liquide entre eux pour glisser. Si air entre = pneumothorax. Si liquide = pleurésie.</p>
<p><b>2.3 Les muscles respiratoires :</b></p>
<p><b>- Diaphragme :</b> Le muscle principal, 70% du travail. En forme de dôme, il sépare thorax et ventre.</p>
<p><b>- Muscles intercostaux :</b> Entre les côtes, ils écartent les côtes.</p>
<p><b>- Muscles accessoires :</b> Cou, épaules, utilisés quand on est essoufflé.</p>

<h2>3. PHYSIOPATHOLOGIE - COMMENT ON RESPIRE, EN DÉTAIL</h2>
<p><b>3.1 L'inspiration - Active (on dépense de l'énergie) :</b></p>
<p>Le diaphragme se contracte et descend. Les intercostaux écartent les côtes. Le thorax s'agrandit. La pression dans les poumons devient plus basse que l'air extérieur. L'air entre, comme quand on ouvre une seringue. Durée : 1 seconde.</p>
<p><b>3.2 L'expiration - Passive au repos :</b></p>
<p>Les muscles se relâchent. Le diaphragme remonte. Les poumons, élastiques, se vident tout seuls, comme un ballon qu'on lâche. Durée : 2 secondes. En cas d'effort ou d'asthme, l'expiration devient active, avec les abdominaux.</p>
<p><b>3.3 Les échanges gazeux - L'hématose :</b></p>
<p>Dans l'alvéole, l'air contient beaucoup d'O2 et peu de CO2. Dans le sang qui arrive, c'est l'inverse : peu d'O2, beaucoup de CO2. Les gaz vont toujours du plus concentré vers le moins concentré. Donc O2 passe de l'alvéole vers le sang, CO2 passe du sang vers l'alvéole. Le sang repart rouge, riche en O2, vers le coeur gauche, puis vers le corps.</p>
<p><b>3.4 Le contrôle de la respiration :</b></p>
<p>Le cerveau contrôle la respiration dans le bulbe. Il ne mesure pas l'O2, il mesure le CO2. Si CO2 monte = on respire plus vite et plus profond. C'est pour ça que si on retient sa respiration, c'est l'envie de rejeter le CO2 qui nous force à respirer, pas le manque d'O2.</p>
<p><b>3.5 Les volumes - À connaître :</b></p>
<p>Volume courant = 500 ml par respiration normale. Fréquence normale adulte = 12 à 20 par minute. Débit = 500 ml x 15 = 7,5 litres par minute.</p>

<h2>4. SIGNES CLINIQUES</h2>
<p><b>Toux :</b> Sèche = irritation, asthme, virus. Grasse = avec crachats, pneumonie, bronchite. Avec sang (hémoptysie) = tuberculose, cancer, urgence.</p>
<p><b>Essoufflement (Dyspnée) :</b> À l'effort puis au repos. Orthopnée = essoufflé couché = coeur. Dyspnée sifflante = asthme.</p>
<p><b>Sifflement :</b> On l'entend à l'oreille ou au stéthoscope = bronches rétrécies = asthme.</p>
<p><b>Douleur thoracique :</b> Pleurésie = douleur qui pique, qui augmente quand on respire profond ou qu'on tousse.</p>
<p><b>Cyanose :</b> Lèvres bleues = pas assez d'O2 dans le sang = urgence.</p>
<p><b>Doigts en baguettes de tambour :</b> Ongles bombés = manque d'O2 chronique.</p>

<h2>5. EXAMENS</h2>
<p><b>Saturation SpO2 :</b> Petit appareil sur le doigt. Normale plus de 95%. Si moins de 90% = urgence, besoin d'oxygène.</p>
<p><b>Radio thorax :</b> On voit les poumons. Pneumonie = opacité blanche. Pneumothorax = poumon décollé, noir. Pleurésie = liquide en bas.</p>
<p><b>Gaz du sang :</b> Prise de sang artérielle. Mesure O2, CO2, pH. pH normal = 7,38 - 7,42.</p>
<p><b>Spirométrie (EFR) :</b> Le patient souffle dans un appareil. Asthme = trouble obstructif : on a du mal à souffler vite.</p>
<p><b>Crachat / ECBC :</b> On analyse les crachats pour trouver la bactérie.</p>

<h2>6. TRAITEMENT - SELON LA MALADIE</h2>
<p><b>Pneumonie :</b> Antibiotique (Amoxicilline) + Paracétamol + boire beaucoup + repos. Oxygène si saturation basse. Hospitalisation si âgé ou essoufflé.</p>
<p><b>Asthme - Crise :</b> Ventoline 2 bouffées, à répéter. Si pas mieux en 10 min = urgences. Traitement de fond = Seretide tous les jours + éviter allergènes.</p>
<p><b>Pneumothorax :</b> Petit = repos + surveillance. Grand = drain pour enlever l'air + hôpital.</p>
<p><b>Bronchite :</b> Souvent virus = pas d'antibiotique. Repos + eau + paracétamol. Antibiotique seulement si fièvre + crachats purulents + âgé.</p>

<h2>7. COMPLICATIONS</h2>
<p>Pneumonie non traitée = abcès du poumon, septicémie, mort.</p>
<p>Asthme non traité = crise grave = arrêt respiratoire.</p>
<p>Pneumothorax non traité = poumon complètement collabé = mort.</p>
<p>Tuberculose non traitée = contagion de toute la famille + mort.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Madame Aïcha, 65 ans, diabétique, vient pour fièvre 39°, toux avec crachats jaunes depuis 3 jours, essoufflement, douleur thoracique à droite quand elle respire. À l'examen : température 39°, fréquence respiratoire 28/min, saturation 91%, crépitants à droite à l'auscultation.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic le plus probable ? Pourquoi ?</p>
<p>Q2 : Quels examens tu demandes ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Pneumonie droite.</b> Pourquoi ? Fièvre + toux avec crachats purulents + essoufflement + douleur qui augmente à l'inspiration + crépitants localisés à droite + saturation basse + âgée + diabétique = terrain à risque. C'est une pneumonie jusqu'à preuve du contraire.</p>
<p><b>R2 : Radio thorax (va montrer opacité droite) + Saturation + Gaz du sang + Prise de sang (CRP, NFS) + ECBC (crachat) + Glycémie.</b></p>
<p><b>R3 : Hospitalisation (âgée + saturation 91% + diabète) + Oxygène pour monter saturation à plus de 95% + Antibiotique Amoxicilline vite + Paracétamol + Boire beaucoup + Surveillance respiration et saturation.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ 300 millions d'alvéoles = 70 m2 d'échanges.</p>
<p>✅ Inspiration = active, expiration = passive au repos.</p>
<p>✅ Le cerveau contrôle la respiration par le CO2, pas par l'O2.</p>
<p>✅ Saturation normale à plus de 95%, moins de 90% = urgence.</p>
<p>✅ Crépitants = liquide dans alvéoles. Sibilants = bronches rétrécies.</p>
<p>✅ Corps étranger va plus souvent à droite (bronche droite plus large).</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le muscle principal de la respiration est : A) Intercostaux B) Diaphragme C) Abdominaux. Réponse : B</p>
<p><b>Q2 :</b> Les échanges gazeux se font dans : A) Les bronches B) La trachée C) Les alvéoles. Réponse : C</p>
<p><b>Q3 :</b> Saturation normale : A) moins de 85% B) plus de 95% C) 70%. Réponse : B</p>
<p><b>Q4 :</b> Sibilants = : A) Liquide B) Bronches rétrécies C) Pneumothorax. Réponse : B</p>
<p><b>Q5 :</b> Corps étranger va plus souvent : A) À gauche B) À droite C) Pareil. Réponse : B</p>
</div>

{/* ============ COURS N°3 : LE CERVEAU ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🧠 COURS N°3 : LE CERVEAU</h1>
<p style={{ textAlign: "center" }}>Module : Neurologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire l'anatomie du cerveau : 4 lobes, cervelet, tronc cérébral</p>
<p>2. Expliquer comment un neurone transmet un signal, étape par étape</p>
<p>3. Expliquer ce qu'est un AVC et pourquoi chaque minute compte</p>
<p>4. Reconnaître les signes d'un AVC avec FAST</p>
<p>5. Examiner un patient neurologique : Glasgow, motricité, réflexes</p>
<p>6. Répondre à un cas clinique d'AVC</p>

<h2>📖 INTRODUCTION</h2>
<p>Le cerveau pèse 1,4 kg, 2% du poids du corps, mais il consomme 20% de tout l'oxygène. Il contient 86 milliards de neurones. C'est lui qui commande tout : bouger, parler, penser, respirer, se souvenir. Quand il manque d'oxygène 4 minutes, il meurt. C'est pour ça que l'AVC est une urgence absolue.</p>
<p>Dans ce cours, on va comprendre comment il fonctionne normalement, pour comprendre quand il tombe malade.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>Le système nerveux central = encéphale + moelle épinière.</b> L'encéphale = cerveau + cervelet + tronc cérébral. Il est protégé par 3 couches : le crâne (os), les méninges (3 membranes), et le liquide céphalo-rachidien (LCR) qui amortit les chocs.</p>
<p>Il a 3 fonctions : recevoir les informations (sensibilité), les analyser (intégration), et répondre (motricité).</p>

<h2>2. ANATOMIE DÉTAILLÉE</h2>
<p><b>2.1 Les 4 lobes du cerveau - Chaque lobe a son travail :</b></p>
<p><b>- Lobe Frontal :</b> Devant. C'est le chef. Mouvement volontaire, parole, raisonnement, personnalité. Lésion = paralysie du côté opposé + changement de personnalité.</p>
<p><b>- Lobe Pariétal :</b> En haut, derrière le frontal. Sensibilité : toucher, douleur, température, position du corps. Lésion = on ne sent plus d'un côté.</p>
<p><b>- Lobe Temporal :</b> Sur les côtés. Audition + mémoire. Lésion = trouble mémoire, ne comprend plus les mots.</p>
<p><b>- Lobe Occipital :</b> Derrière. Vision. Lésion = cécité d'un côté.</p>
<p><b>2.2 Le cervelet - Le chef d'orchestre de l'équilibre :</b></p>
<p>En bas, derrière. Il coordonne les mouvements, l'équilibre, la précision. Il ne commande pas, il corrige. Lésion = marche en zigzag, comme quelqu'un d'ivre, tremblement quand on veut attraper quelque chose.</p>
<p><b>2.3 Le tronc cérébral - Le centre vital :</b></p>
<p>Il relie cerveau et moelle. Il contient les centres de la respiration et du coeur. Lésion = coma, arrêt respiratoire, mort. C'est la partie la plus dangereuse.</p>
<p><b>2.4 Le neurone - L'unité de base :</b></p>
<p><b>- Corps cellulaire :</b> Contient le noyau, il fabrique l'énergie.</p>
<p><b>- Dendrites :</b> Petites branches qui reçoivent les signaux des autres neurones.</p>
<p><b>- Axone :</b> Long fil qui envoie le signal, parfois 1 mètre de long, entouré de myéline qui accélère le signal comme l'isolant d'un fil électrique.</p>
<p><b>- Synapse :</b> Jonction entre 2 neurones. Le signal électrique devient chimique (neurotransmetteurs : dopamine, sérotonine, acétylcholine), puis redevient électrique.</p>
<p><b>2.5 Les méninges - Les 3 protections :</b></p>
<p>Dure-mère (dure, collée au crâne), Arachnoïde (au milieu, avec LCR), Pie-mère (fine, collée au cerveau). Méningite = infection des méninges = fièvre + raideur de nuque + urgence.</p>

<h2>3. PHYSIOPATHOLOGIE - COMMENT LE SIGNAL PASSE, EN DÉTAIL</h2>
<p><b>3.1 Le potentiel d'action - Le message électrique :</b></p>
<p>Au repos, le neurone est à -70 mV, avec beaucoup de K+ dedans et beaucoup de Na+ dehors. Quand un signal arrive, les canaux Na+ s'ouvrent, Na+ entre en masse, le neurone passe à +30 mV. C'est le potentiel d'action. Puis les canaux K+ s'ouvrent, K+ sort, le neurone revient à -70 mV. Ce signal voyage le long de l'axone à 120 m/s, comme une vague.</p>
<p><b>3.2 La synapse - Le passage chimique :</b></p>
<p>Quand le signal arrive au bout de l'axone, il libère des neurotransmetteurs dans la synapse. Ils traversent, ils se fixent sur le neurone suivant, et ils déclenchent un nouveau signal électrique. C'est là qu'agissent les médicaments : antidépresseurs = augmentent la sérotonine, anti-épileptiques = calment les signaux.</p>
<p><b>3.3 La vascularisation - Le cerveau a besoin de beaucoup de sang :</b></p>
<p>Le cerveau est nourri par 4 artères : 2 carotides devant, 2 vertébrales derrière. Elles se rejoignent en un cercle à la base du cerveau : le polygone de Willis. Si une artère se bouche = une partie du cerveau meurt = AVC ischémique (85%). Si une artère se casse = sang dans le cerveau = AVC hémorragique (15%).</p>
<p><b>3.4 Pourquoi 4 minutes = mort :</b></p>
<p>Le cerveau ne stocke pas d'énergie. Il a besoin d'O2 en continu. Sans O2, les neurones ne peuvent plus fabriquer d'ATP, les pompes Na+/K+ s'arrêtent, l'eau entre, les neurones gonflent et meurent. Après 4 min sans O2, les lésions deviennent irréversibles.</p>

<h2>4. SIGNES CLINIQUES</h2>
<p><b>Déficit moteur :</b> Faiblesse ou paralysie d'un côté du corps (hémiplégie). Le côté paralysé est opposé au côté du cerveau lésé. Lésion à gauche = paralysie à droite.</p>
<p><b>Trouble de la parole :</b> Aphasie = ne peut plus parler ou ne comprend plus. Dysarthrie = parle bizarrement, comme ivre.</p>
<p><b>Trouble de la vision :</b> Perte de vision d'un côté, vision double.</p>
<p><b>Céphalée brutale :</b> Le pire mal de tête de la vie, en coup de tonnerre = hémorragie méningée = urgence.</p>
<p><b>Confusion, agitation :</b> Le patient ne reconnaît plus, ne sait plus où il est.</p>
<p><b>Crise d'épilepsie :</b> Perte de connaissance + convulsions + morsure de langue + urine.</p>
<p><b>Raideur de nuque + fièvre :</b> Méningite.</p>

<h2>5. EXAMENS</h2>
<p><b>Score de Glasgow - À connaître par coeur :</b></p>
<p>Yeux (1-4) + Verbal (1-5) + Moteur (1-6) = 3 à 15. 15 = normal, 8 ou moins = coma, il faut intuber. Exemple : patient ouvre les yeux à la douleur (2) + dit des mots incompréhensibles (3) + retire sa main à la douleur (4) = Glasgow 9.</p>
<p><b>Scanner cérébral :</b> L'examen d'urgence pour AVC. Il montre vite si c'est hémorragique (blanc) ou ischémique (noir). Il faut le faire en moins de 30 min.</p>
<p><b>IRM cérébrale :</b> Plus précise que le scanner, mais plus longue. Elle montre les petites lésions.</p>
<p><b>Ponction lombaire :</b> On prend du LCR dans le bas du dos pour chercher une méningite. LCR trouble + beaucoup de globules blancs = méningite bactérienne.</p>
<p><b>EEG :</b> Enregistre l'électricité du cerveau, pour l'épilepsie.</p>

<h2>6. TRAITEMENT - SELON LA MALADIE</h2>
<p><b>AVC ischémique :</b> Thrombolyse = médicament qui dissout le caillot, dans les 4h30 max. Après, c'est trop tard. + Aspirine + rééducation. + traiter la cause : tension, diabète, cholestérol, tabac.</p>
<p><b>AVC hémorragique :</b> Arrêter les anticoagulants + baisser la tension + parfois chirurgie pour enlever le sang + soins intensifs.</p>
<p><b>Méningite :</b> Antibiotique vite, sans attendre les résultats, + corticoïdes. Chaque heure perdue = risque de mort.</p>
<p><b>Épilepsie :</b> Traitement à vie (Dépakine, Tegretol). Ne jamais arrêter d'un coup = risque d'état de mal.</p>
<p><b>Parkinson :</b> Manque de dopamine = L-Dopa pour remplacer la dopamine.</p>

<h2>7. COMPLICATIONS</h2>
<p>AVC non traité = paralysie définitive, perte de parole, coma, mort.</p>
<p>Méningite non traitée = surdité, retard mental, mort.</p>
<p>Épilepsie non traitée = état de mal épileptique = mort.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Madame Fatou, 70 ans, hypertendue, se réveille le matin avec la bouche tordue à droite, le bras droit qui ne bouge plus, et elle ne peut plus parler. Son mari dit qu'elle était normale hier soir à 22h. Il est 8h du matin.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ? Pourquoi ?</p>
<p>Q2 : Quels examens en urgence ?</p>
<p>Q3 : Quel est ton traitement ? Y a-t-il encore une fenêtre pour la thrombolyse ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : AVC ischémique gauche.</b> Pourquoi ? Femme âgée + HTA = facteur de risque + déficit brutal (bouche + bras droit + aphasie) = territoire de l'artère cérébrale moyenne gauche. Déficit à droite = lésion à gauche. Brutal au réveil = AVC.</p>
<p><b>R2 : Glasgow + Glycémie (il faut éliminer hypoglycémie qui imite AVC) + Scanner cérébral en urgence + ECG + Tension + Bilan sanguin.</b></p>
<p><b>R3 : Elle était normale à 22h, il est 8h = 10h de délai. La fenêtre de thrombolyse est 4h30. Donc trop tard pour thrombolyse, on ne peut pas la faire. Traitement = Aspirine + hospitalisation en unité neuro-vasculaire + surveillance + rééducation précoce + traiter HTA, diabète, cholestérol. Et expliquer à la famille que la récupération sera longue.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ 86 milliards de neurones. 4 lobes : frontal = mouvement, pariétal = sensibilité, temporal = audition/mémoire, occipital = vision.</p>
<p>✅ Cerveau sans O2 4 min = mort.</p>
<p>✅ Déficit à droite = lésion à gauche, et inversement.</p>
<p>✅ FAST = Face, Arm, Speech, Time. Chaque minute = 1,9 million de
  <p>✅ Glasgow 15 = normal, 8 ou moins = intubation.</p>
<p>✅ Thrombolyse = dans les 4h30 max.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le lobe de la vision est : A) Frontal B) Occipital C) Temporal. Réponse : B</p>
<p><b>Q2 :</b> Le cervelet sert à : A) Penser B) Équilibre et coordination C) Respirer. Réponse : B</p>
<p><b>Q3 :</b> FAST, le T signifie : A) Tête B) Temps, appeler vite C) Tension. Réponse : B</p>
<p><b>Q4 :</b> Glasgow 7 = : A) Normal B) Coma, intubation C) Sommeil. Réponse : B</p>
<p><b>Q5 :</b> AVC ischémique = : A) Artère cassée B) Artère bouchée C) Infection. Réponse : B</p>
</div>

{/* ============ COURS N°4 : LE SANG - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🩸 COURS N°4 : LE SANG</h1>
<p style={{ textAlign: "center" }}>Module : Hématologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire la composition complète du sang : plasma + 3 types de cellules</p>
<p>2. Expliquer le rôle de chaque cellule : globule rouge, blanc, plaquette</p>
<p>3. Expliquer les groupes sanguins ABO et Rhésus, et les règles de transfusion</p>
<p>4. Expliquer ce qu'est une anémie et ses causes</p>
<p>5. Reconnaître les signes d'une anémie et d'un trouble de la coagulation</p>
<p>6. Répondre à un cas clinique d'anémie</p>

<h2>📖 INTRODUCTION</h2>
<p>On a 5 litres de sang dans le corps. C'est un transporteur : il transporte l'oxygène, le CO2, les nutriments, les hormones, les médicaments. Il nous défend contre les microbes. Il nous empêche de saigner. Sans sang, aucun organe ne fonctionne. Une hémorragie de 2 litres peut tuer. Une anémie sévère peut tuer.</p>
<p>Dans ce cours, on va comprendre en détail ce qu'il y a dans une goutte de sang.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>Le sang est un tissu liquide</b>, qui circule dans les vaisseaux. Il est composé de 2 parties :</p>
<p><b>- Le Plasma (55%) :</b> Liquide jaune, 90% d'eau + protéines (albumine, anticorps, facteurs de coagulation) + nutriments + hormones.</p>
<p><b>- Les Cellules (45%) :</b> Globules rouges (99% des cellules), Globules blancs, Plaquettes. Elles sont fabriquées dans la moelle osseuse, dans les os.</p>
<p>Si on laisse un tube de sang au repos, il se sépare : en haut le plasma jaune, en bas les globules rouges.</p>

<h2>2. ANATOMIE DÉTAILLÉE</h2>
<p><b>2.1 Les Globules Rouges - Les transporteurs d'O2 :</b></p>
<p>4 à 5 millions par mm3. En forme de disque creux au milieu, sans noyau. Ils vivent 120 jours, puis ils sont détruits dans la rate. Ils contiennent l'hémoglobine, une protéine avec du fer, qui accroche l'O2. 1 globule rouge = 270 millions de molécules d'hémoglobine. Hémoglobine normale : Femme 12-16 g/dl, Homme 13-17 g/dl.</p>
<p><b>2.2 Les Globules Blancs - Les soldats :</b></p>
<p>4 000 à 10 000 par mm3. 3 types : Polynucléaires Neutrophiles (tuent les bactéries), Lymphocytes (fabriquent les anticorps, mémoire), Monocytes (nettoient). Si globules blancs trop hauts = infection. Si trop bas = immunodéprimé.</p>
<p><b>2.3 Les Plaquettes - Les réparateurs :</b></p>
<p>150 000 à 400 000 par mm3. Petits fragments, sans noyau. Ils vivent 10 jours. Quand un vaisseau se casse, elles se collent et forment un bouchon. Si plaquettes trop basses = saignement. Si trop hautes = caillot.</p>
<p><b>2.4 La Moelle Osseuse - L'usine :</b></p>
<p>Dans les os plats (sternum, bassin, vertèbres), la moelle fabrique 200 milliards de globules rouges par jour. Pour fabriquer, elle a besoin de Fer + Vitamine B12 + Acide Folique. Manque de l'un = anémie.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Comment l'O2 voyage :</b></p>
<p>Dans les poumons, l'hémoglobine accroche l'O2. Dans les organes, elle le lâche. Le CO2 fait le chemin inverse. C'est un aller-retour permanent.</p>
<p><b>3.2 Les Groupes Sanguins - ABO + Rhésus :</b></p>
<p>Chaque globule rouge a des antigènes sur sa surface : A, B, ou rien (O). Le plasma a des anticorps contre les antigènes qu'on n'a pas. Règle : On ne peut pas donner un antigène que le receveur n'a pas, sinon ses anticorps détruisent les globules = hémolyse = mort.</p>
<p><b>- Groupe O- :</b> Donneur universel, il n'a ni A ni B ni Rhésus, personne ne le rejette.</p>
<p><b>- Groupe AB+ :</b> Receveur universel, il a tout, il ne rejette rien.</p>
<p><b>- Rhésus :</b> Si Rhésus - , on ne peut pas recevoir de Rhésus +. Chez la femme enceinte Rhésus -, il faut une injection anti-D après accouchement, sinon le 2ème bébé est en danger.</p>
<p><b>3.3 La Coagulation - Comment on arrête de saigner :</b></p>
<p>Étape 1 : Vaisseau se casse. Étape 2 : Plaquettes se collent = clou plaquettaire. Étape 3 : Fibrinogène devient Fibrine = filet qui solidifie le caillot. Étape 4 : Caillot bouche le trou. Étape 5 : Après réparation, le caillot se dissout. Les anticoagulants (Sintrom, Héparine) bloquent cette cascade. Les hémophiles manquent d'un facteur = ils saignent longtemps.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Anémie - Pas assez de globules rouges :</b> Pâleur (conjonctives, paumes), fatigue, essoufflement à l'effort, vertiges, maux de tête, coeur qui bat vite, ongles cassants, cheveux qui tombent.</p>
<p><b>Infection - Globules blancs hauts :</b> Fièvre + globules blancs à plus de 10 000 = infection bactérienne. Si globules blancs très bas moins de 1 500 = danger, pas de défense.</p>
<p><b>Trouble de coagulation :</b> Saignement de nez répété, bleus sans raison, saignement des gencives, règles très abondantes, plaie qui saigne longtemps.</p>
<p><b>Drépanocytose :</b> Globules rouges en faucille = crises de douleurs très fortes dans les os, anémie chronique, ictère (yeux jaunes).</p>

<h2>5. EXAMENS</h2>
<p><b>NFS - Numération Formule Sanguine :</b> L'examen de base. Il donne : Hémoglobine, Globules rouges, Globules blancs, Plaquettes. C'est l'examen qu'on demande en premier.</p>
<p><b>Ferritine :</b> Mesure les réserves de fer. Ferritine basse = manque de fer = anémie ferriprive.</p>
<p><b>Vitamine B12 + Folates :</b> Si basses = anémie macrocytaire, globules rouges trop gros.</p>
<p><b>Groupe sanguin + Rhésus :</b> Obligatoire avant transfusion, avant accouchement, avant chirurgie.</p>
<p><b>TP / TCA :</b> Mesurent la coagulation. Si allongés = risque de saignement. Surveillés sous Sintrom / Héparine.</p>

<h2>6. TRAITEMENT - SELON LA CAUSE</h2>
<p><b>Anémie par manque de fer :</b> Fer (Tardyferon) 3 mois + manger viande, lentilles, épinards + vitamine C pour absorber. Chercher la cause : règles abondantes, saignement digestif.</p>
<p><b>Anémie par manque de B12 :</b> Injection de B12 à vie si maladie de Biermer.</p>
<p><b>Anémie sévère (Hb moins de 7) :</b> Transfusion de sang + chercher la cause en urgence.</p>
<p><b>Drépanocytose :</b> Acide folique + boire beaucoup + vaccins + éviter froid, infection. Transfusion si crise grave.</p>
<p><b>Hémophilie :</b> Injection du facteur manquant (Facteur VIII).</p>

<h2>7. COMPLICATIONS</h2>
<p>Anémie sévère non traitée = coeur qui s'épuise = insuffisance cardiaque = mort.</p>
<p>Transfusion incompatible = hémolyse massive = insuffisance rénale = mort. C'est pour ça qu'on vérifie 2 fois le groupe.</p>
<p>Plaquettes très basses = hémorragie cérébrale.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Madame Sara, 28 ans, vient pour fatigue depuis 3 mois, essoufflement quand elle monte les escaliers, vertiges. Elle a des règles très abondantes depuis 6 mois. À l'examen : pâleur des conjonctives et des paumes, coeur à 110/min, ongles cassants. NFS : Hémoglobine 8,5 g/dl (normale 12-16), Ferritine très basse.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ? Pourquoi ?</p>
<p>Q2 : Quels examens complémentaires ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Anémie ferriprive par règles abondantes.</b> Pourquoi ? Femme jeune + fatigue + pâleur + essoufflement + tachycardie + ongles cassants + Hb 8,5 basse + Ferritine basse = manque de fer. Cause = perte de sang par règles abondantes depuis 6 mois.</p>
<p><b>R2 : Bilan : NFS complète + Ferritine + Bilan gynécologique (échographie pour chercher fibrome) + Bilan digestif si besoin.</b></p>
<p><b>R3 : Fer Tardyferon 2x/jour pendant 3 mois + Vitamine C + Conseils alimentaires + Traiter les règles abondantes (aller voir gynécologue) + Contrôle NFS dans 1 mois. Pas de transfusion car Hb 8,5, patiente stable, on peut corriger avec fer.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Sang = 55% plasma + 45% cellules.</p>
<p>✅ Globules rouges vivent 120 jours, plaquettes 10 jours.</p>
<p>✅ Hémoglobine normale : Femme 12-16, Homme 13-17.</p>
<p>✅ O- = donneur universel, AB+ = receveur universel.</p>
<p>✅ Ferritine basse = manque de fer.</p>
<p>✅ Anémie = pâleur + fatigue + essoufflement + tachycardie.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Les globules rouges vivent : A) 10 jours B) 120 jours C) 1 an. Réponse : B</p>
<p><b>Q2 :</b> Donneur universel : A) AB+ B) O- C) A+. Réponse : B</p>
<p><b>Q3 :</b> Ferritine basse = : A) Manque de fer B) Manque de B12 C) Infection. Réponse : A</p>
<p><b>Q4 :</b> Les plaquettes servent à : A) Transporter O2 B) Défendre C) Arrêter saignement. Réponse : C</p>
<p><b>Q5 :</b> Hb normale chez femme : A) 7 B) 12-16 C) 20. Réponse : B</p>
</div>

{/* ============ COURS N°5 : LA DIGESTION - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🍽️ COURS N°5 : LA DIGESTION</h1>
<p style={{ textAlign: "center" }}>Module : Gastro-entérologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire le trajet complet des aliments, de la bouche à l'anus</p>
<p>2. Expliquer le rôle de chaque organe : bouche, oesophage, estomac, intestin, foie, pancréas</p>
<p>3. Expliquer la digestion chimique : amylase, pepsine, lipase, bile</p>
<p>4. Reconnaître les signes d'une gastro-entérite, d'un ulcère, d'une appendicite</p>
<p>5. Expliquer pourquoi on a mal au ventre selon l'endroit</p>
<p>6. Répondre à un cas clinique d'appendicite</p>

<h2>📖 INTRODUCTION</h2>
<p>On mange 3 fois par jour, toute la vie. Le tube digestif fait 8 mètres de long. Son travail : transformer un morceau de pain en glucose, en acides aminés, en vitamines, qui vont dans le sang pour nourrir toutes les cellules. Si la digestion s'arrête, on meurt de faim en quelques semaines. Si elle s'infecte, on se déshydrate en quelques heures.</p>
<p>Dans ce cours, on va suivre un morceau de pain, de la bouche jusqu'aux toilettes, en détail.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La digestion = 2 phénomènes :</b></p>
<p><b>- Mécanique :</b> Mâcher, brasser, pousser. On coupe en petits morceaux pour augmenter la surface.</p>
<p><b>- Chimique :</b> Les enzymes coupent les grosses molécules en petites molécules qui passent dans le sang. Glucides -&gt; Glucose, Protéines -&gt; Acides aminés, Lipides -&gt; Acides gras.</p>
<p>Il y a 2 types d'organes : le tube digestif lui-même (bouche, oesophage, estomac, intestin grêle, gros intestin) et les glandes annexes (glandes salivaires, foie, pancréas) qui fabriquent les jus.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LE VOYAGE D'UN MORCEAU DE PAIN</h2>
<p><b>2.1 La Bouche - La mastication :</b></p>
<p>Dents = coupent. Langue = mélange. Glandes salivaires = fabriquent la salive avec amylase, qui commence à couper l'amidon du pain en sucre. Le bol alimentaire se forme. Durée : 30 secondes.</p>
<p><b>2.2 Le Pharynx + Oesophage - Le transport :</b></p>
<p>Quand on avale, l'épiglotte ferme la trachée pour ne pas avaler de travers. L'oesophage pousse le bol vers l'estomac par des vagues : le péristaltisme. Durée : 8 secondes. Si ça remonte = reflux.</p>
<p><b>2.3 L'Estomac - La marmite acide :</b></p>
<p>Poche de 1 litre, avec un pH de 1,5 à 2, très acide. Il brasse et il sécrète : Acide chlorhydrique (tue les microbes, active les enzymes) + Pepsine (coupe les protéines). Le bol devient le chyme, une bouillie. Durée : 2 à 4 heures. La paroi est protégée par du mucus, sinon l'acide mangerait l'estomac = ulcère.</p>
<p><b>2.4 L'Intestin Grêle - L'absorption :</b></p>
<p>6 mètres de long, 3 parties : duodénum, jéjunum, iléon. C'est là que tout se passe : le pancréas envoie ses enzymes, le foie envoie la bile, et les villosités (petits doigts) absorbent les nutriments dans le sang. Surface = 200 m2, comme un terrain de tennis. Durée : 4 à 6 heures.</p>
<p><b>2.5 Le Gros Intestin - L'eau :</b></p>
<p>1,5 mètre. Il récupère l'eau du chyme, il forme les selles. Il contient 100 000 milliards de bactéries = microbiote, qui fabriquent des vitamines et nous protègent. Durée : 12 à 24 heures.</p>
<p><b>2.6 Le Foie - L'usine :</b></p>
<p>1,5 kg, le plus gros organe. Il fabrique la bile (pour digérer les graisses), il stocke le glucose (glycogène), il détoxifie l'alcool et les médicaments, il fabrique les protéines du sang. Sans foie, on meurt en 48h.</p>
<p><b>2.7 Le Pancréas - Double rôle :</b></p>
<p>Derrière l'estomac. Exocrine = fabrique les enzymes digestives (lipase, amylase, trypsine). Endocrine = fabrique l'insuline (fait baisser le sucre) et le glucagon (fait monter le sucre). Pancréatite = inflammation très douloureuse.</p>

<h2>3. PHYSIOPATHOLOGIE - LA DIGESTION CHIMIQUE, EN DÉTAIL</h2>
<p><b>3.1 Les Glucides :</b></p>
<p>Bouche : Amylase salivaire coupe l'amidon en maltose. Intestin : Maltase, Lactase, Saccharase coupent en Glucose. Glucose passe dans le sang. Si manque de lactase = intolérance au lactose = ballonnements, diarrhée après lait.</p>
<p><b>3.2 Les Protéines :</b></p>
<p>Estomac : Pepsine coupe en petits peptides. Intestin : Trypsine + Chymotrypsine coupent en Acides aminés. Acides aminés passent dans le sang pour fabriquer muscles, anticorps.</p>
<p><b>3.3 Les Lipides :</b></p>
<p>Foie : Bile émulsionne les graisses en petites gouttelettes, comme du savon. Pancréas : Lipase coupe en Acides gras. Acides gras passent dans la lymphe. Sans bile = selles grasses, pas de vitamine A, D, E, K.</p>
<h2>4. SIGNES CLINIQUES - OÙ ÇA FAIT MAL ?</h2>
<p><b>Douleur en haut à droite :</b> Vésicule biliaire, Foie. Douleur après gras + nausées = colique hépatique.</p>
<p><b>Douleur en haut au milieu :</b> Estomac, Pancréas. Brûlure après manger = reflux / ulcère. Douleur en ceinture, très forte = pancréatite.</p>
<p><b>Douleur en bas à droite :</b> Appendice. Douleur qui commence autour du nombril puis va en bas à droite + fièvre + vomissements = appendicite.</p>
<p><b>Douleur en bas à gauche :</b> Colon, Diverticulite.</p>
<p><b>Diarrhée :</b> Selles liquides plus de 3x/jour. Aiguë = infection, gastro. Chronique = maladie inflammatoire, intolérance.</p>
<p><b>Constipation :</b> Moins de 3 selles par semaine, selles dures. Causes : pas d'eau, pas de fibres, pas de mouvement, médicaments.</p>
<p><b>Vomissement avec sang :</b> Ulcère qui saigne = urgence. Selles noires = sang digéré = saignement en haut.</p>
<p><b>Ictère - Yeux jaunes :</b> Foie malade ou vésicule bouchée.</p>

<h2>5. EXAMENS</h2>
<p><b>Échographie abdominale :</b> Examen de base. On voit foie, vésicule, pancréas, appendice. Pas de radiation.</p>
<p><b>Scanner abdominal :</b> Plus précis pour appendicite, pancréatite, occlusion.</p>
<p><b>Gastroscopie :</b> Caméra dans l'estomac pour voir ulcère, gastrite, cancer.</p>
<p><b>Coloscopie :</b> Caméra dans le colon pour voir polypes, cancer, maladie de Crohn.</p>
<p><b>Prise de sang :</b> Lipase = pancréatite si x3 normale. Bilirubine = ictère. CRP = inflammation.</p>
<p><b>Coproculture :</b> Analyse des selles pour trouver la bactérie de la gastro.</p>

<h2>6. TRAITEMENT - SELON LA MALADIE</h2>
<p><b>Gastro-entérite :</b> Le plus important = SRO (Sels de Réhydratation Orale) + boire beaucoup. Pas d'antibiotique si virus. Se laver les mains.</p>
<p><b>Ulcère :</b> Anti-acide (Oméprazole) + Antibiotique si Helicobacter + arrêter AINS, tabac, alcool.</p>
<p><b>Appendicite :</b> Chirurgie = appendicectomie + Antibiotique. Ne jamais donner d'antidouleur qui masque avant diagnostic.</p>
<p><b>Constipation :</b> Eau 2L + fibres (légumes, fruits) + marcher + ne pas se retenir. Laxatif seulement si besoin.</p>
<p><b>Reflux :</b> Ne pas manger tard + surélever tête lit + Oméprazole + perdre du poids.</p>

<h2>7. COMPLICATIONS</h2>
<p>Appendicite non traitée = péritonite = infection de tout le ventre = mort.</p>
<p>Gastro non traitée chez bébé / âgé = déshydratation sévère = mort.</p>
<p>Ulcère non traité = hémorragie digestive = vomissement de sang = mort.</p>
<p>Hépatite non traitée = cirrhose = cancer du foie.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Youssef, 14 ans, vient aux urgences pour douleur du ventre depuis 12h. Au début autour du nombril, maintenant en bas à droite, très forte. Il a vomi 2 fois, il a 38,5° de fièvre, il ne veut pas manger, il marche plié en deux. À l'examen : douleur en fosse iliaque droite, défense (ventre dur quand on appuie).</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ? Pourquoi ?</p>
<p>Q2 : Quels examens tu demandes ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Appendicite aiguë.</b> Pourquoi ? Garçon 14 ans + douleur qui migre nombril vers fosse iliaque droite + fièvre + vomissements + anorexie + défense = tableau classique d'appendicite. C'est une urgence chirurgicale.</p>
<p><b>R2 : Prise de sang (NFS = globules blancs hauts, CRP haute) + Échographie abdominale (appendice gonflé) + Bandelette urinaire (pour éliminer infection urinaire) + Ne pas donner d'antidouleur fort avant avis chirurgien.</b></p>
<p><b>R3 : Hospitalisation + Chirurgien en urgence + Appendicectomie dans les 12h + Antibiotique + À jeun + Perfusion. Expliquer aux parents : si on attend, l'appendice peut éclater = péritonite.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Tube digestif = 8 mètres. Intestin grêle = absorption, Gros intestin = eau.</p>
<p>✅ Estomac pH 1,5-2, très acide, protégé par mucus.</p>
<p>✅ Foie = bile + détox. Pancréas = enzymes + insuline.</p>
<p>✅ Douleur bas à droite + fièvre = appendicite.</p>
<p>✅ Gastro = SRO d'abord, pas d'antibiotique si virus.</p>
<p>✅ Selles noires = saignement digestif haut.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> L'absorption se fait dans : A) Estomac B) Intestin grêle C) Gros intestin. Réponse : B</p>
<p><b>Q2 :</b> La bile est fabriquée par : A) Pancréas B) Foie C) Estomac. Réponse : B</p>
<p><b>Q3 :</b> L'insuline est fabriquée par : A) Foie B) Pancréas C) Rate. Réponse : B</p>
<p><b>Q4 :</b> Appendicite = douleur : A) En haut à gauche B) En bas à droite C) Partout. Réponse : B</p>
<p><b>Q5 :</b> Gastro-entérite, le plus important : A) Antibiotique B) SRO + boire C) Jeûne. Réponse : B</p>
</div>

{/* ============ COURS N°6 : LES REINS - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🫘 COURS N°6 : LES REINS</h1>
<p style={{ textAlign: "center" }}>Module : Néphrologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire l'anatomie des reins et des voies urinaires</p>
<p>2. Expliquer comment le rein fabrique l'urine, étape par étape : filtration, réabsorption, sécrétion</p>
<p>3. Expliquer comment le rein contrôle la tension, l'eau, et les déchets</p>
<p>4. Reconnaître les signes d'une infection urinaire, d'une colique néphrétique, d'une insuffisance rénale</p>
<p>5. Interpréter une créatinine et une bandelette urinaire</p>
<p>6. Répondre à un cas clinique de colique néphrétique</p>

<h2>📖 INTRODUCTION</h2>
<p>On a 2 reins, en forme de haricot, de 12 cm, en arrière du ventre. Ils filtrent 180 litres de sang par jour, pour fabriquer 1,5 litre d'urine. Ils enlèvent l'urée, la créatinine, l'excès de sel, l'excès d'eau. Ils contrôlent la tension. Ils fabriquent l'EPO pour les globules rouges et la vitamine D. Sans reins, on meurt en quelques jours, empoisonné par ses propres déchets. C'est pour ça que la dialyse existe.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>Le rein est un filtre.</b> Le sang arrive par l'artère rénale, il est filtré dans les néphrons, les déchets partent dans l'urine, le sang propre repart par la veine rénale. L'urine part par l'uretère vers la vessie, puis par l'urètre vers l'extérieur.</p>
<p>Il a 4 fonctions : filtrer les déchets, équilibrer l'eau et le sel, contrôler la tension, fabriquer des hormones (EPO, vitamine D).</p>

<h2>2. ANATOMIE DÉTAILLÉE</h2>
<p><b>2.1 Le Rein :</b></p>
<p>Enveloppe = capsule. À l'intérieur : Cortex (extérieur, avec les glomérules) + Médullaire (pyramides, avec les tubes) + Bassinet (collecte l'urine). 1 rein = 1 million de néphrons. 1 néphron = 1 glomérule + 1 tubule.</p>
<p><b>2.2 Le Néphron - L'unité de filtration :</b></p>
<p><b>- Glomérule :</b> Petite pelote de capillaires. C'est le filtre. Le sang passe, l'eau et les petits déchets passent, les grosses protéines et les globules rouges ne passent pas. Si protéines dans les urines = filtre cassé.</p>
<p><b>- Tubule :</b> Long tube qui récupère l'eau, le sel, le glucose, et qui rejette les déchets. 99% de l'eau filtrée est récupérée, sinon on urinerait 180 litres par jour.</p>
<p><b>2.3 Les Voies Urinaires :</b></p>
<p><b>- Uretère :</b> Tube de 25 cm, rein vers vessie. Colique néphrétique = calcul bloqué dedans.</p>
<p><b>- Vessie :</b> Poche de 500 ml, elle stocke l'urine.</p>
<p><b>- Urètre :</b> Femme = 4 cm, court = infections plus fréquentes. Homme = 20 cm, long, passe dans la prostate.</p>

<h2>3. PHYSIOPATHOLOGIE - COMMENT ON FABRIQUE L'URINE, EN DÉTAIL</h2>
<p><b>3.1 Filtration - Le Glomérule :</b></p>
<p>Le sang arrive avec une pression. Le glomérule filtre 125 ml par minute, soit 180 litres par jour. Il laisse passer : eau, glucose, sel, urée, créatinine. Il bloque : globules rouges, globules blancs, protéines. Filtrat = urine primitive.</p>
<p><b>3.2 Réabsorption - Le Tubule récupère :</b></p>
<p>Dans le tube contourné proximal, on récupère 100% du glucose, 65% du sel et de l'eau, toutes les vitamines. Dans l'anse de Henlé, on récupère l'eau et le sel pour concentrer l'urine. Dans le tube distal, on règle le sel et le calcium selon les hormones. Sans cette réabsorption, on se déshydraterait en 1 heure.</p>
<p><b>3.3 Sécrétion - Le Tubule rejette :</b></p>
<p>Le tubule rejette dans l'urine : les médicaments, les poisons, l'excès de potassium, l'excès d'acide. C'est pour ça que les médicaments passent dans les urines.</p>
<p><b>3.4 Le Contrôle de la Tension :</b></p>
<p>Si tension basse, le rein libère la Rénine. Rénine -&gt; Angiotensine II = vaisseaux se resserrent + Aldostérone = rein garde le sel et l'eau = tension remonte. C'est le système Rénine-Angiotensine-Aldostérone. Les médicaments IEC (Coversyl) et ARA2 (Irbesartan) bloquent ce système.</p>
<p><b>3.5 Le Contrôle de l'Eau :</b></p>
<p>Si on manque d'eau, le cerveau libère l'ADH. ADH = rein garde l'eau = urine concentrée, jaune foncé. Si on boit beaucoup, pas d'ADH = urine claire, abondante.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Infection urinaire - Cystite :</b> Brûlures quand on urine + envie d'uriner tout le temps + urine trouble, qui sent mauvais + douleur en bas du ventre. Femme +++, car urètre court. Fièvre + douleur dans le dos = pyélonéphrite = infection montée au rein = plus grave.</p>
<p><b>Colique néphrétique :</b> Douleur la plus forte, en coup de poignard, dans le dos, qui va vers l'aine, qui bouge, qui ne trouve pas de position. Le patient est agité, il marche, il ne reste pas couché. Souvent avec sang dans les urines + vomissements. Cause = calcul qui bloque l'uretère.</p>
<p><b>Insuffisance rénale :</b> Fatigue, gonflement des jambes et du visage, urine peu ou pas, nausées, démangeaisons, essoufflement. Créatinine haute.</p>
<p><b>Oedèmes :</b> Visage le matin = rein. Jambes le soir = coeur.</p>
<p><b>Sang dans les urines (Hématurie) :</b> Urine rouge / rosée. Causes : calcul, infection, cancer, glomérulonéphrite. Toujours explorer.</p>

<h2>5. EXAMENS</h2>
<p><b>Bandelette urinaire :</b> On trempe une bandelette dans l'urine. Elle montre : Leucocytes (infection), Nitrites (bactéries), Sang, Protéines, Glucose. Examen de 1 minute, très utile.</p>
<p><b>Créatinine :</b> Déchet du muscle, filtré par le rein. Normale : Femme 45-90, Homme 60-110. Si créatinine monte = rein qui filtre moins. C'est le meilleur marqueur du rein.</p>
<p><b>DFG - Débit de Filtration Glomérulaire :</b> Calculé à partir de la créatinine. Normal {'>'} 90. {'<'} 60 = insuffisance rénale chronique. {'<'} 15 = dialyse.</p>
<p><b>Échographie rénale :</b> On voit taille des reins, calculs, dilatation. Reins petits = insuffisance chronique.</p>
<p><b>Scanner :</b> Pour voir les calculs, la colique.</p>

<h2>6. TRAITEMENT - SELON LA MALADIE</h2>
<p><b>Infection urinaire simple :</b> Antibiotique (Fosfomycine 1 sachet) + boire 2L d'eau + ne pas se retenir. Si fièvre + dos = pyélonéphrite = hospitalisation + antibiotique IV.</p>
<p><b>Colique néphrétique :</b> Anti-inflammatoire (Kétoprofène IV) = le meilleur anti-douleur pour colique + Spasfon + boire beaucoup + tamiser les urines pour récupérer le calcul + analyse du calcul. Si calcul {'>'} 6mm ou fièvre = urgence urologique.</p>
<p><b>Insuffisance rénale chronique :</b> Régime sans sel, peu de protéines + traiter tension, diabète + IEC + éviter AINS (Ibuprofène détruit le rein) + dialyse si DFG {'<'} 15 + greffe si possible.</p>
<p><b>Insuffisance rénale aiguë :</b> Trouver la cause : déshydratation = perfuser, obstacle = enlever, médicament = arrêter.</p>

<h2>7. COMPLICATIONS</h2>
<p>Pyélonéphrite non traitée = sepsis = mort.</p>
<p>Colique non traitée + fièvre = pyélonéphrite obstructive = urgence vitale.</p>
<p>Insuffisance rénale non traitée = potassium trop haut = arrêt cardiaque + eau dans les poumons = mort.</p>
<p>HTA non traitée = détruit le rein. Rein détruit = HTA. C'est un cercle vicieux.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Monsieur Mehdi, 40 ans, se réveille à 3h du matin avec une douleur atroce dans le dos à droite, qui descend vers l'aine droite. Il ne trouve pas de position, il marche dans la chambre, il vomit. Il a déjà eu un calcul il y a 2 ans. À l'examen : douleur à la percussion du rein droit, pas de fièvre, bandelette : sang +++, leucocytes -.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ? Pourquoi ?</p>
<p>Q2 : Quels examens tu demandes ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Colique néphrétique droite.</b> Pourquoi ? Homme 40 ans + douleur en coup de poignard, dos vers aine, agité, vomissements + antécédent de calcul + sang dans les urines + pas de fièvre = calcul qui bloque l'uretère droit.</p>
<p><b>R2 : Scanner abdominal sans injection (voit le calcul) + Créatinine + Bandelette + Ionogramme + CRP.</b></p>
<p><b>R3 : Anti-inflammatoire Kétoprofène IV en premier (meilleur que paracétamol pour colique) + Spasfon + Perfusion + Boire + Tamiser urines. Si fièvre apparaît = urgence, il faut drainer le rein en urgence. Conseils : boire 2L/jour, moins de sel, moins de viande rouge.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ 2 reins, 1 million de néphrons par rein, filtrent 180L/jour pour 1,5L d'urine.</p>
<p>✅ Glomérule = filtre, Tubule = récupère 99% de l'eau.</p>
<p>✅ Créatinine haute = rein qui filtre mal. DFG {'<'} 60 = insuffisance rénale.</p>
<p>✅ Colique = douleur dos vers aine, agité, sang dans urines. Traitement = AINS.</p>
<p>✅ Cystite = brûlures + envie fréquente. Pyélonéphrite = fièvre + dos = plus grave.</p>
<p>✅ AINS (Ibuprofène) détruisent le rein. Jamais chez insuffisant rénal.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le rein filtre par jour : A) 1,5L B) 180L C) 5L. Réponse : B</p>
<p><b>Q2 :</b> L'unité de filtration est : A) Glomérule B) Vessie C) Uretère. Réponse : A</p>
<p><b>Q3 :</b> Créatinine haute = : A) Rein qui va bien B) Rein qui filtre mal C) Infection. Réponse : B</p>
<p><b>Q4 :</b> Colique néphrétique, meilleur anti-douleur : A) Paracétamol B) AINS C) Morphine seule. Réponse : B</p>
<p><b>Q5 :</b> Urètre court chez : A) Homme B) Femme C) Pareil. Réponse : B</p>
</div>

{/* ============ COURS N°7 : LE DIABÈTE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🍬 COURS N°7 : LE DIABÈTE</h1>
<p style={{ textAlign: "center" }}>Module : Endocrinologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est le glucose et pourquoi le corps en a besoin</p>
<p>2. Expliquer le rôle de l'insuline et du glucagon, en détail</p>
<p>3. Différencier diabète type 1 et type 2</p>
<p>4. Reconnaître les signes d'un diabète et d'une hypoglycémie</p>
<p>5. Interpréter une glycémie et une HbA1c</p>
<p>6. Répondre à un cas clinique de diabète</p>

<h2>📖 INTRODUCTION</h2>
<p>Le diabète touche 1 adulte sur 10 dans le monde, et 1 sur 5 en Tunisie. C'est la maladie chronique la plus fréquente. Elle ne fait pas mal au début, mais elle détruit en silence : les yeux, les reins, le coeur, les pieds. On peut vivre très bien avec un diabète bien suivi, et très mal avec un diabète négligé. Tout dépend de la compréhension.</p>
<p>Dans ce cours, on va comprendre pourquoi le sucre monte, et comment on le fait baisser.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>Le diabète = glycémie trop haute, en permanence.</b> Glycémie = taux de sucre (glucose) dans le sang. Normale à jeun : 0,70 à 1,10 g/l. Diabète si : glycémie à jeun {'>'}= 1,26 g/l deux fois, ou glycémie à n'importe quel moment {'>'}= 2 g/l + symptômes, ou HbA1c {'>'}= 6,5%.</p>
<p>Ce n'est pas le sucre qu'on mange qui est le problème, c'est que le sucre ne rentre plus dans les cellules. Il reste dans le sang, il abîme les vaisseaux.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LE PANCRÉAS</h2>
<p>Le pancréas est derrière l'estomac. Il a des îlots de Langerhans, avec 2 types de cellules :</p>
<p><b>- Cellules Bêta :</b> Fabriquent l'insuline. L'insuline est la clé qui ouvre la porte des cellules pour faire entrer le glucose. Sans insuline, le glucose reste dehors, dans le sang.</p>
<p><b>- Cellules Alpha :</b> Fabriquent le glucagon. Le glucagon est l'inverse : il fait sortir le glucose du foie quand on manque de sucre, pour ne pas tomber en hypoglycémie.</p>
<p>C'est un équilibre permanent : après manger, insuline monte, sucre baisse. Entre les repas, glucagon monte, sucre remonte.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Le trajet du glucose - Après un repas :</b></p>
<p>Étape 1 : On mange du pain. Étape 2 : L'intestin coupe l'amidon en glucose. Étape 3 : Le glucose passe dans le sang, glycémie monte à 1,40. Étape 4 : Le pancréas détecte la montée, il libère de l'insuline. Étape 5 : L'insuline ouvre les cellules du muscle, du foie, de la graisse, le glucose entre, il est stocké en glycogène ou brûlé. Étape 6 : Glycémie redescend à 0,90. C'est normal.</p>
<p><b>3.2 Diabète Type 1 - Le pancréas ne fabrique plus d'insuline :</b></p>
<p>Maladie auto-immune : le corps détruit ses propres cellules Bêta. Il n'y a plus d'insuline du tout. Le glucose ne peut plus entrer. Il reste dans le sang, il monte à 3, 4, 5 g/l. Il passe dans les urines, il attire l'eau = on urine beaucoup, on a soif, on maigrit. Touche l'enfant et l'adolescent. Traitement = insuline à vie, obligatoire, sinon coma.</p>
<p><b>3.3 Diabète Type 2 - L'insuline ne marche plus :</b></p>
<p>90% des diabètes. Le pancréas fabrique de l'insuline, mais les cellules ne l'écoutent plus = insulinorésistance. Causes : surpoids, pas de sport, hérédité, âge. Au début, le pancréas fabrique plus d'insuline pour compenser, puis il s'épuise. Touche l'adulte après 40 ans, mais de plus en plus les jeunes. Traitement = régime + sport + Metformine + parfois insuline.</p>
<p><b>3.4 Pourquoi le sucre trop haut abîme tout :</b></p>
<p>Le glucose en excès se colle sur les protéines des vaisseaux = glycation. Les petits vaisseaux se bouchent : yeux (rétinopathie = cécité), reins (néphropathie = dialyse), nerfs (neuropathie = pieds insensibles). Les gros vaisseaux se bouchent aussi : coeur (infarctus), cerveau (AVC), jambes (amputation).</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Les 3 P du diabète - À connaître par coeur :</b> Polyurie (on urine beaucoup), Polydipsie (on a toujours soif), Polyphagie (on a toujours faim) + Amaigrissement. Si tu vois ça, pense diabète.</p>
<p><b>Hypoglycémie - Sucre trop bas {'<'} 0,70 :</b> Sueurs froides, tremblements, faim, confusion, agressivité, puis coma. C'est une urgence. Causes : trop d'insuline, pas mangé, trop de sport. Le cerveau manque de sucre.</p>
<p><b>Hyperglycémie - Sucre trop haut {'>'} 2,50 :</b> Soif intense, urine beaucoup, fatigue, vision floue, bouche sèche. Si + vomissements + haleine qui sent l'acétone + ventre douloureux = acidocétose = urgence vitale.</p>
<p><b>Complications chroniques :</b> Yeux qui voient flou (rétinopathie), pieds qui ne sentent plus (neuropathie), plaie du pied qui ne guérit pas (pied diabétique), urine avec protéines (néphropathie).</p>

<h2>5. EXAMENS</h2>
<p><b>Glycémie à jeun :</b> Normale 0,70-1,10. Diabète si {'>'}= 1,26 deux fois.</p>
<p><b>HbA1c - Hémoglobine glyquée :</b> L'examen le plus important pour le suivi. Elle montre la moyenne du sucre des 3 derniers mois. Normale {'<'} 5,7%. Diabète si {'>'}= 6,5%. Objectif chez diabétique : {'<'} 7%. C'est comme la mémoire du sucre.</p>
<p><b>Bandelette urinaire :</b> Glucose dans les urines = glycémie {'>'} 1,80. Corps cétoniques = acidocétose.</p>
<p><b>Bilan annuel du diabétique :</b> HbA1c tous les 3 mois + Fond d'oeil (yeux) + Créatinine + Urines (protéines) + Bilan lipides + Examen des pieds + ECG.</p>

<h2>6. TRAITEMENT - SELON LE TYPE</h2>
<p><b>Diabète Type 1 :</b> Insuline à vie, obligatoire. Schéma : Insuline lente le soir + Insuline rapide avant chaque repas + contrôle glycémie 4x/jour + ne jamais arrêter l'insuline même si on ne mange pas.</p>
<p><b>Diabète Type 2 :</b> Étape 1 : Régime + Sport 30 min/jour + Perdre du poids. Étape 2 : Metformine (Glucophage). Étape 3 : Autres antidiabétiques + parfois insuline. Étape 4 : Suivi des complications.</p>
<p><b>Règles d'or pour tous :</b> Ne jamais arrêter le traitement + manger équilibré + marcher tous les jours + surveiller les pieds tous les jours + arrêter tabac + contrôler tension et cholestérol.</p>
<p><b>Hypoglycémie - Traitement :</b> Si conscient = Règle des 15 : 15g de sucre rapide (3 morceaux, 1 verre de jus), attendre 15 min, recontrôler. Si inconscient = jamais donner à boire = position latérale + injection de Glucagon + secours.</p>

<h2>7. COMPLICATIONS</h2>
<p>Acidocétose non traitée = coma = mort.</p>
<p>Hypoglycémie sévère non traitée = coma = mort.</p>
<p>Diabète mal équilibré 10 ans = cécité + dialyse + amputation + infarctus + AVC.</p>
<p>Pied diabétique : petite plaie = infection = gangrène = amputation. C'est pour ça qu'on examine les pieds à chaque consultation.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Madame Leila, 52 ans, obèse, vient pour fatigue, soif intense, elle urine 10 fois par nuit, elle a perdu 5 kg en 2 mois sans régime. Elle a une mycose génitale qui ne guérit pas. Sa mère est diabétique. Glycémie à jeun : 1,80 g/l. HbA1c : 8,2%.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ? Pourquoi ?</p>
<p>Q2 : Quels examens tu demandes ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Diabète Type 2.</b> Pourquoi ? Femme 52 ans + obèse + antécédent familial + 3P (polyurie, polydipsie, amaigrissement) + mycose récidivante (le sucre nourrit les champignons) + glycémie 1,80 {'>'}= 1,26 + HbA1c 8,2% {'>'}= 6,5% = diabète type 2, car âge + obésité + pas de cétose.</p>
<p><b>R2 : 2ème glycémie à jeun pour confirmer + HbA1c déjà faite + Bilan : Créatinine, Urines, Lipides, Fond d'oeil, ECG, Examen des pieds.</b></p>
<p><b>R3 : Régime + Marche 30 min/jour + Perdre du poids + Metformine + Éducation : apprendre à surveiller glycémie, pieds, signes d'hypo/hyper + Revoir dans 3 mois avec HbA1c. Objectif HbA1c {'<'} 7%.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Glycémie normale à jeun 0,70-1,10. Diabète si {'>'}= 1,26 deux fois.</p>
<p>✅ Insuline = fait baisser le sucre. Glucagon = fait monter le sucre.</p>
<p>✅ Type 1 = pas d'insuline, enfant, insuline à vie. Type 2 = insuline ne marche plus, adulte, 90% des cas.</p>
<p>✅ HbA1c = moyenne des 3 mois. Objectif {'<'} 7%.</p>
<p>✅ 3P : Polyurie, Polydipsie, Polyphagie + amaigrissement.</p>
<p>✅ Hypoglycémie {'<'} 0,70 = 15g sucre rapide. Si inconscient = jamais boire.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Glycémie normale à jeun : A) 0,70-1,10 B) 2-3 C) 0,10. Réponse : A</p>
<p><b>Q2 :</b> Diabète type 1 = : A) Trop de sucre mangé B) Pas d'insuline, auto-immune C) Trop de sport. Réponse : B</p>
<p><b>Q3 :</b> HbA1c montre la moyenne de : A) 1 jour B) 3 mois C) 1 an. Réponse : B</p>
<p><b>Q4 :</b> Hypoglycémie = sucre : A) {'>'} 2 B) {'<'} 0,70 C) 1,10. Réponse : B</p>
<p><b>Q5 :</b> Type 2, 1er traitement : A) Insuline direct B) Régime + sport + Metformine C) Rien. Réponse : B</p>
</div>

{/* ============ COURS N°8 : LA TENSION - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>💓 COURS N°8 : LA TENSION</h1>
<p style={{ textAlign: "center" }}>Module : Cardiologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la tension artérielle, systole et diastole</p>
<p>2. Expliquer comment le corps contrôle la tension</p>
<p>3. Différencier hypertension et hypotension</p>
<p>4. Savoir prendre une tension correctement, sans erreur</p>
<p>5. Reconnaître les signes d'une poussée de tension et d'une hypotension</p>
<p>6. Répondre à un cas clinique d'hypertension</p>

<h2>📖 INTRODUCTION</h2>
<p>La tension, c'est la pression du sang sur les parois des artères. Si elle est trop haute, elle use les artères en silence, puis un jour : AVC, infarctus, insuffisance rénale. Si elle est trop basse, le cerveau manque de sang, on tombe. 1 adulte sur 3 a de l'hypertension, et la moitié ne le sait pas, car ça ne fait pas mal. C'est le tueur silencieux.</p>
<p>Dans ce cours, on va comprendre pourquoi la tension monte, et comment la faire baisser pour la vie.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>Tension artérielle = pression du sang dans les artères.</b> Elle s'exprime en 2 chiffres : 120/80.</p>
<p><b>- Systolique (le 1er, 120) :</b> Pression quand le coeur se contracte et pousse le sang. C'est le maximum.</p>
<p><b>- Diastolique (le 2ème, 80) :</b> Pression quand le coeur se relâche. C'est le minimum.</p>
<p>Normale : 120/80. Hypertension si {'>'}= 140/90 à 2 consultations. Hypotension si {'<'} 90/60 + symptômes (vertiges, malaise).</p>
<p>La tension dépend de 3 choses : le débit du coeur (combien il pompe), la résistance des vaisseaux (serrés ou ouverts), et le volume de sang (beaucoup d'eau et de sel = plus de pression).</p>

<h2>2. ANATOMIE DÉTAILLÉE - LE CIRCUIT</h2>
<p><b>Le Coeur :</b> La pompe. Plus il pompe fort, plus la tension monte.</p>
<p><b>Les Artères :</b> Les tuyaux. Jeunes = souples, elles s'ouvrent. Âgées + cholestérol = rigides, elles ne s'ouvrent plus = tension monte. C'est l'athérosclérose.</p>
<p><b>Les Reins :</b> Le chef du sel et de l'eau. S'ils gardent trop de sel et d'eau, le volume de sang augmente, la tension monte. S'ils libèrent la rénine, les vaisseaux se resserrent, la tension monte.</p>
<p><b>Le Cerveau :</b> Il contrôle la tension par le système nerveux. Stress = adrénaline = coeur plus vite + vaisseaux resserrés = tension monte.</p>

<h2>3. PHYSIOPATHOLOGIE - COMMENT LE CORPS CONTRÔLE LA TENSION, EN DÉTAIL</h2>
<p><b>3.1 Le Système Rénine-Angiotensine-Aldostérone :</b></p>
<p>Si tension baisse, le rein libère la Rénine. Rénine transforme l'Angiotensinogène en Angiotensine I, puis en Angiotensine II. Angiotensine II = vaisseaux se resserrent très fort + Aldostérone libérée = rein garde sel et eau. Résultat : tension remonte. C'est le système le plus important. Les médicaments IEC (Coversyl) et ARA2 (Irbesartan) bloquent ce système.</p>
<p><b>3.2 Le Système Nerveux :</b></p>
<p>Si tension monte trop vite, des capteurs dans le cou (barorécepteurs) envoient un signal au cerveau : ralentir le coeur, ouvrir les vaisseaux. Si tension chute, inverse : accélérer le coeur, resserrer les vaisseaux. C'est un réflexe en secondes.</p>
<p><b>3.3 Pourquoi l'Hypertension arrive :</b></p>
<p>90% = essentielle, pas de cause unique : sel + surpoids + pas de sport + stress + hérédité + âge + tabac. 10% = secondaire : rein malade, thyroïde, pilule, médicaments. Avec le temps, les artères deviennent rigides, le coeur grossit pour pousser plus fort, puis il s'épuise.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Hypertension - Le tueur silencieux :</b> Souvent aucun signe pendant des années. Quand elle est très haute : maux de tête le matin, vertiges, bourdonnements d'oreilles, saignement de nez, vision floue. Poussée hypertensive = tension {'>'} 180/110 + symptômes = urgence.</p>
<p><b>Hypotension :</b> Vertiges quand on se lève, malaise, vision noire, fatigue, mains froides. Causes : déshydratation, médicaments, hémorragie, grossesse.</p>
<p><b>Comment prendre une tension correctement - Très important :</b> 1) Repos 5 min, assis, dos appuyé. 2) Bras sur table, à hauteur du coeur. 3) Ne pas parler, ne pas croiser les jambes. 4) Brassard adapté, pas sur vêtement épais. 5) Mesurer 2 fois, aux 2 bras la 1ère fois. 6) Ne pas prendre après café, tabac, sport, 30 min avant.</p>

<h2>5. EXAMENS</h2>
<p><b>Tensiomètre :</b> Électronique au bras, plus fiable qu'au poignet. La moyenne de 3 mesures = la vraie tension.</p>
<p><b>MAPA - Holter tensionnel :</b> Appareil qui mesure la tension toutes les 30 min pendant 24h. C'est l'examen de référence pour confirmer l'hypertension, car la tension monte chez le médecin (effet blouse blanche).</p>
<p><b>Bilan de l'hypertendu :</b> Créatinine (reins), Glycémie (diabète), Lipides (cholestérol), ECG (coeur gros ?), Fond d'oeil (vaisseaux abîmés ?), Urines (protéines ?).</p>

<h2>6. TRAITEMENT - POUR LA VIE</h2>
<p><b>Hypertension - Règles de vie (aussi importantes que les médicaments) :</b> Moins de sel (moins de 5g/jour, pas de sel ajouté, pas de charcuterie), marcher 30 min/jour, perdre du poids, arrêter tabac, moins d'alcool, moins de stress.</p>
<p><b>Médicaments - Ne jamais arrêter d'un coup :</b> IEC (Coversyl) + Diurétique (Hydrochlorothiazide) + Inhibiteur calcique (Amlodipine) + Bêtabloquant (Bisoprolol) + ARA2 (Irbesartan). Le médecin choisit selon le patient. On commence souvent par 1, puis 2, puis 3. Il faut prendre tous les jours, même si tension normale, car c'est le médicament qui la rend normale.</p>
<p><b>Hypotension :</b> Boire beaucoup, se lever lentement, bas de contention, parfois médicaments. Si choc = perfusion + urgence.</p>
<p><b>Poussée hypertensive :</b> Repos + recontrôler + si symptômes (douleur poitrine, trouble neuro) = urgences. Ne jamais faire baisser trop vite, sauf en réanimation.</p>

<h2>7. COMPLICATIONS</h2>
<p>HTA non traitée 10 ans = AVC, infarctus, insuffisance cardiaque, insuffisance rénale (dialyse), cécité, démence.</p>
<p>HTA chez femme enceinte = pré-éclampsie = danger pour mère et bébé.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Monsieur Ali, 55 ans, obèse, fumeur, vient pour maux de tête le matin depuis 2 mois, bourdonnements d'oreilles. Il mange très salé, il ne fait pas de sport. Son père est mort d'AVC à 60 ans. Tension au cabinet : 165/105, 2ème mesure 160/100. Pouls 85. Pas d'autre symptôme.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ? Pourquoi ?</p>
<p>Q2 : Quels examens tu demandes ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Hypertension artérielle grade 2.</b> Pourquoi ? Homme 55 ans + facteurs de risque (obésité, tabac, sel, hérédité) + maux de tête matin + bourdonnements + tension 165/105 et 160/100 à 2 mesures = HTA, car {'>'}= 140/90 deux fois.</p>
<p><b>R2 : MAPA pour confirmer + Bilan : Créatinine, Glycémie, HbA1c, Lipides, ECG, Fond d'oeil, Urines + Mesure aux 2 bras + Poids, IMC.</b></p>
<p><b>R3 : Règles de vie : moins de sel, marche 30 min/jour, arrêter tabac, perdre du poids + Médicament : IEC ou Inhibiteur calcique + Recontrôle dans 1 mois. Objectif tension {'<'} 140/90. Expliquer : traitement à vie, ne pas arrêter quand tension normale.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Tension normale 120/80. HTA si {'>'}= 140/90 deux fois.</p>
<p>✅ Systolique = coeur se contracte. Diastolique = coeur se relâche.</p>
<p>✅ HTA = tueur silencieux, souvent aucun signe.</p>
<p>✅ Sel + surpoids + tabac + pas de sport = HTA.</p>
<p>✅ Traitement = règles de vie + médicaments à vie, ne jamais arrêter.</p>
<p>✅ MAPA = examen de référence, 24h.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Tension normale : A) 160/100 B) 120/80 C) 90/60. Réponse : B</p>
<p><b>Q2 :</b> HTA si : A) {'>'}= 140/90 deux fois B) 120/80 une fois C) 100/70. Réponse : A</p>
<p><b>Q3 :</b> Systolique = : A) Coeur se relâche B) Coeur se contracte C) Repos. Réponse : B</p>
<p><b>Q4 :</b> Le sel fait : A) Baisser tension B) Monter tension C) Rien. Réponse : B</p>
<p><b>Q5 :</b> Traitement HTA : A) 1 semaine B) À vie C) Quand on y pense. Réponse : B</p>
</div>

{/* ============ COURS N°9 : LES INFECTIONS - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🦠 COURS N°9 : LES INFECTIONS</h1>
<p style={{ textAlign: "center" }}>Module : Infectiologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Différencier virus, bactérie, parasite, champignon</p>
<p>2. Expliquer comment le corps se défend : fièvre, globules blancs, anticorps</p>
<p>3. Expliquer pourquoi on donne un antibiotique pour bactérie et pas pour virus</p>
<p>4. Reconnaître les signes d'une infection grave : sepsis</p>
<p>5. Expliquer la résistance aux antibiotiques</p>
<p>6. Répondre à un cas clinique de pneumonie infectieuse</p>

<h2>📖 INTRODUCTION</h2>
<p>On vit entouré de microbes : 1 000 milliards de bactéries sur notre peau et dans notre intestin. La plupart sont gentilles, elles nous protègent. Quelques-unes sont méchantes, elles nous rendent malades. La fièvre, c'est le corps qui se bat. L'antibiotique, c'est une aide, mais si on l'utilise mal, les bactéries deviennent résistantes et on n'a plus d'arme.</p>
<p>Dans ce cours, on va comprendre qui nous attaque, et comment on se défend.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>Infection = un microbe entre dans le corps, se multiplie, et provoque des signes.</b> Il ne faut pas confondre : Colonisation = microbe présent mais pas de signe, pas de traitement. Infection = microbe + signes = traitement. Contamination = microbe sur un objet, pas dans le corps.</p>
<p>Les 4 types de microbes :</p>
<p><b>- Virus :</b> Très petit, il vit dans la cellule. Ex : grippe, VIH, COVID, rougeole. Pas d'antibiotique.</p>
<p><b>- Bactérie :</b> Plus grosse, elle vit seule. Ex : streptocoque (angine), E.coli (infection urinaire), pneumocoque (pneumonie). Antibiotique.</p>
<p><b>- Parasite :</b> Ex : paludisme (Plasmodium), amibe. Antiparasitaire.</p>
<p><b>- Champignon :</b> Ex : Candida (mycose), Aspergillus. Antifongique.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LES DÉFENSES</h2>
<p><b>2.1 Les Barrières :</b> Peau (imperméable), Mucus du nez (attrape), Acide de l'estomac (tue), Larmes (lysozyme).</p>
<p><b>2.2 L'Immunité Innée - La première ligne :</b></p>
<p>Neutrophiles = mangent les bactéries. Macrophages = mangent et alertent. Fièvre = le corps monte la température pour tuer les microbes qui n'aiment pas le chaud et pour accélérer les défenses.</p>
<p><b>2.3 L'Immunité Adaptative - La mémoire :</b></p>
<p>Lymphocytes B = fabriquent les anticorps, spécifiques pour chaque microbe. Lymphocytes T = tuent les cellules infectées. Après une infection, on garde des cellules mémoire : si le même microbe revient, on se défend plus vite. C'est le principe du vaccin.</p>

<h2>3. PHYSIOPATHOLOGIE - COMMENT UNE INFECTION SE DÉVELOPPE, EN DÉTAIL</h2>
<p><b>3.1 Les Étapes :</b></p>
<p>Étape 1 : Contamination = microbe arrive. Étape 2 : Colonisation = il s'installe. Étape 3 : Invasion = il passe la barrière. Étape 4 : Multiplication = il se multiplie. Étape 5 : Réponse du corps = fièvre, globules blancs, inflammation. Étape 6 : Guérison ou aggravation.</p>
<p><b>3.2 La Fièvre - Pourquoi on a chaud :</b></p>
<p>Les microbes libèrent des pyrogènes. Les pyrogènes vont dans le cerveau, dans l'hypothalamus, le thermostat monte de 37° à 39°. Le corps frissonne pour produire de la chaleur. La fièvre n'est pas la maladie, c'est la défense. On ne traite la fièvre que si elle est mal supportée ou {'>'} 40°.</p>
<p><b>3.3 Le Sepsis - Quand l'infection devient générale :</b></p>
<p>Le microbe passe dans le sang = bactériémie. Le corps réagit trop fort = inflammation partout = vaisseaux se dilatent, tension chute, organes manquent de sang = choc septique. Signes : fièvre + pouls rapide + respiration rapide + confusion + tension basse + marbrures. C'est une urgence vitale.</p>
<p><b>3.4 La Résistance aux Antibiotiques :</b></p>
<p>Si on donne un antibiotique pour un virus, il ne sert à rien, mais il tue les bonnes bactéries et il sélectionne les résistantes. Si on arrête l'antibiotique trop tôt, les plus fortes survivent et deviennent résistantes. Résultat : plus aucun antibiotique ne marche. C'est pour ça qu'on ne donne un antibiotique que si on est sûr que c'est une bactérie, et qu'on finit le traitement.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Signes généraux d'infection :</b> Fièvre + frissons + fatigue + courbatures + maux de tête + perte d'appétit + sueurs la nuit.</p>
<p><b>Signes locaux :</b> Rougeur + Chaleur + Gonflement + Douleur = les 4 signes de l'inflammation. Ex : angine = gorge rouge + douleur quand on avale. Infection urinaire = brûlures. Pneumonie = toux + crépitants.</p>
<p><b>Signes de gravité - Sepsis :</b> Fièvre {'>'} 38,5° ou {'<'} 36° + Pouls {'>'} 100 + Respiration {'>'} 22 + Confusion + Tension basse + Marbrures + Urine peu. Si 2 de ces signes + infection = sepsis = urgences.</p>
<p><b>Virus ou Bactérie ? :</b> Virus = début progressif, écoulement clair, toux sèche, pas de pus, globules blancs normaux. Bactérie = début brutal, pus jaune/vert, fièvre haute, globules blancs hauts, CRP haute.</p>

<h2>5. EXAMENS</h2>
<p><b>NFS :</b> Globules blancs hauts = infection bactérienne. Lymphocytes hauts = virus. Neutrophiles hauts = bactérie.</p>
<p><b>CRP :</b> Protéine de l'inflammation. Normale {'<'} 5. Virus = 10-40. Bactérie = 80-200. C'est l'examen qui aide à décider antibiotique ou pas.</p>
<p><b>ECBU - Examen des urines :</b> Pour infection urinaire, on trouve la bactérie et on teste quel antibiotique la tue.</p>
<p><b>ECBC - Examen des crachats :</b> Pour pneumonie.</p>
<p><b>Hémoculture :</b> Prise de sang dans une bouteille pour trouver la bactérie dans le sang, en cas de sepsis.</p>
<p><b>Test rapide :</b> Angine = test strepto en 5 min. Paludisme = TDR en 15 min. Grippe / COVID = test nasal.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Virus :</b> Repos + eau + paracétamol + temps. Pas d'antibiotique. Le corps guérit seul en 5-7 jours. Antiviral seulement pour certains virus (VIH, herpès).</p>
<p><b>Bactérie :</b> Antibiotique adapté + finir le traitement jusqu'au bout + ne pas partager. Ex : Angine bactérienne = Amoxicilline 6 jours. Infection urinaire = Fosfomycine. Pneumonie = Amoxicilline.</p>
<p><b>Parasite :</b> Paludisme = Artemether-Lumefantrine (Coartem) 3 jours. Amibe = Métronidazole.</p>
<p><b>Champignon :</b> Mycose = Fluconazole ou crème antifongique.</p>
<p><b>Prévention :</b> Se laver les mains + Vaccins + Eau propre + Moustiquaire pour paludisme + Ne pas prendre d'antibiotique sans ordonnance.</p>

<h2>7. COMPLICATIONS</h2>
<p>Infection non traitée = abcès = sepsis = choc septique = mort.</p>
<p>Antibiotique mal utilisé = résistance = plus aucun traitement ne marche.</p>
<p>Paludisme non traité = anémie + coma = mort, surtout chez l'enfant.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Enfant Yasmine, 6 ans, vient pour fièvre 39,5° depuis 2 jours, toux, mal de gorge, ganglions dans le cou, amygdales rouges avec des points blancs. Elle mange peu. Test strepto : positif. CRP : 90. NFS : globules blancs 14 000, neutrophiles hauts.</p>
<p><b>Questions :</b></p>
<p>Q1 : Virus ou bactérie ? Pourquoi ?</p>
<p>Q2 : Quel est le diagnostic ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Bactérie.</b> Pourquoi ? Fièvre haute + points blancs (pus) + ganglions + CRP 90 haute + neutrophiles hauts + test strepto positif = bactérie, pas virus.</p>
<p><b>R2 : Angine bactérienne à streptocoque.</b></p>
<p><b>R3 : Amoxicilline 6 jours, à finir jusqu'au bout + Paracétamol pour fièvre + Boire beaucoup + Repos + Recontrôle si fièvre persiste après 48h. Expliquer aux parents : pas d'antibiotique pour un simple rhume, mais ici c'est bactérien, il faut le traiter pour éviter rhumatisme articulaire aigu.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Virus = pas d'antibiotique. Bactérie = antibiotique.</p>
<p>✅ Fièvre = défense, pas maladie.</p>
<p>✅ CRP {'<'} 5 normal, 80-200 = bactérie.</p>
<p>✅ Sepsis = fièvre + pouls rapide + respiration rapide + confusion = urgence.</p>
<p>✅ Finir l'antibiotique jusqu'au bout, sinon résistance.</p>
<p>✅ Se laver les mains = 1ère prévention.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Grippe = : A) Bactérie B) Virus C) Parasite. Réponse : B</p>
<p><b>Q2 :</b> Antibiotique pour : A) Virus B) Bactérie C) Les deux. Réponse : B</p>
<p><b>Q3 :</b> CRP 120 = : A) Virus B) Bactérie C) Normal. Réponse : B</p>
<p><b>Q4 :</b> Sepsis = : A) Petite infection B) Infection générale grave C) Allergie. Réponse : B</p>
<p><b>Q5 :</b> Résistance = : A) Bactérie qui ne répond plus B) Fièvre C) Allergie. Réponse : A</p>
</div>

{/* ============ COURS N°10 : LES MÉDICAMENTS - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>💊 COURS N°10 : LES MÉDICAMENTS</h1>
<p style={{ textAlign: "center" }}>Module : Pharmacologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est un médicament et comment il voyage dans le corps</p>
<p>2. Expliquer les 4 étapes : absorption, distribution, métabolisme, élimination</p>
<p>3. Différencier les 5 grandes familles : antibiotiques, antalgiques, anti-inflammatoires, antihypertenseurs, antidiabétiques</p>
<p>4. Expliquer ce qu'est un effet secondaire et une interaction</p>
<p>5. Savoir lire une ordonnance</p>
<p>6. Répondre à un cas clinique d'intoxication au paracétamol</p>

<h2>📖 INTRODUCTION</h2>
<p>Un médicament, c'est un poison qui soigne à petite dose et qui tue à grande dose. Le paracétamol soigne la fièvre à 1g, mais il détruit le foie à 10g. La différence entre un médicament et un poison, c'est la dose. C'est pour ça qu'il faut comprendre comment il voyage, comment il agit, et comment il sort.</p>
<p>Dans ce cours, on va suivre un comprimé de paracétamol, de la bouche jusqu'aux toilettes.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>Un médicament = une substance qui modifie le fonctionnement du corps pour soigner.</b> Il a un nom chimique (DCI : paracétamol) et un nom commercial (Doliprane, Efferalgan). Il a une dose, une voie (orale, IV, IM), une durée, des indications (quand on le donne), des contre-indications (quand on ne le donne pas), des effets secondaires, et des interactions.</p>
<p><b>Pharmacocinétique = ce que le corps fait au médicament.</b> Pharmacodynamie = ce que le médicament fait au corps.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LE VOYAGE DU MÉDICAMENT</h2>
<p><b>2.1 Absorption - Le médicament entre :</b></p>
<p>Voie orale = dans l'estomac puis l'intestin, puis le sang. Elle est lente (30-60 min), mais facile. Voie IV = directement dans le sang, immédiate. Voie IM = dans le muscle, 15-30 min. Voie sublinguale = sous la langue, rapide, pour l'urgence (Trinitrine).</p>
<p><b>2.2 Distribution - Le médicament voyage :</b></p>
<p>Dans le sang, il se fixe sur l'albumine (protéine). Seule la partie libre agit. Il va dans les organes : foie, rein, cerveau. Certains ne passent pas dans le cerveau (barrière hémato-encéphalique).</p>
<p><b>2.3 Métabolisme - Le foie transforme :</b></p>
<p>Le foie transforme le médicament en métabolite, souvent inactif, pour le rendre éliminable. C'est le cytochrome P450. Si le foie est malade, le médicament s'accumule = surdosage.</p>
<p><b>2.4 Élimination - Le médicament sort :</b></p>
<p>90% par les reins, dans les urines. 10% par le foie, dans les selles. Si les reins sont malades, le médicament s'accumule = il faut baisser la dose. C'est la demi-vie : temps pour éliminer la moitié. Paracétamol demi-vie = 2h. Amoxicilline = 1h.</p>

<h2>3. PHYSIOPATHOLOGIE - LES 5 GRANDES FAMILLES, EN DÉTAIL</h2>
<p><b>3.1 Antalgiques - Contre la douleur :</b></p>
<p>Palier 1 : Paracétamol (Doliprane) + AINS (Ibuprofène). Palier 2 : Codéine + Tramadol. Palier 3 : Morphine. Paracétamol = bloque la douleur et la fièvre dans le cerveau, pas d'effet anti-inflammatoire. Dose max 4g/jour, 3g si foie malade.</p>
<p><b>3.2 Anti-inflammatoires - Contre l'inflammation :</b></p>
<p>AINS = Ibuprofène, Diclofénac. Ils bloquent la COX, qui fabrique les prostaglandines (qui font mal et qui font gonfler). Effets : douleur -, fièvre -, inflammation -. Mais effets secondaires : ulcère, rein, saignement. Jamais à jeun, jamais si rein malade, jamais si grossesse.</p>
<p><b>3.3 Antibiotiques - Contre les bactéries :</b></p>
<p>Ils tuent les bactéries ou les empêchent de se multiplier. Amoxicilline = détruit la paroi. Ils ne marchent pas sur les virus. Il faut finir le traitement.</p>
<p><b>3.4 Antihypertenseurs - Contre la tension :</b></p>
<p>IEC (Coversyl) = bloque l'angiotensine. Diurétiques = enlèvent l'eau. Inhibiteurs calciques (Amlodipine) = ouvrent les vaisseaux. Bêtabloquants (Bisoprolol) = ralentissent le coeur.</p>
<p><b>3.5 Antidiabétiques - Contre le diabète :</b></p>
<p>Metformine = fait baisser la production de sucre par le foie. Insuline = fait entrer le sucre dans les cellules. Sulfamides = forcent le pancréas à fabriquer plus d'insuline.</p>
<h2>4. SIGNES CLINIQUES - EFFETS SECONDAIRES ET ALLERGIE</h2>
<p><b>Effet secondaire :</b> Tout effet non voulu. Ex : Amoxicilline = diarrhée. Metformine = nausées. Amlodipine = oedème des pieds. Il faut toujours demander au patient : as-tu eu un effet bizarre depuis le nouveau médicament ?</p>
<p><b>Allergie :</b> Urticaire (boutons qui grattent) + gonflement des lèvres + difficulté à respirer + tension qui chute = anaphylaxie = urgence. Allergie à la pénicilline = ne jamais redonner de pénicilline, on met un bracelet.</p>
<p><b>Interaction :</b> 2 médicaments qui se gênent. Ex : Ibuprofène + Sintrom = saignement. Alcool + Paracétamol = foie détruit. Pamplemousse + Statine = surdosage. Toujours dire au médecin tous les médicaments qu'on prend.</p>
<p><b>Surdosage :</b> Paracétamol {'>'} 10g = foie détruit en 24-48h, sans douleur au début. C'est traître. Fer chez l'enfant = mortel.</p>

<h2>5. EXAMENS</h2>
<p><b>Dosage du médicament :</b> On mesure le taux dans le sang. Ex : Digoxine, Anti-épileptiques. Si trop haut = toxicité, si trop bas = inefficace.</p>
<p><b>Bilan hépatique :</b> Transaminases (ASAT, ALAT) montent si le foie est abîmé par un médicament.</p>
<p><b>Bilan rénal :</b> Créatinine monte si le rein est abîmé.</p>
<p><b>INR :</b> Pour le Sintrom. Cible 2-3. Si INR {'>'} 5 = risque de saignement. Si INR {'<'} 2 = risque de caillot.</p>

<h2>6. TRAITEMENT - LES RÈGLES D'OR</h2>
<p><b>Les 5 Bons :</b> Bon médicament, Bonne dose, Bonne voie, Bon moment, Bon patient. Si un des 5 est faux, ne pas donner.</p>
<p><b>Paracétamol :</b> 1g toutes les 6h, max 4g/jour, 3g si foie malade ou alcoolique. Ne jamais dépasser.</p>
<p><b>Ibuprofène :</b> Après manger, avec un verre d'eau, max 1200 mg/jour en automédication. Jamais si rein malade, ulcère, grossesse 3ème trimestre.</p>
<p><b>Antibiotique :</b> À heure fixe, finir le traitement, ne pas donner à un autre.</p>
<p><b>Intoxication :</b> Appeler centre antipoison + aller aux urgences + apporter la boîte + ne pas faire vomir sauf si médecin le dit. Antidote du paracétamol = N-acétylcystéine, à donner dans les 8h.</p>

<h2>7. COMPLICATIONS</h2>
<p>Paracétamol en surdosage = insuffisance hépatique = greffe ou mort.</p>
<p>AINS + déshydratation = insuffisance rénale aiguë.</p>
<p>Antibiotique mal pris = résistance.</p>
<p>Arrêt brutal de bêtabloquant = infarctus.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Mademoiselle Ines, 19 ans, vient aux urgences car elle a pris 12 comprimés de Paracétamol 1g il y a 2h, après une dispute. Elle dit qu'elle ne voulait pas mourir, elle voulait juste dormir. Elle n'a aucun symptôme, elle se sent bien. Elle n'a pas d'antécédent.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quelle est la dose prise ? Est-ce dangereux ? Pourquoi ?</p>
<p>Q2 : Quels examens tu demandes ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : 12g de paracétamol. Oui, très dangereux.</b> Pourquoi ? Dose toxique = {'>'} 10g ou {'>'} 150 mg/kg. 12g = foie saturé, il fabrique un métabolite toxique (NAPQI) qui détruit le foie. Le piège : pas de symptômes pendant 24h, puis vomissements, puis insuffisance hépatique à 48-72h.</p>
<p><b>R2 : Dosage du paracétamol dans le sang + Bilan hépatique + Bilan rénal + Glycémie + Psychiatrie (évaluation du risque suicidaire, ne jamais laisser repartir seule).</b></p>
<p><b>R3 : Urgences + N-acétylcystéine (antidote) le plus vite, dans les 8h = il sauve le foie + Perfusion + Surveillance + Entretien psychiatrique + Hospitalisation. Ne jamais dire : tu n'as rien, rentre chez toi.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Médicament = poison qui soigne à petite dose.</p>
<p>✅ 4 étapes : Absorption, Distribution, Métabolisme (foie), Élimination (rein).</p>
<p>✅ Paracétamol max 4g/jour, 3g si foie malade.</p>
<p>✅ AINS = ulcère + rein + saignement. Jamais à jeun.</p>
<p>✅ Antibiotique = finir le traitement, jamais pour virus.</p>
<p>✅ 5 Bons : Bon médicament, dose, voie, moment, patient.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Le foie fait : A) Absorption B) Métabolisme C) Distribution. Réponse : B</p>
<p><b>Q2 :</b> Le rein fait : A) Élimination B) Métabolisme C) Absorption. Réponse : A</p>
<p><b>Q3 :</b> Paracétamol max / jour : A) 10g B) 4g C) 1g. Réponse : B</p>
<p><b>Q4 :</b> AINS = : A) Paracétamol B) Ibuprofène C) Amoxicilline. Réponse : B</p>
<p><b>Q5 :</b> Antidote paracétamol : A) N-acétylcystéine B) Vitamine C C) Charbon seul. Réponse : A</p>
</div>

{/* ============ COURS N°11 : LA GROSSESSE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🤰 COURS N°11 : LA GROSSESSE</h1>
<p style={{ textAlign: "center" }}>Module : Gynécologie-Obstétrique | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer la fécondation et les 3 trimestres de la grossesse</p>
<p>2. Expliquer les modifications du corps de la femme enceinte</p>
<p>3. Reconnaître les signes de grossesse et calculer le terme</p>
<p>4. Lister les examens de suivi d'une grossesse normale</p>
<p>5. Reconnaître les signes d'urgence : saignement, pré-éclampsie, rupture</p>
<p>6. Répondre à un cas clinique de pré-éclampsie</p>

<h2>📖 INTRODUCTION</h2>
<p>La grossesse dure 40 semaines, 9 mois, 280 jours. C'est un état normal, pas une maladie, mais il faut le surveiller, car 15% des grossesses ont une complication. Le but du suivi : une maman en bonne santé et un bébé en bonne santé. Deux vies à protéger.</p>
<p>Dans ce cours, on va suivre une grossesse, mois par mois, de la fécondation à l'accouchement.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>Grossesse = développement d'un embryon puis d'un foetus dans l'utérus.</b> Elle commence à la fécondation : un spermatozoïde rencontre un ovule dans la trompe, ils fusionnent, ils forment un oeuf. L'oeuf descend et s'implante dans l'utérus à J7 : c'est la nidation. Il devient embryon (0 à 8 semaines), puis foetus (9 semaines à naissance).</p>
<p>On calcule en semaines d'aménorrhée (SA) : à partir du 1er jour des dernières règles. Terme = 40 SA. Accouchement prématuré si {'<'} 37 SA. Post-terme si {'>'} 42 SA.</p>

<h2>2. ANATOMIE DÉTAILLÉE</h2>
<p><b>2.1 L'Utérus :</b> Muscle de 70g, il passe à 1 100g à terme. Il s'agrandit pour le bébé. Après l'accouchement, il se rétracte.</p>
<p><b>2.2 Le Placenta :</b> Organe de 500g, il se forme au début de la grossesse. Il est l'échangeur : il apporte O2 et nutriments au bébé, il enlève CO2 et déchets. Il fabrique les hormones de la grossesse (hCG, progestérone). Sans placenta, pas de bébé.</p>
<p><b>2.3 Le Liquide Amniotique :</b> 800 ml à terme. Il protège le bébé des chocs, il le garde à température, il lui permet de bouger et d'avaler. Si trop peu = souffrance. Si trop = malformation.</p>
<p><b>2.4 Le Cordon Ombilical :</b> 50 cm, 2 artères + 1 veine. La veine apporte le bon sang, les artères ramènent les déchets.</p>

<h2>3. PHYSIOPATHOLOGIE - LES 3 TRIMESTRES, EN DÉTAIL</h2>
<p><b>3.1 1er Trimestre - 0 à 14 SA - La formation :</b></p>
<p>Tous les organes se forment. C'est la période la plus fragile. Signes : retard de règles, nausées, vomissements, seins douloureux, fatigue, envie d'uriner. Risques : fausse couche (10-15%), grossesse extra-utérine. Il faut : acide folique, pas d'alcool, pas de tabac, pas de médicaments sans avis.</p>
<p><b>3.2 2ème Trimestre - 15 à 28 SA - Le bien-être :</b></p>
<p>Les nausées passent. Le ventre s'arrondit. On sent le bébé bouger à 20 SA. On fait l'échographie morphologique à 22 SA pour vérifier tous les organes. Risques : diabète gestationnel, anémie.</p>
<p><b>3.3 3ème Trimestre - 29 à 40 SA - La préparation :</b></p>
<p>Le bébé grossit, il prend 200g par semaine. La maman a mal au dos, essoufflement, oedèmes, brûlures d'estomac, envie d'uriner. Le col se prépare. Risques : pré-éclampsie, retard de croissance, accouchement prématuré.</p>
<p><b>3.4 Les Modifications du corps :</b></p>
<p>Coeur bat plus vite (+15), volume de sang +40%, reins filtrent plus, respiration plus rapide, utérus pousse les autres organes, ligaments se relâchent. C'est normal, mais il faut surveiller.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Signes de grossesse :</b> Retard de règles + nausées + seins tendus + fatigue + envie d'uriner + test urinaire positif + échographie avec sac gestationnel. Test sanguin hCG = le plus fiable.</p>
<p><b>Signes d'urgence - Aller aux urgences immédiatement :</b> Saignement vaginal + douleurs fortes = fausse couche ou grossesse extra-utérine. Maux de tête + vision floue + oedèmes + tension haute = pré-éclampsie. Perte de liquide = rupture de la poche des eaux. Bébé ne bouge plus = souffrance foetale. Fièvre + brûlures urinaires = infection.</p>
<p><b>Pré-éclampsie - À connaître par coeur :</b> Après 20 SA, Tension {'>'}= 140/90 + Protéines dans les urines + Oedèmes + Maux de tête + Vision floue. C'est une urgence, ça peut devenir éclampsie (convulsions) = mort mère et bébé.</p>

<h2>5. EXAMENS</h2>
<p><b>Échographies :</b> 3 obligatoires. 12 SA = datation + trisomie. 22 SA = morphologique, tous les organes. 32 SA = croissance + position + placenta.</p>
<p><b>Bilan sanguin :</b> Groupe sanguin + Rhésus (si Rhésus - , injection anti-D) + Glycémie (diabète gestationnel) + Sérologies (toxoplasmose, rubéole, syphilis, VIH, hépatite B) + NFS (anémie).</p>
<p><b>Tension + Urines :</b> À chaque consultation, tension + protéines dans les urines pour dépister la pré-éclampsie.</p>
<p><b>Monitoring :</b> Enregistrement du coeur du bébé. Normal 110-160 battements/min.</p>

<h2>6. TRAITEMENT - SUIVI D'UNE GROSSESSE NORMALE</h2>
<p><b>Alimentation :</b> Acide folique 3 mois avant et 1er trimestre (évite spina bifida) + Fer si anémie + Pas d'alcool + Pas de tabac + Pas de viande crue si toxoplasmose négative + Laver légumes.</p>
<p><b>Consultations :</b> 1 par mois + 3 échographies + préparation à l'accouchement.</p>
<p><b>Pré-éclampsie :</b> Hospitalisation + Repos + Traitement tension + Sulfate de magnésium si convulsions + Déclenchement si grave. Le seul vrai traitement = accouchement.</p>
<p><b>Diabète gestationnel :</b> Régime + contrôle glycémie + parfois insuline. Il disparaît souvent après accouchement, mais il faut surveiller.</p>

<h2>7. COMPLICATIONS</h2>
<p>Grossesse extra-utérine non traitée = rupture de trompe = hémorragie = mort.</p>
<p>Pré-éclampsie non traitée = éclampsie = convulsions = mort mère et bébé.</p>
<p>Diabète gestationnel non traité = gros bébé = accouchement difficile + détresse respiratoire.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Madame Mariem, 30 ans, enceinte de 34 SA, vient pour maux de tête depuis 2 jours, vision floue, oedèmes des jambes et du visage. Tension : 160/105, 2ème mesure 155/100. Bandelette urinaire : protéines +++. Elle n'a pas eu de suivi régulier.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ? Pourquoi ?</p>
<p>Q2 : Quels examens tu demandes ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Pré-éclampsie sévère.</b> Pourquoi ? 34 SA + tension {'>'}= 140/90 deux fois + protéines +++ + oedèmes + maux de tête + vision floue = pré-éclampsie sévère. C'est une urgence vitale.</p>
<p><b>R2 : Hospitalisation immédiate + Tension + Bandelette + Bilan : NFS, Plaquettes, Créatinine, Bilan hépatique, Protéinurie 24h + Échographie + Monitoring du bébé.</b></p>
<p><b>R3 : Hospitalisation en maternité niveau 3 + Repos + Antihypertenseur + Sulfate de magnésium pour prévenir convulsions + Corticoïdes pour maturer poumons du bébé + Déclenchement si 34 SA et sévère, car le seul traitement définitif = accouchement. Ne jamais laisser repartir chez elle.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Grossesse = 40 SA, 280 jours. Prématuré si {'<'} 37 SA.</p>
<p>✅ Placenta = échangeur, 500g. Liquide amniotique = 800 ml.</p>
<p>✅ Acide folique = évite spina bifida.</p>
<p>✅ Pré-éclampsie = tension {'>'}= 140/90 + protéines + oedèmes après 20 SA = urgence.</p>
<p>✅ Saignement + douleurs = urgence, penser grossesse extra-utérine.</p>
<p>✅ Tension + urines à chaque consultation.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Grossesse normale dure : A) 30 SA B) 40 SA C) 50 SA. Réponse : B</p>
<p><b>Q2 :</b> Le placenta sert à : A) Rien B) Échanger O2 et nutriments C) Faire bouger bébé. Réponse : B</p>
<p><b>Q3 :</b> Pré-éclampsie = : A) Tension basse B) Tension haute + protéines C) Diabète. Réponse : B</p>
<p><b>Q4 :</b> Acide folique évite : A) Diabète B) Spina bifida C) Pré-éclampsie. Réponse : B</p>
<p><b>Q5 :</b> Bébé ne bouge plus = : A) Normal B) Urgence, souffrance foetale C) Il dort. Réponse : B</p>
</div>

{/* ============ COURS N°12 : L'ENFANT - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>👶 COURS N°12 : L'ENFANT</h1>
<p style={{ textAlign: "center" }}>Module : Pédiatrie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer la croissance et le développement d'un enfant, de 0 à 5 ans</p>
<p>2. Expliquer les différences entre un enfant et un adulte : ce n'est pas un petit adulte</p>
<p>3. Reconnaître les signes d'une déshydratation chez le bébé</p>
<p>4. Savoir prendre les constantes d'un enfant selon l'âge</p>
<p>5. Reconnaître les urgences pédiatriques : fièvre, convulsions, gastro</p>
<p>6. Répondre à un cas clinique de gastro-entérite chez le nourrisson</p>

<h2>📖 INTRODUCTION</h2>
<p>Un enfant, ce n'est pas un petit adulte. Son coeur bat plus vite, il respire plus vite, il se déshydrate 3 fois plus vite, ses doses de médicaments sont au poids. Une fièvre à 39° chez un adulte, c'est banal. Chez un bébé de 1 mois, c'est une urgence. Une diarrhée chez un adulte, c'est ennuyeux. Chez un bébé, ça peut tuer en 12 heures.</p>
<p>Dans ce cours, on va apprendre à ne jamais sous-estimer un enfant malade.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>Pédiatrie = médecine de l'enfant, de la naissance à 18 ans.</b> On divise en : Nouveau-né (0-28 jours), Nourrisson (1 mois - 2 ans), Petit enfant (2-5 ans), Grand enfant (5-12 ans), Adolescent (12-18 ans). Chaque âge a ses maladies, ses doses, ses constantes.</p>
<p>Le principe : plus l'enfant est petit, plus il est fragile. Un nouveau-né a 75% d'eau dans son corps, un adulte 60%. Il perd de l'eau plus vite.</p>

<h2>2. ANATOMIE DÉTAILLÉE - L'ENFANT VS L'ADULTE</h2>
<p><b>2.1 La Tête :</b> Grosse, 1/4 du corps à la naissance, contre 1/7 chez l'adulte. Fontanelle ouverte jusqu'à 18 mois. Si fontanelle bombée + fièvre = méningite. Si fontanelle creusée = déshydratation.</p>
<p><b>2.2 La Respiration :</b> Le bébé respire par le nez, pas par la bouche. Si nez bouché, il ne peut pas téter. Les bronches sont petites, elles se bouchent vite = bronchiolite.</p>
<p><b>2.3 Le Coeur :</b> Pouls nouveau-né 120-140, nourrisson 100-120, 5 ans 80-100, adulte 60-100. Plus l'enfant est petit, plus le coeur bat vite.</p>
<p><b>2.4 Les Reins :</b> Immatures, ils ne concentrent pas bien l'urine, ils perdent plus d'eau. C'est pour ça que la déshydratation est si rapide.</p>
<p><b>2.5 Le Foie :</b> Immature, il métabolise mal les médicaments. Les doses sont au poids, en mg/kg.</p>

<h2>3. PHYSIOPATHOLOGIE - CROISSANCE ET DÉVELOPPEMENT, EN DÉTAIL</h2>
<p><b>3.1 La Croissance :</b></p>
<p>Naissance : 3,2 kg, 50 cm. 1 an : 9 kg (x3), 75 cm. 2 ans : 12 kg. 5 ans : 18 kg. La courbe de croissance est le meilleur outil : si l'enfant casse sa courbe, il y a un problème. Poids + Taille + Périmètre crânien à chaque consultation.</p>
<p><b>3.2 Le Développement psychomoteur :</b></p>
<p>2 mois : sourit. 3 mois : tient sa tête. 6 mois : s'assoit. 9 mois : se met debout. 12 mois : marche. 18 mois : dit 10 mots. 2 ans : phrases de 2 mots. 3 ans : propre. Si retard important = consulter.</p>
<p><b>3.3 La Déshydratation - Le danger N°1 :</b></p>
<p>Le bébé perd de l'eau par diarrhée + vomissements + fièvre. Il a peu de réserves. Signes : fontanelle creusée, yeux cernés, bouche sèche, pas de larmes, pli cutané (la peau reste pliée), urine peu, somnolent. Déshydratation 5% = léger, 10% = modérée, 15% = grave, choc. C'est la 1ère cause de mort de l'enfant dans le monde.</p>
<p><b>3.4 La Fièvre chez l'enfant :</b></p>
<p>Fièvre = T° {'>'}= 38°. Chez le bébé {'<'} 3 mois, toute fièvre {'>'}= 38° = urgence, hospitalisation. Chez l'enfant plus grand, on regarde comment il est : s'il joue, c'est rassurant. S'il est somnolent, pâle, marbré, c'est grave. Convulsion fébrile = convulsion à cause de la fièvre, entre 6 mois et 5 ans, impressionnante mais souvent bénigne.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Déshydratation :</b> Fontanelle creusée + yeux cernés + bouche sèche + pas de larmes + pli cutané + urine peu + somnolent. C'est le signe N°1 à chercher chez un bébé qui a diarrhée.</p>
<p><b>Bronchiolite :</b> Bébé {'<'} 2 ans, toux + respiration rapide + sifflement + tirage (côtes qui se creusent) + nez bouché. Virus VRS. C'est la 1ère cause d'hospitalisation du nourrisson en hiver.</p>
<p><b>Méningite :</b> Fièvre + fontanelle bombée + pleurs aigus + refus de téter + purpura (taches violettes qui ne s'effacent pas quand on appuie) = urgence vitale.</p>
<p><b>Signes de gravité chez l'enfant - À retenir :</b> Somnolent + pâle + marbré + respiration rapide + pouls rapide + pas d'urine + convulsion = urgence.</p>

<h2>5. EXAMENS</h2>
<p><b>Poids + Taille + Périmètre crânien :</b> À chaque consultation, sur la courbe de croissance.</p>
<p><b>Température :</b> Rectale chez le bébé, la plus fiable. Fièvre si {'>'}= 38°.</p>
<p><b>Saturation + Fréquence respiratoire :</b> Bébé normal : FR 30-40, Saturation {'>'}= 95%.</p>
<p><b>Bandelette urinaire :</b> Pour chercher infection urinaire, souvent sans signe chez le bébé, juste fièvre.</p>
<p><b>Prise de sang :</b> NFS, CRP, Ionogramme (sel, potassium) si déshydratation.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Gastro-entérite du nourrisson :</b> Le plus important = SRO (Sels de Réhydratation Orale), petites gorgées souvent. Continuer l'allaitement. Pas d'antibiotique si virus. Hospitalisation si déshydratation, vomissements incoercibles, somnolent, {'<'} 6 mois.</p>
<p><b>Fièvre :</b> Paracétamol 15 mg/kg toutes les 6h + déshabiller + donner à boire + ne pas mettre d'eau froide. Jamais d'aspirine chez l'enfant. Si bébé {'<'} 3 mois + fièvre = hospitalisation.</p>
<p><b>Bronchiolite :</b> Lavage de nez au sérum physiologique + position demi-assise + boire souvent + surveillance. Pas d'antibiotique, pas de sirop pour la toux. Kiné respiratoire.</p>
<p><b>Doses au poids :</b> Toujours calculer en mg/kg. Ex : Paracétamol 15 mg/kg. Enfant 10 kg = 150 mg. Ne jamais donner une dose d'adulte.</p>

<h2>7. COMPLICATIONS</h2>
<p>Gastro non traitée = déshydratation = choc = mort en 12h.</p>
<p>Méningite non traitée = surdité, retard, mort.</p>
<p>Fièvre chez nouveau-né non traitée = sepsis = mort.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Bébé Adam, 8 mois, 8 kg, vient pour diarrhée depuis 2 jours (6 selles liquides/jour) + vomissements 3 fois + fièvre 38,5°. Maman dit qu'il boit moins, il n'a pas uriné depuis 6h, il pleure sans larmes. À l'examen : fontanelle creusée, yeux cernés, bouche sèche, pli cutané, somnolent.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ? Pourquoi ?</p>
<p>Q2 : Quels examens tu demandes ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Gastro-entérite avec déshydratation modérée à sévère.</b> Pourquoi ? Bébé 8 mois + diarrhée + vomissements + fièvre + fontanelle creusée + pas de larmes + pas d'urine + pli cutané + somnolent = déshydratation. C'est une urgence pédiatrique.</p>
<p><b>R2 : Hospitalisation immédiate + Poids + Ionogramme + Glycémie + Bandelette urinaire + Selles (coproculture).</b></p>
<p><b>R3 : Hospitalisation + Perfusion de réhydratation (SRO si boit, sinon IV) + Surveillance poids, urine, fontanelle + Paracétamol 15 mg/kg = 120 mg pour fièvre + Continuer allaitement + Expliquer à la maman les signes d'alerte. Ne jamais laisser repartir un bébé déshydraté.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Enfant = pas un petit adulte. Doses au poids, mg/kg.</p>
<p>✅ Pouls nouveau-né 120-140, plus petit = plus vite.</p>
<p>✅ Fontanelle creusée = déshydratation. Fontanelle bombée + fièvre = méningite.</p>
<p>✅ Fièvre {'<'} 3 mois = urgence, hospitalisation.</p>
<p>✅ Gastro du bébé = SRO d'abord, petites gorgées souvent.</p>
<p>✅ Paracétamol enfant = 15 mg/kg.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Paracétamol enfant = : A) 1g B) 15 mg/kg C) 500 mg. Réponse : B</p>
<p><b>Q2 :</b> Fontanelle creusée = : A) Méningite B) Déshydratation C) Normal. Réponse : B</p>
<p><b>Q3 :</b> Fièvre bébé 1 mois = : A) Banal B) Urgence C) Attendre. Réponse : B</p>
<p><b>Q4 :</b> Gastro bébé, le plus important : A) Antibiotique B) SRO C) Jeûne. Réponse : B</p>
<p><b>Q5 :</b> Pouls nouveau-né : A) 60 B) 120-140 C) 80. Réponse : B</p>
</div>

{/* ============ COURS N°13 : LE CANCER - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🎗️ COURS N°13 : LE CANCER</h1>
<p style={{ textAlign: "center" }}>Module : Oncologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est un cancer, une tumeur bénigne vs maligne</p>
<p>2. Expliquer comment une cellule normale devient cancéreuse, étape par étape</p>
<p>3. Lister les facteurs de risque et les moyens de prévention</p>
<p>4. Reconnaître les signes d'alerte d'un cancer</p>
<p>5. Expliquer les 3 traitements : chirurgie, chimiothérapie, radiothérapie</p>
<p>6. Répondre à un cas clinique de cancer du sein</p>

<h2>📖 INTRODUCTION</h2>
<p>Le cancer est la 2ème cause de mort dans le monde. 1 personne sur 3 aura un cancer dans sa vie. Mais 40% des cancers peuvent être évités, et beaucoup peuvent être guéris si on les détecte tôt. Un cancer détecté tôt, c'est 90% de guérison. Un cancer détecté tard, c'est 20%.</p>
<p>Dans ce cours, on va comprendre pourquoi une cellule devient folle, et comment on la combat.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>Le cancer = une cellule qui se multiplie sans contrôle, qui ne meurt plus, et qui envahit les autres organes.</b> Normalement, une cellule naît, elle travaille, elle meurt (apoptose), elle est remplacée. Dans le cancer, elle ne meurt plus, elle se divise sans arrêt, elle forme une masse : la tumeur.</p>
<p><b>Tumeur bénigne :</b> Elle grossit lentement, elle ne va pas ailleurs, elle ne tue pas, sauf si elle comprime un organe. Ex : fibrome de l'utérus, lipome.</p>
<p><b>Tumeur maligne = Cancer :</b> Elle grossit vite, elle envahit, elle envoie des métastases (des cellules qui voyagent par le sang ou la lymphe vers d'autres organes). Ex : cancer du sein avec métastases dans les os.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LA CELLULE</h2>
<p><b>Le Noyau :</b> Contient l'ADN, le livre de recettes de la cellule. L'ADN dit : quand te diviser, quand mourir.</p>
<p><b>Les Oncogènes :</b> Des gènes qui accélèrent la division. Comme l'accélérateur d'une voiture.</p>
<p><b>Les Anti-oncogènes :</b> Des gènes qui freinent la division. Comme le frein. Le plus connu : p53, le gardien du génome.</p>
<p>Si l'accélérateur reste bloqué et le frein est cassé, la voiture ne s'arrête plus = cancer.</p>

<h2>3. PHYSIOPATHOLOGIE - COMMENT ON DEVIENT CANCÉREUX, EN DÉTAIL</h2>
<p><b>3.1 Les Étapes :</b></p>
<p>Étape 1 : Initiation = un facteur (tabac, soleil, virus) abîme l'ADN. Étape 2 : Promotion = la cellule abîmée se divise. Étape 3 : Progression = elle accumule d'autres mutations, elle devient de plus en plus agressive. Étape 4 : Invasion = elle traverse la membrane et envahit les tissus voisins. Étape 5 : Métastases = elle voyage dans le sang / lymphe vers foie, poumons, os, cerveau.</p>
<p>Ce processus prend 10 à 20 ans. C'est pour ça que le dépistage est si important : on a le temps de le trouver avant qu'il ne voyage.</p>
<p><b>3.2 Les Facteurs de risque :</b></p>
<p>Tabac = 30% des cancers (poumon, gorge, vessie). Alcool = foie, sein, colon. Soleil = mélanome. Virus = HPV = col de l'utérus, Hépatite B = foie. Alimentation + surpoids = colon, sein. Hérédité = 10% seulement.</p>
<p><b>3.3 Pourquoi le cancer fatigue et fait maigrir :</b></p>
<p>La tumeur consomme beaucoup d'énergie, elle vole les nutriments. Le corps fabrique des substances qui coupent l'appétit. C'est la cachexie : amaigrissement + fatigue + perte de muscle.</p>
<h2>4. SIGNES CLINIQUES - LES SIGNES D'ALERTE</h2>
<p><b>Règle des 7 signes - Si tu as un de ces signes depuis plus de 2 semaines, consulte :</b> 1) Boule qui grossit. 2) Plaie qui ne guérit pas. 3) Saignement anormal (sang dans selles, urines, crachats). 4) Perte de poids sans raison. 5) Fatigue extrême. 6) Changement d'un grain de beauté. 7) Toux qui ne passe pas + enrouement.</p>
<p><b>Signes selon l'organe :</b> Sein = boule dure, non douloureuse, qui ne bouge pas + écoulement + peau d'orange. Colon = sang dans selles + changement transit + amaigrissement. Poumon = toux + sang + amaigrissement + tabac. Prostate = difficulté à uriner + sang.</p>
<p><b>ABCDE du grain de beauté :</b> Asymétrie, Bords irréguliers, Couleur non homogène, Diamètre {'>'} 6mm, Évolution (change). Si 2 critères = dermatologue.</p>

<h2>5. EXAMENS</h2>
<p><b>Dépistage :</b> Mammographie (sein, femme 50-74 ans, tous les 2 ans), Frottis (col, femme 25-65 ans), Test sang dans selles (colon, 50-74 ans), PSA (prostate, à discuter).</p>
<p><b>Imagerie :</b> Échographie, Scanner, IRM, pour voir la tumeur et les métastases.</p>
<p><b>Biopsie :</b> L'examen qui confirme le cancer. On prend un morceau de la tumeur et on l'analyse au microscope. Sans biopsie, pas de diagnostic de cancer.</p>
<p><b>Marqueurs tumoraux :</b> PSA (prostate), CA 125 (ovaire), CEA (colon). Ils aident au suivi, mais ils ne font pas le diagnostic seuls.</p>

<h2>6. TRAITEMENT - LES 3 ARMES</h2>
<p><b>Chirurgie :</b> On enlève la tumeur + une marge de sécurité. C'est le meilleur traitement si le cancer est localisé, sans métastases.</p>
<p><b>Chimiothérapie :</b> Médicaments qui tuent les cellules qui se divisent vite, par le sang, dans tout le corps. Effets secondaires : chute de cheveux, nausées, fatigue, globules blancs bas, car elle tue aussi les bonnes cellules qui se divisent vite.</p>
<p><b>Radiothérapie :</b> Rayons qui brûlent la tumeur, localement. 5 jours par semaine, 5 semaines. Effets : brûlure de la peau, fatigue.</p>
<p><b>Autres :</b> Hormonothérapie (sein, prostate), Immunothérapie (le corps attaque le cancer), Thérapie ciblée (attaque une mutation précise).</p>
<p><b>Soins palliatifs :</b> Ce n'est pas abandonner, c'est soulager la douleur, l'essoufflement, l'anxiété, pour une meilleure qualité de vie.</p>

<h2>7. COMPLICATIONS</h2>
<p>Cancer non traité = métastases = mort.</p>
<p>Chimiothérapie = infection si globules blancs trop bas = fièvre + neutropénie = urgence.</p>
<p>Tabac + cancer = moins de guérison, plus de récidive.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Madame Nadia, 48 ans, vient car elle a senti une boule dans le sein droit depuis 1 mois, dure, non douloureuse, qui ne bouge pas. Elle a aussi un écoulement du mamelon. Elle n'a jamais fait de mammographie. Sa mère a eu un cancer du sein à 55 ans.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic le plus probable ? Pourquoi ?</p>
<p>Q2 : Quels examens tu demandes ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Cancer du sein droit probable.</b> Pourquoi ? Femme 48 ans + antécédent familial + boule dure, non douloureuse, fixe + écoulement = signes classiques. C'est un cancer jusqu'à preuve du contraire, il faut explorer vite.</p>
<p><b>R2 : Mammographie + Échographie mammaire + Biopsie (pour confirmer) + Bilan d'extension (Scanner, bilan sanguin) + Examen de l'autre sein.</b></p>
<p><b>R3 : Orientation urgente en sénologie + Biopsie + Selon résultat : Chirurgie + Chimiothérapie / Radiothérapie / Hormonothérapie + Soutien psychologique + Apprendre l'auto-palpation. Expliquer : détecté tôt, 90% de guérison.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Cancer = cellule qui se multiplie sans contrôle + ne meurt plus + métastases.</p>
<p>✅ Bénigne = ne va pas ailleurs. Maligne = envahit + métastases.</p>
<p>✅ 40% des cancers évitables : tabac, alcool, soleil, vaccin HPV.</p>
<p>✅ Biopsie = seul examen qui confirme le cancer.</p>
<p>✅ 3 armes : Chirurgie + Chimiothérapie + Radiothérapie.</p>
<p>✅ Boule + perte de poids + saignement = consulter vite.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Tumeur bénigne = : A) Métastases B) Ne va pas ailleurs C) Tue vite. Réponse : B</p>
<p><b>Q2 :</b> L'examen qui confirme le cancer : A) Scanner B) Biopsie C) Prise de sang. Réponse : B</p>
<p><b>Q3 :</b> 1er facteur de risque de cancer : A) Tabac B) Sucre C) Stress. Réponse : A</p>
<p><b>Q4 :</b> Métastase = : A) Tumeur qui voyage B) Tumeur qui disparaît C) Tumeur bénigne. Réponse : A</p>
<p><b>Q5 :</b> Dépistage sein = : A) Mammographie B) Scanner C) Rien. Réponse : A</p>
</div>

{/* ============ COURS N°14 : LA PEAU - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🧴 COURS N°14 : LA PEAU</h1>
<p style={{ textAlign: "center" }}>Module : Dermatologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire les 3 couches de la peau et leurs rôles</p>
<p>2. Expliquer les 4 fonctions de la peau : protection, régulation, sensibilité, vitamine D</p>
<p>3. Différencier les lésions : macule, papule, vésicule, pustule, ulcère</p>
<p>4. Reconnaître les signes d'un eczéma, d'une mycose, d'une gale, d'un mélanome</p>
<p>5. Expliquer les règles de soins d'une plaie et d'une brûlure</p>
<p>6. Répondre à un cas clinique de gale</p>

<h2>📖 INTRODUCTION</h2>
<p>La peau est le plus grand organe du corps : 2 m2, 4 kg. Elle nous protège des microbes, elle nous garde à 37°, elle nous permet de sentir, elle fabrique la vitamine D. Quand elle est malade, on le voit, car elle est dehors. Une tache, un bouton, une plaie qui ne guérit pas, c'est la peau qui parle.</p>
<p>Dans ce cours, on va apprendre à lire la peau.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La peau = une barrière vivante.</b> Elle a 3 couches : Épiderme (dehors), Derme (milieu), Hypoderme (graisse). Elle a des annexes : poils, ongles, glandes sudoripares (sueur), glandes sébacées (sébum). Elle se renouvelle tous les 28 jours : les cellules naissent en bas, elles montent, elles meurent et tombent.</p>

<h2>2. ANATOMIE DÉTAILLÉE</h2>
<p><b>2.1 L'Épiderme - La barrière :</b></p>
<p>0,1 mm, 5 couches de kératinocytes. Les mélanocytes fabriquent la mélanine, qui donne la couleur et protège du soleil. Plus on est au soleil, plus on fabrique de mélanine = bronzage. Si un mélanocyte devient cancéreux = mélanome.</p>
<p><b>2.2 Le Derme - La force :</b></p>
<p>1-2 mm, avec collagène (résistance) + élastine (élasticité) + vaisseaux + nerfs + follicules pileux + glandes. C'est là que se fait la cicatrisation. C'est là qu'on sent le toucher, la douleur, la température.</p>
<p><b>2.3 L'Hypoderme - L'isolant :</b></p>
<p>Graisse. Il isole du froid, il amortit les chocs, il stocke l'énergie.</p>

<h2>3. PHYSIOPATHOLOGIE - LES 4 FONCTIONS, EN DÉTAIL</h2>
<p><b>3.1 Protection :</b> Barrière contre microbes, UV, chocs. Le film hydrolipidique (sueur + sébum) est acide, pH 5,5, il tue les bactéries. Si on se lave trop avec du savon agressif, on détruit ce film = eczéma.</p>
<p><b>3.2 Régulation de la température :</b> Chaud = vaisseaux se dilatent + sueur = on refroidit. Froid = vaisseaux se resserrent + frissons = on se réchauffe.</p>
<p><b>3.3 Sensibilité :</b> 4 récepteurs : toucher, pression, douleur, température. La peau est le 1er sens d'alerte.</p>
<p><b>3.4 Vitamine D :</b> Le soleil transforme le cholestérol de la peau en vitamine D, qui fixe le calcium sur les os. Sans soleil, sans vitamine D = rachitisme chez l'enfant, ostéoporose chez l'adulte.</p>
<p><b>3.5 Les Lésions - Le vocabulaire :</b> Macule = tache plate, rouge. Papule = bouton en relief, dur. Vésicule = petite bulle avec liquide clair (herpès). Pustule = bulle avec pus (acné). Ulcère = plaie profonde. Squame = peau qui pèle.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Eczéma :</b> Plaques rouges qui grattent, qui suintent, puis qui sèchent et qui pèlent. Souvent chez l'enfant atopique, avec asthme et rhinite. Ça gratte la nuit.</p>
<p><b>Mycose :</b> Plaque ronde, rouge, qui gratte, avec bordure plus rouge que le centre. Pied d'athlète = entre les orteils, ça macère. Mycose des ongles = ongle jaune, épais, qui se casse.</p>
<p><b>Gale :</b> Démangeaisons terribles la nuit, entre les doigts, poignets, coudes, organes génitaux. Toute la famille gratte. Cause = acarien Sarcoptes, qui creuse des sillons.</p>
<p><b>Acné :</b> Boutons + points noirs + pustules sur visage, dos, poitrine. Adolescent, hormones. Ne pas percer, ça fait des cicatrices.</p>
<p><b>Brûlure :</b> 1er degré = rouge, comme coup de soleil. 2ème degré = cloques. 3ème degré = peau noire, cartonnée, ne fait pas mal car nerfs détruits = grave.</p>
<p><b>Mélanome - ABCDE :</b> Asymétrie, Bords irréguliers, Couleur non homogène, Diamètre {'>'} 6mm, Évolution. Si 2 critères = dermatologue en urgence.</p>

<h2>5. EXAMENS</h2>
<p><b>Examen à l'oeil + Dermatoscope :</b> Loupe qui grossit la peau, pour voir le grain de beauté.</p>
<p><b>Prélèvement :</b> On gratte la peau pour chercher champignon (mycose) ou acarien (gale).</p>
<p><b>Biopsie cutanée :</b> On prend un petit morceau de peau pour confirmer un cancer ou une maladie rare.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Eczéma :</b> Crème hydratante tous les jours + Cortisone en crème en poussée + Ne pas se gratter + Éviter savon agressif.</p>
<p><b>Mycose :</b> Crème antifongique 2-3 semaines, continuer 1 semaine après guérison + Sécher les pieds + Ne pas partager serviette.</p>
<p><b>Gale :</b> Traiter toute la famille le même jour + Crème Benzoate de benzyle ou Ivermectine + Laver tout le linge à 60° + Ne pas oublier entre les doigts.</p>
<p><b>Plaie :</b> Nettoyer à l'eau + savon + Panser + Surveiller : rougeur qui s'étend + pus + fièvre = infection.</p>
<p><b>Brûlure :</b> Eau tiède 15 min, pas de glace, pas de beurre, pas de dentifrice. Pansement stérile. Si visage, mains, {'>'} 10% du corps = hôpital.</p>

<h2>7. COMPLICATIONS</h2>
<p>Gale non traitée = surinfection + toute la famille contaminée.</p>
<p>Mélanome non traité = métastases = mort.</p>
<p>Brûlure grave non traitée = infection = sepsis = mort.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Famille de 5 personnes, tous se grattent la nuit depuis 2 semaines, surtout entre les doigts, poignets, coudes. Le petit Ali, 6 ans, a des petits sillons entre les doigts et des boutons. La maman dit qu'ils ont essayé une crème pour eczéma, ça n'a rien fait.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ? Pourquoi ?</p>
<p>Q2 : Quels examens tu demandes ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Gale.</b> Pourquoi ? Démangeaisons la nuit + entre les doigts + toute la famille + sillons + eczéma qui ne répond pas = gale. C'est très contagieux par contact prolongé.</p>
<p><b>R2 : Examen clinique + Prélèvement pour chercher Sarcoptes au microscope.</b></p>
<p><b>R3 : Traiter les 5 personnes le même jour + Benzoate de benzyle ou Ivermectine + Laver tout le linge, draps, serviettes à 60° + Couper les ongles + Recontrôle à 2 semaines. Expliquer : ce n'est pas un manque d'hygiène, ça arrive à tout le monde.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Peau = 2 m2, 4 kg, 3 couches : Épiderme, Derme, Hypoderme.</p>
<p>✅ Renouvellement tous les 28 jours.</p>
<p>✅ Gale = gratte la nuit + toute la famille + entre les doigts.</p>
<p>✅ Brûlure = eau tiède 15 min, jamais glace, jamais beurre.</p>
<p>✅ ABCDE pour grain de beauté.</p>
<p>✅ Mycose = plaque ronde qui gratte, bordure rouge.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> La peau se renouvelle tous les : A) 2 jours B) 28 jours C) 1 an. Réponse : B</p>
<p><b>Q2 :</b> Gale = : A) Champignon B) Acarien C) Bactérie. Réponse : B</p>
<p><b>Q3 :</b> Brûlure, 1er geste : A) Glace B) Eau tiède 15 min C) Beurre. Réponse : B</p>
<p><b>Q4 :</b> La vitamine D est fabriquée par : A) Foie B) Peau + soleil C) Rein. Réponse : B</p>
<p><b>Q5 :</b> Mélanome = : A) Bénin B) Cancer du mélanocyte C) Mycose. Réponse : B</p>
</div>

{/* ============ COURS N°15 : LES OS - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🦴 COURS N°15 : LES OS</h1>
<p style={{ textAlign: "center" }}>Module : Orthopédie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Décrire la structure d'un os : compact, spongieux, moelle</p>
<p>2. Expliquer comment un os se forme et se répare après une fracture</p>
<p>3. Différencier fracture, entorse, luxation</p>
<p>4. Reconnaître les signes d'une fracture et d'une ostéoporose</p>
<p>5. Expliquer les gestes d'urgence devant une fracture</p>
<p>6. Répondre à un cas clinique de fracture du poignet</p>

<h2>📖 INTRODUCTION</h2>
<p>On a 206 os. Ils nous tiennent debout, ils protègent le cerveau, le coeur, les poumons, ils fabriquent le sang, ils stockent le calcium. Un os est vivant : il se renouvelle, il se répare tout seul après une fracture, comme un chantier permanent. Mais avec l'âge, il devient fragile : c'est l'ostéoporose. Une chute qui ne ferait rien à 20 ans casse le col du fémur à 80 ans.</p>
<p>Dans ce cours, on va comprendre comment un os vit, se casse, et se répare.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>L'os est un tissu vivant, dur, vascularisé.</b> Il a 4 fonctions : Soutien (on tient debout), Protection (crâne = cerveau, côtes = coeur), Mouvement (les muscles tirent sur les os), Réserve (calcium, moelle qui fabrique le sang).</p>
<p>Il est composé de : Eau (25%), Collagène (25%, la souplesse), Calcium + Phosphore (50%, la dureté). Sans collagène, l'os casse comme du verre. Sans calcium, l'os est mou comme du caoutchouc.</p>

<h2>2. ANATOMIE DÉTAILLÉE</h2>
<p><b>2.1 La Structure d'un os long (ex : fémur) :</b></p>
<p><b>- Diaphyse :</b> Le corps, au milieu, os compact, très dur, avec un canal médullaire.</p>
<p><b>- Épiphyses :</b> Les 2 bouts, os spongieux, avec cartilage pour glisser dans l'articulation.</p>
<p><b>- Périoste :</b> Membrane qui entoure l'os, avec vaisseaux et nerfs. C'est elle qui fait mal quand on se cogne le tibia. C'est elle qui fabrique le cal osseux pour réparer.</p>
<p><b>- Moelle osseuse :</b> Rouge = fabrique le sang. Jaune = graisse.</p>
<p><b>2.2 Les Articulations :</b></p>
<p>Jonction entre 2 os, avec cartilage (qui amortit) + liquide synovial (qui lubrifie) + ligaments (qui tiennent). Si cartilage usé = arthrose. Si ligament déchiré = entorse.</p>

<h2>3. PHYSIOPATHOLOGIE - COMMENT UN OS SE RÉPARE, EN DÉTAIL</h2>
<p><b>3.1 La Fracture - Les 4 étapes de la réparation :</b></p>
<p>Étape 1 : Hématome (J1-3) = sang autour de la fracture, ça fait mal et ça gonfle. Étape 2 : Cal mou (Semaine 2-3) = le périoste fabrique du cartilage, ça colle. Étape 3 : Cal dur (Mois 1-3) = le cartilage devient os, ça devient dur. Étape 4 : Remodelage (Mois 3-12) = l'os reprend sa forme normale. C'est pour ça qu'on immobilise 6 semaines avec un plâtre : pour laisser le cal se former sans bouger.</p>
<p><b>3.2 Fracture vs Entorse vs Luxation :</b></p>
<p>Fracture = os cassé. Entorse = ligament déchiré, l'articulation reste en place. Luxation = os déplacé, l'articulation est sortie, il faut la remettre en urgence. Fracture ouverte = os sort par la peau = urgence, infection.</p>
<p><b>3.3 L'Ostéoporose :</b></p>
<p>L'os perd du calcium, il devient poreux, comme une éponge. Causes : âge, ménopause (plus d'oestrogènes), manque de calcium, manque de vitamine D, pas de sport, tabac, cortisone. Signes : douleurs de dos, perte de taille, fracture pour un petit choc.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Fracture :</b> Douleur très forte + gonflement + déformation (os tordu) + impossibilité de bouger + craquement + bleu. Si os sort par la peau = fracture ouverte = urgence.</p>
<p><b>Entorse :</b> Douleur + gonflement + bleu, mais pas de déformation, on peut encore bouger un peu. Cheville = la plus fréquente.</p>
<p><b>Luxation :</b> Déformation + douleur + articulation bloquée. Épaule = la plus fréquente. Ne jamais essayer de remettre seul si on n'est pas formé, sauf si risque vasculaire.</p>
<p><b>Ostéoporose :</b> Souvent silencieuse. Douleurs de dos, perte de taille, dos voûté, fracture pour un petit choc (poignet, col du fémur, vertèbre).</p>
<p><b>Signes de gravité :</b> Membre froid, bleu, sans pouls + perte de sensibilité = vaisseau ou nerf comprimé = urgence. Fracture ouverte + fièvre = infection.</p>

<h2>5. EXAMENS</h2>
<p><b>Radio :</b> L'examen de base. On voit la fracture, le déplacement. On fait 2 incidences : face + profil.</p>
<p><b>Scanner :</b> Pour fractures complexes, bassin, vertèbres.</p>
<p><b>IRM :</b> Pour ligaments, ménisques, moelle.</p>
<p><b>Ostéodensitométrie :</b> Mesure la densité de l'os. T-score {'<'} -2,5 = ostéoporose.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Fracture - Urgence :</b> 1) Ne pas bouger le membre, l'immobiliser avec une attelle. 2) Glace pour gonflement. 3) Antidouleur. 4) Si fracture ouverte = pansement stérile, ne pas remettre l'os dedans. 5) Aller aux urgences. 6) Radio + plâtre ou chirurgie si déplacée.</p>
<p><b>Entorse :</b> RICE : Repos, Ice (glace 15 min), Compression, Élévation. + Antidouleur + Ne pas mettre du poids dessus 48h.</p>
<p><b>Ostéoporose :</b> Calcium + Vitamine D + Sport (marche, musculation) + Arrêter tabac + Traitement (Bisphosphonates) + Prévenir les chutes.</p>
<p><b>Arthrose :</b> Perdre du poids + sport doux + antidouleur + kiné. C'est l'usure du cartilage, pas l'inflammation.</p>

<h2>7. COMPLICATIONS</h2>
<p>Fracture non traitée = cal vicieux = membre tordu + boiterie définitive.</p>
<p>Fracture ouverte non traitée = ostéomyélite = infection de l'os = amputation possible.</p>
<p>Fracture du col du fémur chez âgé = alitement = phlébite + pneumonie = mort.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Madame Amina, 72 ans, tombe dans la rue sur sa main. Elle a une douleur très forte au poignet droit, qui est gonflé et déformé en dos de fourchette. Elle ne peut pas bouger sa main. Elle est ménopausée, elle ne prend pas de calcium, elle ne fait pas de sport.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ? Pourquoi ?</p>
<p>Q2 : Quels examens tu demandes ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Fracture du poignet (Pouteau-Colles) sur ostéoporose probable.</b> Pourquoi ? Femme âgée + ménopausée + chute sur main + douleur + déformation en dos de fourchette + gonflement + impossibilité de bouger = fracture du radius. Le terrain (âgée, pas de calcium) = ostéoporose.</p>
<p><b>R2 : Radio poignet face + profil + Bilan : Calcium, Vitamine D, Ostéodensitométrie après.</b></p>
<p><b>R3 : Urgences + Immobilisation + Glace + Antidouleur + Réduction + Plâtre 6 semaines + Après : Calcium + Vitamine D + Kiné + Prévention des chutes + Traitement ostéoporose.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ 206 os. Os = collagène (souplesse) + calcium (dureté).</p>
<p>✅ Fracture = os cassé. Entorse = ligament. Luxation = os déplacé.</p>
<p>✅ Réparation : Hématome - Cal mou - Cal dur - Remodelage.</p>
<p>✅ Ostéoporose = os poreux, T-score {'<'} -2,5.</p>
<p>✅ Fracture = immobiliser + glace + urgences. Ne pas remettre seul.</p>
<p>✅ Entorse = RICE : Repos, Glace, Compression, Élévation.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> On a combien d'os : A) 100 B) 206 C) 500. Réponse : B</p>
<p><b>Q2 :</b> Entorse = : A) Os cassé B) Ligament déchiré C) Os déplacé. Réponse : B</p>
<p><b>Q3 :</b> Ostéoporose = : A) Os trop dur B) Os poreux, manque de calcium C) Infection. Réponse : B</p>
<p><b>Q4 :</b> Fracture, 1er geste : A) Remettre B) Immobiliser + glace C) Masser. Réponse : B</p>
<p><b>Q5 :</b> Le cal osseux est fabriqué par : A) Moelle B) Périoste C) Cartilage. Réponse : B</p>
</div>

{/* ============ COURS N°16 : LES URGENCES - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🚨 COURS N°16 : LES URGENCES</h1>
<p style={{ textAlign: "center" }}>Module : Urgences | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer la chaîne de survie : alerter, masser, défibriller</p>
<p>2. Faire une RCP : 30 compressions / 2 insufflations, en détail</p>
<p>3. Reconnaître un arrêt cardiaque, un AVC, un infarctus, une hémorragie</p>
<p>4. Faire la PLS et la manoeuvre de Heimlich</p>
<p>5. Savoir quoi faire devant un inconscient, un étouffement, une brûlure</p>
<p>6. Répondre à un cas clinique d'arrêt cardiaque</p>

<h2>📖 INTRODUCTION</h2>
<p>En urgence, on n'a pas le temps de réfléchir, il faut savoir. Un arrêt cardiaque sans massage pendant 4 minutes = cerveau mort. Un étouffement sans Heimlich en 3 minutes = mort. Une hémorragie sans compression = mort en 5 minutes. Les gestes simples sauvent plus de vies que tous les médicaments.</p>
<p>Dans ce cours, on va apprendre les gestes qui sauvent.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>Urgence = situation où la vie est en danger dans les minutes qui suivent, si on n'agit pas.</b> Il y a 3 urgences vitales : Respiratoire (on ne respire plus), Cardiaque (coeur s'arrête), Hémorragique (on saigne trop). Dans les 3 cas, le cerveau manque d'oxygène.</p>
<p><b>La chaîne de survie :</b> 1) Reconnaître + Alerter (SAMU, 190, 15). 2) Masser. 3) Défibriller. 4) Réanimation spécialisée. Chaque maillon compte.</p>

<h2>2. ANATOMIE DÉTAILLÉE - POURQUOI 4 MINUTES ?</h2>
<p>Le cerveau consomme 20% de l'oxygène, il ne stocke rien. Sans oxygène, les neurones meurent en 4 minutes. Le coeur pompe l'oxygène. Les poumons apportent l'oxygène. Si l'un des deux s'arrête, l'autre ne sert plus. Le massage remplace le coeur, la bouche-à-bouche remplace les poumons.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 L'Arrêt Cardiaque :</b></p>
<p>Le coeur s'arrête ou il bat n'importe comment (fibrillation). Le sang ne circule plus. Le cerveau meurt. Causes : infarctus, noyade, électrocution, hémorragie, overdose. Signes : inconscient + ne respire pas + pas de pouls. Traitement : Massage + Défibrillateur.</p>
<p><b>3.2 L'AVC :</b> Vaisseau bouché ou cassé dans le cerveau. Chaque minute = 1,9 million de neurones perdus. FAST : Face, Arm, Speech, Time.</p>
<p><b>3.3 L'Infarctus :</b> Artère du coeur bouchée. Douleur thoracique {'>'} 20 min + sueurs + bras gauche. Temps = muscle.</p>
<p><b>3.4 L'Hémorragie :</b> Le sang sort. Si on perd 1 litre, on est en choc. Si on perd 2 litres, on meurt. Signes de choc : pâleur, pouls rapide, tension basse, confusion, soif.</p>
<p><b>3.5 L'Étouffement :</b> Un objet bloque la gorge. Plus d'air. Si la personne peut tousser = elle se débrouille, on l'encourage. Si elle ne peut ni parler ni tousser = obstruction complète = Heimlich.</p>
<h2>4. SIGNES CLINIQUES - LES GESTES QUI SAUVENT</h2>
<p><b>Inconscient qui respire :</b> PLS = Position Latérale de Sécurité. On le met sur le côté, bouche vers le bas, pour qu'il ne s'étouffe pas avec sa langue ou son vomi. On appelle les secours.</p>
<p><b>Inconscient qui ne respire pas :</b> RCP. 30 compressions / 2 insufflations. Compressions : au milieu de la poitrine, 5 cm de profond, 100-120/min, ne pas s'arrêter. On continue jusqu'à l'arrivée des secours ou du défibrillateur.</p>
<p><b>Étouffement adulte :</b> 5 claques dans le dos + 5 compressions abdominales (Heimlich) : on se place derrière, poing entre nombril et sternum, on tire vers soi et vers le haut. On alterne jusqu'à ce que l'objet sorte.</p>
<p><b>Étouffement bébé :</b> Bébé sur l'avant-bras, tête en bas, 5 claques dans le dos + 5 compressions thoraciques avec 2 doigts. Jamais Heimlich chez le bébé.</p>
<p><b>Hémorragie :</b> Compression directe avec un tissu propre, appuyer fort, ne pas lâcher. Si membre et que ça ne s'arrête pas = garrot, noter l'heure. Allonger la victime, jambes surélevées si choc.</p>
<p><b>Brûlure :</b> Eau tiède 15 min, pas de glace, pas de beurre. Pansement stérile.</p>
<p><b>Crise d'épilepsie :</b> Ne rien mettre dans la bouche. Protéger la tête. Mettre sur le côté après. Chronométrer. Si {'>'} 5 min = urgence.</p>

<h2>5. EXAMENS</h2>
<p><b>Constantes :</b> Pouls, Respiration, Tension, Saturation, Glycémie, Glasgow. En urgence, on regarde d'abord : Conscience ? Respiration ? Pouls ?</p>
<p><b>ECG :</b> Pour infarctus, arrêt, trouble du rythme.</p>
<p><b>Glycémie :</b> Toujours chez un inconscient, car hypoglycémie = réversible en 1 min.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Arrêt cardiaque :</b> Alerter + Masser + Défibriller. Adrénaline IV par les secours. Ne jamais arrêter le massage plus de 10 secondes.</p>
<p><b>Infarctus :</b> Aspirine 300 mg à croquer + Repos + Secours + Désobstruction en moins de 90 min.</p>
<p><b>AVC :</b> Ne pas donner à boire, ne pas donner d'aspirine si on ne sait pas si c'est hémorragique. Appeler vite, noter l'heure de début. Scanner en moins de 30 min.</p>
<p><b>Anaphylaxie :</b> Adrénaline IM dans la cuisse, à répéter si besoin. Antihistaminique seul = insuffisant.</p>

<h2>7. COMPLICATIONS</h2>
<p>Arrêt sans massage 4 min = mort cérébrale.</p>
<p>Hémorragie sans compression = choc = mort en 5 min.</p>
<p>Étouffement sans Heimlich = mort en 3 min.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Monsieur Karim, 60 ans, s'effondre dans la rue. Un passant le trouve inconscient, il ne respire pas, il n'a pas de pouls. Le passant appelle le SAMU, puis il commence le massage.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Quels sont les gestes à faire, dans l'ordre ?</p>
<p>Q3 : Que faire quand le défibrillateur arrive ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Arrêt cardiaque.</b> Pourquoi ? Inconscient + ne respire pas + pas de pouls = arrêt cardiaque. C'est une urgence vitale absolue.</p>
<p><b>R2 : 1) Sécurité 2) Alerter SAMU 3) Masser : 30 compressions / 2 insufflations, 100-120/min, 5 cm, ne pas s'arrêter 4) Défibriller dès que possible.</b></p>
<p><b>R3 : Allumer le défibrillateur, coller les électrodes, suivre la voix, ne toucher personne pendant le choc, reprendre le massage immédiatement après le choc. Ne jamais arrêter le massage plus de 10 secondes.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Cerveau sans O2 4 min = mort.</p>
<p>✅ RCP = 30 / 2, 100-120/min, 5 cm, ne pas s'arrêter.</p>
<p>✅ Inconscient qui respire = PLS. Qui ne respire pas = RCP.</p>
<p>✅ Heimlich = 5 claques + 5 compressions abdominales.</p>
<p>✅ Hémorragie = compression directe, ne pas lâcher.</p>
<p>✅ Toujours vérifier glycémie chez inconscient.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> RCP = : A) 15/2 B) 30/2 C) 5/1. Réponse : B</p>
<p><b>Q2 :</b> Inconscient qui respire = : A) RCP B) PLS C) Rien. Réponse : B</p>
<p><b>Q3 :</b> Étouffement adulte = : A) Heimlich B) Eau C) Tape sur tête. Réponse : A</p>
<p><b>Q4 :</b> Hémorragie = : A) Garrot direct B) Compression directe C) Pansement léger. Réponse : B</p>
<p><b>Q5 :</b> Cerveau sans O2 meurt en : A) 30 min B) 4 min C) 1h. Réponse : B</p>
</div>

{/* ============ COURS N°17 : LA SANTÉ MENTALE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🧠 COURS N°17 : LA SANTÉ MENTALE</h1>
<p style={{ textAlign: "center" }}>Module : Psychiatrie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la santé mentale, sans tabou</p>
<p>2. Expliquer le rôle des neurotransmetteurs : sérotonine, dopamine</p>
<p>3. Différencier dépression, anxiété, psychose</p>
<p>4. Reconnaître les signes d'une dépression et d'un risque suicidaire</p>
<p>5. Savoir écouter et orienter une personne en souffrance</p>
<p>6. Répondre à un cas clinique de dépression</p>

<h2>📖 INTRODUCTION</h2>
<p>1 personne sur 4 aura un trouble mental dans sa vie. La dépression est la 1ère cause de handicap dans le monde. Pourtant, on en parle peu, par honte. La santé mentale, ce n'est pas la folie. C'est comme la santé du coeur : ça peut aller mal, ça se soigne, et il faut en parler. Un cerveau malade, ce n'est pas une faiblesse, c'est une maladie comme une autre.</p>
<p>Dans ce cours, on va comprendre, sans juger, pour mieux aider.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La santé mentale = un état de bien-être où on peut réaliser ses capacités, gérer le stress, travailler, et contribuer à sa communauté.</b> Un trouble mental = un dysfonctionnement du cerveau qui change la pensée, l'humeur, le comportement, et qui gêne la vie quotidienne pendant plus de 2 semaines.</p>
<p>Ce n'est pas un choix, ce n'est pas un manque de foi, ce n'est pas une faiblesse. C'est un déséquilibre chimique + psychologique + social.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LE CERVEAU ÉMOTIONNEL</h2>
<p><b>Le Cortex Préfrontal :</b> Devant, c'est le chef, le raisonnement, la décision. Dans la dépression, il fonctionne moins.</p>
<p><b>Le Système Limbique :</b> Au milieu, c'est les émotions. L'amygdale = la peur. L'hippocampe = la mémoire. Dans l'anxiété, l'amygdale est hyperactive.</p>
<p><b>Les Neurotransmetteurs :</b> Sérotonine = humeur, sommeil, appétit. Si basse = dépression. Dopamine = plaisir, motivation. Si basse = plus de plaisir. Noradrénaline = vigilance, énergie. GABA = calme. Si bas = anxiété.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 La Dépression :</b></p>
<p>Le cerveau manque de sérotonine + noradrénaline + dopamine. Causes : génétique + stress + deuil + maladie + isolement + hormones. Le cerveau tourne au ralenti : on n'a plus d'énergie, plus de plaisir, plus de sommeil, plus d'appétit, on se sent inutile, on pense à la mort.</p>
<p><b>3.2 L'Anxiété :</b></p>
<p>Le cerveau est en alerte permanente, comme si un danger arrivait. L'amygdale crie, le corps se prépare : coeur rapide, respiration rapide, sueurs, ventre noué, insomnie. C'est normal avant un examen, mais si c'est tous les jours pendant 6 mois, c'est un trouble anxieux.</p>
<p><b>3.3 La Psychose :</b></p>
<p>Le cerveau perd le contact avec la réalité : hallucinations (entendre des voix), délires (croire qu'on nous suit), désorganisation. Causes : schizophrénie, drogues (cannabis), fièvre. C'est une urgence psychiatrique.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Dépression - 5 signes pendant plus de 2 semaines :</b> Tristesse permanente + Perte de plaisir (ne plus aimer ce qu'on aimait) + Fatigue + Troubles du sommeil (insomnie ou trop dormir) + Troubles de l'appétit (plus faim ou trop faim) + Sentiment d'inutilité + Difficulté à se concentrer + Pensées de mort. Si 5 de ces signes = dépression.</p>
<p><b>Anxiété :</b> Inquiétude permanente + Coeur qui bat vite + Respiration rapide + Sueurs + Ventre noué + Insomnie + Impossible de se détendre.</p>
<p><b>Signes d'urgence - Risque suicidaire :</b> La personne dit qu'elle veut mourir, qu'elle n'a plus de raison de vivre + Elle se replie, elle donne ses affaires + Elle prépare un plan + Elle a déjà essayé. C'est une urgence. Il faut écouter, ne pas juger, ne pas laisser seule, orienter vers un professionnel, appeler les secours si danger immédiat.</p>

<h2>5. EXAMENS</h2>
<p><b>Entretien :</b> C'est l'examen principal. On écoute, sans juger, on pose des questions : Depuis quand ? Qu'est-ce qui a changé ? Dors-tu ? Manges-tu ? Penses-tu à la mort ?</p>
<p><b>Échelles :</b> PHQ-9 pour la dépression, GAD-7 pour l'anxiété. Des questionnaires qui mesurent la sévérité.</p>
<p><b>Bilan sanguin :</b> Thyroïde (TSH), Vitamine D, B12, Anémie, car une thyroïde ou une anémie peuvent imiter une dépression.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Dépression légère :</b> Écoute + Sport + Sommeil + Soutien social + Psychothérapie. Le sport est un antidépresseur naturel.</p>
<p><b>Dépression modérée à sévère :</b> Antidépresseur (Sertraline, Fluoxétine) + Psychothérapie. L'antidépresseur met 2-4 semaines à agir, il ne rend pas dépendant, il faut le continuer 6-12 mois, ne jamais arrêter d'un coup.</p>
<p><b>Anxiété :</b> Psychothérapie + Techniques de respiration + Sport + Parfois antidépresseur. Les anxiolytiques (Lexomil) = seulement en courte durée, car ils rendent dépendants.</p>
<p><b>Psychose :</b> Antipsychotique + Hospitalisation si danger + Suivi psychiatrique.</p>
<p><b>Ce qu'il ne faut jamais dire :</b> Secoue-toi, c'est dans ta tête, tu manques de foi, les autres ont pire. Ce qu'il faut dire : Je suis là, je t'écoute, ce que tu vis est réel, tu peux te faire aider, tu n'es pas seul.</p>

<h2>7. COMPLICATIONS</h2>
<p>Dépression non traitée = suicide, 800 000 morts par an dans le monde.</p>
<p>Anxiété non traitée = dépression + addictions + isolement.</p>
<p>Psychose non traitée = danger pour soi et pour les autres.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Mademoiselle Salma, 22 ans, étudiante, vient car depuis 2 mois, elle ne dort plus, elle n'a plus envie de sortir, elle a perdu 4 kg, elle n'a plus de plaisir à voir ses amies, elle pleure souvent, elle se sent nulle, elle a des difficultés à se concentrer en cours, elle pense parfois qu'il vaudrait mieux disparaître. Elle n'a pas de maladie, pas de médicament.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ? Pourquoi ?</p>
<p>Q2 : Quels examens tu demandes ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Dépression caractérisée, modérée à sévère.</b> Pourquoi ? Plus de 5 signes depuis plus de 2 semaines : tristesse + perte de plaisir + insomnie + perte de poids + fatigue + sentiment d'inutilité + trouble concentration + pensées de mort = dépression. Il faut évaluer le risque suicidaire en urgence.</p>
<p><b>R2 : Entretien + PHQ-9 + Bilan : TSH, NFS, Vitamine D, B12 + Évaluation du risque suicidaire : a-t-elle un plan ? A-t-elle essayé ?</b></p>
<p><b>R3 : Écoute sans jugement + Ne pas laisser seule + Orienter vers psychiatre / psychologue en urgence + Antidépresseur + Psychothérapie + Sport + Soutien familial + Suivi rapproché. Expliquer : c'est une maladie, ça se soigne, tu n'es pas seule, il faut en parler.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Santé mentale = comme santé physique, ça se soigne.</p>
<p>✅ Dépression = 5 signes pendant plus de 2 semaines + perte de plaisir.</p>
<p>✅ Sérotonine basse = dépression. Dopamine basse = plus de plaisir.</p>
<p>✅ Antidépresseur = 2-4 semaines pour agir, 6-12 mois de traitement, ne pas arrêter d'un coup.</p>
<p>✅ Pensées de mort = urgence, écouter, ne pas juger, ne pas laisser seule.</p>
<p>✅ Jamais dire : secoue-toi. Toujours dire : je t'écoute, tu peux te faire aider.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Dépression = : A) 1 jour triste B) 5 signes pendant plus de 2 semaines C) Fatigue 1 jour. Réponse : B</p>
<p><b>Q2 :</b> Sérotonine basse = : A) Anxiété B) Dépression C) Psychose. Réponse : B</p>
<p><b>Q3 :</b> Antidépresseur agit en : A) 1h B) 2-4 semaines C) 1 an. Réponse : B</p>
<p><b>Q4 :</b> Pensées de mort = : A) Banal B) Urgence C) Honte. Réponse : B</p>
<p><b>Q5 :</b> Le sport dans la dépression : A) Inutile B) Antidépresseur naturel C) Dangereux. Réponse : B</p>
</div>

{/* ============ COURS N°18 : LA NUTRITION - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🥗 COURS N°18 : LA NUTRITION</h1>
<p style={{ textAlign: "center" }}>Module : Nutrition | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer les 3 macronutriments : glucides, protéines, lipides</p>
<p>2. Expliquer les micronutriments : vitamines, minéraux, eau</p>
<p>3. Calculer un IMC et interpréter une courbe de poids</p>
<p>4. Différencier malnutrition, obésité, carences</p>
<p>5. Donner les conseils d'une alimentation équilibrée</p>
<p>6. Répondre à un cas clinique d'obésité</p>

<h2>📖 INTRODUCTION</h2>
<p>On mange pour vivre, mais on mange aussi pour se soigner ou pour se rendre malade. Une mauvaise alimentation tue plus que le tabac : diabète, infarctus, AVC, cancers, carences. Une bonne alimentation, c'est le médicament le moins cher, le plus efficace, et le plus oublié. Hippocrate disait : Que ton aliment soit ton médicament.</p>
<p>Dans ce cours, on va apprendre à manger pour vivre longtemps, en bonne santé.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La nutrition = l'ensemble des processus par lesquels le corps utilise les aliments pour grandir, se réparer, et produire de l'énergie.</b> Un aliment apporte : Énergie (calories), Matériaux (protéines, calcium), Régulateurs (vitamines, minéraux), Eau.</p>
<p>Besoin moyen adulte : 2000 kcal femme, 2500 kcal homme. Mais ça dépend de l'âge, du poids, du sport.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LES NUTRIMENTS</h2>
<p><b>2.1 Les Glucides - L'énergie rapide :</b></p>
<p>4 kcal/g. Pain, riz, pâtes, couscous, fruits, sucre. Ils deviennent glucose. Glucides lents (pain complet, lentilles) = énergie longue, bon. Glucides rapides (soda, bonbons) = pic de sucre, puis chute, puis faim, puis diabète.</p>
<p><b>2.2 Les Protéines - Les briques :</b></p>
<p>4 kcal/g. Viande, poisson, oeufs, lait, lentilles, pois chiches. Elles fabriquent muscles, anticorps, hormones. Besoin : 1g/kg/jour. Enfant, femme enceinte, sportif = plus.</p>
<p><b>2.3 Les Lipides - L'énergie de réserve :</b></p>
<p>9 kcal/g, le plus énergétique. Bonnes graisses : huile d'olive, poissons gras, noix. Mauvaises graisses : fritures, charcuterie, beurre en excès = cholestérol. Le cerveau est fait de 60% de lipides.</p>
<p><b>2.4 Les Vitamines et Minéraux :</b></p>
<p>Vitamine D = os, soleil. Vitamine C = défenses, fruits. Fer = sang, viande, lentilles. Calcium = os, lait. Iode = thyroïde, sel iodé. Pas besoin de compléments si on mange varié.</p>
<p><b>2.5 L'Eau :</b> 60% du corps. 1,5 à 2 litres par jour. Sans eau, on meurt en 3 jours. Sans nourriture, on tient 30 jours.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 L'IMC - Indice de Masse Corporelle :</b></p>
<p>IMC = Poids (kg) / Taille x Taille (m). Ex : 80 kg / (1,70 x 1,70) = 27,7. {'<'} 18,5 = maigreur. 18,5-24,9 = normal. 25-29,9 = surpoids. {'>'}= 30 = obésité. C'est un outil, pas un jugement.</p>
<p><b>3.2 L'Obésité :</b></p>
<p>Trop de calories entrent, pas assez sortent. La graisse s'accumule, surtout autour du ventre = graisse viscérale, la plus dangereuse. Elle fabrique des substances qui bloquent l'insuline = diabète, qui bouchent les vaisseaux = infarctus, AVC. Ce n'est pas un manque de volonté, c'est une maladie chronique avec génétique + environnement + stress + sommeil.</p>
<p><b>3.3 La Malnutrition :</b></p>
<p>Pas assez de nourriture ou pas assez variée. Chez l'enfant : retard de croissance, cerveau qui se développe mal, infections. Signes : cheveux qui tombent, oedèmes, ventre ballonné, fatigue.</p>
<p><b>3.4 Les Carences :</b> Fer = anémie. Vitamine D = rachitisme. Vitamine B12 = anémie + troubles neuro. Iode = goitre, retard mental.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Obésité :</b> IMC {'>'}= 30 + Tour de taille {'>'} 102 cm homme, {'>'} 88 cm femme = graisse viscérale + Essoufflement + Douleurs de genoux + Ronflement + Fatigue. Souvent associée à : diabète, hypertension, cholestérol = syndrome métabolique.</p>
<p><b>Malnutrition enfant :</b> Poids qui ne monte plus + Taille qui stagne + Cheveux ternes qui tombent + Oedèmes des pieds + Ventre ballonné + Infections à répétition + Difficulté à apprendre.</p>
<p><b>Anémie fer :</b> Pâleur + Fatigue + Ongles cassants + Cheveux qui tombent + Envie de manger de la glace / terre (pica) + Langue lisse.</p>
<p><b>Carence Vitamine D :</b> Douleurs osseuses + Fractures + Faiblesse musculaire + Chez enfant : jambes arquées, retard de croissance.</p>

<h2>5. EXAMENS</h2>
<p><b>IMC + Tour de taille :</b> Les 2 mesures de base.</p>
<p><b>Bilan sanguin :</b> Glycémie à jeun, HbA1c, Cholestérol, Triglycérides, Fer, Ferritine, Vitamine D, B12, Calcium.</p>
<p><b>Courbe de croissance :</b> Chez l'enfant, le poids et la taille sur la courbe, c'est l'examen le plus important.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Alimentation équilibrée - L'assiette idéale :</b> 1/2 légumes + 1/4 protéines + 1/4 féculents complets + 1 cuillère huile d'olive + 1 fruit + Eau. 3 repas + 1 collation si besoin. Pas de régime strict, pas de saut de repas.</p>
<p><b>Obésité :</b> 1) Pas de régime miracle, changement durable. 2) Réduire sodas, jus, fritures, fast-food. 3) Marcher 30 min/jour, monter les escaliers. 4) Dormir 7-8h, car manque de sommeil = faim. 5) Suivi médical + psychologique. 6) Médicaments ou chirurgie seulement si obésité sévère et échec.</p>
<p><b>Malnutrition :</b> Renutrition progressive, ne jamais donner trop d'un coup (syndrome de renutrition). Protéines + vitamines + suivi de la courbe.</p>
<p><b>Anémie fer :</b> Fer + Vitamine C (pour absorber) + Viande, lentilles. Thé juste après le repas = bloque le fer, il faut attendre 1h.</p>

<h2>7. COMPLICATIONS</h2>
<p>Obésité non traitée = diabète + infarctus + AVC + arthrose + cancers + apnée du sommeil.</p>
<p>Malnutrition enfant non traitée = retard mental irréversible + mort par infection.</p>
<p>Anémie sévère = insuffisance cardiaque.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Monsieur Ahmed, 45 ans, 110 kg pour 1,70 m, tour de taille 118 cm. Il boit 2 litres de soda par jour, mange fast-food tous les jours, ne fait pas de sport, dort 5h. Il est fatigué, essoufflé, il ronfle. Bilan : Glycémie 1,40 g/l, Cholestérol élevé, Tension 15/9.</p>
<p><b>Questions :</b></p>
<p>Q1 : Calcule son IMC et interprète-le.</p>
<p>Q2 : Quel est le diagnostic global ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : IMC = 110 / (1,70 x 1,70) = 38,1 = Obésité sévère (classe 2).</b> Tour de taille 118 cm = obésité abdominale, graisse viscérale, très à risque.</p>
<p><b>R2 : Syndrome métabolique :</b> Obésité + Diabète (glycémie 1,40) + Hypertension (15/9) + Cholestérol élevé = risque très élevé d'infarctus et d'AVC. C'est une urgence métabolique, pas esthétique.</p>
<p><b>R3 : 1) Arrêter sodas, remplacer par eau 2) Assiette équilibrée, moins de fast-food 3) Marcher 30 min/jour 4) Dormir 7-8h 5) Suivi médecin + diététicienne 6) Traiter diabète + tension + cholestérol 7) Objectif réaliste : perdre 5-10% en 6 mois, pas 30 kg en 1 mois. 8) Soutien, sans jugement.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Glucides 4 kcal/g, Protéines 4 kcal/g, Lipides 9 kcal/g.</p>
<p>✅ IMC = Poids / Taille². {'>'}= 30 = obésité.</p>
<p>✅ Assiette : 1/2 légumes + 1/4 protéines + 1/4 féculents.</p>
<p>✅ Soda = sucre liquide = diabète. Eau = meilleur médicament.</p>
<p>✅ Thé après repas bloque le fer, attendre 1h.</p>
<p>✅ Obésité = maladie chronique, pas manque de volonté.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> 1g de lipides = : A) 4 kcal B) 9 kcal C) 0 kcal. Réponse : B</p>
<p><b>Q2 :</b> IMC 32 = : A) Normal B) Surpoids C) Obésité. Réponse : C</p>
<p><b>Q3 :</b> Assiette idéale = : A) Tout viande B) 1/2 légumes + 1/4 protéines + 1/4 féculents C) Tout riz. Réponse : B</p>
<p><b>Q4 :</b> Thé après repas : A) Aide le fer B) Bloque le fer C) Rien. Réponse : B</p>
<p><b>Q5 :</b> Sans eau, on meurt en : A) 30 jours B) 3 jours C) 1 an. Réponse : B</p>
</div>

{/* ============ COURS N°19 : LA PÉDIATRIE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>👶 COURS N°19 : LA PÉDIATRIE</h1>
<p style={{ textAlign: "center" }}>Module : Pédiatrie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer que l'enfant n'est pas un petit adulte</p>
<p>2. Expliquer la croissance et le développement psychomoteur</p>
<p>3. Calculer les doses pédiatriques au poids</p>
<p>4. Reconnaître une déshydratation, une fièvre, une méningite</p>
<p>5. Expliquer le calendrier vaccinal de base</p>
<p>6. Répondre à un cas clinique de diarrhée chez l'enfant</p>

<h2>📖 INTRODUCTION</h2>
<p>Un enfant, ce n'est pas un adulte en petit. Son coeur bat plus vite, il respire plus vite, il se déshydrate 3 fois plus vite, ses doses sont au poids, son cerveau se développe chaque jour. Une diarrhée qui est banale chez l'adulte peut tuer un bébé en 24h. Une fièvre qui est banale peut être une méningite. En pédiatrie, on regarde, on pèse, on mesure, on écoute les parents.</p>
<p>Dans ce cours, on va apprendre à protéger les plus petits.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La pédiatrie = la médecine de l'enfant, de la naissance à 18 ans.</b> Le nouveau-né = 0 à 28 jours. Le nourrisson = 1 mois à 2 ans. L'enfant = 2 à 12 ans. L'adolescent = 12 à 18 ans. Chaque âge a ses maladies, ses doses, ses dangers.</p>
<p><b>La règle d'or :</b> Tout est au poids. On ne donne jamais une dose d'adulte à un enfant.</p>

<h2>2. ANATOMIE DÉTAILLÉE - POURQUOI L'ENFANT EST DIFFÉRENT</h2>
<p><b>Le Coeur :</b> Nouveau-né 120-140 bpm, 1 an 110 bpm, 5 ans 100 bpm, Adulte 70 bpm. Le coeur de l'enfant bat vite pour compenser son petit volume.</p>
<p><b>La Respiration :</b> Nouveau-né 40-60/min, 1 an 30/min, Adulte 16/min.</p>
<p><b>L'Eau :</b> Le bébé est 75% d'eau (adulte 60%). Il perd plus d'eau par la peau, par la respiration, par les selles. Donc il se déshydrate très vite.</p>
<p><b>Le Cerveau :</b> Le cerveau double de volume la 1ère année. Les 1000 premiers jours = les plus importants pour l'intelligence. Manque de nourriture, manque d'amour, manque de stimulation = retard irréversible.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 La Déshydratation :</b></p>
<p>Le bébé perd de l'eau par diarrhée + vomissements + fièvre. Signes : fontanelle creusée, yeux creux, bouche sèche, pas de larmes, pli cutané qui reste, peu d'urines, somnolence. C'est la 1ère cause de mort de l'enfant de moins de 5 ans dans le monde. Traitement : SRO = Sel de Réhydratation Orale, à donner petit à petit.</p>
<p><b>3.2 La Fièvre :</b></p>
<p>Température {'>'}= 38°C. Ce n'est pas une maladie, c'est une défense. Mais chez le nourrisson de moins de 3 mois, toute fièvre = urgence, car son immunité est immature. Chez l'enfant, fièvre + raideur de nuque + taches violettes = méningite = urgence absolue.</p>
<p><b>3.3 La Méningite :</b> Infection des méninges. Fièvre + maux de tête + vomissements + raideur de nuque + photophobie + purpura (taches qui ne s'effacent pas à la pression). Mort en quelques heures si non traitée.</p>
<p><b>3.4 Le Développement Psychomoteur :</b></p>
<p>2 mois : sourit. 3 mois : tient sa tête. 6 mois : s'assoit. 9 mois : 4 pattes. 12 mois : marche + 1er mot. 18 mois : 10 mots. 2 ans : phrases de 2 mots. Si retard = consulter, ne pas attendre.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Déshydratation :</b> Fontanelle creusée + Yeux creux + Bouche sèche + Pas de larmes + Pli cutané + Peu d'urines + Somnolence. Légère : soif, bouche sèche. Modérée : yeux creux, pli cutané. Sévère : somnolence, pouls rapide, mains froides = urgence.</p>
<p><b>Méningite :</b> Fièvre + Maux de tête + Vomissements + Raideur de nuque + Taches violettes qui ne s'effacent pas (test du verre) = urgence absolue. Chez bébé : fontanelle bombée + pleurs aigus + refus de téter.</p>
<p><b>Détresse respiratoire enfant :</b> Respiration rapide + Tirage (creux sous les côtes) + Battement des ailes du nez + Lèvres bleues + Sifflement. Ne pas allonger, mettre demi-assis.</p>

<h2>5. EXAMENS</h2>
<p><b>Poids + Taille + Périmètre crânien :</b> À chaque visite, sur la courbe de croissance. C'est l'examen le plus important en pédiatrie.</p>
<p><b>Température :</b> Rectale chez le nourrisson, la plus fiable.</p>
<p><b>Test du verre :</b> On appuie un verre transparent sur la tache violette. Si elle ne s'efface pas = purpura = méningite possible = urgence.</p>
<p><b>PL (Ponction Lombaire) :</b> Pour méningite, analyse du liquide céphalo-rachidien.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Diarrhée + Déshydratation :</b> SRO : 1 sachet dans 1 litre d'eau propre, donner petite gorgée toutes les 5 min. Continuer l'allaitement. Ne pas donner de jus, de soda, d'antidiarrhéique. Zinc 10 jours. Si sévère = perfusion aux urgences.</p>
<p><b>Fièvre :</b> Paracétamol 15 mg/kg toutes les 6h. Ne pas donner d'aspirine chez l'enfant. Découvrir, donner à boire, ne pas trop couvrir. Bains froids = non, ça fait frissonner.</p>
<p><b>Exemple de dose :</b> Enfant 10 kg : Paracétamol 15 x 10 = 150 mg par dose. Enfant 20 kg : 300 mg par dose. Toujours vérifier le poids.</p>
<p><b>Vaccins - Calendrier de base :</b> Naissance : BCG + Hépatite B. 2, 4, 6 mois : DTC + Polio + Pneumocoque. 9 mois : Rougeole. 12 mois : ROR. 18 mois : Rappel. Vaccin = protection collective, il ne donne pas la maladie.</p>

<h2>7. COMPLICATIONS</h2>
<p>Déshydratation non traitée = choc = mort en 24h.</p>
<p>Méningite non traitée = mort en quelques heures ou surdité, retard mental.</p>
<p>Fièvre chez nourrisson {'<'} 3 mois non traitée = infection grave manquée.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Bébé Youssef, 10 mois, 8 kg, a une diarrhée depuis 2 jours, 6 selles liquides par jour, il vomit, il a de la fièvre 38,5°C. Sa maman dit qu'il ne tète plus, qu'il ne pleure plus avec des larmes, qu'il a les yeux creux, qu'il fait peu pipi. Fontanelle creusée, bouche sèche, pli cutané.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Quel est le degré de déshydratation ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Diarrhée aiguë + Déshydratation modérée à sévère.</b> Pourquoi ? Diarrhée + vomissements + fièvre + yeux creux + pas de larmes + peu d'urines + fontanelle creusée + pli cutané + refus de téter = déshydratation.</p>
<p><b>R2 : Modérée à sévère, car plusieurs signes : yeux creux + pas de larmes + peu d'urines + fontanelle creusée + somnolence. C'est une urgence.</b></p>
<p><b>R3 : 1) Urgences immédiates 2) SRO : petite gorgée toutes les 5 min, si il vomit, attendre 10 min et reprendre 3) Continuer l'allaitement 4) Paracétamol 15 mg/kg = 8 x 15 = 120 mg pour la fièvre 5) Zinc 6) Ne pas donner de jus, de soda 7) Surveiller : urines, larmes, fontanelle 8) Si aggravation = perfusion IV. Expliquer à la maman : laver les mains, eau propre, allaitement exclusif 6 mois.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Enfant = pas un petit adulte, tout est au poids.</p>
<p>✅ Paracétamol = 15 mg/kg.</p>
<p>✅ Déshydratation = fontanelle creusée + pas de larmes + peu d'urines.</p>
<p>✅ Diarrhée = SRO, pas de jus, pas de soda.</p>
<p>✅ Fièvre {'<'} 3 mois = urgence.</p>
<p>✅ Purpura qui ne s'efface pas = méningite possible.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Dose paracétamol enfant : A) 1g B) 15 mg/kg C) 500 mg. Réponse : B</p>
<p><b>Q2 :</b> Déshydratation = : A) Yeux creux + pas de larmes B) Yeux brillants C) Beaucoup pipi. Réponse : A</p>
<p><b>Q3 :</b> Diarrhée enfant = : A) Soda B) SRO C) Jus. Réponse : B</p>
<p><b>Q4 :</b> Fièvre nourrisson {'<'} 3 mois = : A) Banal B) Urgence C) Attendre. Réponse : B</p>
<p><b>Q5 :</b> Bébé marche à : A) 3 mois B) 12 mois C) 2 ans. Réponse : B</p>
</div>

{/* ============ COURS N°20 : LA GÉRIATRIE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>👴 COURS N°20 : LA GÉRIATRIE</h1>
<p style={{ textAlign: "center" }}>Module : Gériatrie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer le vieillissement normal et pathologique</p>
<p>2. Expliquer la fragilité et le risque de chute</p>
<p>3. Différencier Alzheimer, démence, dépression du sujet âgé</p>
<p>4. Reconnaître une confusion, une dénutrition, un escarre</p>
<p>5. Savoir adapter les médicaments chez la personne âgée</p>
<p>6. Répondre à un cas clinique de chute chez la personne âgée</p>

<h2>📖 INTRODUCTION</h2>
<p>On vit de plus en plus longtemps. En Tunisie, comme partout, il y a de plus en plus de personnes de plus de 65 ans. Vieillir, ce n'est pas une maladie. Mais avec l'âge, le corps se fragilise, les maladies s'accumulent, les médicaments aussi. Une chute qui est banale à 20 ans peut tuer à 80 ans. Une infection qui est banale peut donner une confusion. En gériatrie, on ne soigne pas une maladie, on soigne une personne, avec son coeur, son cerveau, ses muscles, sa famille.</p>
<p>Dans ce cours, on va apprendre à prendre soin de nos aînés.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La gériatrie = la médecine de la personne âgée, à partir de 65 ans.</b> Le vieillissement = diminution progressive des réserves de l'organisme. La fragilité = l'état où une petite agression (infection, chute, médicament) provoque une grosse décompensation. La polypathologie = plusieurs maladies en même temps. La polymédication = plus de 5 médicaments, avec risque d'interactions.</p>

<h2>2. ANATOMIE DÉTAILLÉE - CE QUI CHANGE AVEC L'ÂGE</h2>
<p><b>Le Cerveau :</b> Il perd 10% de son volume, il est plus lent, la mémoire immédiate diminue, mais la mémoire ancienne reste. Ce n'est pas normal d'oublier où on habite.</p>
<p><b>Les Muscles :</b> Sarcopénie = fonte musculaire, 1% par an après 50 ans. Moins de muscles = plus de chutes, plus de dépendance. Le sport, même à 80 ans, refait du muscle.</p>
<p><b>Les Os :</b> Ostéoporose, surtout chez la femme. Os plus poreux = fracture pour un petit choc.</p>
<p><b>Le Coeur et les Poumons :</b> Coeur plus rigide, poumons moins efficaces, on s'essouffle plus vite.</p>
<p><b>Le Rein :</b> Il filtre moins bien, les médicaments s'éliminent plus lentement = risque de surdosage.</p>
<p><b>L'Immunité :</b> Moins forte, infections plus graves, vaccins moins efficaces mais toujours nécessaires.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 La Chute :</b></p>
<p>1ère cause de mort accidentelle chez les plus de 65 ans. Causes : muscles faibles + vision floue + médicaments (somnifères) + tension qui chute quand on se lève + maison dangereuse (tapis, salle de bain). Conséquences : fracture du col du fémur + peur de tomber + perte d'autonomie + alitement = mort.</p>
<p><b>3.2 La Maladie d'Alzheimer :</b></p>
<p>Le cerveau accumule des plaques qui tuent les neurones. On oublie les choses récentes, puis on se perd, puis on ne reconnaît plus ses proches, puis on ne peut plus manger seul. C'est progressif, irréversible, mais on peut ralentir et accompagner.</p>
<p><b>3.3 La Confusion (Délirium) :</b></p>
<p>C'est brutal, en quelques heures. La personne ne sait plus où elle est, elle voit des choses, elle est agitée la nuit. Causes : infection urinaire, déshydratation, médicament, douleur, hospitalisation. C'est une urgence, il faut chercher la cause, ce n'est pas Alzheimer.</p>
<p><b>3.4 La Dénutrition :</b></p>
<p>La personne âgée mange moins : moins de faim, dents qui manquent, solitude, dépression, médicaments qui coupent l'appétit. Résultat : fonte musculaire, chutes, infections, escarres.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Fragilité :</b> Perte de poids + Fatigue + Faiblesse (difficulté à ouvrir un bocal) + Marche lente + Peu d'activité. Si 3 de ces signes = fragile = risque de chute et d'hospitalisation.</p>
<p><b>Alzheimer :</b> Oublis récents qui se répètent + Se perd dans des endroits connus + Difficulté à trouver les mots + Changement de personnalité + Puis perte d'autonomie. C'est progressif, sur des mois, des années.</p>
<p><b>Confusion :</b> Brutal, en heures + Ne sait plus où elle est + Agitée la nuit, somnolente le jour + Voit des choses + Fluctue. Cause à chercher en urgence : infection, déshydratation, médicament.</p>
<p><b>Escarre :</b> Rougeur qui ne s'efface pas à la pression sur talon, fesses, sacrum + Puis plaie + Puis noir. Chez personne alitée. C'est évitable : changer de position toutes les 2h.</p>
<p><b>Dénutrition :</b> Perte de poids + Vêtements qui flottent + Fonte musculaire + Fatigue + Chutes + Infections à répétition.</p>

<h2>5. EXAMENS</h2>
<p><b>Test de marche :</b> Timed Up and Go : se lever, marcher 3m, revenir, s'asseoir. Si {'>'} 20 secondes = risque de chute élevé.</p>
<p><b>MMSE :</b> Test de mémoire sur 30 points. {'<'} 24 = trouble cognitif.</p>
<p><b>Bilan :</b> NFS, Albumine (nutrition), Calcium, Vitamine D, Créatinine (rein), TSH, Glycémie.</p>
<p><b>Évaluation des médicaments :</b> Lister tous les médicaments, supprimer ceux qui sont inutiles ou dangereux (somnifères, anti-inflammatoires).</p>

<h2>6. TRAITEMENT</h2>
<p><b>Prévention des chutes :</b> 1) Enlever tapis, câbles 2) Lumière la nuit 3) Chaussures fermées 4) Barres dans salle de bain 5) Lunettes à jour 6) Musculation + Marche 7) Revoir médicaments (arrêter somnifères) 8) Calcium + Vitamine D.</p>
<p><b>Alzheimer :</b> Pas de guérison, mais on peut ralentir + accompagner. Médicaments (Donepezil) + Stimulation cognitive + Routine + Aide aux aidants. Ne jamais attacher, ne jamais crier, parler doucement, expliquer.</p>
<p><b>Confusion :</b> Chercher la cause : infection ? déshydratation ? médicament ? douleur ? Traiter la cause + Hydrater + Rassurer + Lumière le jour, calme la nuit. Éviter les somnifères qui aggravent.</p>
<p><b>Dénutrition :</b> Manger plus souvent, en petites quantités, enrichi (fromage, oeufs, huile) + Protéines + Suivi du poids + Manger en compagnie, ne pas manger seul.</p>
<p><b>Médicaments chez âgé :</b> Commencer bas, aller lentement, moins de médicaments, vérifier le rein. Un médicament peut faire plus de mal que la maladie.</p>

<h2>7. COMPLICATIONS</h2>
<p>Chute = fracture du col du fémur = alitement = phlébite + pneumonie + escarre = mort.</p>
<p>Confusion non traitée = chute + déshydratation + mort.</p>
<p>Dénutrition non traitée = infections + chutes + mort.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Madame Fatma, 82 ans, vit seule, tombe dans sa salle de bain la nuit. Elle a une douleur très forte à la hanche droite, elle ne peut pas se lever, sa jambe est raccourcie et tournée vers l'extérieur. Elle prend 8 médicaments, dont un somnifère. Elle a perdu 6 kg en 3 mois, elle mange peu, elle est fatiguée, elle a du mal à marcher depuis 6 mois.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ? Pourquoi ?</p>
<p>Q2 : Quels examens tu demandes ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Fracture du col du fémur + Fragilité + Dénutrition.</b> Pourquoi ? Chute + douleur hanche + impossibilité de se lever + jambe raccourcie et en rotation externe = fracture du col du fémur, classique chez la personne âgée ostéoporotique. Perte de poids + fatigue + marche lente = fragilité + dénutrition.</p>
<p><b>R2 : Radio hanche + Bilan : NFS, Calcium, Vitamine D, Créatinine, Albumine + ECG + Évaluation des médicaments.</b></p>
<p><b>R3 : 1) Urgences, ne pas bouger, antidouleur 2) Chirurgie rapide (prothèse) car alitement = danger 3) Kiné dès le lendemain 4) Revoir médicaments : arrêter somnifère 5) Calcium + Vitamine D + Protéines 6) Prévention des chutes : barres, lumière, chaussures 7) Suivi à domicile, aide sociale, ne pas laisser seule.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Vieillir = pas une maladie, mais fragilité = risque.</p>
<p>✅ Chute = 1ère cause de mort accidentelle chez âgé.</p>
<p>✅ Alzheimer = progressif, mois/années. Confusion = brutal, heures = urgence, chercher la cause.</p>
<p>✅ Escarre = évitable, changer de position toutes les 2h.</p>
<p>✅ Médicaments chez âgé = moins, plus bas, vérifier le rein.</p>
<p>✅ Fragilité = perte de poids + fatigue + marche lente.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Chute chez âgé = : A) Banal B) 1ère cause de mort accidentelle C) Rien. Réponse : B</p>
<p><b>Q2 :</b> Confusion = : A) Brutal, heures B) Progressif, années C) Normal. Réponse : A</p>
<p><b>Q3 :</b> Alzheimer = : A) Brutal B) Progressif C) Réversible. Réponse : B</p>
<p><b>Q4 :</b> Escarre = : A) Changer de position toutes les 2h B) Laisser C) Masser. Réponse : A</p>
<p><b>Q5 :</b> Fracture col du fémur = jambe : A) Longue B) Raccourcie et en rotation externe C) Normale. Réponse : B</p>
</div>

{/* ============ COURS N°21 : LES ANTIBIOTIQUES - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>💊 COURS N°21 : LES ANTIBIOTIQUES</h1>
<p style={{ textAlign: "center" }}>Module : Pharmacologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est un antibiotique et comment il tue les bactéries</p>
<p>2. Différencier bactéricide et bactériostatique</p>
<p>3. Citer les 4 grandes familles d'antibiotiques</p>
<p>4. Expliquer l'antibiorésistance et pourquoi elle tue</p>
<p>5. Savoir quand donner et quand ne pas donner un antibiotique</p>
<p>6. Répondre à un cas clinique d'angine</p>

<h2>📖 INTRODUCTION</h2>
<p>Avant les antibiotiques, une simple coupure pouvait tuer. Une pneumonie tuait 1 personne sur 3. En 1928, Fleming découvre la pénicilline par hasard, et la médecine change pour toujours. Mais aujourd'hui, on utilise trop d'antibiotiques, pour des rhumes, pour des virus, on arrête trop tôt, et les bactéries apprennent à résister. En 2050, l'antibiorésistance tuera plus que le cancer si on ne change pas.</p>
<p>Dans ce cours, on va apprendre à utiliser les antibiotiques comme des trésors, pas comme des bonbons.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>Un antibiotique = un médicament qui tue les bactéries ou qui les empêche de se multiplier.</b> Il ne tue que les bactéries. Il ne tue pas les virus (grippe, rhume, COVID), ni les champignons, ni les parasites. Donner un antibiotique pour un virus = inutile + dangereux, car ça crée des résistances.</p>
<p><b>Bactéricide :</b> Il tue la bactérie. Ex : Pénicilline, Céphalosporines.</p>
<p><b>Bactériostatique :</b> Il bloque la multiplication, le corps finit le travail. Ex : Tétracyclines, Macrolides.</p>

<h2>2. ANATOMIE DÉTAILLÉE - COMMENT ÇA TUE ?</h2>
<p>La bactérie est une cellule avec une paroi, une membrane, des ribosomes, de l'ADN. L'antibiotique attaque un point faible :</p>
<p><b>1) La Paroi :</b> Pénicillines, Céphalosporines cassent la paroi, la bactérie explose. C'est comme casser le mur d'une maison.</p>
<p><b>2) Les Ribosomes :</b> Macrolides, Tétracyclines bloquent la fabrication des protéines, la bactérie ne peut plus grandir. C'est comme couper l'usine.</p>
<p><b>3) L'ADN :</b> Fluoroquinolones bloquent la copie de l'ADN, la bactérie ne peut plus se diviser.</p>
<p><b>4) La Membrane :</b> Polymyxines percent la membrane, la bactérie se vide.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Les 4 Grandes Familles :</b></p>
<p><b>Bêta-lactamines :</b> Pénicilline (Amoxicilline), Céphalosporines. Les plus utilisées. Pour angine, otite, pneumonie, infection urinaire. Allergie = urticaire, choc anaphylactique.</p>
<p><b>Macrolides :</b> Azithromycine, Clarithromycine. Pour allergiques à la pénicilline, pour pneumonie atypique, pour IST. Effet : nausées, troubles du goût.</p>
<p><b>Fluoroquinolones :</b> Ciprofloxacine, Lévofloxacine. Pour infections urinaires graves, prostatite. Ne jamais donner chez l'enfant (tendons), ni chez femme enceinte. Effet : rupture de tendon.</p>
<p><b>Tétracyclines :</b> Doxycycline. Pour acné, Lyme, paludisme. Ne jamais donner chez enfant {'<'} 8 ans (dents jaunes), ni femme enceinte.</p>
<p><b>3.2 L'Antibiorésistance :</b></p>
<p>La bactérie apprend à résister : elle fabrique une enzyme qui casse l'antibiotique (bêta-lactamase), elle change sa paroi, elle pompe l'antibiotique dehors. Chaque fois qu'on prend un antibiotique pour rien, ou qu'on arrête trop tôt, on sélectionne les bactéries les plus résistantes. Elles se transmettent entre elles par plasmides. Résultat : plus aucun antibiotique ne marche = retour à 1928.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Quand donner un antibiotique :</b> Fièvre + Pus + Infection bactérienne confirmée : Angine à streptocoque (test +), Pneumonie bactérienne, Infection urinaire, Méningite, Cellulite. Signes de bactérie : pus jaune/vert, CRP élevée, polynucléaires élevés.</p>
<p><b>Quand ne PAS donner :</b> Rhume, Grippe, Bronchite virale, Gastro virale, COVID, Angine virale. Signes de virus : nez qui coule, toux, pas de pus, fièvre modérée, plusieurs personnes malades autour.</p>
<p><b>Effets secondaires :</b> Diarrhée + Mycose (bouche blanche, vagin) + Allergie (urticaire, oedème) + Nausées. Si allergie grave = arrêt + urgence.</p>

<h2>5. EXAMENS</h2>
<p><b>Test rapide angine (TDR) :</b> En 5 min, on sait si c'est streptocoque = antibiotique, ou virus = pas d'antibiotique.</p>
<p><b>ECBU :</b> Examen cytobactériologique des urines, pour infection urinaire.</p>
<p><b>Antibiogramme :</b> On teste quel antibiotique tue la bactérie. C'est l'examen qui guide le traitement.</p>
<p><b>CRP :</b> Protéine qui monte si infection bactérienne. CRP basse = plutôt virus.</p>

<h2>6. TRAITEMENT - LES 5 RÈGLES D'OR</h2>
<p><b>1) Bonne indication :</b> Seulement si bactérie, pas si virus.</p>
<p><b>2) Bonne molécule :</b> Choisir la plus étroite, pas la plus forte. On garde les gros antibiotiques pour les cas graves.</p>
<p><b>3) Bonne dose :</b> Au poids chez l'enfant, à la fonction rénale chez l'âgé. Sous-dosage = résistance.</p>
<p><b>4) Bonne durée :</b> Finir le traitement, même si on va mieux. Arrêter à 2 jours = les bactéries les plus fortes survivent.</p>
<p><b>5) Ne jamais partager :</b> Ne jamais prendre l'antibiotique d'un autre, ne jamais garder pour plus tard.</p>
<p><b>Angine à streptocoque :</b> Amoxicilline 1g x 2/jour pendant 6 jours. Si allergie pénicilline = Azithromycine.</p>

<h2>7. COMPLICATIONS</h2>
<p>Antibiotique pour virus = résistance + diarrhée + mycose, sans bénéfice.</p>
<p>Antibiotique arrêté trop tôt = rechute avec bactérie résistante.</p>
<p>Antibiorésistance = plus aucun traitement = mort pour une simple infection.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Lina, 18 ans, a mal à la gorge depuis 2 jours, fièvre 39°C, amygdales rouges avec du pus blanc, ganglions au cou, pas de toux, pas de nez qui coule. Son frère a eu la même chose la semaine dernière, il a pris de l'amoxicilline et il va mieux.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ? Pourquoi ?</p>
<p>Q2 : Quel examen tu demandes ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Angine à streptocoque probable.</b> Pourquoi ? Fièvre élevée + mal de gorge + pus sur amygdales + ganglions + pas de toux + pas de rhume = score de Centor élevé = bactérie, pas virus. Un virus donnerait toux + rhume.</p>
<p><b>R2 : Test rapide angine (TDR). Si + = streptocoque = antibiotique. Si - = virus = pas d'antibiotique.</b></p>
<p><b>R3 : Si TDR + : Amoxicilline 1g x 2/jour pendant 6 jours + Paracétamol pour fièvre + Boire beaucoup + Repos. Expliquer : finir le traitement même si on va mieux, ne pas partager, ne pas prendre pour un rhume. Si TDR - : pas d'antibiotique, seulement paracétamol + repos.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Antibiotique = bactéries seulement, jamais virus.</p>
<p>✅ Bactéricide = tue. Bactériostatique = bloque.</p>
<p>✅ Finir le traitement, même si on va mieux.</p>
<p>✅ TDR angine = on ne devine pas, on teste.</p>
<p>✅ Résistance = bactérie qui apprend, à cause du mauvais usage.</p>
<p>✅ Ne jamais prendre l'antibiotique d'un autre.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Antibiotique tue : A) Virus B) Bactéries C) Les deux. Réponse : B</p>
<p><b>Q2 :</b> Rhume = : A) Antibiotique B) Pas d'antibiotique C) 2 antibiotiques. Réponse : B</p>
<p><b>Q3 :</b> On arrête l'antibiotique : A) Quand on va mieux B) À la fin du traitement C) Après 1 jour. Réponse : B</p>
<p><b>Q4 :</b> Angine streptocoque = : A) Amoxicilline B) Rien C) Vitamine. Réponse : A</p>
<p><b>Q5 :</b> Résistance = : A) Bactérie qui résiste B) Patient qui résiste C) Médecin qui résiste. Réponse : A</p>
</div>

{/* ============ COURS N°22 : LA VACCINATION - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>💉 COURS N°22 : LA VACCINATION</h1>
<p style={{ textAlign: "center" }}>Module : Immunologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer comment un vaccin protège</p>
<p>2. Différencier les types de vaccins : vivant, inactivé, ARNm</p>
<p>3. Expliquer l'immunité collective</p>
<p>4. Citer le calendrier vaccinal de base</p>
<p>5. Répondre aux idées reçues sur les vaccins</p>
<p>6. Répondre à un cas clinique de vaccination</p>

<h2>📖 INTRODUCTION</h2>
<p>La vaccination a sauvé plus de vies que toutes les autres interventions médicales réunies. La variole, qui tuait 300 millions de personnes, a disparu grâce au vaccin. La polio, qui paralysait des milliers d'enfants, est presque disparue. Pourtant, on entend beaucoup de fausses informations. Un vaccin, ce n'est pas une injection magique, c'est un entraînement pour ton immunité.</p>
<p>Dans ce cours, on va comprendre, avec des faits, sans peur.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>Un vaccin = un produit qui entraîne le système immunitaire à reconnaître un microbe, sans provoquer la maladie.</b> On injecte une version affaiblie, tuée, ou juste un morceau du microbe. Le corps fabrique des anticorps et des cellules mémoires. Quand le vrai microbe arrive, le corps le reconnaît et le détruit en quelques heures, avant qu'il ne rende malade.</p>
<p>C'est comme un entraînement de foot avant le match.</p>

<h2>2. ANATOMIE DÉTAILLÉE - L'IMMUNITÉ</h2>
<p><b>Les Anticorps :</b> Des protéines qui collent au microbe et le neutralisent. Fabriqués par les lymphocytes B.</p>
<p><b>Les Cellules Mémoires :</b> Des lymphocytes qui se souviennent du microbe pendant des années, parfois toute la vie. C'est pour ça que certains vaccins protègent à vie.</p>
<p><b>Les Lymphocytes T :</b> Ils tuent les cellules infectées. Essentiels pour les virus.</p>
<p><b>Les 3 réponses :</b> 1ère dose = le corps apprend lentement. 2ème dose = rappel, réponse plus forte. Rappel des années après = la mémoire se réveille.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Les Types de Vaccins :</b></p>
<p><b>Vaccin vivant atténué :</b> Microbe vivant mais affaibli. Ex : ROR (rougeole, oreillons, rubéole), BCG. Très efficace, mais interdit chez immunodéprimé et femme enceinte.</p>
<p><b>Vaccin inactivé :</b> Microbe tué. Ex : Polio injectable, Hépatite A. Plus sûr, mais il faut des rappels.</p>
<p><b>Vaccin à ARNm :</b> On injecte juste le mode d'emploi pour fabriquer un morceau du virus. Le corps fabrique le morceau, puis l'immunité apprend. Ex : COVID Pfizer, Moderna. L'ARNm ne touche pas l'ADN, il disparaît en quelques jours.</p>
<p><b>Vaccin anatoxine :</b> On injecte la toxine rendue inoffensive. Ex : Tétanos, Diphtérie.</p>
<p><b>3.2 L'Immunité Collective :</b></p>
<p>Si 95% des gens sont vaccinés, le virus ne trouve personne à infecter, il disparaît. Les bébés trop petits, les malades qui ne peuvent pas se vacciner, sont protégés par les autres. Se vacciner, c'est se protéger soi + protéger les autres. Si on descend en dessous de 90%, les maladies reviennent : c'est ce qui se passe avec la rougeole en ce moment.</p>
<h2>4. SIGNES CLINIQUES - EFFETS SECONDAIRES NORMAUX</h2>
<p><b>Normaux, 24-48h :</b> Douleur au point d'injection + Rougeur + Petite fièvre + Fatigue + Mal de tête. C'est le signe que l'immunité travaille. Paracétamol si besoin, repos.</p>
<p><b>Anormaux - Urgence :</b> Oedème du visage + Difficulté à respirer + Urticaire généralisée dans les 15 min = choc anaphylactique. C'est pour ça qu'on attend 15 min après le vaccin. C'est très rare : 1 cas sur 1 million.</p>
<p><b>Ce que le vaccin ne fait PAS :</b> Il ne donne pas la maladie (sauf vaccin vivant très rare), il ne change pas l'ADN, il ne rend pas stérile, il ne cause pas l'autisme (étude frauduleuse de 1998, retirée, jamais reproduite).</p>

<h2>5. EXAMENS</h2>
<p><b>Carnet de vaccination :</b> L'examen le plus important. Vérifier ce qui est fait, ce qui manque, ce qui est à rappeler.</p>
<p><b>Sérologie :</b> Dosage des anticorps pour vérifier si on est protégé (ex : hépatite B, rubéole chez femme enceinte).</p>

<h2>6. TRAITEMENT - CALENDRIER VACCINAL DE BASE</h2>
<p><b>Naissance :</b> BCG + Hépatite B (1ère dose).</p>
<p><b>2, 4, 6 mois :</b> DTC (Diphtérie, Tétanos, Coqueluche) + Polio + Hib + Hépatite B + Pneumocoque.</p>
<p><b>9 mois :</b> Rougeole. <b>12 mois :</b> ROR (Rougeole, Oreillons, Rubéole).</p>
<p><b>18 mois :</b> Rappel DTC + Polio.</p>
<p><b>6 ans :</b> Rappel DTC + Polio.</p>
<p><b>Adolescent :</b> HPV (contre cancer du col de l'utérus) + Rappel Tétanos.</p>
<p><b>Adulte :</b> Rappel Tétanos tous les 10 ans. Grippe chaque année si âgé ou malade chronique. COVID selon recommandations.</p>
<p><b>Règles :</b> Ne jamais vacciner si fièvre forte. Attendre 15 min après. Noter dans le carnet. Expliquer les effets secondaires normaux.</p>

<h2>7. COMPLICATIONS</h2>
<p>Non vacciné = rougeole = pneumonie + encéphalite + mort. Tétanos = mort. Polio = paralysie à vie.</p>
<p>Couverture vaccinale qui baisse = retour des épidémies.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Madame Mariem, 28 ans, enceinte de 2 mois, vient car elle ne sait pas si elle est vaccinée contre la rubéole. Elle a entendu que le vaccin donne l'autisme, elle a peur. Son premier enfant, 2 ans, n'a pas eu son ROR car elle avait peur. Elle demande si elle doit vacciner son enfant et elle-même.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quels sont les risques de la rubéole pendant la grossesse ?</p>
<p>Q2 : Que répondre à la peur de l'autisme ?</p>
<p>Q3 : Que faire pour elle et pour son enfant ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Rubéole pendant grossesse = malformations graves :</b> Surdité, cécité, retard mental, malformation cardiaque. C'est pour ça qu'on vaccine avant la grossesse. Pendant la grossesse, on ne peut pas donner le ROR (vaccin vivant), on fait une sérologie pour vérifier si elle est déjà protégée.</p>
<p><b>R2 : L'étude de 1998 qui liait ROR et autisme était frauduleuse, retirée, jamais reproduite.</b> Des millions d'enfants étudiés depuis : aucun lien. Le vaccin ne cause pas l'autisme. Ce qui cause l'autisme, c'est génétique + environnement prénatal, pas le vaccin.</p>
<p><b>R3 : Pour elle : Sérologie rubéole maintenant, vaccination ROR après l'accouchement si non protégée, ne jamais vacciner pendant la grossesse. Pour son enfant de 2 ans : Vacciner ROR dès maintenant, rattrapage, expliquer les effets normaux (petite fièvre, douleur), rester 15 min. Expliquer avec bienveillance, sans juger, avec des faits.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Vaccin = entraînement de l'immunité, pas maladie.</p>
<p>✅ ARNm ne touche pas l'ADN, il disparaît en quelques jours.</p>
<p>✅ Immunité collective = 95% pour protéger les fragiles.</p>
<p>✅ ROR = vivant, interdit pendant grossesse et immunodéprimé.</p>
<p>✅ Effets normaux = douleur + petite fièvre 24-48h.</p>
<p>✅ Attendre 15 min après chaque vaccin.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Vaccin = : A) Maladie B) Entraînement de l'immunité C) Antibiotique. Réponse : B</p>
<p><b>Q2 :</b> ARNm : A) Change l'ADN B) Disparaît en quelques jours C) Reste à vie. Réponse : B</p>
<p><b>Q3 :</b> Immunité collective = : A) 50% B) 95% C) 10%. Réponse : B</p>
<p><b>Q4 :</b> ROR pendant grossesse = : A) Oui B) Non, vaccin vivant C) Oui si peur. Réponse : B</p>
<p><b>Q5 :</b> Après vaccin, on attend : A) 0 min B) 15 min C) 2h. Réponse : B</p>
</div>

{/* ============ COURS N°23 : LE DIABÈTE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🩸 COURS N°23 : LE DIABÈTE</h1>
<p style={{ textAlign: "center" }}>Module : Endocrinologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer le rôle de l'insuline et du glucose</p>
<p>2. Différencier diabète type 1, type 2, gestationnel</p>
<p>3. Reconnaître les signes d'hyperglycémie et d'hypoglycémie</p>
<p>4. Expliquer l'HbA1c et les seuils diagnostiques</p>
<p>5. Savoir agir devant un coma hypoglycémique</p>
<p>6. Répondre à un cas clinique de diabète type 2</p>

<h2>📖 INTRODUCTION</h2>
<p>1 adulte sur 10 dans le monde est diabétique. En Tunisie, 1 adulte sur 5. Le diabète ne fait pas mal au début, il est silencieux, mais il détruit lentement les yeux, les reins, le coeur, les pieds. C'est la 1ère cause d'amputation, de cécité, d'insuffisance rénale. Pourtant, il est évitable et contrôlable. Tout se joue sur le sucre, l'insuline, et les habitudes.</p>
<p>Dans ce cours, on va comprendre le diabète pour le prévenir et le traiter.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>Le diabète = une hyperglycémie chronique, c'est-à-dire trop de sucre dans le sang, en permanence.</b> Normal : glycémie à jeun 0,70 - 1,10 g/l. Diabète : glycémie à jeun {'>'}= 1,26 g/l à 2 reprises, ou glycémie quelconque {'>'}= 2 g/l + symptômes, ou HbA1c {'>'}= 6,5%.</p>
<p>Le sucre vient de l'alimentation. L'insuline, fabriquée par le pancréas, est la clé qui ouvre les cellules pour faire entrer le sucre. Sans insuline, ou si la clé ne marche plus, le sucre reste dans le sang et abîme tout.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LE PANCRÉAS</h2>
<p>Le pancréas est derrière l'estomac. Il a 2 fonctions : Exocrine (enzymes pour digérer) et Endocrine (hormones). Les îlots de Langerhans fabriquent : Insuline (fait baisser le sucre) et Glucagon (fait monter le sucre). C'est un thermostat : insuline quand trop de sucre, glucagon quand pas assez.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Diabète Type 1 :</b></p>
<p>Le système immunitaire détruit le pancréas. Plus d'insuline du tout. Enfant, adolescent, maigre, soif énorme, urine beaucoup, maigrit vite, cétone. Traitement : Insuline à vie, obligatoire, sinon coma et mort.</p>
<p><b>3.2 Diabète Type 2 :</b></p>
<p>Le plus fréquent, 90% des cas. Le pancréas fabrique de l'insuline, mais les cellules ne répondent plus = insulinorésistance. Causes : obésité, sédentarité, âge, génétique. Adulte de plus de 40 ans, en surpoids, silencieux pendant des années. Traitement : Régime + Sport + Metformine, puis insuline si échec.</p>
<p><b>3.3 Diabète Gestationnel :</b></p>
<p>Pendant la grossesse, les hormones bloquent l'insuline. Sucre trop haut = bébé trop gros + risque pour la mère. Il disparaît après l'accouchement, mais la mère aura un diabète type 2 plus tard dans 50% des cas.</p>
<p><b>3.4 Hypoglycémie vs Hyperglycémie :</b></p>
<p>Hyperglycémie : sucre trop haut, lent, jours/semaines. Hypoglycémie : sucre trop bas {'<'} 0,70 g/l, brutal, minutes. C'est l'urgence : confusion, sueurs, tremblements, coma. Cause : trop d'insuline, pas mangé, trop de sport.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Hyperglycémie - Les 3 P :</b> Polyurie (urine beaucoup) + Polydipsie (soif énorme) + Polyphagie (mange beaucoup mais maigrit) + Fatigue + Vision floue + Infections à répétition (mycoses, furoncles) + Plaies qui cicatrisent mal.</p>
<p><b>Hypoglycémie - Brutal, en minutes :</b> Sueurs + Tremblements + Faim + Palpitations + Confusion + Agitation + Puis coma. C'est l'urgence la plus dangereuse chez le diabétique. Règle : si on hésite entre hypo et hyper chez un inconscient, on donne du sucre, car l'hypo tue en minutes, l'hyper en jours.</p>
<p><b>Pied diabétique :</b> Perte de sensibilité (ne sent plus la blessure) + Mauvaise circulation + Infection = plaie qui ne guérit pas = amputation si non traitée. Il faut regarder les pieds à chaque visite.</p>

<h2>5. EXAMENS</h2>
<p><b>Glycémie à jeun :</b> Normale 0,70 - 1,10 g/l. Diabète {'>'}= 1,26 g/l à 2 reprises. Prédiabète 1,10 - 1,26 g/l.</p>
<p><b>HbA1c :</b> Moyenne du sucre sur 3 mois. Normale {'<'} 5,7%. Prédiabète 5,7 - 6,4%. Diabète {'>'}= 6,5%. Cible chez diabétique : {'<'} 7%.</p>
<p><b>Bandelette urinaire :</b> Sucre + Cétones dans les urines = acidocétose.</p>
<p><b>Bilan des complications :</b> Fond d'oeil (rétinopathie), Créatinine + Microalbuminurie (rein), ECG (coeur), Examen des pieds.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Hypoglycémie - Conscient :</b> Règle des 15 : 15g de sucre rapide (3 morceaux de sucre / 1 verre de jus) + attendre 15 min + recontrôler + si toujours bas, reprendre 15g + puis sucre lent (pain).</p>
<p><b>Hypoglycémie - Inconscient :</b> Ne jamais donner à boire, risque de fausse route. Allonger en PLS + Glucagon IM ou Glucose IV par les secours + Appeler urgences.</p>
<p><b>Diabète Type 1 :</b> Insuline à vie + Autosurveillance + Éducation. Sans insuline = coma acidocétosique = mort.</p>
<p><b>Diabète Type 2 :</b> 1) Régime + Sport 30 min/jour + Perte de poids 2) Metformine 3) Puis autres antidiabétiques 4) Insuline si échec. 5) Traiter aussi tension + cholestérol, car le diabétique meurt surtout d'infarctus et d'AVC.</p>
<p><b>Conseils pieds :</b> Laver tous les jours, bien sécher, ne jamais marcher pieds nus, couper les ongles droit, consulter si plaie, même petite.</p>

<h2>7. COMPLICATIONS</h2>
<p>Hyperglycémie chronique = Microangiopathie : Yeux (cécité) + Reins (dialyse) + Nerfs (neuropathie) + Macroangiopathie : Coeur (infarctus) + Cerveau (AVC) + Pieds (amputation).</p>
<p>Hypoglycémie sévère = coma + mort cérébrale en minutes.</p>
<p>Acidocétose = coma + mort si non traitée.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Monsieur Mohamed, 52 ans, 95 kg pour 1,70 m, vient pour fatigue depuis 3 mois, il urine beaucoup la nuit, il a très soif, il a perdu 5 kg sans régime, sa plaie au pied ne guérit pas depuis 2 semaines. Bilan : Glycémie à jeun 2,10 g/l, HbA1c 9,2%, Tension 15/9, Cholestérol élevé.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ? Pourquoi ?</p>
<p>Q2 : Quels examens complémentaires tu demandes ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Diabète Type 2 décompensé.</b> Pourquoi ? 52 ans + surpoids + fatigue + polyurie + polydipsie + amaigrissement + plaie qui ne guérit pas + glycémie 2,10 {'>'} 1,26 + HbA1c 9,2% {'>'} 6,5% = diabète. Type 2 car âge + surpoids + début lent, pas type 1.</p>
<p><b>R2 : Glycémie à jeun de confirmation + HbA1c déjà faite + Fond d'oeil + Créatinine + Microalbuminurie + ECG + Examen des pieds + Bilan lipidique.</b></p>
<p><b>R3 : 1) Urgences / suivi rapproché, pas d'acidocétose ? 2) Régime : arrêter sodas, sucre, fast-food 3) Marche 30 min/jour 4) Metformine + Traitement tension + cholestérol 5) Soins du pied : pansement, ne pas marcher pieds nus 6) Éducation : autosurveillance, signes d'hypo, pieds 7) Objectif HbA1c {'<'} 7% en 3 mois.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Diabète = glycémie à jeun {'>'}= 1,26 g/l ou HbA1c {'>'}= 6,5%.</p>
<p>✅ Insuline = clé qui fait entrer le sucre. Sans elle = sucre dans le sang.</p>
<p>✅ Type 1 = pas d'insuline, enfant, insuline à vie. Type 2 = résistance, 90%, adulte, régime + Metformine.</p>
<p>✅ Hypo {'<'} 0,70 g/l = urgence, sueurs + confusion. Règle des 15.</p>
<p>✅ Inconscient diabétique = on donne du sucre, l'hypo tue en minutes.</p>
<p>✅ Pied diabétique = regarder, laver, jamais pieds nus.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Diabète = glycémie à jeun : A) 0,90 B) 1,26 et plus C) 0,50. Réponse : B</p>
<p><b>Q2 :</b> HbA1c diabète = : A) 5% B) 6,5% et plus C) 4%. Réponse : B</p>
<p><b>Q3 :</b> Hypoglycémie = : A) 2 g/l B) Moins de 0,70 g/l C) 1 g/l. Réponse : B</p>
<p><b>Q4 :</b> Type 1 = : A) Pas d'insuline B) Trop d'insuline C) Rien. Réponse : A</p>
<p><b>Q5 :</b> Inconscient diabétique, on : A) Donne à boire B) Ne donne rien à boire, PLS + secours C) Attend. Réponse : B</p>
</div>

{/* ============ COURS N°24 : L'HYPERTENSION - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>❤️ COURS N°24 : L'HYPERTENSION</h1>
<p style={{ textAlign: "center" }}>Module : Cardiologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la tension artérielle : systolique / diastolique</p>
<p>2. Donner les seuils : normale, hypertension, urgence</p>
<p>3. Expliquer pourquoi l'hypertension est silencieuse et tueuse</p>
<p>4. Citer les facteurs de risque et les organes cibles</p>
<p>5. Savoir mesurer une tension et reconnaître une urgence hypertensive</p>
<p>6. Répondre à un cas clinique d'hypertension</p>

<h2>📖 INTRODUCTION</h2>
<p>1 adulte sur 3 est hypertendu. La moitié ne le sait pas. L'hypertension ne fait pas mal, elle ne gratte pas, elle ne fatigue pas au début. Mais chaque jour, elle abîme le coeur, le cerveau, les reins, les yeux. C'est la 1ère cause d'AVC et d'infarctus. On l'appelle le tueur silencieux. Heureusement, elle se mesure en 2 minutes, avec un brassard, et elle se traite.</p>
<p>Dans ce cours, on va apprendre à la démasquer.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La tension artérielle = la pression du sang sur les parois des artères.</b> On l'exprime en 2 chiffres : 120/80. Le 1er, la systolique, c'est quand le coeur se contracte et pousse le sang. Le 2ème, la diastolique, c'est quand le coeur se relâche.</p>
<p><b>Normale :</b> {'<'} 120/80. <b>Normale haute :</b> 120-139 / 80-89. <b>Hypertension :</b> {'>'}= 140/90 à 2 consultations. <b>Urgence hypertensive :</b> {'>'}= 180/120 + symptômes (maux de tête, vision floue, douleur thoracique) = urgence.</p>
<p>L'hypertension, ce n'est pas être nerveux. C'est une pression trop haute, en permanence.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LE SYSTÈME DE PRESSION</h2>
<p><b>Le Coeur :</b> La pompe. Plus il pompe fort, plus la pression monte.</p>
<p><b>Les Artères :</b> Les tuyaux. Si elles sont rigides (âge, cholestérol), la pression monte.</p>
<p><b>Les Reins :</b> Ils régulent l'eau et le sel. Trop de sel = trop d'eau retenue = plus de volume = plus de pression.</p>
<p><b>Le Système Rénine-Angiotensine :</b> Quand la pression baisse, le rein fabrique de la rénine, qui fabrique de l'angiotensine, qui serre les vaisseaux et retient le sel = la pression remonte. C'est ce système que bloquent beaucoup de médicaments.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Hypertension Essentielle (95% des cas) :</b></p>
<p>Pas de cause unique. C'est sel + obésité + sédentarité + âge + génétique + stress + alcool + tabac. Les artères se rigidifient, le coeur travaille plus, il grossit, il se fatigue.</p>
<p><b>3.2 Hypertension Secondaire (5%) :</b></p>
<p>Une cause précise : maladie du rein, sténose de l'artère rénale, hyperthyroïdie, phéochromocytome, médicaments (pilule, cortisone), grossesse (pré-éclampsie). Chez le jeune de moins de 30 ans hypertendu, il faut chercher une cause secondaire.</p>
<p><b>3.3 Les Organes Cibles :</b></p>
<p>Le coeur : hypertrophie, infarctus, insuffisance cardiaque. Le cerveau : AVC, démence. Le rein : insuffisance rénale, dialyse. Les yeux : rétinopathie, cécité. Les artères : anévrisme, artérite.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Le plus souvent : AUCUN symptôme.</b> C'est pour ça qu'on la rate. On la découvre par hasard, en mesurant la tension.</p>
<p><b>Parfois :</b> Maux de tête le matin + Vertiges + Bourdonnements d'oreilles + Saignement de nez + Fatigue + Vision floue. Mais ces signes ne sont pas fiables, il ne faut pas attendre d'avoir mal pour mesurer.</p>
<p><b>Urgence hypertensive :</b> Tension {'>'}= 180/120 + Maux de tête violent + Vision floue / perte de vision + Douleur thoracique + Confusion + Essoufflement = urgence, appeler les secours, ne pas faire baisser trop vite seul.</p>
<p><b>Comment bien mesurer :</b> Repos 5 min + Assis, dos appuyé, pieds au sol + Bras au niveau du coeur + Pas de café, pas de cigarette 30 min avant + 2 mesures à 1 min d'intervalle + Mesurer aux 2 bras la 1ère fois.</p>

<h2>5. EXAMENS</h2>
<p><b>Mesure de la tension :</b> L'examen de base, 2 consultations pour confirmer.</p>
<p><b>MAPA :</b> Tension sur 24h, avec un appareil automatique, pour voir si elle monte la nuit, et pour éliminer l'effet blouse blanche (tension qui monte juste chez le médecin).</p>
<p><b>Bilan des organes cibles :</b> ECG + Échographie coeur (hypertrophie) + Créatinine + Microalbuminurie (rein) + Fond d'oeil (yeux) + Glycémie + Cholestérol.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Hygiène de vie - 1ère ligne, pour tous :</b> 1) Moins de sel : moins de 5g/jour, pas de sel à table, attention pain, fromage, charcuterie 2) Perdre du poids si surpoids 3) Marche 30 min/jour 4) Arrêter tabac + alcool 5) Manger légumes, fruits, moins de fritures.</p>
<p><b>Médicaments :</b> On commence souvent par 1 médicament, puis on augmente. Familles : IEC (Enalapril) + ARA2 (Losartan) + Diurétiques (Hydrochlorothiazide) + Inhibiteurs calciques (Amlodipine) + Bêtabloquants. Il faut les prendre tous les jours, à vie, même si on se sent bien. Arrêter d'un coup = rebond = AVC.</p>
<p><b>Règle :</b> On ne traite pas un chiffre, on traite un risque. Tension 150/95 + diabète + tabac = risque plus élevé que tension 150/95 seule.</p>

<h2>7. COMPLICATIONS</h2>
<p>Hypertension non traitée = AVC + Infarctus + Insuffisance cardiaque + Insuffisance rénale (dialyse) + Cécité + Anévrisme.</p>
<p>Traitement arrêté = urgence hypertensive = AVC hémorragique.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Madame Aïcha, 58 ans, 92 kg, vient pour un bilan. Elle n'a aucun symptôme. Elle mange très salé, elle ne fait pas de sport, son père est hypertendu. Tension mesurée : 165/100 à 2 consultations. Bilan : Glycémie 1,30 g/l, Cholestérol élevé, Créatinine normale, ECG normal.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Quels examens complémentaires tu demandes ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Hypertension essentielle grade 2 + Syndrome métabolique.</b> Pourquoi ? Tension 165/100 {'>'}= 140/90 à 2 consultations = hypertension. Essentielle car 58 ans + surpoids + sel + antécédents familiaux, pas de cause secondaire évidente. Associée à diabète + cholestérol = risque cardiovasculaire élevé.</p>
<p><b>R2 : MAPA 24h + Fond d'oeil + Échographie coeur + Microalbuminurie + Bilan complet.</b></p>
<p><b>R3 : 1) Hygiène de vie : moins de sel, perdre du poids, marche 30 min/jour, arrêter tabac 2) Médicament : IEC ou Amlodipine, tous les jours, à vie 3) Traiter diabète + cholestérol 4) Contrôle tension à domicile, carnet de tension 5) Expliquer : pas de symptômes ne veut pas dire pas malade, ne jamais arrêter le traitement même si on se sent bien.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Hypertension = {'>'}= 140/90 à 2 consultations.</p>
<p>✅ Systolique = coeur qui pousse. Diastolique = coeur qui se relâche.</p>
<p>✅ Le plus souvent : aucun symptôme = tueur silencieux.</p>
<p>✅ Sel = 1er ennemi, moins de 5g/jour.</p>
<p>✅ Traitement = tous les jours, à vie, ne jamais arrêter d'un coup.</p>
<p>✅ Urgence = {'>'}= 180/120 + symptômes = secours.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Hypertension = : A) 120/80 B) 140/90 et plus C) 100/60. Réponse : B</p>
<p><b>Q2 :</b> Systolique = : A) Coeur qui se relâche B) Coeur qui se contracte C) Rien. Réponse : B</p>
<p><b>Q3 :</b> Hypertension, le plus souvent : A) Douleur B) Aucun symptôme C) Fièvre. Réponse : B</p>
<p><b>Q4 :</b> Sel par jour = : A) 20g B) Moins de 5g C) 50g. Réponse : B</p>
<p><b>Q5 :</b> Urgence = : A) 120/80 B) 180/120 + symptômes C) 130/85. Réponse : B</p>
</div>

{/* ============ COURS N°25 : L'ASTHME - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🫁 COURS N°25 : L'ASTHME</h1>
<p style={{ textAlign: "center" }}>Module : Pneumologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est l'asthme : inflammation + bronchoconstriction</p>
<p>2. Différencier asthme et BPCO</p>
<p>3. Reconnaître une crise d'asthme et ses signes de gravité</p>
<p>4. Différencier traitement de fond et traitement de crise</p>
<p>5. Savoir agir devant une crise d'asthme</p>
<p>6. Répondre à un cas clinique de crise d'asthme</p>

<h2>📖 INTRODUCTION</h2>
<p>300 millions de personnes dans le monde sont asthmatiques. Un enfant sur 10. L'asthme ne se guérit pas, mais il se contrôle. Un asthmatique bien traité vit normalement, fait du sport, dort bien. Un asthmatique mal traité fait des crises la nuit, rate l'école, va aux urgences. La différence, c'est de comprendre les bronches et les 2 types de pompes.</p>
<p>Dans ce cours, on va apprendre à respirer.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>L'asthme = une inflammation chronique des bronches, qui deviennent hyperréactives et qui se resserrent par crises.</b> Entre les crises, les bronches sont presque normales. Pendant la crise, 3 choses se passent en même temps : 1) Inflammation (bronches gonflées) 2) Bronchoconstriction (muscles autour des bronches se serrent) 3) Hypersécrétion de mucus (bronches bouchées). Résultat : l'air entre difficilement, surtout l'air qui sort = sifflement.</p>
<p>C'est une maladie réversible, contrairement à la BPCO qui est irréversible.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LES BRONCHES</h2>
<p>Trachée → Bronches → Bronchioles → Alvéoles. Les bronches sont entourées de muscles lisses. Dans l'asthme, ces muscles se contractent trop vite, et la paroi est gonflée par l'inflammation. Les alvéoles, elles, sont normales. C'est pour ça que l'asthme se traite avec des médicaments inhalés qui vont directement dans les bronches.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Les Déclencheurs :</b></p>
<p>Poussière + Acariens + Pollen + Poils de chat/chien + Fumée de cigarette + Air froid + Effort + Stress + Infection virale (rhume) + Allergie. Chaque asthmatique a ses déclencheurs. Il faut les repérer et les éviter.</p>
<p><b>3.2 Asthme vs BPCO :</b></p>
<p>Asthme : Jeune, allergique, crises par épisodes, réversible, sifflement la nuit. BPCO : Âgé, fumeur, essoufflement permanent, irréversible, toux grasse le matin. Asthme = jeune qui siffle la nuit. BPCO = vieux fumeur qui tousse le matin.</p>
<p><b>3.3 La Crise :</b></p>
<p>Le déclencheur arrive → Bronches se resserrent → Air bloqué → On tousse, on siffle, on est essoufflé, surtout pour expirer. Si la crise ne s'arrête pas = état de mal asthmatique = urgence, les bronches ne répondent plus aux pompes.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Crise d'asthme :</b> Toux sèche + Sifflement (wheezing) surtout à l'expiration + Essoufflement + Oppression thoracique + La nuit ou tôt le matin. Entre les crises, souvent rien.</p>
<p><b>Signes de gravité - Urgence :</b> Ne peut plus parler en phrases complètes + Ne peut plus s'allonger + Lèvres bleues + Pouls rapide + Tirage + Sifflement qui disparaît (plus d'air qui passe = pire) + Somnolence = état de mal asthmatique = appeler les secours.</p>
<p><b>Facteurs qui aggravent :</b> Ne pas prendre son traitement de fond + Fumée + Infection + Air froid.</p>

<h2>5. EXAMENS</h2>
<p><b>Débitmètre de pointe (Peak Flow) :</b> On souffle fort dedans, ça mesure la vitesse de l'air. En crise, il chute. On suit la courbe à domicile.</p>
<p><b>Spirométrie (EFR) :</b> On souffle dans une machine, on mesure VEMS. Dans l'asthme, VEMS baisse en crise et remonte après Ventoline = réversible. Dans la BPCO, il ne remonte pas.</p>
<p><b>Test allergique :</b> Pour trouver les déclencheurs : acariens, pollen, poils.</p>

<h2>6. TRAITEMENT - LES 2 POMPES À NE JAMAIS CONFONDRE</h2>
<p><b>Pompe BLEUE - Crise :</b> Ventoline (Salbutamol). Elle ouvre les bronches en 5 min. C'est le secours. On l'utilise en crise, pas tous les jours. Si on l'utilise plus de 2 fois par semaine = asthme mal contrôlé.</p>
<p><b>Pompe MARRON / ORANGE - Fond :</b> Corticoïde inhalé (Béclométhasone, Budésonide). Elle calme l'inflammation, tous les jours, même si on se sent bien. C'est elle qui empêche les crises. Il faut se rincer la bouche après, pour éviter la mycose.</p>
<p><b>Crise - Que faire :</b> 1) Rester calme, s'asseoir, ne pas s'allonger 2) 2 bouffées de Ventoline + chambre d'inhalation 3) Attendre 15 min, si pas mieux, reprendre 2 bouffées 4) Si toujours pas mieux ou signes de gravité = urgences + oxygène + corticoïdes par voie générale.</p>
<p><b>Éviter les déclencheurs :</b> Housse anti-acariens, pas de tapis, pas de fumée, pas d'animaux dans la chambre, aérer.</p>

<h2>7. COMPLICATIONS</h2>
<p>Crise non traitée = état de mal asthmatique = arrêt respiratoire = mort.</p>
<p>Asthme mal contrôlé = nuits sans sommeil + absentéisme scolaire + retard de croissance si corticoïdes oraux en excès.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Yasmine, 10 ans, asthmatique connue, vient aux urgences à 2h du matin. Depuis 2 jours, elle a un rhume. Cette nuit, elle tousse beaucoup, elle siffle, elle est essoufflée, elle ne peut pas parler en phrases complètes, elle ne peut pas s'allonger. Sa maman dit qu'elle n'a pas pris sa pompe marron depuis 1 mois car elle allait bien. Elle a pris 4 bouffées de Ventoline, sans amélioration.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Quels sont les signes de gravité ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Crise d'asthme sévère, déclenchée par infection virale + arrêt du traitement de fond.</b> Pourquoi ? Asthmatique + rhume + toux + sifflement + essoufflement nocturne + Ventoline inefficace = crise sévère. L'arrêt de la pompe marron a laissé l'inflammation revenir.</p>
<p><b>R2 : Ne peut pas parler en phrases + ne peut pas s'allonger + Ventoline inefficace = gravité. Il faut hospitaliser.</b></p>
<p><b>R3 : 1) Urgences, oxygène, position assise 2) Nébulisation de Ventoline + Corticoïdes par voie générale 3) Surveiller Peak Flow, saturation 4) Après crise : reprendre traitement de fond tous les jours + Éducation : pompe marron tous les jours même si on va bien, pompe bleue seulement en crise, éviter déclencheurs, plan d'action écrit.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Asthme = inflammation + bronchoconstriction + mucus, réversible.</p>
<p>✅ Pompe BLEUE = crise, ouvre en 5 min. Pompe MARRON = fond, tous les jours.</p>
<p>✅ Sifflement qui disparaît en crise = pire, plus d'air qui passe.</p>
<p>✅ Ventoline plus de 2 fois/semaine = asthme mal contrôlé.</p>
<p>✅ Se rincer la bouche après corticoïde inhalé.</p>
<p>✅ Asthme = jeune qui siffle la nuit. BPCO = vieux fumeur qui tousse le matin.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Asthme = : A) Irréversible B) Réversible C) Infection. Réponse : B</p>
<p><b>Q2 :</b> Pompe bleue = : A) Fond B) Crise C) Rien. Réponse : B</p>
<p><b>Q3 :</b> Pompe marron = : A) Crise B) Fond, tous les jours C) Rien. Réponse : B</p>
<p><b>Q4 :</b> Sifflement qui disparaît = : A) Guérison B) Gravité C) Rien. Réponse : B</p>
<p><b>Q5 :</b> Asthme vs BPCO, asthme = : A) Vieux fumeur B) Jeune allergique, réversible C) Infection. Réponse : B</p>
</div>

{/* ============ COURS N°26 : L'ANÉMIE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🩸 COURS N°26 : L'ANÉMIE</h1>
<p style={{ textAlign: "center" }}>Module : Hématologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est l'anémie : manque d'hémoglobine</p>
<p>2. Expliquer le rôle du fer, de la B12, des folates</p>
<p>3. Différencier anémie ferriprive, B12, hémolytique, drépanocytose</p>
<p>4. Reconnaître les signes d'anémie</p>
<p>5. Savoir interpréter une NFS : Hb, VGM, ferritine</p>
<p>6. Répondre à un cas clinique d'anémie ferriprive</p>

<h2>📖 INTRODUCTION</h2>
<p>1 personne sur 4 dans le monde est anémique. Chez les femmes et les enfants, c'est 1 sur 2. L'anémie ne tue pas d'un coup, elle fatigue lentement, elle fait mal au coeur, elle empêche l'enfant d'apprendre, elle rend la grossesse dangereuse. Pourtant, la cause la plus fréquente, le manque de fer, se traite avec des comprimés à quelques dinars. Il faut juste savoir la reconnaître.</p>
<p>Dans ce cours, on va apprendre à voir la pâleur.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>L'anémie = diminution de l'hémoglobine dans le sang, donc moins d'oxygène transporté.</b> Hémoglobine normale : Homme 13-17 g/dl, Femme 12-15 g/dl, Enfant 11-14 g/dl. Anémie : Homme {'<'} 13 g/dl, Femme {'<'} 12 g/dl. L'hémoglobine est dans les globules rouges, elle porte l'oxygène grâce au fer. Sans fer, pas d'hémoglobine. Sans hémoglobine, pas d'oxygène.</p>
<p>L'anémie n'est pas une maladie, c'est un signe. Il faut toujours chercher la cause : manque de fer ? saignement ? maladie ?</p>

<h2>2. ANATOMIE DÉTAILLÉE - LE GLOBULE ROUGE</h2>
<p>Le globule rouge naît dans la moelle osseuse, il vit 120 jours, il meurt dans la rate. Pour le fabriquer, il faut : Fer (pour l'hème) + Vitamine B12 + Folates (B9) (pour l'ADN) + EPO (hormone du rein qui dit à la moelle de fabriquer). Si un des 4 manque, pas de globules rouges. Le globule rouge n'a pas de noyau, il est rempli d'hémoglobine, il est rouge grâce au fer.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Anémie Ferriprive - La plus fréquente :</b></p>
<p>Manque de fer. Causes : saignement (règles abondantes, ulcère, hémorroïdes), pas assez de fer dans l'alimentation (pas de viande, pas de lentilles), besoin augmenté (grossesse, croissance), malabsorption (maladie coeliaque). Globules petits (microcytaires) et pâles (hypochromes), VGM bas.</p>
<p><b>3.2 Anémie B12 / Folates :</b></p>
<p>Globules très gros (macrocytaires), VGM haut. Causes B12 : végétalien strict, maladie de Biermer, gastrectomie. Causes folates : grossesse, alcool, médicaments. Symptômes neuro : fourmillements, troubles de la mémoire.</p>
<p><b>3.3 Anémie Hémolytique :</b></p>
<p>Les globules sont détruits trop vite. Causes : drépanocytose, thalassémie, paludisme, auto-immune. Signes : jaunisse + rate grosse + urines foncées.</p>
<p><b>3.4 Drépanocytose :</b> Globules en forme de faucille, qui bouchent les vaisseaux = crises douloureuses + anémie + infections. Maladie génétique, fréquente en Afrique. Diagnostic : électrophorèse de l'hémoglobine.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Signes généraux - Manque d'oxygène :</b> Pâleur (conjonctives, paumes, ongles) + Fatigue + Essoufflement à l'effort + Palpitations + Maux de tête + Vertiges + Ongles cassants + Chute de cheveux.</p>
<p><b>Signes ferriprive :</b> Envie de manger de la terre, de la glace (pica) + Langue lisse + Coins de la bouche fissurés.</p>
<p><b>Signes B12 :</b> Fourmillements + Engourdissement + Troubles de la mémoire + Langue rouge douloureuse.</p>
<p><b>Signes hémolyse :</b> Jaunisse + Urines foncées + Rate grosse + Calculs biliaires.</p>
<p><b>Signes de gravité :</b> Hb {'<'} 7 g/dl + Douleur thoracique + Essoufflement au repos + Insuffisance cardiaque = transfusion urgente.</p>

<h2>5. EXAMENS</h2>
<p><b>NFS :</b> Hb basse + Globules rouges bas. VGM : petit {'<'} 80 = ferriprive, normal 80-100, gros {'>'} 100 = B12/folates.</p>
<p><b>Ferritine :</b> Stock de fer. Basse {'<'} 30 = manque de fer. C'est l'examen qui confirme la ferriprive.</p>
<p><b>Fer sérique + Coefficient de saturation :</b> Bas dans la ferriprive.</p>
<p><b>B12 + Folates :</b> Bas si carence.</p>
<p><b>Bilirubine + LDH + Réticulocytes :</b> Élevés si hémolyse.</p>
<p><b>Électrophorèse de l'hémoglobine :</b> Pour drépanocytose, thalassémie.</p>
<p><b>Rechercher la cause :</b> Selles (sang occulte), règles, gastroscopie si saignement digestif suspecté.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Anémie ferriprive :</b> Fer par voie orale 3-6 mois, même si on se sent mieux après 1 mois, car il faut reconstituer les stocks. Prendre à jeun, avec vitamine C (jus d'orange), pas avec thé, café, lait qui bloquent l'absorption. Effets : selles noires (normal), constipation, nausées. Manger : viande rouge, lentilles, épinards, foie. Traiter la cause : règles, ulcère.</p>
<p><b>Anémie B12 :</b> Injections de B12 à vie si Biermer, sinon comprimés. Folates : comprimés, surtout en grossesse.</p>
<p><b>Anémie hémolytique / Drépanocytose :</b> Acide folique + Vaccins + Éviter infections + Transfusions si crise sévère + Hydroxyurée pour drépanocytose.</p>
<p><b>Transfusion :</b> Seulement si Hb très basse ou signes de gravité, pas pour un chiffre seul.</p>

<h2>7. COMPLICATIONS</h2>
<p>Anémie sévère non traitée = insuffisance cardiaque + retard de croissance chez l'enfant + accouchement prématuré + mort.</p>
<p>Drépanocytose = crises vaso-occlusives douloureuses + AVC + infections graves.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Fatima, 22 ans, vient pour fatigue depuis 4 mois, essoufflement quand elle monte les escaliers, palpitations, chute de cheveux, ongles cassants. Elle a des règles très abondantes depuis 1 an, elle ne mange presque pas de viande. Examen : pâle, conjonctives pâles, tachycardie 105/min. Bilan : Hb 8,5 g/dl, VGM 68, Ferritine 12, Fer bas.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Quelle est la cause ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Anémie ferriprive sévère.</b> Pourquoi ? Hb 8,5 {'<'} 12 + VGM 68 petit + Ferritine 12 basse + signes de manque d'oxygène = ferriprive.</p>
<p><b>R2 : Règles abondantes + alimentation pauvre en fer.</b> Il faut aussi chercher un saignement digestif si pas de cause évidente, mais ici les règles expliquent.</p>
<p><b>R3 : 1) Fer oral 3-6 mois, à jeun, avec jus d'orange, pas de thé 2) Alimentation : viande, lentilles, épinards 3) Traiter les règles : gynécologue, pilule ou traitement 4) Contrôle NFS à 1 mois : Hb doit remonter de 1 g/dl 5) Éducation : ne pas arrêter le fer dès qu'on se sent mieux, continuer pour les stocks 6) Pas de transfusion ici, car pas de signes de gravité au repos, elle supporte.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Anémie = Hb {'<'} 13 homme, {'<'} 12 femme.</p>
<p>✅ VGM petit = fer. VGM gros = B12/folates. VGM normal = hémolyse ou autre.</p>
<p>✅ Ferritine basse = manque de fer, c'est l'examen qui confirme.</p>
<p>✅ Fer = 3-6 mois, à jeun, avec vitamine C, pas avec thé.</p>
<p>✅ Selles noires sous fer = normal, ne pas s'inquiéter.</p>
<p>✅ Anémie = signe, toujours chercher la cause : saignement ?</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Anémie femme = Hb : A) 14 B) Moins de 12 C) 16. Réponse : B</p>
<p><b>Q2 :</b> VGM petit = : A) B12 B) Fer C) Rien. Réponse : B</p>
<p><b>Q3 :</b> Ferritine basse = : A) Manque de fer B) Trop de fer C) Rien. Réponse : A</p>
<p><b>Q4 :</b> Fer, on le prend : A) Avec thé B) À jeun, avec jus d'orange C) Avec lait. Réponse : B</p>
<p><b>Q5 :</b> Selles noires sous fer = : A) Hémorragie B) Normal C) Allergie. Réponse : B</p>
</div>

{/* ============ COURS N°27 : LA DÉSHYDRATATION - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>💧 COURS N°27 : LA DÉSHYDRATATION</h1>
<p style={{ textAlign: "center" }}>Module : Urgences / Pédiatrie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la déshydratation et les pertes hydro-électrolytiques</p>
<p>2. Reconnaître les signes de déshydratation chez l'enfant et l'adulte</p>
<p>3. Évaluer la gravité : légère, modérée, sévère</p>
<p>4. Différencier déshydratation et choc hypovolémique</p>
<p>5. Savoir réhydrater : SRO, perfusion, règles</p>
<p>6. Répondre à un cas clinique de gastro-entérite avec déshydratation</p>

<h2>📖 INTRODUCTION</h2>
<p>Un nourrisson qui a la diarrhée peut mourir en 24 heures, pas de la diarrhée elle-même, mais de la déshydratation. Le corps, c'est 60% d'eau. Si on perd 10% de son poids en eau, c'est l'urgence. Si on perd 15%, c'est la mort. Pourtant, on peut sauver avec un sachet de SRO à quelques dinars et de l'eau propre. La déshydratation, c'est la 1ère urgence à savoir évaluer en pédiatrie.</p>
<p>Dans ce cours, on va apprendre à voir l'eau qui manque.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La déshydratation = perte excessive d'eau et de sels (sodium, potassium) par rapport aux apports.</b> Causes : diarrhée + vomissements (la plus fréquente) + fièvre + transpiration + pas assez de boisson + diabète décompensé + diurétiques + brûlures. Le nourrisson est le plus vulnérable : il a beaucoup d'eau, il perd vite, il ne peut pas demander à boire.</p>
<p>On évalue en % de perte de poids : {'<'} 5% = légère, 5-10% = modérée, {'>'} 10% = sévère = urgence.</p>

<h2>2. ANATOMIE DÉTAILLÉE - L'EAU DANS LE CORPS</h2>
<p>Eau totale = 60% du poids. 2/3 dans les cellules (intracellulaire), 1/3 hors des cellules (extracellulaire, dont le sang). Le sodium retient l'eau hors des cellules. Le potassium retient l'eau dans les cellules. Quand on a la diarrhée, on perd eau + sodium + potassium. Le sang devient plus épais, le coeur pompe plus vite, la tension chute, les reins ne filtrent plus.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Déshydratation Isonatrémique :</b></p>
<p>On perd eau + sel en même temps, la plus fréquente, diarrhée. Le volume du sang baisse = choc hypovolémique.</p>
<p><b>3.2 Déshydratation Hypernatrémique :</b></p>
<p>On perd plus d'eau que de sel. Causes : pas assez de boisson, fièvre, diabète insipide. Le sodium monte, l'eau sort des cellules, le cerveau se dessèche = convulsions, coma.</p>
<p><b>3.3 Déshydratation Hyponatrémique :</b></p>
<p>On perd plus de sel que d'eau, ou on boit trop d'eau pure sans sel. Le sodium baisse, l'eau entre dans les cellules, le cerveau gonfle = convulsions, coma.</p>
<p><b>3.4 Le Choc Hypovolémique :</b> Quand la perte est trop importante, le sang n'arrive plus aux organes = tension qui chute + pouls rapide + organes qui lâchent. C'est le stade final de la déshydratation sévère.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Chez le nourrisson - Les signes à chercher :</b> Fontanelle déprimée + Yeux cernés, enfoncés + Pli cutané qui reste (on pince la peau du ventre, elle reste plissée) + Bouche sèche + Pas de larmes quand il pleure + Pas d'urines depuis 6h + Somnolence ou agitation + Extrémités froides.</p>
<p><b>Chez l'adulte :</b> Soif intense + Bouche sèche + Peau sèche + Fatigue + Vertiges + Pouls rapide + Tension basse + Urines foncées, peu abondantes + Confusion si sévère.</p>
<p><b>Gravité :</b> Légère : soif, bouche sèche, urines foncées. Modérée : pli cutané + yeux enfoncés + pas d'urines + tachycardie. Sévère : pli cutané persistant + fontanelle très déprimée + somnolence + extrémités froides + tension très basse + choc = urgence vitale.</p>

<h2>5. EXAMENS</h2>
<p><b>Clinique d'abord :</b> Peser l'enfant (perte de poids = meilleur signe), pli cutané, fontanelle, diurèse, tension, pouls, conscience.</p>
<p><b>Ionogramme sanguin :</b> Sodium + Potassium + Chlore + Bicarbonates. Sodium haut = hypernatrémie, bas = hyponatrémie, potassium bas = hypokaliémie.</p>
<p><b>Créatinine + Urée :</b> Élevées si reins souffrent.</p>
<p><b>Glycémie :</b> Pour éliminer diabète décompensé.</p>
<p><b>Coproculture / Selles :</b> Si diarrhée, chercher la cause.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Règle d'or : Ne jamais réhydrater avec de l'eau pure seule, ni avec du Coca, ni avec du jus, il faut du sel + du sucre.</b></p>
<p><b>Légère à modérée - SRO (Sels de Réhydratation Orale) :</b> 1 sachet dans 1 litre d'eau propre + boire par petites gorgées, souvent. Après chaque selle liquide : 10 ml/kg chez l'enfant, 200 ml chez l'adulte. Continuer à allaiter, continuer à manger.</p>
<p><b>Sévère - Perfusion :</b> Sérum physiologique ou Ringer Lactate en IV, rapide, en urgence, puis SRO dès qu'il boit. Hospitalisation, surveillance diurèse, ionogramme, poids.</p>
<p><b>Ne jamais :</b> Donner un anti-diarrhéique chez l'enfant (bloque les toxines), arrêter de boire, donner de l'eau pure seule en grande quantité.</p>

<h2>7. COMPLICATIONS</h2>
<p>Déshydratation sévère non traitée = choc hypovolémique + insuffisance rénale + convulsions (si sodium anormal) + coma + mort.</p>
<p>Réhydratation trop rapide ou avec mauvaise concentration = oedème cérébral.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Adam, 18 mois, 10 kg, vient aux urgences. Depuis 2 jours, diarrhée 8 fois/jour + vomissements 3 fois/jour + fièvre 38,5°C. Il ne boit presque plus. Examen : yeux enfoncés, fontanelle déprimée, pli cutané persistant 2 secondes, bouche sèche, pas de larmes, pas d'urines depuis 8h, pouls 140/min, somnolent, extrémités froides. Bilan : Sodium 135, Potassium 3,0, Créatinine élevée.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic et la gravité ?</p>
<p>Q2 : Quels examens tu demandes ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Déshydratation sévère isonatrémique sur gastro-entérite.</b> Pourquoi ? Diarrhée + vomissements + pli cutané + fontanelle déprimée + yeux enfoncés + pas d'urines 8h + somnolence + extrémités froides = sévère, {'>'} 10% de perte de poids, environ 1 kg. Sodium 135 = normal = isonatrémique.</p>
<p><b>R2 : Poids + Diurèse + Ionogramme + Créatinine + Glycémie + Coproculture.</b></p>
<p><b>R3 : 1) Urgences, hospitalisation 2) Perfusion Sérum physiologique 20 ml/kg en 30 min, à répéter si pas d'amélioration 3) Puis SRO dès qu'il boit 4) Ne pas donner d'anti-diarrhéique 5) Surveiller poids, diurèse, conscience, ionogramme 6) Éducation maman : SRO après chaque selle, continuer allaitement, revenir si pas d'urines, somnolence, pli cutané.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Déshydratation = perte d'eau + sels, pas d'eau seule.</p>
<p>✅ Nourrisson = fontanelle + pli cutané + pas d'urines + pas de larmes.</p>
<p>✅ Sévère = {'>'} 10% de perte de poids = perfusion, urgence.</p>
<p>✅ SRO = 1 sachet dans 1 litre d'eau propre, par petites gorgées.</p>
<p>✅ Ne jamais : eau pure seule, Coca, anti-diarrhéique chez l'enfant.</p>
<p>✅ Peser = meilleur signe de suivi.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Déshydratation sévère = : A) 2% B) Plus de 10% de perte de poids C) 1%. Réponse : B</p>
<p><b>Q2 :</b> Signe nourrisson = : A) Fontanelle bombée B) Fontanelle déprimée C) Rien. Réponse : B</p>
<p><b>Q3 :</b> SRO = : A) 1 sachet dans 1 litre B) 1 sachet dans 1 verre C) Eau pure. Réponse : A</p>
<p><b>Q4 :</b> Anti-diarrhéique chez l'enfant = : A) Oui B) Non, interdit C) Parfois. Réponse : B</p>
<p><b>Q5 :</b> Déshydratation sévère = : A) SRO à domicile B) Perfusion + hospitalisation C) Attendre. Réponse : B</p>
</div>

{/* ============ COURS N°28 : LES BRÛLURES - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🔥 COURS N°28 : LES BRÛLURES</h1>
<p style={{ textAlign: "center" }}>Module : Urgences / Chirurgie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est une brûlure et ses 3 degrés</p>
<p>2. Calculer la surface brûlée avec la règle des 9 de Wallace</p>
<p>3. Évaluer la gravité d'une brûlure</p>
<p>4. Donner les 1ers secours : refroidir, couvrir, ne pas percer</p>
<p>5. Savoir quand hospitaliser et quand transférer en centre de brûlés</p>
<p>6. Répondre à un cas clinique de brûlure chez l'enfant</p>

<h2>📖 INTRODUCTION</h2>
<p>Chaque année, des milliers d'enfants se brûlent avec de l'eau chaude, du thé, de l'huile. En 10 secondes, une mauvaise réaction peut aggraver la brûlure : mettre du beurre, percer les cloques, arracher les vêtements collés. En 10 secondes, une bonne réaction peut la sauver : de l'eau froide, 15 minutes, un linge propre. La brûlure, c'est l'urgence où le 1er geste compte plus que le médicament.</p>
<p>Dans ce cours, on va apprendre le bon 1er geste.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La brûlure = destruction de la peau et parfois des tissus profonds par la chaleur, le feu, l'électricité, un produit chimique, ou le soleil.</b> La peau est la barrière qui protège contre les microbes et qui retient l'eau. Quand elle est brûlée, on perd de l'eau, on s'infecte, on a mal. Plus la brûlure est profonde et étendue, plus c'est grave.</p>
<p>Causes : eau bouillante (la plus fréquente chez l'enfant), flamme, huile, électricité, acide, soleil.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LA PEAU</h2>
<p>Épiderme (superficiel, sans vaisseaux) → Derme (avec vaisseaux, nerfs, poils) → Hypoderme (graisse). 1er degré = épiderme seul. 2ème degré = épiderme + derme. 3ème degré = toute la peau + parfois muscles, os. Plus c'est profond, moins ça fait mal, car les nerfs sont détruits. Une brûlure qui ne fait pas mal est plus grave qu'une brûlure qui fait très mal.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Les 3 Degrés :</b></p>
<p>1er degré : Rouge, douloureux, sans cloque, comme un coup de soleil. Guérit en 3-5 jours, sans cicatrice. 2ème degré superficiel : Cloques + rouge + très douloureux. Guérit en 10-15 jours. 2ème degré profond : Cloques + pâle + moins douloureux. Guérit en 3 semaines, cicatrice. 3ème degré : Blanc, marron, cartonné, insensible, pas de cloque. Ne guérit pas seul, greffe.</p>
<p><b>3.2 La Règle des 9 de Wallace - Adulte :</b></p>
<p>Tête + cou = 9%, Chaque bras = 9%, Chaque jambe = 18%, Tronc devant = 18%, Tronc dos = 18%, Périnée = 1%. Total = 100%. Chez l'enfant, la tête est plus grande : tête = 18%, chaque jambe = 13,5%.</p>
<p><b>3.3 Gravité :</b></p>
<p>Grave si : surface {'>'} 10% chez l'enfant, {'>'} 15% chez l'adulte + 3ème degré + visage, mains, pieds, périnée, articulations + électrique + chimique + inhalation de fumée + nourrisson, personne âgée, diabétique.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>1er degré :</b> Rouge + Douloureux + Pas de cloque.</p>
<p><b>2ème degré :</b> Cloques + Rouge ou pâle + Très douloureux (superficiel) ou moins douloureux (profond).</p>
<p><b>3ème degré :</b> Blanc / marron / cartonné + Insensible + Pas de cloque = le plus grave.</p>
<p><b>Signes de gravité - Inhalation :</b> Poils du nez brûlés + Suie dans la bouche + Voix rauque + Toux noire + Difficulté à respirer = brûlure des voies respiratoires = intubation urgente.</p>
<p><b>Brûlure électrique :</b> Petite brûlure en surface, mais dégâts profonds + Risque de trouble du rythme cardiaque = ECG obligatoire, même si ça a l'air petit.</p>

<h2>5. EXAMENS</h2>
<p><b>Évaluation clinique :</b> Degré + Surface avec règle des 9 + Localisation + Cause + Circonstances.</p>
<p><b>Surveillance :</b> Tension + Pouls + Diurèse + Température + Poids. La brûlure fait perdre de l'eau, comme la déshydratation.</p>
<p><b>Examens si grave :</b> Ionogramme + NFS + Gaz du sang + ECG si électrique + Radiographie thorax si inhalation.</p>

<h2>6. TRAITEMENT - LES 1ERS SECOURS</h2>
<p><b>Règle des 15 :</b> Eau tiède, pas froide, pas glacée, 15 minutes, 15 cm de distance, dans les 15 minutes après la brûlure. L'eau froide arrête la brûlure qui continue en profondeur.</p>
<p><b>Ensuite :</b> 1) Retirer vêtements non collés, bijoux, montre 2) Ne jamais arracher les vêtements collés 3) Ne jamais percer les cloques 4) Couvrir avec un linge propre, humide, ou film alimentaire propre 5) Ne jamais mettre : beurre, dentifrice, huile, farine, glace 6) Antalgique : paracétamol 7) Vaccin antitétanique si pas à jour.</p>
<p><b>Brûlure chimique :</b> Rincer abondamment à l'eau 15 min, retirer vêtements, ne pas neutraliser avec un autre produit.</p>
<p><b>Brûlure électrique :</b> Couper le courant d'abord, ne pas toucher la victime avec les mains nues, appeler secours, ECG.</p>
<p><b>Hospitalisation si :</b> Surface grave + 3ème degré + Visage, mains, pieds, périnée + Électrique + Chimique + Inhalation + Nourrisson, âgé, diabétique.</p>

<h2>7. COMPLICATIONS</h2>
<p>Infection (la peau ne protège plus) + Déshydratation + Choc hypovolémique + Cicatrices rétractiles qui bloquent les articulations + Séquelles esthétiques + Troubles psychologiques.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Lina, 3 ans, renverse une casserole d'eau bouillante sur sa jambe droite et son tronc devant. Elle crie, elle pleure. Examen : jambe droite rouge, avec des cloques, très douloureuse + tronc devant rouge, avec cloques. Pas de brûlure du visage. Elle pèse 14 kg.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le degré et la surface ?</p>
<p>Q2 : Est-ce grave ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : 2ème degré superficiel, surface = jambe droite enfant 13,5% + tronc devant 18% = environ 31,5%, mais en réalité on compte seulement la partie brûlée, ici jambe entière + tronc devant = environ 25-30%.</b> Pourquoi ? Cloques + rouge + très douloureux = 2ème degré.</p>
<p><b>R2 : Oui, très grave.</b> Pourquoi ? Enfant 3 ans + surface {'>'} 10% + 2ème degré = hospitalisation, centre de brûlés. Risque déshydratation + infection.</p>
<p><b>R3 : 1) Eau tiède 15 min, ne pas arracher vêtements collés 2) Couvrir linge propre, ne pas percer cloques 3) Urgences, perfusion, antalgique, vaccin antitétanique 4) Pansements stériles, surveillance diurèse, température 5) Éducation parents : ne jamais laisser casserole à portée, ne pas mettre de beurre, ne pas percer.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Brûlure qui ne fait pas mal = plus grave, nerfs détruits.</p>
<p>✅ Règle des 15 : eau tiède, 15 min, dans les 15 min.</p>
<p>✅ Ne jamais : percer cloques, arracher vêtements collés, mettre beurre / dentifrice / glace.</p>
<p>✅ Règle des 9 : tête 9%, bras 9%, jambe 18%, tronc devant 18%, tronc dos 18%.</p>
<p>✅ Grave si : {'>'} 10% enfant, {'>'} 15% adulte, 3ème degré, visage, mains, pieds, électrique.</p>
<p>✅ Électrique = ECG obligatoire, même si petite brûlure.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> 3ème degré = : A) Rouge douloureux B) Blanc cartonné insensible C) Cloques douloureuses. Réponse : B</p>
<p><b>Q2 :</b> 1er secours = : A) Beurre B) Eau tiède 15 min C) Glace. Réponse : B</p>
<p><b>Q3 :</b> On perce les cloques ? A) Oui B) Non, jamais C) Parfois. Réponse : B</p>
<p><b>Q4 :</b> Règle des 9, un bras = : A) 18% B) 9% C) 5%. Réponse : B</p>
<p><b>Q5 :</b> Brûlure électrique = : A) Rien B) ECG obligatoire C) Pansement seul. Réponse : B</p>
</div>

{/* ============ COURS N°29 : L'INSUFFISANCE CARDIAQUE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>💔 COURS N°29 : L'INSUFFISANCE CARDIAQUE</h1>
<p style={{ textAlign: "center" }}>Module : Cardiologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est l'insuffisance cardiaque : pompe fatiguée</p>
<p>2. Différencier insuffisance gauche, droite, globale</p>
<p>3. Reconnaître les signes : essoufflement, oedèmes, fatigue</p>
<p>4. Expliquer la classification NYHA</p>
<p>5. Savoir traiter et éduquer : sel, poids, médicaments</p>
<p>6. Répondre à un cas clinique d'insuffisance cardiaque</p>

<h2>📖 INTRODUCTION</h2>
<p>Le coeur, c'est une pompe qui bat 100 000 fois par jour. Quand elle se fatigue, elle n'arrive plus à pousser le sang. Le sang stagne en amont, l'eau s'accumule dans les poumons et dans les jambes. Le malade est essoufflé pour monter 2 marches, il se réveille la nuit pour respirer, ses chevilles gonflent. C'est l'insuffisance cardiaque, la 1ère cause d'hospitalisation après 65 ans. Elle ne se guérit pas, mais elle se contrôle, si on respecte le sel, le poids, et les médicaments.</p>
<p>Dans ce cours, on va apprendre à écouter un coeur fatigué.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>L'insuffisance cardiaque = le coeur ne pompe plus assez fort pour apporter l'oxygène à tout le corps.</b> Le coeur est fatigué, il se dilate, il bat plus vite pour compenser, mais il s'épuise. Le sang qui n'est pas pompé stagne : dans les poumons si c'est le coeur gauche, dans les jambes et le foie si c'est le coeur droit.</p>
<p>Causes : hypertension + infarctus (les 2 plus fréquentes) + valvulopathie + diabète + alcool + anémie + arythmie.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LE COEUR FATIGUÉ</h2>
<p>Coeur gauche : reçoit le sang des poumons, l'envoie au corps. S'il est fatigué, le sang stagne dans les poumons = oedème pulmonaire = essoufflement. Coeur droit : reçoit le sang du corps, l'envoie aux poumons. S'il est fatigué, le sang stagne dans le corps = oedèmes des jambes + foie gros + jugulaires gonflées. Le plus souvent, les 2 côtés sont touchés = insuffisance globale.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Insuffisance Gauche :</b></p>
<p>Essoufflement d'effort + Essoufflement allongé (orthopnée) + Réveils nocturnes pour respirer (dyspnée paroxystique nocturne) + Toux + Crépitants aux poumons + Fatigue.</p>
<p><b>3.2 Insuffisance Droite :</b></p>
<p>Oedèmes des chevilles le soir + Prise de poids rapide + Foie gros, douloureux + Jugulaires gonflées + Reflux hépato-jugulaire + Épanchement pleural.</p>
<p><b>3.3 Classification NYHA :</b></p>
<p>Classe I : Pas de symptômes, effort normal. Classe II : Essoufflement pour un effort important. Classe III : Essoufflement pour un petit effort, pour s'habiller. Classe IV : Essoufflement au repos, ne peut pas rester allongé.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Gauche :</b> Essoufflement d'effort + Ne peut pas s'allonger (orthopnée, dort avec 2-3 oreillers) + Réveils nocturnes pour respirer + Toux + Crépitants + Fatigue + Pouls rapide.</p>
<p><b>Droite :</b> Oedèmes des chevilles le soir, qui laissent une marque quand on appuie + Prise de poids rapide (2 kg en 2 jours = eau, pas graisse) + Foie gros + Jugulaires gonflées + Ventre gonflé (ascite).</p>
<p><b>Signes de gravité - Oedème Aigu du Poumon (OAP) :</b> Essoufflement brutal + Ne peut plus parler + Mousse blanche / rose à la bouche + Lèvres bleues + Sueurs + Panique = urgence, appeler secours, position assise, jambes pendantes.</p>

<h2>5. EXAMENS</h2>
<p><b>Clinique :</b> Poids tous les jours (meilleur suivi), tension, pouls, saturation, auscultation (crépitants), oedèmes.</p>
<p><b>BNP :</b> Hormone qui monte quand le coeur est fatigué. BNP élevée = insuffisance cardiaque.</p>
<p><b>Radiographie thorax :</b> Coeur gros + Eau dans les poumons.</p>
<p><b>ECG :</b> Chercher infarctus, arythmie.</p>
<p><b>Échographie coeur :</b> L'examen clé. Mesure la FEVG (fraction d'éjection). Normale 55-70%. Basse {'<'} 40% = coeur qui pompe mal. Elle montre aussi les valves, la taille du coeur.</p>
<p><b>Ionogramme + Créatinine :</b> Pour surveiller reins et potassium sous diurétiques.</p>

<h2>6. TRAITEMENT</h2>
<p><b>OAP - Urgence :</b> 1) Position assise, jambes pendantes 2) Oxygène 3) Diurétique IV (Furosémide) pour éliminer l'eau 4) Ne pas allonger le malade, ça aggrave.</p>
<p><b>Traitement de fond :</b> 1) Moins de sel : moins de 5g/jour 2) Peser tous les jours, noter 3) Diurétiques (Furosémide) : font uriner, enlèvent l'eau 4) IEC + Bêtabloquants + Anti-aldostérone : protègent le coeur, à prendre tous les jours, à vie 5) Marcher doucement, ne pas rester alité 6) Vaccins grippe + pneumocoque.</p>
<p><b>Éducation :</b> Si +2 kg en 2 jours ou essoufflement qui augmente = consulter vite, ne pas attendre. Ne jamais arrêter les médicaments même si on se sent mieux.</p>

<h2>7. COMPLICATIONS</h2>
<p>OAP + Insuffisance rénale + Arythmie + Mort subite + Thrombose.</p>
<p>Arrêt du traitement ou excès de sel = décompensation = hospitalisation.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Monsieur Ali, 68 ans, hypertendu, ancien infarctus, vient pour essoufflement depuis 2 semaines. Il est essoufflé pour monter 1 étage, il dort avec 3 oreillers, il se réveille la nuit pour respirer, ses chevilles gonflent le soir, il a pris 4 kg en 1 semaine. Examen : tension 150/90, pouls 105, crépitants aux 2 poumons, oedèmes des chevilles, jugulaires gonflées. Bilan : BNP très élevée, Radiographie : coeur gros + eau dans les poumons, Échographie : FEVG 35%.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Gauche, droite ou globale ? Pourquoi ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Insuffisance cardiaque décompensée, NYHA III.</b> Pourquoi ? Essoufflement + orthopnée + réveils nocturnes + oedèmes + prise de poids + BNP élevée + FEVG 35% basse = coeur fatigué. NYHA III car essoufflement pour petit effort.</p>
<p><b>R2 : Globale.</b> Pourquoi ? Gauche : essoufflement + orthopnée + crépitants. Droite : oedèmes + jugulaires + prise de poids. Les 2 côtés = globale.</p>
<p><b>R3 : 1) Hospitalisation, position assise, oxygène 2) Furosémide IV pour éliminer l'eau 3) Moins de sel, peser tous les jours 4) Reprendre / adapter IEC + Bêtabloquant + Anti-aldostérone 5) Traiter hypertension 6) Éducation : sel, poids, médicaments à vie, consulter si +2 kg en 2 jours.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Insuffisance cardiaque = pompe fatiguée, sang qui stagne.</p>
<p>✅ Gauche = poumons = essoufflement. Droite = jambes = oedèmes.</p>
<p>✅ Orthopnée = ne peut pas s'allonger, dort avec oreillers.</p>
<p>✅ Poids tous les jours = meilleur suivi, +2 kg en 2 jours = alerte.</p>
<p>✅ OAP = assis, jambes pendantes, oxygène, diurétique, ne jamais allonger.</p>
<p>✅ FEVG normale 55-70%, basse {'<'} 40% = coeur qui pompe mal.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Insuffisance gauche = : A) Oedèmes B) Essoufflement + orthopnée C) Rien. Réponse : B</p>
<p><b>Q2 :</b> Insuffisance droite = : A) Essoufflement B) Oedèmes des chevilles C) Toux. Réponse : B</p>
<p><b>Q3 :</b> OAP, on met le malade : A) Allongé B) Assis, jambes pendantes C) Debout. Réponse : B</p>
<p><b>Q4 :</b> +2 kg en 2 jours = : A) Graisse B) Eau, alerte C) Muscle. Réponse : B</p>
<p><b>Q5 :</b> FEVG normale = : A) 20% B) 55-70% C) 10%. Réponse : B</p>
</div>

{/* ============ COURS N°30 : L'AVC - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🧠 COURS N°30 : L'AVC</h1>
<p style={{ textAlign: "center" }}>Module : Neurologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est un AVC : ischémique et hémorragique</p>
<p>2. Reconnaître un AVC avec le test FAST en 1 minute</p>
<p>3. Expliquer pourquoi chaque minute compte : time is brain</p>
<p>4. Citer les facteurs de risque et la prévention</p>
<p>5. Savoir agir devant un AVC : ne pas donner à boire, appeler secours, noter l'heure</p>
<p>6. Répondre à un cas clinique d'AVC</p>

<h2>📖 INTRODUCTION</h2>
<p>Chaque année, 1 personne sur 4 fera un AVC. En Tunisie, c'est la 1ère cause de handicap. Un AVC, c'est un cerveau qui ne reçoit plus de sang, qui meurt, minute par minute. En 1 minute, 1,9 million de neurones meurent. En 1 heure, c'est tout un territoire qui est perdu. Mais si on agit vite, dans les 4 premières heures, on peut déboucher l'artère et sauver le cerveau. La différence entre marcher et rester en fauteuil, c'est souvent 30 minutes.</p>
<p>Dans ce cours, on va apprendre à ne pas perdre une minute.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>L'AVC = Accident Vasculaire Cérébral = arrêt brutal de la circulation du sang dans une partie du cerveau.</b> 2 types : AVC ischémique (85%) : un caillot bouche une artère, le sang n'arrive plus. AVC hémorragique (15%) : une artère éclate, le sang inonde le cerveau, il comprime les neurones. Les 2 tuent des neurones, les 2 sont des urgences, mais le traitement est opposé : déboucher pour l'ischémique, arrêter le saignement pour l'hémorragique. C'est pour ça qu'on fait un scanner avant de traiter.</p>
<p>AIT = Accident Ischémique Transitoire : les signes durent moins de 1 heure et disparaissent. Ce n'est pas guéri, c'est un avertissement : 1 AIT sur 3 fera un AVC dans les jours qui suivent.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LE CERVEAU</h2>
<p>Le cerveau est nourri par 4 artères : 2 carotides devant, 2 vertébrales derrière. Chaque zone du cerveau commande une fonction : côté droit du cerveau = côté gauche du corps, côté gauche = côté droit du corps + langage. Si l'artère droite est bouchée, le bras gauche ne bouge plus. Si l'artère gauche est bouchée, le bras droit ne bouge plus + on ne parle plus. C'est pour ça qu'un AVC d'un côté paralyse l'autre côté.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 AVC Ischémique :</b></p>
<p>Un caillot se forme sur une plaque de cholestérol (athérosclérose) ou vient du coeur (fibrillation auriculaire). Il bouche une artère cérébrale. Les neurones sans oxygène meurent en 4-5 minutes. Autour, il y a une zone de pénombre : des neurones en souffrance, mais encore vivants, qu'on peut sauver si on débouche vite.</p>
<p><b>3.2 AVC Hémorragique :</b></p>
<p>Hypertension + artère fragile = rupture. Le sang sort, forme un hématome qui écrase le cerveau, la pression dans le crâne monte, le cerveau s'engage. Plus mortel que l'ischémique, mais moins fréquent.</p>
<p><b>3.3 Facteurs de risque :</b></p>
<p>Hypertension (le 1er) + Diabète + Cholestérol + Tabac + Alcool + Obésité + Fibrillation auriculaire + Âge. Tous modifiables, sauf l'âge.</p>
<h2>4. SIGNES CLINIQUES - LE TEST FAST</h2>
<p><b>FAST = Face, Arms, Speech, Time :</b></p>
<p><b>F - Face :</b> Demande de sourire. Un côté de la bouche tombe ?</p>
<p><b>A - Arms :</b> Demande de lever les 2 bras. Un bras tombe ?</p>
<p><b>S - Speech :</b> Demande de répéter une phrase. Parole bizarre, incompréhensible ?</p>
<p><b>T - Time :</b> Noter l'heure exacte du début. C'est l'info la plus importante pour le traitement.</p>
<p><b>Autres signes :</b> Perte de vision d'un oeil + Vertige brutal + Maux de tête le plus violent de la vie + Confusion + Perte d'équilibre.</p>
<p><b>Si 1 seul signe FAST = AVC jusqu'à preuve du contraire = appeler secours.</b></p>

<h2>5. EXAMENS</h2>
<p><b>Scanner cérébral :</b> En urgence, dans les minutes. Il différencie ischémique (noir) et hémorragique (blanc). Sans scanner, on ne peut pas traiter.</p>
<p><b>IRM :</b> Plus précise, montre les petits AVC.</p>
<p><b>Glycémie :</b> Une hypoglycémie imite un AVC. Il faut la vérifier avant tout.</p>
<p><b>ECG :</b> Chercher fibrillation auriculaire, cause du caillot.</p>
<p><b>Tension + Bilan :</b> Tension, cholestérol, glycémie, bilan cardiaque.</p>

<h2>6. TRAITEMENT - TIME IS BRAIN</h2>
<p><b>Devant un AVC :</b> 1) Appeler secours immédiatement 2) Noter l'heure du début 3) Ne rien donner à boire ni à manger, risque de fausse route 4) Ne pas donner d'aspirine seul, si c'est hémorragique, ça aggrave 5) Allonger, tête légèrement surélevée à 30°, ne pas allonger à plat 6) Ne pas laisser seul, surveiller conscience et respiration.</p>
<p><b>AVC Ischémique - Moins de 4h30 :</b> Thrombolyse IV (médicament qui dissout le caillot) + Thrombectomie (on retire le caillot avec un cathéter) si gros vaisseau. Plus on est tôt, plus on sauve de neurones.</p>
<p><b>AVC Hémorragique :</b> Baisser la tension doucement + Neurochirurgie si gros hématome + Arrêter anticoagulants.</p>
<p><b>Après AVC :</b> Aspirine + Statine (cholestérol) + Traiter hypertension + Diabète + Rééducation : kiné, orthophonie, ergothérapie. La rééducation doit commencer dès les 1ers jours.</p>
<p><b>Prévention :</b> Contrôler tension + Arrêter tabac + Bouger + Manger moins salé + Traiter fibrillation.</p>

<h2>7. COMPLICATIONS</h2>
<p>Paralysie + Aphasie (ne plus parler) + Troubles de la déglutition (fausse route) + Dépression + Épilepsie + Récidive d'AVC.</p>
<p>AIT non traité = AVC dans les jours qui suivent.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Madame Salma, 65 ans, hypertendue, diabétique, se réveille à 8h avec la bouche qui tombe à droite, le bras droit qui ne bouge plus, elle ne peut pas parler, elle dit des mots incompréhensibles. Son mari appelle les secours à 8h15. Glycémie 1,20 g/l, Tension 170/95. Scanner : AVC ischémique gauche, sans hémorragie.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Que fais-tu en 1er ?</p>
<p>Q3 : Quel est le traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : AVC ischémique gauche, FAST positif.</b> Pourquoi ? Bouche qui tombe + bras droit qui tombe + parole incompréhensible = FAST 3/3. Côté droit du corps touché = cerveau gauche. Glycémie normale, donc ce n'est pas une hypoglycémie.</p>
<p><b>R2 : Appeler secours + noter heure 8h + ne rien donner à boire + allonger tête à 30° + scanner en urgence.</b></p>
<p><b>R3 : 1) Thrombolyse possible, car moins de 4h30 depuis le début (8h → arrivée 9h) + thrombectomie si gros vaisseau 2) Puis aspirine + statine + traiter hypertension + diabète 3) Rééducation précoce : kiné + orthophonie 4) Éducation : tension, sel, tabac, signes d'alerte.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ FAST = Face, Arms, Speech, Time.</p>
<p>✅ 1 signe FAST = AVC = secours.</p>
<p>✅ Noter l'heure du début, c'est l'info la plus importante.</p>
<p>✅ Ne jamais donner à boire, ni aspirine seul devant un AVC.</p>
<p>✅ Scanner avant de traiter, ischémique ≠ hémorragique.</p>
<p>✅ Time is brain : 1 minute = 1,9 million de neurones.</p>
<p>✅ AIT = avertissement, 1 sur 3 fera un AVC.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> AVC ischémique = : A) Artère qui éclate B) Caillot qui bouche C) Infection. Réponse : B</p>
<p><b>Q2 :</b> FAST, T = : A) Téléphone B) Time, heure du début C) Tête. Réponse : B</p>
<p><b>Q3 :</b> Devant un AVC, on : A) Donne à boire B) Ne donne rien à boire, appelle secours C) Donne aspirine. Réponse : B</p>
<p><b>Q4 :</b> Thrombolyse, limite = : A) 24h B) 4h30 C) 1 semaine. Réponse : B</p>
<p><b>Q5 :</b> AIT = : A) Guéri B) Avertissement, risque d'AVC C) Rien. Réponse : B</p>
</div>

{/* ============ COURS N°31 : LA FIÈVRE TYPHOÏDE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🦠 COURS N°31 : LA FIÈVRE TYPHOÏDE</h1>
<p style={{ textAlign: "center" }}>Module : Infectieux | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la typhoïde : Salmonella Typhi, péril fécal</p>
<p>2. Reconnaître les signes : fièvre prolongée + tuphos + dissociation pouls-température</p>
<p>3. Différencier typhoïde et paludisme, gastro-entérite</p>
<p>4. Savoir confirmer : hémoculture, Widal, sérologie</p>
<p>5. Savoir traiter et prévenir : antibiotiques + hygiène</p>
<p>6. Répondre à un cas clinique de typhoïde</p>

<h2>📖 INTRODUCTION</h2>
<p>Un enfant boit de l'eau contaminée, 2 semaines après, il a 40°C depuis 10 jours, il est prostré, il a mal au ventre, il est constipé. Ce n'est pas le paludisme, ce n'est pas une simple gastro. C'est la typhoïde, la maladie des mains sales, de l'eau sale, des aliments de rue. Elle tue encore des milliers de personnes, surtout les enfants, alors qu'elle se prévient avec du savon et de l'eau propre.</p>
<p>Dans ce cours, on va apprendre à la démasquer.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La fièvre typhoïde = infection généralisée par Salmonella Typhi, transmise par voie féco-orale.</b> On l'attrape en mangeant ou en buvant ce qui a été souillé par les selles d'un malade ou d'un porteur sain. Incubation : 10-15 jours. La bactérie traverse l'intestin, va dans le sang, puis dans la rate, le foie, la moelle. C'est une septicémie à point de départ digestif.</p>
<p>Péril fécal = mains sales + eau non traitée + aliments mal lavés + mouches.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LE TRAJET DE LA BACTÉRIE</h2>
<p>Bouche → Intestin grêle (plaques de Peyer) → Ganglions → Sang (bactériémie) → Rate + Foie + Moelle (multiplication) → Retour dans l'intestin → Selles. C'est pour ça qu'on trouve la bactérie dans le sang la 1ère semaine (hémoculture) et dans les selles la 2ème-3ème semaine (coproculture).</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Les 3 Semaines Classiques :</b></p>
<p>Semaine 1 : Fièvre qui monte en escalier, 39-40°C, maux de tête, insomnie. Semaine 2 : Tuphos (prostration, confusion, somnolence) + Douleurs abdominales + Constipation ou diarrhée + Rate grosse + Taches rosées sur le ventre. Semaine 3 : Risque de complications : perforation intestinale + hémorragie + péritonite.</p>
<p><b>3.2 Dissociation Pouls-Température :</b></p>
<p>Normalement, quand la fièvre monte, le pouls monte. Dans la typhoïde, fièvre à 40°C mais pouls à 70/min, lent. C'est un signe très évocateur.</p>
<p><b>3.3 Le Porteur Sain :</b></p>
<p>Après guérison, 5% des gens gardent la bactérie dans la vésicule biliaire et la rejettent dans les selles pendant des mois, sans être malades. Ils contaminent les autres. C'est pour ça qu'il faut contrôler les selles après traitement.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Fièvre prolongée :</b> 39-40°C depuis plus de 7 jours, qui monte en escalier, qui ne tombe pas avec le paracétamol.</p>
<p><b>Tuphos :</b> Prostration + Confusion + Somnolence + Regard vague + Langue saburrale (blanche) = le malade est comme dans un brouillard.</p>
<p><b>Douleurs abdominales + Constipation (plus fréquente que diarrhée) + Maux de tête + Insomnie.</b></p>
<p><b>Dissociation pouls-température :</b> Fièvre 40°C mais pouls 70/min.</p>
<p><b>Taches rosées lenticulaires :</b> Petites taches roses sur le ventre et le thorax, qui disparaissent quand on appuie.</p>
<p><b>Rate grosse (splénomégalie) + Foie gros.</b></p>

<h2>5. EXAMENS</h2>
<p><b>Hémoculture :</b> L'examen de référence, 1ère semaine. On trouve Salmonella Typhi dans le sang. Il faut la faire avant les antibiotiques.</p>
<p><b>Coproculture :</b> 2ème-3ème semaine, dans les selles. Aussi pour contrôler le porteur sain après traitement.</p>
<p><b>Widal :</b> Test sérologique, moins fiable, beaucoup de faux positifs. On ne doit pas traiter sur un Widal seul.</p>
<p><b>NFS :</b> Globules blancs bas ou normaux (leucopénie), pas élevés comme dans une infection bactérienne classique. Plaquettes basses.</p>
<p><b>Goutte épaisse :</b> Pour éliminer le paludisme, qui donne aussi fièvre prolongée.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Antibiotiques :</b> Ceftriaxone IV ou Azithromycine ou Ciprofloxacine, selon la résistance, 7-14 jours. Ne pas arrêter dès que la fièvre tombe, finir le traitement, sinon rechute et porteur sain.</p>
<p><b>Symptomatique :</b> Paracétamol, hydratation, repos, alimentation légère.</p>
<p><b>Ne jamais :</b> Donner un anti-diarrhéique qui bloque, donner des antibiotiques au hasard sans hémoculture.</p>
<p><b>Prévention :</b> 1) Se laver les mains avec du savon, surtout après toilettes et avant de manger 2) Boire de l'eau traitée, bouillie ou en bouteille 3) Laver fruits et légumes, peler 4) Éviter aliments de rue, glaçons douteux 5) Vaccin typhoïde si voyage en zone endémique 6) Ne pas être porteur sain : contrôler les selles après traitement.</p>

<h2>7. COMPLICATIONS</h2>
<p>Perforation intestinale (3ème semaine) = ventre en bois + péritonite = urgence chirurgicale + Hémorragie digestive + Choc septique + Myocardite + Encéphalite.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Karim, 12 ans, vient pour fièvre 40°C depuis 10 jours, maux de tête, insomnie, douleurs abdominales, constipation. Il a mangé des aliments de rue et bu de l'eau du robinet non traitée. Examen : prostré, langue blanche, pouls 72/min malgré fièvre 40°C, ventre sensible, rate palpable, petites taches roses sur le ventre. Goutte épaisse négative. Bilan : NFS leucopénie, Widal positif.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Quel examen confirme ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Fièvre typhoïde.</b> Pourquoi ? Fièvre prolongée 10 jours + tuphos + dissociation pouls-température (40°C mais pouls 72) + douleurs abdominales + constipation + rate grosse + taches rosées + péril fécal (aliments de rue, eau non traitée) + goutte épaisse négative (pas paludisme) = typhoïde.</p>
<p><b>R2 : Hémoculture avant antibiotiques + Coproculture.</b> Le Widal seul ne suffit pas, il y a trop de faux positifs.</p>
<p><b>R3 : 1) Hospitalisation, hydratation, paracétamol 2) Ceftriaxone 7-14 jours, finir le traitement 3) Surveiller perforation : ventre en bois, douleur brutale = urgence 4) Contrôle des selles après traitement pour éliminer porteur sain 5) Éducation : mains, eau bouillie, fruits lavés, éviter aliments de rue.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Typhoïde = Salmonella Typhi, péril fécal, mains sales + eau sale.</p>
<p>✅ Fièvre prolongée + tuphos + dissociation pouls-température = typhoïde.</p>
<p>✅ Hémoculture = référence, avant antibiotiques. Widal seul = pas fiable.</p>
<p>✅ Constipation plus fréquente que diarrhée dans la typhoïde.</p>
<p>✅ Perforation 3ème semaine = ventre en bois = urgence chirurgicale.</p>
<p>✅ Prévention = savon + eau propre + fruits lavés.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Typhoïde = : A) Virus B) Salmonella Typhi C) Parasite. Réponse : B</p>
<p><b>Q2 :</b> Dissociation = : A) Fièvre 40°C, pouls 120 B) Fièvre 40°C, pouls 70 C) Fièvre 37°C, pouls 70. Réponse : B</p>
<p><b>Q3 :</b> Examen de référence = : A) Widal B) Hémoculture C) NFS. Réponse : B</p>
<p><b>Q4 :</b> Typhoïde, on a plutôt : A) Diarrhée B) Constipation C) Rien. Réponse : B</p>
<p><b>Q5 :</b> Perforation = : A) Ventre souple B) Ventre en bois, urgence C) Rien. Réponse : B</p>
</div>

{/* ============ COURS N°32 : LA TUBERCULOSE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🫁 COURS N°32 : LA TUBERCULOSE</h1>
<p style={{ textAlign: "center" }}>Module : Infectieux / Pneumologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la tuberculose : Bacille de Koch, transmission aérienne</p>
<p>2. Reconnaître les signes : toux > 3 semaines + sueurs nocturnes + amaigrissement</p>
<p>3. Savoir confirmer : BK crachats, GeneXpert, radiographie</p>
<p>4. Expliquer le traitement : 6 mois, 4 médicaments, ne jamais arrêter</p>
<p>5. Savoir prévenir : BCG, isolement, masque, aération</p>
<p>6. Répondre à un cas clinique de tuberculose</p>

<h2>📖 INTRODUCTION</h2>
<p>La tuberculose tue encore 1,5 million de personnes par an. C'est la 1ère cause de mort par un seul microbe, devant le VIH. Elle se transmet en toussant, en parlant, en respirant. Un malade non traité contamine 10 à 15 personnes par an. Pourtant, elle se guérit, avec des médicaments gratuits, en 6 mois, si on ne les arrête pas. La tuberculose, c'est la maladie de la pauvreté, de la promiscuité, mais aussi de l'abandon du traitement.</p>
<p>Dans ce cours, on va apprendre à la dépister.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La tuberculose = infection chronique par Mycobacterium tuberculosis, le Bacille de Koch (BK).</b> Elle touche surtout les poumons (tuberculose pulmonaire), mais aussi les ganglions, les os, les méninges, le rein. Transmission : gouttelettes aériennes, quand un malade tousse, éternue, parle. Il faut un contact prolongé, en milieu fermé, mal aéré. Incubation : 2-3 mois. La plupart des gens infectés ne tombent pas malades, c'est l'infection latente. Ceux qui tombent malades, c'est quand l'immunité baisse : VIH, diabète, malnutrition, corticoïdes.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LE POUMON</h2>
<p>Le BK entre par les voies respiratoires, arrive dans les alvéoles, les macrophages essaient de le tuer, mais il résiste, il se multiplie lentement. Le corps l'entoure d'un granulome, une sorte de prison. Si l'immunité tient, le BK dort. Si elle faiblit, le granulome casse, le BK se réveille, il creuse une caverne dans le poumon, il tousse, il crache du sang.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Primo-infection :</b></p>
<p>1er contact, souvent chez l'enfant, souvent silencieuse, le test IDR devient positif. Elle guérit seule, mais le BK reste dormant.</p>
<p><b>3.2 Tuberculose Maladie :</b></p>
<p>Le BK se réveille, il détruit le poumon, il se transmet. C'est la forme contagieuse.</p>
<p><b>3.3 Tuberculose Extra-pulmonaire :</b></p>
<p>Ganglions (scrofules) + Méningite tuberculeuse (la plus grave chez l'enfant) + Mal de Pott (colonne vertébrale) + Tuberculose rénale. Ces formes ne sont pas contagieuses.</p>
<p><b>3.4 Résistance :</b> Si on arrête le traitement trop tôt, ou si on prend mal, le BK devient résistant. La tuberculose multi-résistante (MDR) se traite en 18-24 mois, avec des médicaments toxiques. C'est pour ça qu'il ne faut jamais arrêter.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Les 3 A + Toux :</b> Amaigrissement + Asthénie (fatigue) + Anorexie (perte d'appétit) + Toux {' > '} 3 semaines + Sueurs nocturnes + Fièvre le soir (37,5-38,5°C) + Hémoptysie (cracher du sang) + Douleur thoracique.</p>
<p><b>Chez l'enfant :</b> Toux persistante + Fièvre prolongée + Ne grossit plus + Ganglions au cou + Contact avec un tuberculeux.</p>
<p><b>Signes de gravité :</b> Hémoptysie massive + Essoufflement + Méningite (maux de tête + raideur + confusion).</p>
<p><b>La règle :</b> Toute toux qui dure plus de 3 semaines = penser tuberculose, faire BK crachats.</p>

<h2>5. EXAMENS</h2>
<p><b>BK Crachats (BAAR) :</b> On crache 3 matins de suite, on cherche le BK au microscope. Positif = contagieux. Simple, gratuit, mais manque de sensibilité.</p>
<p><b>GeneXpert :</b> Test rapide, 2 heures, détecte le BK et la résistance à la Rifampicine. C'est le test de référence maintenant.</p>
<p><b>Radiographie thorax :</b> Caverne + Infiltrats aux sommets + Épanchement. Elle oriente, mais ne confirme pas seule.</p>
<p><b>IDR (Test tuberculinique) :</b> Injection dans la peau, lecture à 72h. Positif = contact avec BK, pas forcément maladie. Positif aussi si BCG.</p>
<p><b>Test VIH :</b> Obligatoire, car VIH + TB = association mortelle, il faut traiter les 2.</p>

<h2>6. TRAITEMENT - 6 MOIS, NE JAMAIS ARRÊTER</h2>
<p><b>Phase 1 - 2 mois :</b> 4 médicaments : Isoniazide + Rifampicine + Pyrazinamide + Éthambutol (HRZE).</p>
<p><b>Phase 2 - 4 mois :</b> 2 médicaments : Isoniazide + Rifampicine (HR).</p>
<p><b>Règles :</b> 1) Prendre tous les jours, à jeun, sans oublier 2) Traitement gratuit, sous supervision (DOT) 3) Ne jamais arrêter même si on se sent mieux après 1 mois, sinon résistance 4) Effets : urines orange (Rifampicine, normal), nausées, troubles de la vue (Éthambutol), hépatite (Isoniazide) 5) Contrôle : BK crachats à 2 mois, 5 mois, 6 mois.</p>
<p><b>Prévention :</b> BCG à la naissance + Isolement les 2 premières semaines de traitement + Masque + Aérer la chambre + Dépister l'entourage (famille, surtout enfants) + Ne pas cracher par terre.</p>

<h2>7. COMPLICATIONS</h2>
<p>Hémoptysie massive + Insuffisance respiratoire + Méningite tuberculeuse + Mal de Pott (paralysie) + Tuberculose multi-résistante si arrêt du traitement.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Monsieur Hassen, 35 ans, ouvrier, vit à 6 dans 2 pièces, vient pour toux depuis 2 mois, avec crachats, parfois du sang, fièvre le soir, sueurs la nuit, il a perdu 8 kg en 2 mois, il ne mange plus. Son frère a eu la tuberculose il y a 1 an. Examen : amaigri, pâle, crépitants au sommet droit. Radiographie : caverne au sommet droit. BK crachats positif, GeneXpert positif, sensible à la Rifampicine. VIH négatif.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Quels examens tu demandes ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Tuberculose pulmonaire contagieuse.</b> Pourquoi ? Toux {'>'} 3 semaines + sueurs nocturnes + amaigrissement + hémoptysie + caverne + BK positif + contact tuberculeux = TB.</p>
<p><b>R2 : GeneXpert déjà fait + VIH + Bilan hépatique + Dépistage de l'entourage.</b></p>
<p><b>R3 : 1) Isolement 2 semaines, masque, aérer 2) HRZE 2 mois, puis HR 4 mois, tous les jours, DOT, gratuit 3) Ne jamais arrêter, expliquer résistance 4) Contrôle BK à 2, 5, 6 mois 5) Dépister famille, surtout enfants, BCG 6) Éducation : ne pas cracher par terre, tousser dans le coude.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Toux {'>'} 3 semaines = penser TB, faire BK.</p>
<p>✅ BK = Bacille de Koch, transmission aérienne, toux, éternuement.</p>
<p>✅ Traitement = 6 mois, 4 médicaments puis 2, ne jamais arrêter.</p>
<p>✅ Urines orange sous Rifampicine = normal.</p>
<p>✅ Contagieux = forme pulmonaire, pas extra-pulmonaire.</p>
<p>✅ BCG = à la naissance, protège contre les formes graves de l'enfant.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Toux TB = : A) 2 jours B) Plus de 3 semaines C) 1 jour. Réponse : B</p>
<p><b>Q2 :</b> BK = : A) Virus B) Bacille de Koch C) Parasite. Réponse : B</p>
<p><b>Q3 :</b> Traitement TB = : A) 3 jours B) 6 mois C) 1 semaine. Réponse : B</p>
<p><b>Q4 :</b> Urines orange = : A) Danger B) Normal, Rifampicine C) Allergie. Réponse : B</p>
<p><b>Q5 :</b> Contagieux = : A) TB ganglionnaire B) TB pulmonaire C) Aucune. Réponse : B</p>
</div>

{/* ============ COURS N°33 : LE PALUDISME - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🦟 COURS N°33 : LE PALUDISME</h1>
<p style={{ textAlign: "center" }}>Module : Infectieux / Parasitologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est le paludisme : Plasmodium, moustique Anophèle</p>
<p>2. Reconnaître les signes : fièvre en accès + frissons + sueurs</p>
<p>3. Différencier paludisme simple et paludisme grave</p>
<p>4. Savoir confirmer : goutte épaisse, TDR</p>
<p>5. Savoir traiter et prévenir : CTA, moustiquaire, répulsif</p>
<p>6. Répondre à un cas clinique de paludisme grave</p>

<h2>📖 INTRODUCTION</h2>
<p>Le paludisme tue encore 600 000 personnes par an, surtout des enfants de moins de 5 ans en Afrique. Un enfant meurt toutes les minutes. Pourtant, il se prévient avec une moustiquaire à 5 dinars, et il se guérit avec 3 jours de comprimés, si on traite vite. Le paludisme, c'est la maladie qui montre que la prévention vaut plus que le traitement.</p>
<p>Dans ce cours, on va apprendre à le reconnaître avant qu'il ne tue.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>Le paludisme = infection par un parasite, Plasmodium, transmis par la piqûre d'un moustique femelle Anophèle, qui pique la nuit.</b> 4 espèces : Plasmodium falciparum (le plus grave, 90% des morts), vivax, ovale, malariae. Le moustique injecte le parasite dans le sang, il va dans le foie, il se multiplie, puis il détruit les globules rouges, par vagues, d'où les accès de fièvre tous les 2 jours. Incubation : 10-15 jours après la piqûre.</p>
<p>Ce n'est pas l'eau sale, ce n'est pas contagieux d'homme à homme, sauf transfusion et grossesse. C'est le moustique.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LE CYCLE DU PARASITE</h2>
<p>Moustique pique → Sporozoïtes dans le sang → Foie (multiplication silencieuse) → Mérozoïtes dans le sang → Globules rouges (ils éclatent, par vagues) → Fièvre + Frissons + Anémie. Les globules éclatés bouchent les petits vaisseaux du cerveau, du rein, du poumon = paludisme grave. Le parasite se cache aussi dans le foie (vivax, ovale) et peut se réveiller des mois après = rechute.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Paludisme Simple :</b></p>
<p>Fièvre + Frissons + Sueurs + Maux de tête + Douleurs musculaires, sans signe de gravité. On peut le traiter à domicile, si on traite vite.</p>
<p><b>3.2 Paludisme Grave - Falciparum :</b></p>
<p>Neuropaludisme : convulsions + coma + confusion. Anémie sévère : Hb {'<'} 5 g/dl. Insuffisance rénale. Détresse respiratoire. Hypoglycémie. Ictère. C'est une urgence vitale, hospitalisation, traitement IV.</p>
<p><b>3.3 Pourquoi les enfants et les femmes enceintes :</b></p>
<p>Pas d'immunité chez l'enfant de moins de 5 ans, immunité qui baisse en grossesse. Le paludisme en grossesse = anémie + accouchement prématuré + mort du bébé.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Accès palustre classique :</b> Frissons (1h, tremblements, claquement de dents) + Chaleur (fièvre 40-41°C, 3-4h) + Sueurs (sueurs abondantes, fièvre qui tombe). Puis calme, jusqu'au prochain accès 48h après.</p>
<p><b>Signes généraux :</b> Fièvre + Maux de tête + Douleurs musculaires + Nausées + Anémie + Rate grosse + Jaunisse légère.</p>
<p><b>Signes de gravité - Neuropaludisme :</b> Convulsions + Coma + Confusion + Agitation + Anémie sévère (pâleur extrême) + Essoufflement + Urines foncées (noires) + Hypoglycémie + Insuffisance rénale (pas d'urines) = urgence vitale, hospitalisation.</p>

<h2>5. EXAMENS</h2>
<p><b>Goutte épaisse :</b> L'examen de référence. Une goutte de sang, on cherche le Plasmodium au microscope. Elle dit aussi la densité parasitaire.</p>
<p><b>Frottis sanguin :</b> Identifie l'espèce : falciparum, vivax, etc.</p>
<p><b>TDR (Test de Diagnostic Rapide) :</b> Bandelette, 15 min, positif si antigène. Utile en zone rurale, sans microscope.</p>
<p><b>NFS :</b> Anémie + Plaquettes basses.</p>
<p><b>Glycémie :</b> Hypoglycémie fréquente dans le paludisme grave, surtout chez l'enfant.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Paludisme simple :</b> CTA (Combinaison à base d'Artémisinine) : Artéméther-Luméfantrine, 3 jours, 2 fois par jour. Prendre avec un peu de gras (lait) pour mieux absorber. Ne pas arrêter après 1 jour même si fièvre tombe. Paracétamol pour la fièvre. Ne pas donner d'aspirine chez l'enfant.</p>
<p><b>Paludisme grave :</b> Artésunate IV en urgence, hospitalisation, puis CTA quand il peut avaler. Transfusion si anémie sévère. Glucose si hypoglycémie. Ne pas attendre.</p>
<p><b>Prévention :</b> 1) Moustiquaire imprégnée, dormir dessous tous les soirs 2) Vêtements longs le soir 3) Répulsif 4) Éliminer les eaux stagnantes 5) Pulvérisation intra-domiciliaire 6) Traitement préventif chez la femme enceinte 7) Voyageur : chimioprophylaxie + moustiquaire.</p>

<h2>7. COMPLICATIONS</h2>
<p>Neuropaludisme = coma + mort. Anémie sévère = insuffisance cardiaque. Insuffisance rénale. Détresse respiratoire. Hypoglycémie. Mort, surtout chez l'enfant de moins de 5 ans si traitement tardif.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Moussa, 4 ans, vit en zone rurale, pas de moustiquaire, vient pour fièvre 40°C depuis 3 jours, frissons, sueurs, vomissements, il est somnolent, il a convulsé 1 fois ce matin. Examen : pâle, rate palpable, température 40,5°C, glycémie 0,45 g/l, conscience trouble. Goutte épaisse : Plasmodium falciparum, forte densité. NFS : Hb 4,5 g/dl.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Quels sont les signes de gravité ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Paludisme grave à Plasmodium falciparum.</b> Pourquoi ? Fièvre + frissons + sueurs + goutte épaisse positive falciparum + convulsions + coma + anémie sévère + hypoglycémie = grave.</p>
<p><b>R2 : Convulsions + troubles de la conscience + Hb 4,5 + glycémie 0,45 = 4 signes de gravité.</b></p>
<p><b>R3 : 1) Urgences, hospitalisation, ne pas traiter à domicile 2) Artésunate IV immédiatement 3) Glucose IV pour hypoglycémie 4) Transfusion pour anémie 4,5 5) Surveiller conscience, diurèse, glycémie 6) Puis CTA quand il avale 7) Éducation : moustiquaire tous les soirs, éliminer eaux stagnantes.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Paludisme = Plasmodium, moustique Anophèle, pique la nuit.</p>
<p>✅ Accès = Frissons + Chaleur + Sueurs.</p>
<p>✅ Falciparum = le plus grave, le plus mortel.</p>
<p>✅ Goutte épaisse = référence. TDR = 15 min.</p>
<p>✅ Simple = CTA 3 jours. Grave = Artésunate IV, urgence.</p>
<p>✅ Moustiquaire = la prévention la plus efficace.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Paludisme = : A) Bactérie B) Plasmodium, parasite C) Virus. Réponse : B</p>
<p><b>Q2 :</b> Transmis par : A) Eau sale B) Moustique Anophèle C) Mains sales. Réponse : B</p>
<p><b>Q3 :</b> Accès = : A) Fièvre seule B) Frissons + Chaleur + Sueurs C) Toux. Réponse : B</p>
<p><b>Q4 :</b> Paludisme grave = : A) CTA à domicile B) Artésunate IV, hospitalisation C) Attendre. Réponse : B</p>
<p><b>Q5 :</b> Prévention = : A) Savon B) Moustiquaire C) Vaccin BCG. Réponse : B</p>
</div>

{/* ============ COURS N°34 : LA MÉNINGITE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🧠 COURS N°34 : LA MÉNINGITE</h1>
<p style={{ textAlign: "center" }}>Module : Neurologie / Infectieux | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la méningite : inflammation des méninges</p>
<p>2. Différencier méningite bactérienne et virale</p>
<p>3. Reconnaître la triade : fièvre + raideur de nuque + maux de tête</p>
<p>4. Savoir que la méningite bactérienne = urgence, antibiotiques immédiats</p>
<p>5. Savoir faire le diagnostic : ponction lombaire</p>
<p>6. Répondre à un cas clinique de méningite</p>

<h2>📖 INTRODUCTION</h2>
<p>Un enfant a 40°C, il a mal à la tête, il ne peut plus bouger son cou, il vomit, il a des taches violettes qui ne disparaissent pas quand on appuie. En 6 heures, il peut mourir. C'est la méningite bactérienne, l'urgence la plus rapide en infectieux. Chaque heure de retard des antibiotiques augmente la mortalité de 10%. Il ne faut jamais attendre les résultats pour traiter, si on suspecte une méningite bactérienne, on traite.</p>
<p>Dans ce cours, on va apprendre à ne pas attendre.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La méningite = inflammation des méninges, les membranes qui entourent le cerveau et la moelle épinière.</b> 2 grandes causes : Bactérienne (méningocoque, pneumocoque, Haemophilus) : grave, mortelle, urgence. Virale : plus fréquente, moins grave, guérit seule. La bactérie arrive par le nez, la gorge, elle passe dans le sang, puis elle traverse la barrière vers le cerveau. Les méninges gonflent, le cerveau est comprimé, il souffre.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LES MÉNINGES</h2>
<p>Dure-mère (épaisse, externe) → Arachnoïde → Pie-mère (fine, collée au cerveau). Entre l'arachnoïde et la pie-mère, il y a le liquide céphalo-rachidien (LCR), qui protège le cerveau. Dans la méningite, le LCR est infecté, il devient trouble, plein de globules blancs. La ponction lombaire, c'est prélever ce LCR dans le bas du dos, pour l'analyser.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Méningite Bactérienne :</b></p>
<p>Début brutal, fièvre 40°C + raideur de nuque + troubles de la conscience + purpura (taches violettes). LCR : trouble, beaucoup de polynucléaires, protéines élevées, sucre bas. Mortalité 10-20% même traitée, séquelles : surdité, retard, épilepsie.</p>
<p><b>3.2 Méningite Virale :</b></p>
<p>Début plus lent, fièvre + maux de tête + raideur légère, mais état général conservé, pas de purpura, pas de troubles de la conscience. LCR : clair, lymphocytes, protéines normales, sucre normal. Guérit seule en 7-10 jours.</p>
<p><b>3.3 Le Purpura Fulminans :</b></p>
<p>Taches violettes qui ne disparaissent pas quand on appuie avec un verre (test du verre). C'est le signe que la bactérie est dans le sang, qu'elle détruit les vaisseaux. C'est une urgence absolue, antibiotiques dans l'heure, même avant l'hôpital.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Triade classique :</b> Fièvre 39-40°C + Raideur de nuque (ne peut pas mettre le menton sur la poitrine) + Maux de tête violents + Vomissements en jet + Photophobie (ne supporte pas la lumière) + Confusion, somnolence.</p>
<p><b>Chez le nourrisson :</b> Fièvre + Fontanelle bombée + Pleurs aigus + Refuse de téter + Somnolence + Convulsions. La raideur est souvent absente chez le nourrisson, c'est la fontanelle qui parle.</p>
<p><b>Purpura :</b> Taches violettes qui ne disparaissent pas au test du verre = méningocoque = urgence absolue.</p>
<p><b>Signes de Kernig et Brudzinski :</b> Douleur quand on étend la jambe (Kernig) ou flexion des genoux quand on fléchit la nuque (Brudzinski) = méninges irritées.</p>

<h2>5. EXAMENS</h2>
<p><b>Ponction lombaire (PL) :</b> L'examen clé. On prélève le LCR dans le bas du dos. Bactérienne : LCR trouble, polynucléaires élevés, protéines élevées, sucre bas. Virale : LCR clair, lymphocytes, protéines normales, sucre normal.</p>
<p><b>Hémoculture :</b> Chercher la bactérie dans le sang, avant antibiotiques si possible, mais ne pas retarder les antibiotiques pour la PL si purpura.</p>
<p><b>NFS + CRP :</b> Globules blancs élevés, CRP élevée si bactérienne.</p>
<p><b>Scanner :</b> Seulement si troubles de la conscience ou signes de hypertension intracrânienne, avant la PL, sinon la PL d'abord.</p>
<p><b>Règle :</b> Si purpura + suspicion méningite = antibiotiques immédiatement, ne pas attendre la PL.</p>

<h2>6. TRAITEMENT - NE JAMAIS ATTENDRE</h2>
<p><b>Méningite bactérienne :</b> 1) Antibiotiques IV immédiatement : Ceftriaxone + Vancomycine, dans l'heure 2) Corticoïdes (Dexaméthasone) avant ou avec les antibiotiques, pour protéger le cerveau 3) Hospitalisation en réanimation 4) Isolement respiratoire 24h 5) Traitement des contacts : antibiotiques préventifs (Rifampicine) pour la famille proche.</p>
<p><b>Méningite virale :</b> Repos + Paracétamol + Hydratation, pas d'antibiotiques, guérit seule.</p>
<p><b>Prévention :</b> Vaccins : Méningocoque + Pneumocoque + Haemophilus (Hib) + BCG. Ces vaccins ont fait chuter la méningite. Éviter contacts proches avec un malade, se laver les mains.</p>

<h2>7. COMPLICATIONS</h2>
<p>Mort en quelques heures si bactérienne non traitée + Surdité + Retard mental + Épilepsie + Hydrocéphalie + Amputation si purpura fulminans.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Youssef, 6 ans, vient aux urgences. Depuis ce matin, fièvre 40°C, maux de tête violents, vomissements en jet, il ne supporte pas la lumière, il ne peut pas mettre son menton sur sa poitrine, il est somnolent. Sur les jambes, des taches violettes qui ne disparaissent pas quand on appuie avec un verre. Il n'est pas vacciné contre le méningocoque.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Que fais-tu en 1er ?</p>
<p>Q3 : Quel est le traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Méningite bactérienne à méningocoque, purpura fulminans.</b> Pourquoi ? Fièvre + raideur + maux de tête + vomissements + photophobie + purpura qui ne disparaît pas au test du verre = méningocoque.</p>
<p><b>R2 : Antibiotiques IV immédiatement, dans l'heure, ne pas attendre la PL.</b> Purpura = urgence absolue.</p>
<p><b>R3 : 1) Ceftriaxone IV + Vancomycine + Dexaméthasone 2) Réanimation, surveillance 3) PL dès que possible, après antibiotiques 4) Isolement 24h 5) Traitement des contacts familiaux : Rifampicine 6) Vaccination des contacts si méningocoque.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Triade = Fièvre + Raideur + Maux de tête.</p>
<p>✅ Purpura qui ne disparaît pas au verre = méningocoque = antibiotiques dans l'heure.</p>
<p>✅ Bactérienne = LCR trouble, sucre bas. Virale = LCR clair, sucre normal.</p>
<p>✅ Nourrisson = fontanelle bombée, pas de raideur.</p>
<p>✅ Ne jamais attendre les résultats pour traiter une méningite bactérienne.</p>
<p>✅ Vaccins = méningocoque + pneumocoque + Hib.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Méningite = : A) Inflammation du cerveau B) Inflammation des méninges C) Infection du poumon. Réponse : B</p>
<p><b>Q2 :</b> Purpura = : A) Taches qui disparaissent B) Taches violettes qui ne disparaissent pas au verre C) Rien. Réponse : B</p>
<p><b>Q3 :</b> Bactérienne, LCR = : A) Clair B) Trouble, sucre bas C) Normal. Réponse : B</p>
<p><b>Q4 :</b> Devant purpura, on : A) Attend la PL B) Antibiotiques immédiatement C) Donne paracétamol seul. Réponse : B</p>
<p><b>Q5 :</b> Nourrisson, signe = : A) Raideur B) Fontanelle bombée C) Rien. Réponse : B</p>
</div>

{/* ============ COURS N°35 : LA ROUGEOLE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🔴 COURS N°35 : LA ROUGEOLE</h1>
<p style={{ textAlign: "center" }}>Module : Infectieux / Pédiatrie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la rougeole : virus, très contagieuse</p>
<p>2. Reconnaître les signes : fièvre + toux + conjonctivite + éruption</p>
<p>3. Reconnaître le signe de Koplik</p>
<p>4. Différencier rougeole, rubéole, varicelle, scarlatine</p>
<p>5. Savoir traiter et prévenir : vitamine A, vaccin ROR</p>
<p>6. Répondre à un cas clinique de rougeole</p>

<h2>📖 INTRODUCTION</h2>
<p>La rougeole est la maladie la plus contagieuse au monde. Un seul malade dans une salle contamine 15 à 18 personnes. Elle tue encore 100 000 enfants par an, surtout les malnutris, les non vaccinés. Pourtant, un vaccin à quelques dinars la prévient à 97%. La rougeole, c'est la preuve que la vaccination sauve des vies.</p>
<p>Dans ce cours, on va apprendre à la reconnaître avant l'éruption.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La rougeole = infection virale très contagieuse, par voie aérienne, par le virus de la rougeole (Morbillivirus).</b> Transmission : toux, éternuement, respiration, le virus reste 2 heures dans l'air. Incubation : 10-12 jours. Contagiosité : 4 jours avant l'éruption à 4 jours après. Elle touche surtout les enfants non vaccinés, mais aussi les adultes non immunisés. Une fois qu'on l'a eue, on est immunisé à vie.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LE TRAJET DU VIRUS</h2>
<p>Nez / Bouche → Poumons → Ganglions → Sang → Peau + Conjonctives + Muqueuses. Le virus détruit les défenses, il ouvre la porte aux surinfections : pneumonie, otite, diarrhée. C'est pour ça qu'on donne de la vitamine A, pour protéger les yeux et les muqueuses.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Les 3 Phases :</b></p>
<p>Phase 1 - Invasion (3-4 jours) : Fièvre 39-40°C + Toux + Rhume + Conjonctivite (yeux rouges, larmoyants) + Signe de Koplik. Phase 2 - Éruption (5-6 jours) : Boutons rouges qui commencent derrière les oreilles et sur le visage, puis descendent sur tout le corps. Phase 3 - Desquamation : Les boutons s'effacent, la peau pèle, la fièvre tombe.</p>
<p><b>3.2 Signe de Koplik :</b></p>
<p>Petits grains de sel blancs sur la muqueuse de la joue, 1-2 jours avant l'éruption. C'est le signe qui permet de diagnostiquer la rougeole avant les boutons. Si tu vois Koplik, c'est la rougeole.</p>
<p><b>3.3 Rougeole vs Autres Éruptions :</b></p>
<p>Rougeole : Fièvre forte + Toux + Conjonctivite + Koplik + Éruption qui descend. Rubéole : Fièvre légère + Ganglions derrière les oreilles + Éruption rose, courte. Varicelle : Vésicules avec de l'eau, qui grattent, partout, par vagues. Scarlatine : Angine + Langue framboise + Éruption qui gratte, en nappe.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Phase d'invasion :</b> Fièvre 39-40°C + Toux sèche + Rhume + Conjonctivite (yeux rouges, larmes) + Signe de Koplik (grains de sel blancs dans la joue).</p>
<p><b>Phase d'éruption :</b> Boutons rouges, qui commencent derrière les oreilles et sur le visage, puis descendent cou → tronc → bras → jambes. Les boutons se rejoignent, la peau entre les boutons est normale. Pas de démangeaison forte.</p>
<p><b>Signes de gravité :</b> Essoufflement (pneumonie) + Convulsions + Confusion + Yeux qui ne voient plus (kératite) + Diarrhée avec déshydratation + Malnutrition.</p>

<h2>5. EXAMENS</h2>
<p><b>Clinique d'abord :</b> Koplik + fièvre + toux + conjonctivite + éruption qui descend = rougeole. On n'a pas besoin d'examen pour diagnostiquer.</p>
<p><b>Sérologie IgM :</b> Pour confirmer, surtout en cas d'épidémie.</p>
<p><b>PCR gorge / urines :</b> Détecte le virus.</p>
<p><b>Vitamine A :</b> Dosage si malnutrition.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Pas d'antibiotiques pour le virus, on traite les complications :</b> 1) Repos + Isolement 5 jours après éruption 2) Paracétamol pour fièvre 3) Hydratation, continuer à manger 4) Vitamine A : 2 doses à 24h d'intervalle, protège les yeux, diminue la mortalité 5) Laver les yeux au sérum physiologique 6) Antibiotiques seulement si surinfection : pneumonie, otite.</p>
<p><b>Prévention :</b> Vaccin ROR (Rougeole-Oreillons-Rubéole) : 1ère dose à 12 mois, 2ème dose à 18 mois. Efficacité 97% avec 2 doses. Isolement du malade, aérer la chambre, masque pour l'entourage.</p>
<p><b>Ne jamais :</b> Donner de l'aspirine chez l'enfant, donner des antibiotiques systématiques, exposer un enfant malnutri ou immunodéprimé.</p>

<h2>7. COMPLICATIONS</h2>
<p>Pneumonie (1ère cause de mort) + Otite + Diarrhée + Cécité par kératite + Encéphalite (1/1000, mort ou séquelles) + PESS (encéphalite des années après, très rare).</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Salim, 3 ans, non vacciné, malnutri, vient pour fièvre 40°C depuis 4 jours, toux, rhume, yeux rouges qui coulent. Hier, des boutons rouges sont apparus derrière les oreilles, puis sur le visage, puis sur le tronc. Dans la bouche, des petits grains blancs sur la joue. Sa soeur a eu la rougeole il y a 2 semaines.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Quel est le signe qui confirme avant l'éruption ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Rougeole.</b> Pourquoi ? Fièvre + toux + conjonctivite + Koplik + éruption qui descend + contact + non vacciné = rougeole.</p>
<p><b>R2 : Signe de Koplik, grains de sel blancs dans la joue.</b></p>
<p><b>R3 : 1) Isolement 5 jours, hydratation, paracétamol 2) Vitamine A 2 doses, car malnutri, protège les yeux 3) Laver les yeux 4) Surveiller pneumonie, essoufflement = urgence 5) Vacciner l'entourage, rattrapage ROR 6) Éducation : vaccin ROR à 12 et 18 mois, ne pas attendre.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Rougeole = virus, très contagieuse, 1 malade = 15 contaminés.</p>
<p>✅ Triade = Fièvre + Toux + Conjonctivite + Koplik.</p>
<p>✅ Koplik = grains de sel blancs dans la joue, avant l'éruption.</p>
<p>✅ Éruption = commence derrière les oreilles, descend.</p>
<p>✅ Vitamine A = protège les yeux, diminue la mortalité.</p>
<p>✅ Vaccin ROR = 12 mois + 18 mois, 97% efficace.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Rougeole = : A) Bactérie B) Virus C) Parasite. Réponse : B</p>
<p><b>Q2 :</b> Koplik = : A) Boutons sur la peau B) Grains blancs dans la joue C) Ganglions. Réponse : B</p>
<p><b>Q3 :</b> Éruption commence : A) Jambes B) Derrière les oreilles, visage C) Ventre. Réponse : B</p>
<p><b>Q4 :</b> Vaccin = : A) BCG B) ROR C) DTC. Réponse : B</p>
<p><b>Q5 :</b> Vitamine A = : A) Rien B) Protège les yeux C) Donne fièvre. Réponse : B</p>
</div>

{/* ============ COURS N°36 : LA VARICELLE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🟢 COURS N°36 : LA VARICELLE</h1>
<p style={{ textAlign: "center" }}>Module : Infectieux / Pédiatrie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la varicelle : virus VZV, très contagieuse</p>
<p>2. Reconnaître les vésicules : en goutte de rosée, par vagues</p>
<p>3. Différencier varicelle et zona</p>
<p>4. Savoir les dangers : ne jamais donner d'aspirine, ni d'anti-inflammatoire</p>
<p>5. Savoir traiter et prévenir : isolement, vaccin</p>
<p>6. Répondre à un cas clinique de varicelle</p>

<h2>📖 INTRODUCTION</h2>
<p>Presque tous les enfants ont eu la varicelle. Des boutons qui grattent, de la fièvre, 10 jours à la maison. La plupart du temps, c'est bénin. Mais parfois, si on donne le mauvais médicament, si la maman est enceinte, si l'enfant est immunodéprimé, la varicelle devient grave : pneumonie, encéphalite, surinfection. La varicelle, c'est la maladie où le traitement, c'est surtout de ne pas se tromper.</p>
<p>Dans ce cours, on va apprendre à ne pas gratter.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La varicelle = infection virale très contagieuse par le virus Varicelle-Zona (VZV).</b> Transmission : voie aérienne (toux) + contact direct avec les vésicules. Incubation : 14-16 jours. Contagiosité : 2 jours avant l'éruption à la chute de la dernière croûte. Une fois qu'on l'a eue, le virus reste dormant dans les ganglions nerveux, et peut se réveiller des années après = zona.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LE VIRUS QUI DORT</h2>
<p>Nez / Bouche → Sang → Peau (vésicules) → Ganglions nerveux (dort). Des années après, stress, âge, immunité qui baisse → le virus se réveille dans un seul territoire nerveux → zona : douleur + vésicules sur une bande, d'un seul côté. Varicelle = tout le corps, 2 côtés. Zona = une bande, 1 côté.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Les Vagues :</b></p>
<p>Les boutons n'arrivent pas tous en même temps. Ils arrivent par vagues, pendant 3-4 jours. Sur la même peau, on voit en même temps : des boutons rouges + des vésicules avec de l'eau (goutte de rosée) + des croûtes. C'est le signe qui fait le diagnostic : 3 stades en même temps.</p>
<p><b>3.2 Varicelle vs Rougeole :</b></p>
<p>Varicelle : Vésicules avec de l'eau, qui grattent, par vagues, partout, fièvre légère. Rougeole : Boutons rouges sans eau, qui ne grattent pas, qui descendent, fièvre forte + toux + conjonctivite.</p>
<p><b>3.3 Les Dangers :</b></p>
<p>Aspirine + varicelle = syndrome de Reye (encéphalopathie + insuffisance hépatique, mortel). Anti-inflammatoire (Ibuprofène) + varicelle = surinfection grave de la peau. Varicelle chez la femme enceinte = malformations + varicelle du nouveau-né, mortelle. Varicelle chez l'immunodéprimé = varicelle généralisée, mortelle.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Début :</b> Fièvre légère 38-38,5°C + Fatigue + Maux de tête.</p>
<p><b>Éruption :</b> Boutons rouges → Vésicules en goutte de rosée (avec de l'eau claire) → Croûtes. Par vagues, 3-4 jours. Partout : visage, tronc, cuir chevelu, bouche, même parties génitales. Ça gratte beaucoup.</p>
<p><b>Diagnostic :</b> 3 stades en même temps sur la même peau = varicelle.</p>
<p><b>Signes de gravité :</b> Fièvre {'>'} 39°C qui persiste + Vésicules qui deviennent purulentes (surinfection) + Essoufflement + Maux de tête + Confusion + Convulsions + Douleurs abdominales chez la femme enceinte.</p>

<h2>5. EXAMENS</h2>
<p><b>Clinique :</b> Vésicules + 3 stades en même temps = varicelle. Pas besoin d'examen en routine.</p>
<p><b>PCR vésicule :</b> Si doute, ou chez l'immunodéprimé, la femme enceinte.</p>
<p><b>Sérologie :</b> Pour savoir si on est immunisé (femme enceinte en contact).</p>

<h2>6. TRAITEMENT</h2>
<p><b>Traitement de base :</b> 1) Repos + Isolement jusqu'à chute de la dernière croûte 2) Paracétamol pour fièvre 3) Couper les ongles courts, ne pas gratter, pour éviter cicatrices et surinfection 4) Bains tièdes, savon doux 5) Lotion apaisante (Calamine) pour démangeaisons 6) Hydratation.</p>
<p><b>INTERDIT :</b> Aspirine = syndrome de Reye, mortel. Ibuprofène et anti-inflammatoires = surinfection grave. Ne jamais donner.</p>
<p><b>Aciclovir :</b> Seulement si : immunodéprimé, nouveau-né, femme enceinte, varicelle grave, ou adulte avec pneumonie. Pas en routine chez l'enfant en bonne santé.</p>
<p><b>Prévention :</b> Vaccin varicelle, 2 doses. Isolement. Éviter contact avec femme enceinte non immunisée et immunodéprimés.</p>

<h2>7. COMPLICATIONS</h2>
<p>Surinfection de la peau (staphylocoque) + Pneumonie + Encéphalite + Syndrome de Reye si aspirine + Cicatrices si grattage + Zona des années après.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Léa, 5 ans, vient pour fièvre 38,5°C depuis 2 jours, boutons qui grattent partout. Examen : sur le visage, le tronc, le cuir chevelu, on voit des boutons rouges, des vésicules avec de l'eau, et des croûtes, en même temps. Sa maman lui a donné de l'ibuprofène hier pour la fièvre. Elle n'est pas vaccinée contre la varicelle.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Quelle est l'erreur de la maman ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Varicelle.</b> Pourquoi ? Fièvre + vésicules en goutte de rosée + 3 stades en même temps + démangeaisons + par vagues = varicelle.</p>
<p><b>R2 : Ibuprofène = interdit.</b> Il augmente le risque de surinfection grave de la peau. Il faut l'arrêter, donner paracétamol.</p>
<p><b>R3 : 1) Arrêter ibuprofène, paracétamol seul 2) Couper ongles, ne pas gratter, bains tièdes 3) Isolement jusqu'à chute des croûtes 4) Surveiller surinfection : vésicules purulentes, fièvre qui remonte = urgence 5) Vacciner l'entourage non immunisé, éviter contact avec femme enceinte.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Varicelle = VZV, vésicules en goutte de rosée, par vagues.</p>
<p>✅ 3 stades en même temps = varicelle.</p>
<p>✅ Varicelle = tout le corps, 2 côtés. Zona = une bande, 1 côté.</p>
<p>✅ Aspirine = syndrome de Reye, mortel. Ibuprofène = surinfection, interdit.</p>
<p>✅ Paracétamol seul pour la fièvre.</p>
<p>✅ Isolement jusqu'à chute de la dernière croûte.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Varicelle = : A) Bactérie B) Virus VZV C) Parasite. Réponse : B</p>
<p><b>Q2 :</b> Vésicules = : A) Boutons rouges secs B) Goutte de rosée, avec de l'eau C) Ganglions. Réponse : B</p>
<p><b>Q3 :</b> Interdit = : A) Paracétamol B) Aspirine + Ibuprofène C) Bains. Réponse : B</p>
<p><b>Q4 :</b> Zona = : A) Tout le corps B) Une bande, 1 côté C) Rien. Réponse : B</p>
<p><b>Q5 :</b> Isolement = : A) 1 jour B) Jusqu'à chute de la dernière croûte C) Pas besoin. Réponse : B</p>
</div>

{/* ============ COURS N°37 : LA RUBÉOLE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🩷 COURS N°37 : LA RUBÉOLE</h1>
<p style={{ textAlign: "center" }}>Module : Infectieux / Pédiatrie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la rubéole : virus, bénigne chez l'enfant, grave en grossesse</p>
<p>2. Reconnaître les signes : éruption rose + ganglions derrière les oreilles</p>
<p>3. Différencier rubéole et rougeole</p>
<p>4. Expliquer le syndrome de rubéole congénitale</p>
<p>5. Savoir prévenir : vaccin ROR, vacciner avant la grossesse</p>
<p>6. Répondre à un cas clinique de rubéole en grossesse</p>

<h2>📖 INTRODUCTION</h2>
<p>Chez l'enfant, la rubéole, c'est 3 jours de petits boutons roses, un peu de fièvre, et c'est fini. Chez la femme enceinte, c'est un drame : le virus traverse le placenta, il abîme le coeur, les yeux, les oreilles du bébé, pour toute sa vie. La rubéole, c'est la maladie où le vaccin ne protège pas seulement celui qu'on vaccine, il protège les bébés qui ne sont pas encore nés.</p>
<p>Dans ce cours, on va apprendre à protéger les grossesses.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La rubéole = infection virale bénigne, très contagieuse, par le virus de la rubéole (Rubivirus).</b> Transmission : voie aérienne, toux, éternuement. Incubation : 14-21 jours. Contagiosité : 7 jours avant l'éruption à 7 jours après. Chez l'enfant, elle est bénigne. Chez la femme enceinte, surtout au 1er trimestre, elle est catastrophique : 90% de malformations si infection au 1er trimestre.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LE PLACENTA</h2>
<p>Le placenta est la barrière entre la maman et le bébé. Normalement, il protège. Le virus de la rubéole le traverse. Il infecte le bébé pendant que ses organes se forment : coeur (1er mois), yeux (2ème mois), oreilles (3ème mois). Le bébé naît avec des malformations qu'on ne peut pas réparer.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Rubéole de l'Enfant :</b></p>
<p>Fièvre légère 37,5-38,5°C + Ganglions derrière les oreilles et dans le cou (adénopathies occipitales) + Éruption rose, qui commence au visage, descend en 24h, disparaît en 3 jours. C'est la maladie des 3 jours. Elle guérit seule.</p>
<p><b>3.2 Rubéole Congénitale :</b></p>
<p>Triade de Gregg : Cataracte (yeux blancs) + Surdité + Cardiopathie (persistance du canal artériel, sténose pulmonaire). + Retard mental + Petit poids de naissance + Purpura. Le bébé peut aussi excréter le virus pendant 1 an, il est contagieux.</p>
<p><b>3.3 Rubéole vs Rougeole :</b></p>
<p>Rubéole : Fièvre légère + Ganglions derrière les oreilles + Éruption rose, courte, 3 jours, pas de toux, pas de conjonctivite, pas de Koplik. Rougeole : Fièvre forte 40°C + Toux + Conjonctivite + Koplik + Éruption rouge, qui descend, 6 jours.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Chez l'enfant :</b> Fièvre légère 37,5-38,5°C + Ganglions derrière les oreilles et dans le cou, douloureux + Éruption rose, pâle, qui commence au visage, descend en 24h, disparaît en 3 jours + Parfois douleurs articulaires chez l'adolescente.</p>
<p><b>Chez la femme enceinte :</b> Souvent aucun symptôme ou fièvre légère + éruption discrète. C'est pour ça qu'on la rate, et que le bébé est atteint sans qu'on s'en rende compte.</p>
<p><b>Rubéole congénitale :</b> Cataracte (yeux blancs) + Surdité + Cardiopathie + Retard mental + Petit poids + Purpura à la naissance.</p>

<h2>5. EXAMENS</h2>
<p><b>Sérologie rubéole :</b> IgM = infection récente, IgG = immunité ancienne. C'est l'examen clé, surtout en grossesse.</p>
<p><b>Sérologie en grossesse :</b> Au 1er trimestre, pour savoir si la femme est immunisée. Si IgG négative = non immunisée = à vacciner après l'accouchement, pas pendant la grossesse (vaccin vivant).</p>
<p><b>Avidité des IgG :</b> Pour dater l'infection si IgM positive en grossesse.</p>
<p><b>PCR :</b> Sur sang, urines, LCR si besoin.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Chez l'enfant :</b> Pas de traitement spécifique, guérit seule. Repos + Paracétamol + Isolement 7 jours après éruption.</p>
<p><b>En grossesse :</b> Pas de traitement qui guérit le bébé. Surveillance échographique, conseil génétique. C'est pour ça que la prévention est tout.</p>
<p><b>Prévention :</b> Vaccin ROR : 1ère dose à 12 mois, 2ème dose à 18 mois. Vacciner toutes les filles avant la grossesse. Ne jamais vacciner une femme enceinte (vaccin vivant). Vacciner après l'accouchement si non immunisée.</p>
<p><b>Si femme enceinte non immunisée en contact avec rubéole :</b> Sérologie en urgence + surveillance, ne pas vacciner pendant la grossesse.</p>

<h2>7. COMPLICATIONS</h2>
<p>Enfant : Arthrite + Encéphalite (très rare). Grossesse : fausse couche + mort foetale + rubéole congénitale.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Madame Rim, 28 ans, enceinte de 8 semaines, non vaccinée, vient car sa fille de 4 ans a eu une éruption rose, de la fièvre légère, des ganglions derrière les oreilles, il y a 1 semaine. Rim n'a jamais eu la rubéole. Elle a peur pour son bébé. Sérologie : IgM positive, IgG positive.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Quel est le risque pour le bébé ?</p>
<p>Q3 : Que fais-tu ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Rubéole en grossesse, 8 semaines, infection récente.</b> Pourquoi ? Contact + fille avec éruption rose + ganglions + IgM positive = infection récente.</p>
<p><b>R2 : Risque très élevé de rubéole congénitale.</b> Pourquoi ? 8 semaines = 1er trimestre = 90% de malformations : cataracte + surdité + cardiopathie + retard mental.</p>
<p><b>R3 : 1) Ne pas vacciner pendant la grossesse 2) Surveillance échographique spécialisée, conseil génétique 3) Expliquer les risques, accompagnement 4) Après accouchement : vacciner Rim, pour protéger la prochaine grossesse 5) Éducation : vacciner toutes les filles avant la grossesse, vérifier sérologie au 1er trimestre.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Rubéole = bénigne chez l'enfant, catastrophique en grossesse.</p>
<p>✅ Ganglions derrière les oreilles + éruption rose 3 jours = rubéole.</p>
<p>✅ Triade de Gregg = Cataracte + Surdité + Cardiopathie.</p>
<p>✅ 1er trimestre = 90% de malformations.</p>
<p>✅ Vaccin ROR = 12 mois + 18 mois, jamais pendant la grossesse.</p>
<p>✅ Vérifier sérologie au 1er trimestre, vacciner après accouchement si négative.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Rubéole = : A) Bactérie B) Virus C) Parasite. Réponse : B</p>
<p><b>Q2 :</b> Ganglions = : A) Devant les oreilles B) Derrière les oreilles C) Dans le ventre. Réponse : B</p>
<p><b>Q3 :</b> Triade Gregg = : A) Fièvre + Toux + Boutons B) Cataracte + Surdité + Cardiopathie C) Rien. Réponse : B</p>
<p><b>Q4 :</b> Vaccin en grossesse = : A) Oui B) Non, jamais, vaccin vivant C) Parfois. Réponse : B</p>
<p><b>Q5 :</b> Risque 1er trimestre = : A) 10% B) 90% C) 0%. Réponse : B</p>
</div>

{/* ============ COURS N°38 : LA SCARLATINE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🔴 COURS N°38 : LA SCARLATINE</h1>
<p style={{ textAlign: "center" }}>Module : Infectieux / Pédiatrie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la scarlatine : streptocoque, angine + éruption</p>
<p>2. Reconnaître les signes : angine + langue framboise + éruption qui gratte</p>
<p>3. Différencier scarlatine et rougeole, rubéole</p>
<p>4. Savoir traiter : pénicilline 10 jours, ne jamais arrêter</p>
<p>5. Savoir prévenir le rhumatisme articulaire aigu</p>
<p>6. Répondre à un cas clinique de scarlatine</p>

<h2>📖 INTRODUCTION</h2>
<p>Un enfant a mal à la gorge, 40°C, la langue comme une framboise, et une éruption qui gratte partout. Ce n'est pas la rougeole, c'est la scarlatine. Elle se traite avec de la pénicilline, en 10 jours. Si on ne la traite pas, le streptocoque peut attaquer le coeur et les reins, des semaines après. La scarlatine, c'est l'angine qui laisse une trace sur la peau, pour nous dire de la traiter.</p>
<p>Dans ce cours, on va apprendre à voir la framboise.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La scarlatine = angine à streptocoque bêta-hémolytique du groupe A, qui produit une toxine, qui donne une éruption.</b> Transmission : gouttelettes, toux, contact proche, surtout à l'école. Incubation : 2-4 jours. Elle touche surtout les enfants de 5 à 10 ans. C'est la seule éruption fébrile qui se traite par antibiotiques, car c'est une bactérie, pas un virus.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LA GORGE</h2>
<p>Le streptocoque s'installe dans la gorge, dans les amygdales, il produit une toxine érythrogène qui va dans le sang et qui donne l'éruption. La langue devient d'abord blanche, puis rouge framboise, avec des papilles gonflées. Les ganglions du cou gonflent.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 L'Angine :</b></p>
<p>Fièvre 39-40°C + Mal de gorge + Amygdales rouges avec des points blancs + Ganglions douloureux. C'est l'angine streptococcique.</p>
<p><b>3.2 L'Éruption :</b></p>
<p>24-48h après l'angine, éruption en nappe, rouge, qui gratte, qui commence au cou et au tronc, puis tout le corps, sauf autour de la bouche (pâleur péri-buccale). Au toucher, c'est comme du papier de verre. Après 7 jours, la peau pèle, surtout les mains et les pieds.</p>
<p><b>3.3 Les Complications Tardives :</b></p>
<p>Si on ne traite pas : 2-3 semaines après, Rhumatisme Articulaire Aigu (RAA) : coeur + articulations + chorée. 1-2 semaines après, Glomérulonéphrite : reins + oedèmes + urines rouges. C'est pour ça qu'on traite 10 jours, même si l'enfant va mieux après 2 jours.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Angine :</b> Fièvre 39-40°C + Mal de gorge + Amygdales rouges avec points blancs + Ganglions du cou douloureux + Haleine fétide.</p>
<p><b>Langue :</b> D'abord blanche, puis rouge framboise, avec des papilles gonflées, comme une framboise. C'est le signe qui fait le diagnostic.</p>
<p><b>Éruption :</b> En nappe, rouge, qui gratte, comme du papier de verre, commence cou + tronc, puis tout le corps, sauf autour de la bouche (pâleur péri-buccale). Après 7 jours, desquamation, la peau pèle, surtout mains et pieds.</p>
<p><b>Signes de gravité :</b> Déshydratation + Vomissements + Douleurs articulaires + Urines rouges + Oedèmes.</p>

<h2>5. EXAMENS</h2>
<p><b>Test rapide streptocoque (TDR) :</b> Prélèvement de gorge, 5 min, positif = streptocoque. C'est l'examen de référence pour décider des antibiotiques.</p>
<p><b>Prélèvement de gorge :</b> Culture, plus lent, confirme.</p>
<p><b>NFS :</b> Globules blancs élevés.</p>
<p><b>ASLO :</b> Anticorps anti-streptocoque, élevés 2-3 semaines après, pour le diagnostic de RAA, pas pour la scarlatine aiguë.</p>

<h2>6. TRAITEMENT - 10 JOURS, NE JAMAIS ARRÊTER</h2>
<p><b>Antibiotiques :</b> Amoxicilline 10 jours, ou Pénicilline V 10 jours. Si allergie : Macrolide. Il faut finir les 10 jours, même si l'enfant va mieux après 2 jours, pour éviter RAA et glomérulonéphrite.</p>
<p><b>Symptomatique :</b> Paracétamol pour fièvre et mal de gorge, hydratation, repos, alimentation molle, froide.</p>
<p><b>Isolement :</b> 24-48h après début des antibiotiques, puis retour à l'école. Sans antibiotiques, 10 jours.</p>
<p><b>Dépister l'entourage :</b> Fratrie avec angine = TDR + traitement.</p>

<h2>7. COMPLICATIONS</h2>
<p>RAA (2-3 semaines après) : coeur + articulations + chorée. Glomérulonéphrite (1-2 semaines après) : reins + oedèmes + urines rouges. Abcès de la gorge. Otite. Sinusite.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Adam, 7 ans, vient pour fièvre 40°C depuis 2 jours, mal de gorge, il ne veut plus manger. Hier, une éruption rouge qui gratte est apparue sur le cou et le tronc. Examen : amygdales rouges avec points blancs, ganglions douloureux, langue rouge framboise, éruption en nappe, comme du papier de verre, pâleur autour de la bouche. TDR streptocoque positif.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Quel examen confirme ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Scarlatine.</b> Pourquoi ? Angine + fièvre + langue framboise + éruption en nappe qui gratte + pâleur péri-buccale + TDR positif = scarlatine.</p>
<p><b>R2 : TDR streptocoque positif.</b></p>
<p><b>R3 : 1) Amoxicilline 10 jours, finir même si mieux après 2 jours 2) Paracétamol, hydratation, repos 3) Isolement 48h après début antibiotiques 4) Surveiller RAA et glomérulonéphrite : douleurs articulaires, urines rouges, oedèmes dans les 2-3 semaines 5) Dépister fratrie.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Scarlatine = angine streptocoque + toxine + éruption.</p>
<p>✅ Langue framboise = signe qui fait le diagnostic.</p>
<p>✅ Éruption = en nappe, papier de verre, qui gratte, pâleur autour de la bouche.</p>
<p>✅ Traitement = Amoxicilline 10 jours, ne jamais arrêter.</p>
<p>✅ Sans traitement = RAA (coeur) + glomérulonéphrite (reins).</p>
<p>✅ Seule éruption fébrile qui se traite par antibiotiques.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Scarlatine = : A) Virus B) Streptocoque C) Parasite. Réponse : B</p>
<p><b>Q2 :</b> Langue = : A) Blanche B) Framboise C) Noire. Réponse : B</p>
<p><b>Q3 :</b> Traitement = : A) 3 jours B) 10 jours C) 1 jour. Réponse : B</p>
<p><b>Q4 :</b> Sans traitement = : A) Rien B) RAA + glomérulonéphrite C) Guérison. Réponse : B</p>
<p><b>Q5 :</b> Éruption = : A) Vésicules B) Nappe, papier de verre C) Rien. Réponse : B</p>
</div>

{/* ============ COURS N°39 : L'OTITE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>👂 COURS N°39 : L'OTITE</h1>
<p style={{ textAlign: "center" }}>Module : ORL / Pédiatrie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est l'otite : infection de l'oreille moyenne</p>
<p>2. Différencier otite moyenne aiguë et otite séreuse</p>
<p>3. Reconnaître les signes : douleur d'oreille + fièvre + baisse d'audition</p>
<p>4. Savoir examiner avec l'otoscope : tympan rouge, bombé</p>
<p>5. Savoir traiter : paracétamol, antibiotiques si besoin</p>
<p>6. Répondre à un cas clinique d'otite</p>

<h2>📖 INTRODUCTION</h2>
<p>Un enfant se réveille en pleine nuit, en pleurant, il se tient l'oreille, il a 39°C. C'est l'otite, la 1ère cause de consultation et de prescription d'antibiotiques chez l'enfant. Elle fait très mal, elle fait peur, mais elle guérit souvent seule en 2-3 jours. Le problème, c'est de savoir quand donner des antibiotiques et quand attendre, pour ne pas créer des résistances.</p>
<p>Dans ce cours, on va apprendre à écouter l'oreille.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>L'otite moyenne aiguë = infection de l'oreille moyenne, derrière le tympan, avec du pus.</b> Elle suit souvent un rhume : le nez est bouché, la trompe d'Eustache qui relie le nez à l'oreille se bouche, le pus s'accumule derrière le tympan, il pousse, il fait mal, il peut percer le tympan. Elle touche surtout les enfants de 6 mois à 3 ans, car leur trompe d'Eustache est courte, horizontale, elle se bouche facilement.</p>

<h2>2. ANATOMIE DÉTAILLÉE - L'OREILLE</h2>
<p>Oreille externe : pavillon + conduit. Oreille moyenne : tympan + 3 osselets (marteau, enclume, étrier) + trompe d'Eustache. Oreille interne : cochlée + vestibule. Dans l'otite, c'est l'oreille moyenne qui est pleine de pus. Le tympan devient rouge, bombé, il ne vibre plus. Si le pus perce le tympan, il s'écoule dehors, la douleur tombe d'un coup.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Otite Moyenne Aiguë :</b></p>
<p>Rhume → Trompe bouchée → Pus derrière le tympan → Fièvre + Douleur + Tympan rouge, bombé. Germes : pneumocoque, Haemophilus, Moraxella. Guérit souvent seule en 2-3 jours.</p>
<p><b>3.2 Otite Séreuse :</b></p>
<p>Pas d'infection, pas de fièvre, juste du liquide derrière le tympan, qui reste des semaines. L'enfant entend moins bien, il parle moins bien, il est distrait à l'école. C'est la cause la plus fréquente de baisse d'audition chez l'enfant.</p>
<p><b>3.3 Otite Externe :</b></p>
<p>Infection du conduit externe, après baignade, otite du nageur. Douleur quand on touche le pavillon, pas de fièvre, pas de tympan bombé. On la traite avec des gouttes, pas des antibiotiques par la bouche.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Otite Moyenne Aiguë :</b> Douleur d'oreille brutale, la nuit + Fièvre 38-39°C + Baisse d'audition + L'enfant se tient l'oreille, pleure, ne dort pas + Parfois écoulement de pus si tympan percé (la douleur tombe d'un coup).</p>
<p><b>Otite Séreuse :</b> Pas de fièvre, pas de douleur, juste baisse d'audition + L'enfant parle fort, demande de répéter, est distrait à l'école + Sensation d'oreille bouchée.</p>
<p><b>Otite Externe :</b> Douleur quand on touche le pavillon + Démangeaisons + Écoulement + Pas de fièvre.</p>
<p><b>Signes de gravité :</b> Fièvre {'>'} 40°C + Vomissements + Raideur de nuque + Paralysie faciale + Douleur derrière l'oreille + Gonflement derrière l'oreille (mastoïdite) = urgence.</p>

<h2>5. EXAMENS</h2>
<p><b>Otoscope :</b> L'examen clé. Tympan normal : gris, brillant. Otite aiguë : tympan rouge, bombé, sans reflets. Otite séreuse : tympan mat, avec du liquide derrière, parfois des bulles.</p>
<p><b>Tympanométrie :</b> Mesure la mobilité du tympan, pour l'otite séreuse.</p>
<p><b>Audiométrie :</b> Si baisse d'audition persistante.</p>

<h2>6. TRAITEMENT</h2>
<p><b>1ère ligne - Paracétamol :</b> Pour la douleur et la fièvre, c'est le traitement le plus important. L'otite guérit souvent seule en 2-3 jours.</p>
<p><b>Antibiotiques - Quand ? :</b> Enfant de moins de 2 ans + Fièvre {'>'} 39°C + Douleur intense + Otite des 2 côtés + Pas d'amélioration après 48-72h. Amoxicilline 8-10 jours. Sinon, on attend 48h, on revoit l'enfant.</p>
<p><b>Ne jamais :</b> Mettre des gouttes dans l'oreille si le tympan est percé, donner des antibiotiques systématiques, mettre de l'huile chaude.</p>
<p><b>Otite séreuse :</b> Surveillance, traiter le rhume, éviter tabagisme passif. Si elle dure plus de 3 mois avec baisse d'audition = yoyo (drain transtympanique) par l'ORL.</p>
<p><b>Otite externe :</b> Gouttes antibiotiques + corticoïdes, ne pas se baigner, sécher l'oreille.</p>
<p><b>Prévention :</b> Allaitement, vaccins (pneumocoque, Hib), éviter tabagisme passif, ne pas donner le biberon allongé.</p>

<h2>7. COMPLICATIONS</h2>
<p>Perforation du tympan (guérit souvent seule) + Mastoïdite (infection de l'os derrière l'oreille) + Méningite + Surdité si otite séreuse non traitée + Retard de langage.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Yasmine, 2 ans, vient pour fièvre 39°C depuis 1 jour, elle pleure, elle se tient l'oreille droite, elle a un rhume depuis 3 jours. Examen : tympan droit rouge, bombé, pas d'écoulement. Tympan gauche normal.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Donnes-tu des antibiotiques tout de suite ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Otite moyenne aiguë droite.</b> Pourquoi ? Douleur + fièvre + rhume + tympan rouge, bombé = otite aiguë.</p>
<p><b>R2 : Oui, car moins de 2 ans + fièvre 39°C + douleur intense.</b> Chez un enfant de plus de 2 ans, avec fièvre modérée, on pourrait attendre 48h.</p>
<p><b>R3 : 1) Paracétamol pour douleur et fièvre 2) Amoxicilline 8-10 jours 3) Revoir à 48-72h, si pas mieux, changer d'antibiotique 4) Éducation : ne pas mettre de gouttes si tympan percé, éviter tabac, allaitement, vaccins.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Otite = pus derrière le tympan, après un rhume.</p>
<p>✅ Tympan rouge, bombé = otite aiguë. Tympan mat, liquide = otite séreuse.</p>
<p>✅ Paracétamol = 1er traitement, l'otite guérit souvent seule.</p>
<p>✅ Antibiotiques si : moins de 2 ans + fièvre forte + pas d'amélioration à 48h.</p>
<p>✅ Ne jamais mettre de gouttes si tympan percé.</p>
<p>✅ Otite séreuse = pas de fièvre, baisse d'audition, distrait à l'école.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Otite = : A) Infection du nez B) Infection de l'oreille moyenne C) Infection du poumon. Réponse : B</p>
<p><b>Q2 :</b> Tympan otite aiguë = : A) Gris B) Rouge, bombé C) Normal. Réponse : B</p>
<p><b>Q3 :</b> 1er traitement = : A) Antibiotiques B) Paracétamol C) Gouttes. Réponse : B</p>
<p><b>Q4 :</b> Otite séreuse = : A) Fièvre + douleur B) Pas de fièvre, baisse d'audition C) Rien. Réponse : B</p>
<p><b>Q5 :</b> Gouttes si tympan percé = : A) Oui B) Non, interdit C) Parfois. Réponse : B</p>
</div>

{/* ============ COURS N°40 : LA CONJONCTIVITE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>👁️ COURS N°40 : LA CONJONCTIVITE</h1>
<p style={{ textAlign: "center" }}>Module : Ophtalmologie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la conjonctivite : inflammation de la conjonctive</p>
<p>2. Différencier bactérienne, virale, allergique</p>
<p>3. Reconnaître les signes d'alerte : baisse de vision, douleur, corps étranger</p>
<p>4. Savoir traiter : lavage, collyre, ne pas donner de corticoïdes seul</p>
<p>5. Savoir prévenir : hygiène, ne pas partager la serviette</p>
<p>6. Répondre à un cas clinique de conjonctivite</p>

<h2>📖 INTRODUCTION</h2>
<p>Un enfant se réveille avec les yeux collés, rouges, qui coulent. C'est la conjonctivite, la maladie des yeux rouges la plus fréquente. La plupart du temps, c'est bénin, ça guérit en quelques jours avec un lavage. Mais parfois, un oeil rouge, c'est un glaucome, un ulcère, un corps étranger, qui peut faire perdre la vision en quelques heures. Il faut savoir différencier le bénin du grave.</p>
<p>Dans ce cours, on va apprendre à regarder un oeil rouge.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La conjonctivite = inflammation de la conjonctive, la membrane transparente qui recouvre le blanc de l'oeil et l'intérieur des paupières.</b> 3 causes : Bactérienne (pus, yeux collés le matin), Virale (larmes claires, très contagieuse, souvent avec un rhume), Allergique (démangeaisons, les 2 yeux, avec éternuements, au printemps). La conjonctive devient rouge, elle gonfle, elle sécrète. La vision, elle, reste normale. Si la vision baisse, ce n'est plus une conjonctivite.</p>

<h2>2. ANATOMIE DÉTAILLÉE - L'OEIL</h2>
<p>Conjonctive (membrane externe) → Cornée (transparente, devant) → Iris → Pupille → Cristallin → Rétine. Dans la conjonctivite, seule la conjonctive est atteinte, la cornée est normale, la vision est normale. Dans un ulcère, une kératite, un glaucome, la cornée ou l'intérieur de l'oeil est atteint, la vision baisse, ça fait mal.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Conjonctivite Bactérienne :</b></p>
<p>Sécrétions purulentes, jaunes-verdâtres, yeux collés le matin, souvent 1 oeil puis les 2. Germes : staphylocoque, streptocoque. Elle se traite avec des collyres antibiotiques.</p>
<p><b>3.2 Conjonctivite Virale :</b></p>
<p>Larmes claires, très contagieuse, souvent avec un rhume, un oeil puis l'autre en 1-2 jours. Elle guérit seule en 7-10 jours, pas d'antibiotiques.</p>
<p><b>3.3 Conjonctivite Allergique :</b></p>
<p>Démangeaisons intenses, les 2 yeux en même temps, larmes claires, avec éternuements, nez qui coule, au printemps, pollen. Elle se traite avec des antihistaminiques, pas d'antibiotiques.</p>
<p><b>3.4 Les Faux Amis - Oeil Rouge Grave :</b></p>
<p>Douleur + Baisse de vision + Halo + Nausées = glaucome aigu. Douleur + Baisse de vision + Oeil rouge localisé = kératite, ulcère. Corps étranger + Douleur = urgence. Ces 3 ne sont pas des conjonctivites, ce sont des urgences ophtalmo.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Bactérienne :</b> Sécrétions jaunes-verdâtres, épaisses + Yeux collés le matin + Rougeur + Souvent 1 oeil puis les 2 + Pas de baisse de vision.</p>
<p><b>Virale :</b> Larmes claires, abondantes + Rougeur + Très contagieuse + Souvent avec rhume + 1 oeil puis l'autre en 1-2 jours + Pas de baisse de vision.</p>
<p><b>Allergique :</b> Démangeaisons intenses + Les 2 yeux en même temps + Larmes claires + Éternuements + Nez qui coule + Printemps + Pas de baisse de vision.</p>
<p><b>Signes d'alerte - Pas une conjonctivite :</b> Baisse de vision + Douleur intense + Halo autour des lumières + Nausées + Corps étranger + Oeil rouge localisé = urgence ophtalmo.</p>

<h2>5. EXAMENS</h2>
<p><b>Clinique :</b> Couleur des sécrétions + Démangeaisons + 1 ou 2 yeux + Vision = le diagnostic. On n'a pas besoin d'examen en routine.</p>
<p><b>Test de vision :</b> Toujours vérifier la vision. Si elle baisse, ce n'est pas une conjonctivite.</p>
<p><b>Prélèvement conjonctival :</b> Seulement si récidive, nouveau-né, ou résistance.</p>
<p><b>Lampe à fente :</b> Chez l'ophtalmo, pour voir la cornée.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Toutes les conjonctivites :</b> 1) Lavage au sérum physiologique, plusieurs fois par jour 2) Se laver les mains, ne pas partager serviette, oreiller, collyre 3) Ne pas se frotter les yeux 4) Ne pas porter de lentilles pendant la conjonctivite.</p>
<p><b>Bactérienne :</b> Collyre antibiotique 7 jours. Amélioration en 48h, sinon revoir.</p>
<p><b>Virale :</b> Lavage seul, guérit en 7-10 jours. Pas d'antibiotiques, ils ne servent à rien sur un virus.</p>
<p><b>Allergique :</b> Antihistaminique par voie orale + Collyre antihistaminique + Éviter l'allergène, ne pas se frotter.</p>
<p><b>INTERDIT :</b> Ne jamais donner de collyre corticoïde seul, sans avis ophtalmo. Il peut aggraver un ulcère, une kératite, et faire perdre la vision.</p>
<p><b>Nouveau-né :</b> Conjonctivite du nouveau-né = urgence, prélèvement + antibiotiques + hospitalisation, risque de cécité.</p>

<h2>7. COMPLICATIONS</h2>
<p>Surinfection + Kératite si corticoïdes à tort + Cécité si oeil rouge grave pris pour une conjonctivite + Épidémie en crèche si pas d'hygiène.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Karim, 6 ans, vient pour yeux rouges depuis 2 jours, avec des sécrétions jaunes, les yeux collés le matin, il se frotte les yeux. Il n'a pas de baisse de vision, pas de douleur intense. Il a un rhume. Son frère a la même chose.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Bactérienne, virale ou allergique ? Pourquoi ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Conjonctivite.</b> Pourquoi ? Yeux rouges + sécrétions + yeux collés + pas de baisse de vision = conjonctivite.</p>
<p><b>R2 : Bactérienne.</b> Pourquoi ? Sécrétions jaunes-verdâtres, épaisses, yeux collés le matin = bactérienne. Virale = larmes claires. Allergique = démangeaisons, les 2 yeux, éternuements.</p>
<p><b>R3 : 1) Lavage au sérum physiologique plusieurs fois par jour 2) Collyre antibiotique 7 jours 3) Hygiène : mains, serviette personnelle, ne pas partager collyre 4) Ne pas donner de corticoïdes 5) Revoir à 48h, si pas mieux, ophtalmo 6) Éviter l'école 2 jours.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Conjonctivite = oeil rouge, vision normale. Vision qui baisse = pas une conjonctivite.</p>
<p>✅ Bactérienne = pus jaune, yeux collés. Virale = larmes claires, très contagieuse. Allergique = démangeaisons, 2 yeux, éternuements.</p>
<p>✅ Lavage au sérum = pour toutes les conjonctivites.</p>
<p>✅ Corticoïdes seuls = interdit, peut faire perdre la vision.</p>
<p>✅ Nouveau-né = urgence, risque de cécité.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Conjonctivite = : A) Inflammation de la cornée B) Inflammation de la conjonctive C) Infection du cristallin. Réponse : B</p>
<p><b>Q2 :</b> Bactérienne = : A) Larmes claires B) Pus jaune, yeux collés C) Démangeaisons. Réponse : B</p>
<p><b>Q3 :</b> Allergique = : A) Pus B) Démangeaisons, 2 yeux C) Fièvre. Réponse : B</p>
<p><b>Q4 :</b> Vision qui baisse = : A) Conjonctivite B) Pas une conjonctivite, urgence C) Rien. Réponse : B</p>
<p><b>Q5 :</b> Corticoïdes seuls = : A) Oui B) Non, interdit C) Parfois. Réponse : B</p>
</div>

{/* ============ COURS N°41 : L'ANGINE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🗣️ COURS N°41 : L'ANGINE</h1>
<p style={{ textAlign: "center" }}>Module : ORL / Infectieux | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est l'angine : infection de la gorge, des amygdales</p>
<p>2. Différencier angine virale et angine bactérienne (streptocoque)</p>
<p>3. Savoir faire le TDR streptocoque, et pourquoi il change tout</p>
<p>4. Reconnaître les signes : mal de gorge, fièvre, amygdales rouges</p>
<p>5. Savoir traiter : quand donner des antibiotiques, quand ne pas en donner</p>
<p>6. Répondre à un cas clinique d'angine</p>

<h2>📖 INTRODUCTION</h2>
<p>Mal de gorge, 39°C, on ne peut plus avaler. C'est l'angine, la 1ère cause de consultation en hiver. 80% des angines sont virales, elles guérissent seules, sans antibiotiques. 20% sont à streptocoque, elles se traitent avec de la pénicilline, sinon le streptocoque peut attaquer le coeur et les reins. Le problème, c'est qu'à l'oeil nu, on ne peut pas différencier virale et streptocoque. C'est le test rapide qui décide.</p>
<p>Dans ce cours, on va apprendre à ne pas donner d'antibiotiques pour rien.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>L'angine = inflammation aiguë de la gorge, surtout des amygdales, avec mal de gorge + fièvre + difficulté à avaler.</b> 2 causes : Virale (80%) : rhinovirus, adénovirus, avec toux, rhume, voix enrouée, conjonctivite. Bactérienne (20%) : streptocoque bêta-hémolytique du groupe A, avec fièvre haute, amygdales avec points blancs, ganglions douloureux, sans toux, sans rhume. La scarlatine, c'est une angine streptococcique + éruption.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LA GORGE</h2>
<p>Gorge = pharynx + amygdales (2, à gauche et à droite) + luette. Les amygdales, ce sont des ganglions qui protègent l'entrée de la gorge, ils attrapent les microbes. Dans l'angine, ils deviennent rouges, gonflés, avec des points blancs (pus). Les ganglions du cou gonflent aussi, ils font mal quand on les touche.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Angine Virale :</b></p>
<p>Virus dans la gorge → Inflammation → Mal de gorge + Toux + Rhume + Voix enrouée + Conjonctivite. Pas de pus, pas de ganglions très douloureux. Guérit seule en 5-7 jours. Antibiotiques = inutiles, ils créent des résistances.</p>
<p><b>3.2 Angine Streptococcique :</b></p>
<p>Streptocoque dans les amygdales → Toxine → Fièvre 39-40°C + Amygdales rouges avec points blancs + Ganglions douloureux + Pas de toux, pas de rhume. Si on ne traite pas : RAA (coeur) 2-3 semaines après + Glomérulonéphrite (reins) 1-2 semaines après. C'est pour ça qu'on fait le TDR.</p>
<p><b>3.3 Le TDR - Le Test Qui Décide :</b></p>
<p>Prélèvement de gorge avec un écouvillon, résultat en 5 min. Positif = streptocoque = antibiotiques. Négatif = viral = pas d'antibiotiques. C'est simple, rapide, gratuit, et ça évite 80% des antibiotiques inutiles.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Angine Virale :</b> Mal de gorge modéré + Toux + Rhume + Voix enrouée + Conjonctivite + Fièvre modérée 38°C + Amygdales rouges, sans points blancs + Petits ganglions.</p>
<p><b>Angine Streptococcique :</b> Fièvre haute 39-40°C + Mal de gorge intense, difficulté à avaler + Amygdales rouges avec points blancs (pus) + Gros ganglions du cou, douloureux + Pas de toux, pas de rhume + Haleine fétide.</p>
<p><b>Signes de gravité :</b> Difficulté à ouvrir la bouche + Difficulté à respirer + Bavage, ne peut plus avaler sa salive + Voix de patate chaude + Gonflement du cou = phlegmon, urgence ORL.</p>

<h2>5. EXAMENS</h2>
<p><b>TDR Streptocoque :</b> L'examen de référence. Prélèvement de gorge, 5 min. Positif = streptocoque = antibiotiques. Négatif = viral = pas d'antibiotiques.</p>
<p><b>Score de McIsaac :</b> Fièvre + Pas de toux + Ganglions + Amygdales avec points blancs + Âge 3-14 ans. Plus le score est haut, plus c'est streptocoque, plus on fait le TDR.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Angine Virale :</b> Pas d'antibiotiques. Paracétamol pour fièvre et douleur, hydratation, repos, alimentation molle, froide, miel + citron. Guérit seule en 5-7 jours.</p>
<p><b>Angine Streptococcique :</b> Amoxicilline 6 jours. Si allergie : Macrolide. Il faut finir les 6 jours pour éviter RAA et glomérulonéphrite. + Paracétamol, hydratation, repos.</p>
<p><b>INTERDIT :</b> Ne jamais donner d'antibiotiques sans TDR, ne jamais donner d'anti-inflammatoires seuls, ne jamais faire de bains de bouche agressifs.</p>
<p><b>Amygdalectomie :</b> On enlève les amygdales seulement si angines à répétition, plus de 6 fois par an, ou apnées du sommeil.</p>

<h2>7. COMPLICATIONS</h2>
<p>RAA (coeur) + Glomérulonéphrite (reins) + Phlegmon de l'amygdale (abcès) + Otite + Sinusite + Scarlatine si toxine.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Lina, 8 ans, vient pour mal de gorge depuis 2 jours, fièvre 39,5°C, elle ne peut plus avaler. Pas de toux, pas de rhume. Examen : amygdales rouges avec points blancs, gros ganglions du cou douloureux. TDR streptocoque positif.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Viral ou streptococcique ? Pourquoi ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Angine.</b> Pourquoi ? Mal de gorge + fièvre + amygdales rouges = angine.</p>
<p><b>R2 : Streptococcique.</b> Pourquoi ? Fièvre haute + points blancs + ganglions douloureux + pas de toux + pas de rhume + TDR positif = streptocoque.</p>
<p><b>R3 : 1) Amoxicilline 6 jours, finir même si mieux après 2 jours 2) Paracétamol, hydratation, repos, alimentation molle 3) Surveiller RAA et glomérulonéphrite : douleurs articulaires, urines rouges dans les 2-3 semaines 4) Ne pas donner d'antibiotiques à l'entourage sans TDR.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Angine = 80% virale, 20% streptocoque.</p>
<p>✅ TDR = le test qui décide, 5 min, positif = antibiotiques.</p>
<p>✅ Streptocoque = fièvre haute + points blancs + ganglions + pas de toux.</p>
<p>✅ Viral = toux + rhume + voix enrouée, pas d'antibiotiques.</p>
<p>✅ Traitement streptocoque = Amoxicilline 6 jours, pour éviter RAA + reins.</p>
<p>✅ Sans TDR, on ne peut pas différencier à l'oeil nu.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Angine = : A) 80% bactérienne B) 80% virale C) 50/50. Réponse : B</p>
<p><b>Q2 :</b> TDR positif = : A) Viral B) Streptocoque, antibiotiques C) Rien. Réponse : B</p>
<p><b>Q3 :</b> Streptocoque = : A) Toux + rhume B) Pas de toux + points blancs C) Rien. Réponse : B</p>
<p><b>Q4 :</b> Traitement streptocoque = : A) 6 jours B) 1 jour C) 20 jours. Réponse : A</p>
<p><b>Q5 :</b> Sans traitement streptocoque = : A) Rien B) RAA + reins C) Guérison. Réponse : B</p>
</div>

{/* ============ COURS N°42 : LA BRONCHIOLITE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🫁 COURS N°42 : LA BRONCHIOLITE</h1>
<p style={{ textAlign: "center" }}>Module : Pneumologie / Pédiatrie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la bronchiolite : infection virale des petites bronches du nourrisson</p>
<p>2. Reconnaître les signes : rhume + toux + sifflement + difficulté à respirer</p>
<p>3. Savoir évaluer la gravité : tirage, battement des ailes du nez, refus de boire</p>
<p>4. Savoir traiter : lavage de nez, hydratation, pas d'antibiotiques</p>
<p>5. Savoir quand hospitaliser</p>
<p>6. Répondre à un cas clinique de bronchiolite</p>

<h2>📖 INTRODUCTION</h2>
<p>Un bébé de 6 mois a un rhume depuis 2 jours, puis il commence à tousser, à siffler, à respirer vite, il ne veut plus boire. C'est la bronchiolite, la 1ère cause d'hospitalisation du nourrisson en hiver. C'est un virus, le VRS, qui bouche les toutes petites bronches. La plupart du temps, ça guérit en 10 jours avec un lavage de nez. Mais parfois, le bébé s'épuise, il ne mange plus, il manque d'oxygène, il faut l'hospitaliser.</p>
<p>Dans ce cours, on va apprendre à écouter un bébé qui siffle.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La bronchiolite = infection virale aiguë des bronchioles, les toutes petites bronches, chez le nourrisson de moins de 2 ans.</b> Virus : VRS (virus respiratoire syncytial) dans 80% des cas. Épidémie en hiver, d'octobre à mars. Le virus fait gonfler les bronchioles, il bouche l'air, l'air rentre mais ne sort plus, le bébé siffle, il respire vite. 1er épisode = bronchiolite. 2ème, 3ème épisode = asthme du nourrisson.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LES BRONCHES</h2>
<p>Trachée → Grosses bronches → Petites bronches → Bronchioles (très fines, comme des pailles) → Alvéoles. Chez le nourrisson, les bronchioles sont très fines, un peu de gonflement les bouche complètement. C'est pour ça que la bronchiolite est grave chez le bébé, et bénigne chez l'adulte.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Le Rhume :</b></p>
<p>Jours 1-2 : Rhume, nez qui coule, toux sèche, fièvre modérée 38°C, l'enfant mange moins.</p>
<p><b>3.2 La Gêne Respiratoire :</b></p>
<p>Jours 2-4 : Toux + Sifflement (wheezing) + Respiration rapide + Tirage (les côtes se creusent) + Battement des ailes du nez + Refus de boire. C'est le pic de la maladie.</p>
<p><b>3.3 La Guérison :</b></p>
<p>Jours 5-10 : La toux diminue, le sifflement disparaît, le bébé recommence à boire. La toux peut durer 2-3 semaines, c'est normal.</p>
<p><b>3.4 Pourquoi Pas D'Antibiotiques ?</b></p>
<p>La bronchiolite est virale. Les antibiotiques ne tuent pas les virus. Ils ne servent à rien, ils créent des résistances. On ne donne des antibiotiques que si surinfection bactérienne : otite, fièvre haute persistante.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Début :</b> Rhume + Nez qui coule + Toux sèche + Fièvre 38°C + Mange moins.</p>
<p><b>Pic J2-J4 :</b> Toux + Sifflement + Respiration rapide + Tirage (côtes qui se creusent) + Battement des ailes du nez + Refus de boire + Pleure, s'épuise.</p>
<p><b>Signes de gravité - Hospitalisation :</b> Moins de 3 mois + Prématuré + Cardiopathie + Refus total de boire + Somnolence + Cyanose (lèvres bleues) + Saturation { '<' } 92% + Apnées + Épuisement.</p>

<h2>5. EXAMENS</h2>
<p><b>Clinique :</b> C'est le diagnostic. Toux + sifflement + tirage + nourrisson en hiver = bronchiolite. Pas besoin de radio en routine.</p>
<p><b>Saturation :</b> Mesure l'oxygène. Normale { '>' } 95%. Hospitalisation si { '<' } 92%.</p>
<p><b>Radio de poumon :</b> Seulement si doute, fièvre haute, ou pas d'amélioration. Elle montre des poumons gonflés.</p>
<p><b>Test VRS :</b> Prélèvement de nez, pas obligatoire.</p>

<h2>6. TRAITEMENT</h2>
<p><b>À la maison :</b> 1) Lavage de nez au sérum physiologique, avant chaque tétée, plusieurs fois par jour 2) Hydratation : petites tétées fréquentes 3) Paracétamol si fièvre 4) Ne pas fumer près du bébé 5) Surélever la tête du lit 6) Revoir à 48h.</p>
<p><b>INTERDIT :</b> Pas d'antibiotiques, pas de sirop contre la toux, pas de corticoïdes en routine, pas de kiné respiratoire systématique.</p>
<p><b>À l'hôpital :</b> Oxygène si saturation { '<' } 92% + Hydratation par sonde ou perfusion + Surveillance respiration + Alimentation adaptée.</p>
<p><b>Prévention :</b> Se laver les mains, éviter les bisous si on a un rhume, éviter la crèche en hiver, allaitement, pas de tabac.</p>

<h2>7. COMPLICATIONS</h2>
<p>Déshydratation (ne boit plus) + Épuisement respiratoire + Surinfection (otite, pneumonie) + Asthme du nourrisson si récidives + Apnées chez le prématuré.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Adam, 6 mois, vient pour toux depuis 3 jours, sifflement, respiration rapide, il ne veut plus boire. Il a eu un rhume il y a 2 jours. Examen : température 38,2°C, respiration 60/min, tirage, sifflement aux 2 poumons, saturation 94%. Il boit encore un peu.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Faut-il l'hospitaliser ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Bronchiolite.</b> Pourquoi ? Nourrisson + rhume + toux + sifflement + tirage en hiver = bronchiolite.</p>
<p><b>R2 : Non, surveillance à domicile + revoir à 48h.</b> Pourquoi ? Il boit encore, saturation 94% { '>' } 92%, pas de cyanose, pas d'épuisement, pas de moins de 3 mois. On hospitalise si : refus total de boire, saturation { '<' } 92%, cyanose, épuisement.</p>
<p><b>R3 : 1) Lavage de nez avant chaque tétée 2) Petites tétées fréquentes 3) Paracétamol 4) Ne pas fumer 5) Revoir à 48h, revenir aux urgences si : ne boit plus, lèvres bleues, respiration très rapide, somnolence.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Bronchiolite = nourrisson moins de 2 ans, virus VRS, hiver.</p>
<p>✅ Rhume + toux + sifflement + tirage = bronchiolite.</p>
<p>✅ Traitement = lavage de nez + hydratation, pas d'antibiotiques.</p>
<p>✅ Hospitalisation si : saturation { '<' } 92% + refus de boire + cyanose + épuisement.</p>
<p>✅ Guérit en 10 jours, toux peut durer 3 semaines.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Bronchiolite = : A) Adulte B) Nourrisson moins de 2 ans C) Personne âgée. Réponse : B</p>
<p><b>Q2 :</b> Virus = : A) Streptocoque B) VRS C) Grippe. Réponse : B</p>
<p><b>Q3 :</b> Traitement = : A) Antibiotiques B) Lavage de nez + hydratation C) Rien. Réponse : B</p>
<p><b>Q4 :</b> Hospitalisation si saturation = : A) 98% B) { '<' } 92% C) 95%. Réponse : B</p>
<p><b>Q5 :</b> Sirop contre la toux = : A) Oui B) Non, interdit C) Parfois. Réponse : B</p>
</div>

{/* ============ COURS N°43 : LA VARICELLE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🔴 COURS N°43 : LA VARICELLE</h1>
<p style={{ textAlign: "center" }}>Module : Infectieux / Pédiatrie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la varicelle : infection virale, très contagieuse, boutons</p>
<p>2. Reconnaître les lésions : à différents âges, sur tout le corps, qui grattent</p>
<p>3. Savoir les 2 interdits : pas d'aspirine, pas d'anti-inflammatoires</p>
<p>4. Savoir traiter : paracétamol, ne pas gratter, couper les ongles</p>
<p>5. Reconnaître les complications : surinfection, pneumonie, encéphalite</p>
<p>6. Répondre à un cas clinique de varicelle</p>

<h2>📖 INTRODUCTION</h2>
<p>Un enfant revient de l'école avec de la fièvre, des boutons qui grattent partout, sur le visage, le ventre, le dos, même dans les cheveux. C'est la varicelle, la maladie de l'enfance la plus contagieuse. 9 enfants sur 10 l'attrapent avant 10 ans. La plupart du temps, ça guérit en 10 jours avec un peu de paracétamol. Mais si on donne de l'aspirine ou des anti-inflammatoires, si l'enfant se gratte, ça peut devenir grave. Et chez la femme enceinte, le nouveau-né, l'immunodéprimé, c'est une urgence.</p>
<p>Dans ce cours, on va apprendre à reconnaître les boutons qui grattent.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La varicelle = infection virale aiguë, très contagieuse, due au virus varicelle-zona (VZV).</b> Elle touche surtout les enfants de 2 à 10 ans. Transmission par l'air, par les gouttelettes, par contact avec les boutons. Incubation 14-21 jours. Contagieux 2 jours avant les boutons jusqu'à ce que tous les boutons soient secs, croûtes. 1 fois dans la vie, on est immunisé. Mais le virus reste dans le corps, il peut revenir à l'âge adulte = zona.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LA PEAU</h2>
<p>Peau = Épiderme (surface) + Derme. Dans la varicelle, le virus attaque l'épiderme, il fait des vésicules : des petites bulles remplies de liquide clair, sur fond rouge, qui grattent. Elles éclatent, elles font des croûtes, elles tombent, sans cicatrices si on ne se gratte pas. Les boutons sont à différents âges en même temps : des rouges, des bulles, des croûtes. C'est le signe de la varicelle.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 La Contagion :</b></p>
<p>Virus dans l'air → Il entre par le nez, la bouche → Il se multiplie → Il va dans le sang → Il va dans la peau → Boutons.</p>
<p><b>3.2 Les Boutons :</b></p>
<p>Jour 1 : Petits boutons rouges, comme des piqûres de moustique. Jour 1-2 : Ils deviennent des bulles claires, qui grattent. Jour 2-3 : Ils éclatent, croûtes. Jour 7-10 : Toutes les croûtes tombent, guérison. Nouvelles poussées tous les 2-3 jours, donc on a des boutons de tous les âges.</p>
<p><b>3.3 Les 2 Interdits - À Retenir Par Coeur :</b></p>
<p>INTERDIT 1 : Aspirine = syndrome de Reye, encéphalite mortelle. INTERDIT 2 : Anti-inflammatoires (ibuprofène, diclofénac) = surinfection grave de la peau, fasciite nécrosante. Seul le paracétamol est autorisé.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Début :</b> Fièvre 38-39°C + Fatigue + Mal de tête + Perte d'appétit, 1-2 jours avant les boutons.</p>
<p><b>Boutons :</b> Partout : visage, cuir chevelu, tronc, bras, jambes, bouche + Qui grattent très fort + À différents âges en même temps : rouges, bulles claires, croûtes + Nouvelles poussées tous les 2-3 jours.</p>
<p><b>Signes de gravité :</b> Fièvre {'>'} 40°C + Boutons qui deviennent purulents, très douloureux + Difficulté à respirer + Somnolence, convulsions + Femme enceinte + Nouveau-né + Immunodéprimé = urgence.</p>

<h2>5. EXAMENS</h2>
<p><b>Clinique :</b> C'est le diagnostic. Boutons à différents âges + qui grattent + partout = varicelle. Pas besoin d'examen en routine.</p>
<p><b>Sérologie VZV :</b> Seulement si doute, femme enceinte, nouveau-né.</p>

<h2>6. TRAITEMENT</h2>
<p><b>À la maison :</b> 1) Paracétamol seul pour fièvre et démangeaisons 2) Couper les ongles courts, ne pas gratter 3) Douche tiède, savon doux, sécher en tapotant 4) Vêtements en coton, amples 5) Lotion calmante si démangeaisons 6) Éviction scolaire jusqu'à ce que tous les boutons soient secs, croûtes.</p>
<p><b>INTERDIT ABSOLU :</b> Aspirine = syndrome de Reye, mortel. Anti-inflammatoires (ibuprofène) = surinfection grave de la peau. Talc, pommade grasse = macération.</p>
<p><b>Aciclovir :</b> Seulement si immunodéprimé, nouveau-né, femme enceinte, dans les 24h, à l'hôpital. Pas en routine chez l'enfant en bonne santé.</p>
<p><b>Prévention :</b> Vaccin varicelle, 2 doses. Éviter le contact avec femme enceinte non immunisée, nouveau-né, immunodéprimé.</p>

<h2>7. COMPLICATIONS</h2>
<p>Surinfection de la peau (grattage) + Cicatrices + Pneumonie + Encéphalite + Syndrome de Reye si aspirine + Zona à l'âge adulte + Varicelle congénitale si femme enceinte.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Nour, 5 ans, vient pour fièvre 38,5°C depuis 2 jours, avec des boutons qui grattent partout : visage, ventre, dos, cuir chevelu. Certains sont rouges, d'autres des bulles claires, d'autres des croûtes. Sa mère lui a donné de l'ibuprofène pour la fièvre. Elle a un frère de 3 ans à la maison.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Quelle erreur a fait la mère ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Varicelle.</b> Pourquoi ? Fièvre + boutons qui grattent + partout + à différents âges en même temps = varicelle.</p>
<p><b>R2 : Ibuprofène = interdit.</b> Pourquoi ? Anti-inflammatoires = surinfection grave de la peau, fasciite. Seul le paracétamol est autorisé. Aspirine aussi interdite = syndrome de Reye.</p>
<p><b>R3 : 1) Arrêter ibuprofène, paracétamol seul 2) Couper les ongles, ne pas gratter, douche tiède 3) Éviction scolaire jusqu'à croûtes sèches 4) Surveiller : boutons purulents, fièvre {'>'} 40°C, difficulté à respirer 5) Protéger le frère de 3 ans, femme enceinte, nouveau-né : éviter le contact, vaccin.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Varicelle = boutons qui grattent, partout, à différents âges.</p>
<p>✅ Paracétamol seul. Aspirine et ibuprofène = interdits.</p>
<p>✅ Ne pas gratter, couper les ongles, douche tiède.</p>
<p>✅ Contagieux jusqu'à ce que tous les boutons soient secs.</p>
<p>✅ Virus reste dans le corps = zona à l'âge adulte.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Varicelle = : A) Bactérie B) Virus VZV C) Allergie. Réponse : B</p>
<p><b>Q2 :</b> Boutons = : A) Même âge B) À différents âges C) Que sur le visage. Réponse : B</p>
<p><b>Q3 :</b> Interdit = : A) Paracétamol B) Aspirine + Ibuprofène C) Douche. Réponse : B</p>
<p><b>Q4 :</b> Contagieux jusqu'à : A) 1 jour B) Boutons secs, croûtes C) Jamais. Réponse : B</p>
<p><b>Q5 :</b> Zona = : A) Autre virus B) Même virus, réactivation C) Rien. Réponse : B</p>
</div>

{/* ============ COURS N°44 : LA ROUGEOLE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🔴 COURS N°44 : LA ROUGEOLE</h1>
<p style={{ textAlign: "center" }}>Module : Infectieux / Pédiatrie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la rougeole : infection virale, très contagieuse, mortelle si non vacciné</p>
<p>2. Reconnaître les 3 C : toux, coryza, conjonctivite + taches de Koplik</p>
<p>3. Reconnaître l'éruption : de la tête vers les pieds, qui descend</p>
<p>4. Savoir traiter : vitamine A, paracétamol, hydratation, pas d'antibiotiques</p>
<p>5. Reconnaître les complications : pneumonie, encéphalite, cécité</p>
<p>6. Répondre à un cas clinique de rougeole</p>

<h2>📖 INTRODUCTION</h2>
<p>Un enfant non vacciné a 40°C, il tousse, il a le nez qui coule, les yeux rouges qui pleurent, puis des boutons rouges qui commencent au visage et descendent sur tout le corps. C'est la rougeole, la maladie la plus contagieuse au monde. 1 malade contamine 15 à 20 personnes. Elle tue encore 100 000 enfants par an dans le monde, surtout par pneumonie. Et elle se prévient avec un vaccin, 2 doses, gratuit, qui protège à vie. C'est une maladie à déclaration obligatoire.</p>
<p>Dans ce cours, on va apprendre à reconnaître la rougeole avant l'éruption.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La rougeole = infection virale aiguë, extrêmement contagieuse, due au virus de la rougeole (morbillivirus).</b> Transmission par l'air, elle reste 2h dans l'air d'une pièce. Incubation 10-12 jours. Contagieux 4 jours avant l'éruption jusqu'à 4 jours après. 1 fois dans la vie, on est immunisé. Vaccin ROR : rougeole, oreillons, rubéole, 2 doses, à 12 mois et 18 mois. Maladie à déclaration obligatoire.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LA PEAU ET LES MUQUEUSES</h2>
<p>Le virus attaque d'abord le nez, la gorge, les yeux, puis il va dans le sang, puis dans la peau. Dans la bouche, il fait des taches de Koplik : des petits grains de sel blancs sur fond rouge, à l'intérieur des joues, c'est le signe de la rougeole, avant l'éruption. Sur la peau, il fait des plaques rouges qui se rejoignent, qui commencent au visage, derrière les oreilles, puis descendent sur le cou, le tronc, les bras, les jambes, en 3-4 jours.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 La Phase Catarrhale - Les 3 C :</b></p>
<p>Jours 1-3 : Fièvre 39-40°C + Toux sèche + Coryza (nez qui coule) + Conjonctivite (yeux rouges, qui pleurent) + Taches de Koplik dans la bouche. C'est la phase la plus contagieuse.</p>
<p><b>3.2 L'Éruption :</b></p>
<p>Jour 4 : Éruption rouge, qui commence au visage, derrière les oreilles, puis descend sur le cou, le tronc, les bras, les jambes. Les plaques se rejoignent. La fièvre reste haute. En 3-4 jours, tout le corps est couvert.</p>
<p><b>3.3 La Guérison :</b></p>
<p>Jour 7-10 : La fièvre tombe, l'éruption pâlit, elle desquame, elle disparaît dans l'ordre où elle est apparue. La toux peut durer 2 semaines. Le système immunitaire est affaibli pendant 1 mois, risque de surinfection.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Phase Catarrhale J1-J3 :</b> Fièvre 39-40°C + Toux sèche + Coryza (nez qui coule) + Conjonctivite (yeux rouges, qui pleurent) + Taches de Koplik dans la bouche (grains de sel blancs).</p>
<p><b>Éruption J4 :</b> Plaques rouges qui se rejoignent + Commence au visage, derrière les oreilles + Descend sur cou, tronc, bras, jambes en 3-4 jours + Fièvre haute persistante.</p>
<p><b>Signes de gravité :</b> Difficulté à respirer + Somnolence, convulsions + Déshydratation + Cécité + Enfant malnutri, non vacciné = hospitalisation.</p>

<h2>5. EXAMENS</h2>
<p><b>Clinique :</b> C'est le diagnostic. 3 C + Koplik + éruption de la tête vers les pieds = rougeole.</p>
<p><b>Sérologie IgM :</b> Confirme le diagnostic, déclaration obligatoire.</p>
<p><b>Vitamine A :</b> Dosage si malnutrition.</p>

<h2>6. TRAITEMENT</h2>
<p><b>À la maison :</b> 1) Paracétamol pour fièvre 2) Hydratation, alimentation 3) Vitamine A, 2 doses à 24h d'intervalle, elle protège les yeux, elle diminue la mortalité 4) Lavage des yeux au sérum, ne pas se frotter 5) Isolement 4 jours après l'éruption, masque, aérer la chambre.</p>
<p><b>INTERDIT :</b> Pas d'antibiotiques en routine, pas d'aspirine, pas de corticoïdes.</p>
<p><b>À l'hôpital :</b> Oxygène si pneumonie + Antibiotiques si surinfection bactérienne + Vitamine A + Hydratation.</p>
<p><b>Prévention :</b> Vaccin ROR, 2 doses, à 12 mois et 18 mois, protège à vie. Déclaration obligatoire. Vacciner l'entourage non immunisé dans les 72h.</p>

<h2>7. COMPLICATIONS</h2>
<p>Pneumonie (1ère cause de décès) + Encéphalite + Cécité (carence en vitamine A) + Otite + Diarrhée, déshydratation + Panencéphalite sclérosante subaiguë, des années après.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Youssef, 4 ans, non vacciné, vient pour fièvre 40°C depuis 3 jours, toux sèche, nez qui coule, yeux rouges qui pleurent. Dans sa bouche, des petits points blancs sur fond rouge. Aujourd'hui, des plaques rouges sur le visage, derrière les oreilles, qui descendent sur le cou.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Quel est le signe pathognomonique ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Rougeole.</b> Pourquoi ? Fièvre 40°C + 3 C : toux, coryza, conjonctivite + éruption de la tête vers les pieds + non vacciné = rougeole.</p>
<p><b>R2 : Taches de Koplik.</b> Pourquoi ? Grains de sel blancs dans la bouche, avant l'éruption, c'est le signe de la rougeole.</p>
<p><b>R3 : 1) Paracétamol + hydratation 2) Vitamine A, 2 doses à 24h 3) Lavage des yeux 4) Isolement 4 jours après éruption 5) Déclaration obligatoire 6) Vacciner l'entourage dans les 72h 7) Surveiller : respiration, somnolence, cécité.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Rougeole = 3 C + Koplik + éruption tête vers pieds.</p>
<p>✅ 1 malade contamine 15-20 personnes, virus reste 2h dans l'air.</p>
<p>✅ Traitement = paracétamol + vitamine A + hydratation.</p>
<p>✅ Pneumonie = 1ère cause de décès.</p>
<p>✅ Vaccin ROR, 2 doses, protège à vie. Déclaration obligatoire.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Rougeole = : A) Bactérie B) Virus C) Allergie. Réponse : B</p>
<p><b>Q2 :</b> 3 C = : A) Toux, coryza, conjonctivite B) Fièvre, douleur, vomissements C) Rien. Réponse : A</p>
<p><b>Q3 :</b> Koplik = : A) Boutons B) Grains de sel blancs dans la bouche C) Rien. Réponse : B</p>
<p><b>Q4 :</b> Éruption = : A) Pieds vers tête B) Tête vers pieds C) Que visage. Réponse : B</p>
<p><b>Q5 :</b> Traitement = : A) Antibiotiques B) Vitamine A + paracétamol C) Rien. Réponse : B</p>
</div>

{/* ============ COURS N°45 : LA RUBÉOLE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🌸 COURS N°45 : LA RUBÉOLE</h1>
<p style={{ textAlign: "center" }}>Module : Infectieux / Pédiatrie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la rubéole : infection virale bénigne chez l'enfant, grave chez la femme enceinte</p>
<p>2. Reconnaître les signes : fièvre légère, ganglions derrière les oreilles, éruption rose</p>
<p>3. Différencier rubéole et rougeole</p>
<p>4. Expliquer pourquoi c'est une urgence chez la femme enceinte : malformations</p>
<p>5. Savoir traiter : paracétamol, repos, isolement</p>
<p>6. Répondre à un cas clinique de rubéole</p>

<h2>📖 INTRODUCTION</h2>
<p>Une petite fille a un peu de fièvre, des ganglions derrière les oreilles, puis des petits boutons roses qui disparaissent en 3 jours. C'est la rubéole, la petite soeur de la rougeole, beaucoup plus douce. Chez l'enfant, elle est bénigne. Mais chez la femme enceinte, elle traverse le placenta, elle attaque le bébé, elle fait des malformations du coeur, des yeux, des oreilles. C'est pour ça qu'on vaccine toutes les filles avec le ROR, avant la grossesse.</p>
<p>Dans ce cours, on va apprendre à ne pas confondre rubéole et rougeole.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La rubéole = infection virale aiguë, contagieuse, due au virus de la rubéole.</b> Elle touche surtout les enfants de 5 à 10 ans. Transmission par l'air, par les gouttelettes. Incubation 14-21 jours. Contagieux 7 jours avant l'éruption jusqu'à 7 jours après. 1 fois dans la vie, on est immunisé. Vaccin ROR : rougeole, oreillons, rubéole, 2 doses. Maladie à déclaration obligatoire. Danger = femme enceinte, surtout au 1er trimestre.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LA PEAU ET LES GANGLIONS</h2>
<p>Le virus va d'abord dans les ganglions, surtout derrière les oreilles, sous l'occiput, ils gonflent, ils font mal. Puis il va dans la peau, il fait une éruption rose pâle, fine, qui commence au visage, puis descend sur le tronc, en 1-2 jours, puis disparaît en 3 jours. D'où le surnom : la rougeole de 3 jours. Chez la femme enceinte, le virus traverse le placenta, il attaque le bébé.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Chez L'Enfant :</b></p>
<p>Virus → Ganglions derrière les oreilles → Éruption rose, fièvre légère 38°C → Guérison en 3-5 jours, sans complications.</p>
<p><b>3.2 Chez La Femme Enceinte - Rubéole Congénitale :</b></p>
<p>Virus → Placenta → Bébé → Malformations : Coeur (persistance du canal artériel) + Yeux (cataracte) + Oreilles (surdité) + Cerveau (retard mental). Risque maximal au 1er trimestre : 90% de malformations. C'est pour ça qu'on fait la sérologie rubéole avant la grossesse.</p>
<p><b>3.3 Rubéole VS Rougeole - Le Tableau :</b></p>
<p>Rougeole : Fièvre 40°C, 3 C, Koplik, éruption rouge qui se rejoint, 7-10 jours, grave. Rubéole : Fièvre 38°C, ganglions derrière les oreilles, éruption rose fine, 3 jours, bénigne. Le point commun : les 2 se préviennent avec le ROR.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Chez L'Enfant :</b> Fièvre légère 38°C + Ganglions derrière les oreilles, douloureux + Éruption rose pâle, fine + Commence au visage, descend sur le tronc en 1-2 jours + Disparaît en 3 jours + Parfois douleurs articulaires chez l'adolescente.</p>
<p><b>Chez La Femme Enceinte :</b> Souvent sans symptômes, mais le bébé est en danger. Malformations si 1er trimestre.</p>
<p><b>Signes de gravité :</b> Femme enceinte non immunisée + contact avec rubéole = urgence, sérologie en urgence.</p>

<h2>5. EXAMENS</h2>
<p><b>Clinique :</b> Ganglions derrière les oreilles + éruption rose, 3 jours = rubéole.</p>
<p><b>Sérologie Rubéole :</b> IgM = infection récente. IgG = immunisé. Obligatoire avant la grossesse, et en cas de contact chez la femme enceinte.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Chez L'Enfant :</b> Paracétamol + Repos + Hydratation + Isolement 7 jours après l'éruption. Pas d'antibiotiques. Guérit seul en 3-5 jours.</p>
<p><b>Chez La Femme Enceinte :</b> Sérologie en urgence + Immunoglobulines si non immunisée + Surveillance échographique + Avis spécialiste. Ne jamais vacciner une femme enceinte, vaccin vivant.</p>
<p><b>Prévention :</b> Vaccin ROR, 2 doses, avant la grossesse. Déclaration obligatoire. Éviter le contact avec femme enceinte.</p>

<h2>7. COMPLICATIONS</h2>
<p>Chez l'enfant : rares, douleurs articulaires, encéphalite très rare. Chez la femme enceinte : rubéole congénitale : coeur, yeux, oreilles, cerveau + fausse couche.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Sara, 7 ans, vient pour fièvre 38°C depuis 2 jours, ganglions derrière les oreilles, puis des petits boutons roses sur le visage, qui descendent sur le tronc. Sa mère est enceinte de 2 mois, elle n'a jamais eu la rubéole, elle n'est pas vaccinée.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Pourquoi c'est une urgence pour la mère ?</p>
<p>Q3 : Que fais-tu pour la mère et pour Sara ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Rubéole.</b> Pourquoi ? Fièvre légère + ganglions derrière les oreilles + éruption rose, 3 jours = rubéole. Rougeole = fièvre 40°C, 3 C, Koplik, éruption rouge 7-10 jours.</p>
<p><b>R2 : Rubéole congénitale.</b> Pourquoi ? Mère enceinte de 2 mois, 1er trimestre, non immunisée = risque 90% de malformations : coeur, cataracte, surdité, retard mental.</p>
<p><b>R3 : Pour Sara : 1) Paracétamol + repos + isolement 7 jours. Pour la mère : 1) Sérologie rubéole en urgence 2) Immunoglobulines si non immunisée 3) Échographie + avis spécialiste 4) Isoler Sara de sa mère, ne pas la toucher, masque 5) Vaccin ROR après l'accouchement.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Rubéole = fièvre légère + ganglions derrière les oreilles + éruption rose, 3 jours.</p>
<p>✅ Rougeole = fièvre 40°C + 3 C + Koplik + éruption rouge, 7-10 jours.</p>
<p>✅ Danger = femme enceinte, 1er trimestre, malformations.</p>
<p>✅ Sérologie avant la grossesse, vaccin ROR avant la grossesse.</p>
<p>✅ Ne jamais vacciner une femme enceinte.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Rubéole = : A) Fièvre 40°C B) Fièvre 38°C + ganglions C) Rien. Réponse : B</p>
<p><b>Q2 :</b> Éruption rubéole = : A) 7 jours B) 3 jours C) 20 jours. Réponse : B</p>
<p><b>Q3 :</b> Danger = : A) Enfant B) Femme enceinte C) Personne âgée. Réponse : B</p>
<p><b>Q4 :</b> Malformations = : A) Coeur, yeux, oreilles B) Poumons C) Rien. Réponse : A</p>
<p><b>Q5 :</b> Vaccin femme enceinte = : A) Oui B) Non, interdit C) Parfois. Réponse : B</p>
</div>

{/* ============ COURS N°46 : LES OREILLONS - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🐹 COURS N°46 : LES OREILLONS</h1>
<p style={{ textAlign: "center" }}>Module : Infectieux / Pédiatrie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est les oreillons : infection virale des glandes salivaires</p>
<p>2. Reconnaître les signes : joues gonflées, douleur à la mastication</p>
<p>3. Savoir les complications : méningite, orchite, stérilité</p>
<p>4. Savoir traiter : paracétamol, repos, hydratation, isolement</p>
<p>5. Savoir prévenir : vaccin ROR, 2 doses</p>
<p>6. Répondre à un cas clinique d'oreillons</p>

<h2>📖 INTRODUCTION</h2>
<p>Un enfant a les joues gonflées des 2 côtés, comme un hamster, il a mal quand il mange, il a de la fièvre. C'est les oreillons, la maladie des joues gonflées. Chez l'enfant, c'est bénin. Chez l'adolescent, l'adulte, ça peut attaquer les testicules, les ovaires, le cerveau. C'est pour ça qu'on vaccine avec le ROR, avant la puberté.</p>
<p>Dans ce cours, on va apprendre à reconnaître les joues de hamster.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>Les oreillons = infection virale aiguë, contagieuse, due au virus ourlien, qui attaque les glandes parotides, les glandes salivaires devant les oreilles.</b> Elle touche surtout les enfants de 5 à 15 ans. Transmission par l'air, par les gouttelettes, par la salive. Incubation 16-18 jours. Contagieux 7 jours avant le gonflement jusqu'à 9 jours après. 1 fois dans la vie, on est immunisé. Vaccin ROR, 2 doses. Maladie à déclaration obligatoire.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LES GLANDES SALIVAIRES</h2>
<p>Glandes parotides : 2, devant les oreilles, sous les joues. Glandes sous-maxillaires : sous la mâchoire. Glandes sublinguales : sous la langue. Dans les oreillons, les parotides gonflent, elles font les joues de hamster, elles font mal quand on mange, quand on ouvre la bouche. Le canal de Sténon, qui sort dans la bouche, devient rouge, gonflé.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Le Gonflement :</b></p>
<p>Virus dans la salive → Il attaque les parotides → Elles gonflent, elles font mal → 1 côté, puis les 2 côtés en 1-2 jours → Fièvre 38-39°C → Guérison en 7-10 jours.</p>
<p><b>3.2 Les Complications - Après La Puberté :</b></p>
<p>Orchite : testicule gonflé, douloureux, chez le garçon après la puberté, risque de stérilité si les 2 côtés. Ovarite : ovaire douloureux, chez la fille. Méningite : maux de tête, vomissements, raideur de nuque. Pancréatite : douleur abdominale. C'est pour ça qu'on vaccine avant la puberté.</p>
<p><b>3.3 ROR - Le Trio :</b></p>
<p>Rougeole + Oreillons + Rubéole = 1 vaccin, 2 doses, à 12 mois et 18 mois. Il protège contre les 3 maladies, à vie.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Début :</b> Fièvre 38-39°C + Fatigue + Mal de tête + Douleur à la mastication.</p>
<p><b>Gonflement :</b> Joues gonflées, comme un hamster + 1 côté, puis les 2 côtés en 1-2 jours + Douleur quand on mange, quand on ouvre la bouche + Oreille repoussée en dehors + Canal de Sténon rouge dans la bouche.</p>
<p><b>Signes de gravité :</b> Maux de tête intenses + Vomissements + Raideur de nuque = méningite. Testicule gonflé, douloureux = orchite. Douleur abdominale = pancréatite.</p>

<h2>5. EXAMENS</h2>
<p><b>Clinique :</b> C'est le diagnostic. Joues gonflées des 2 côtés + douleur à la mastication = oreillons.</p>
<p><b>Sérologie :</b> Seulement si doute, ou complication.</p>
<p><b>Amylasémie :</b> Augmentée, elle confirme l'atteinte des parotides.</p>

<h2>6. TRAITEMENT</h2>
<p><b>À la maison :</b> 1) Paracétamol pour fièvre et douleur 2) Repos, au lit 3) Hydratation, alimentation molle, liquide, froide 4) Éviter les aliments acides : citron, jus d'orange, ils font mal aux parotides 5) Isolement 9 jours après le gonflement, éviction scolaire.</p>
<p><b>INTERDIT :</b> Pas d'antibiotiques, pas d'aspirine, pas d'anti-inflammatoires.</p>
<p><b>Orchite :</b> Repos, paracétamol, glace, suspensoir, avis urologue. Ne pas donner de corticoïdes sans avis.</p>
<p><b>Prévention :</b> Vaccin ROR, 2 doses, avant la puberté. Déclaration obligatoire.</p>

<h2>7. COMPLICATIONS</h2>
<p>Orchite + stérilité si 2 côtés + Ovarite + Méningite + Pancréatite + Surdité + Encéphalite.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Adam, 14 ans, non vacciné, vient pour joues gonflées des 2 côtés depuis 2 jours, fièvre 38,5°C, il a mal quand il mange, surtout avec du citron. Il a aussi mal au testicule droit depuis ce matin, il est gonflé, douloureux.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Quelle est la complication ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Oreillons.</b> Pourquoi ? Joues gonflées des 2 côtés + douleur à la mastication + fièvre + douleur avec citron = oreillons.</p>
<p><b>R2 : Orchite droite.</b> Pourquoi ? Testicule gonflé, douloureux, après la puberté, c'est la complication des oreillons. Risque de stérilité si les 2 côtés.</p>
<p><b>R3 : 1) Paracétamol + repos + hydratation + alimentation molle, éviter citron 2) Glace, suspensoir, repos pour le testicule 3) Isolement 9 jours 4) Avis urologue 5) Déclaration obligatoire 6) Vacciner l'entourage, ROR.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Oreillons = joues de hamster, douleur à la mastication, douleur avec citron.</p>
<p>✅ 1 côté, puis les 2 côtés en 1-2 jours.</p>
<p>✅ Complications après la puberté : orchite, méningite, pancréatite.</p>
<p>✅ Traitement = paracétamol + repos + éviter acides + isolement 9 jours.</p>
<p>✅ Vaccin ROR, 2 doses, avant la puberté.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Oreillons = : A) Glandes salivaires B) Poumons C) Coeur. Réponse : A</p>
<p><b>Q2 :</b> Joues = : A) Normales B) Gonflées, hamster C) Rouges. Réponse : B</p>
<p><b>Q3 :</b> Douleur avec = : A) Eau B) Citron C) Pain. Réponse : B</p>
<p><b>Q4 :</b> Complication garçon = : A) Orchite B) Otite C) Rien. Réponse : A</p>
<p><b>Q5 :</b> Isolement = : A) 1 jour B) 9 jours C) 20 jours. Réponse : B</p>
</div>

{/* ============ COURS N°47 : LA SCARLATINE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🔴 COURS N°47 : LA SCARLATINE</h1>
<p style={{ textAlign: "center" }}>Module : Infectieux / Pédiatrie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la scarlatine : angine streptococcique + éruption</p>
<p>2. Reconnaître les signes : langue framboise, éruption en papier de verre</p>
<p>3. Savoir faire le TDR, et pourquoi il faut traiter</p>
<p>4. Savoir traiter : amoxicilline 6 jours, paracétamol</p>
<p>5. Reconnaître les complications : RAA, glomérulonéphrite</p>
<p>6. Répondre à un cas clinique de scarlatine</p>

<h2>📖 INTRODUCTION</h2>
<p>Un enfant a mal à la gorge, 40°C, puis le lendemain, il devient tout rouge, comme un coup de soleil, avec une langue rouge comme une framboise. C'est la scarlatine, c'est une angine à streptocoque + une toxine qui fait rougir la peau. C'est la seule éruption qui se traite avec des antibiotiques. Si on ne traite pas, le streptocoque peut attaquer le coeur et les reins. Si on traite, ça guérit en 6 jours.</p>
<p>Dans ce cours, on va apprendre à reconnaître la langue framboise.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La scarlatine = angine à streptocoque bêta-hémolytique du groupe A + toxine érythrogène qui fait une éruption rouge.</b> Elle touche surtout les enfants de 5 à 10 ans. Transmission par l'air, par les gouttelettes. Incubation 2-5 jours. Contagieux jusqu'à 48h après le début des antibiotiques. Maladie à déclaration obligatoire. 1 fois, on est immunisé contre la toxine, mais on peut refaire une angine streptococcique.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LA GORGE ET LA PEAU</h2>
<p>Gorge : amygdales rouges, avec points blancs, comme une angine. Langue : d'abord blanche, saburrale, puis rouge, avec des papilles gonflées, comme une framboise, c'est le signe de la scarlatine. Peau : éruption rouge, en papier de verre, qui gratte, qui commence au cou, aux plis, puis sur tout le corps, sauf autour de la bouche, qui reste pâle.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 L'Angine :</b></p>
<p>Streptocoque dans la gorge → Angine : mal de gorge + fièvre 39-40°C + amygdales avec points blancs + ganglions.</p>
<p><b>3.2 La Toxine :</b></p>
<p>Le streptocoque fabrique une toxine → Elle va dans le sang → Elle fait rougir la peau → Éruption en papier de verre + Langue framboise.</p>
<p><b>3.3 Les Complications - Si Pas Traité :</b></p>
<p>RAA (coeur) 2-3 semaines après + Glomérulonéphrite (reins) 1-2 semaines après. C'est pour ça qu'on donne des antibiotiques, 6 jours, même si l'enfant va mieux après 2 jours.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Angine :</b> Mal de gorge intense + Fièvre 39-40°C + Amygdales rouges avec points blancs + Ganglions douloureux.</p>
<p><b>Éruption :</b> Rouge, en papier de verre, qui gratte + Commence au cou, aux plis (aisselles, aine), puis tout le corps + Visage rouge sauf autour de la bouche, pâle + Desquamation en lambeaux après 1 semaine.</p>
<p><b>Langue :</b> D'abord blanche, saburrale, puis rouge, framboise, avec papilles gonflées.</p>
<p><b>Signes de gravité :</b> Difficulté à respirer + Déshydratation + Douleurs articulaires + Urines rouges = complications.</p>

<h2>5. EXAMENS</h2>
<p><b>TDR Streptocoque :</b> Positif = streptocoque = antibiotiques. C'est l'examen de référence.</p>
<p><b>Prélèvement de gorge :</b> Si TDR négatif mais doute.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Antibiotiques :</b> Amoxicilline 6 jours, à finir même si mieux après 2 jours, pour éviter RAA + reins. Si allergie : Macrolide.</p>
<p><b>Symptomatique :</b> Paracétamol + Hydratation + Repos + Alimentation molle + Éviction scolaire 48h après le début des antibiotiques.</p>
<p><b>INTERDIT :</b> Ne jamais arrêter les antibiotiques avant 6 jours, ne jamais donner d'anti-inflammatoires seuls.</p>
<p><b>Prévention :</b> Déclaration obligatoire, éviction 48h après antibiotiques, hygiène, se laver les mains.</p>

<h2>7. COMPLICATIONS</h2>
<p>RAA (coeur) + Glomérulonéphrite (reins) + Phlegmon de l'amygdale + Otite + Sinusite.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Lina, 6 ans, vient pour mal de gorge depuis 2 jours, fièvre 40°C, puis éruption rouge sur tout le corps, qui gratte, comme du papier de verre. Langue rouge, framboise. Amygdales avec points blancs. TDR streptocoque positif.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Pourquoi faut-il traiter avec des antibiotiques ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Scarlatine.</b> Pourquoi ? Angine + fièvre 40°C + éruption en papier de verre + langue framboise + TDR positif = scarlatine.</p>
<p><b>R2 : Pour éviter RAA et glomérulonéphrite.</b> Pourquoi ? Streptocoque non traité = coeur + reins attaqués 2-3 semaines après.</p>
<p><b>R3 : 1) Amoxicilline 6 jours, finir même si mieux 2) Paracétamol + hydratation + repos 3) Éviction scolaire 48h après antibiotiques 4) Surveiller : douleurs articulaires, urines rouges 5) Déclaration obligatoire.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Scarlatine = angine streptocoque + toxine + éruption.</p>
<p>✅ Langue framboise + éruption papier de verre + visage pâle autour de la bouche.</p>
<p>✅ TDR positif = antibiotiques.</p>
<p>✅ Amoxicilline 6 jours, à finir, pour éviter coeur + reins.</p>
<p>✅ Éviction 48h après antibiotiques.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Scarlatine = : A) Angine virale B) Angine streptocoque + toxine C) Allergie. Réponse : B</p>
<p><b>Q2 :</b> Langue = : A) Normale B) Framboise C) Blanche. Réponse : B</p>
<p><b>Q3 :</b> Éruption = : A) Lisse B) Papier de verre C) Bulles. Réponse : B</p>
<p><b>Q4 :</b> Traitement = : A) 1 jour B) 6 jours C) 20 jours. Réponse : B</p>
<p><b>Q5 :</b> Sans traitement = : A) Rien B) Coeur + reins C) Guérison. Réponse : B</p>
</div>

{/* ============ COURS N°48 : LA COQUELUCHE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>😮‍💨 COURS N°48 : LA COQUELUCHE</h1>
<p style={{ textAlign: "center" }}>Module : Infectieux / Pédiatrie | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la coqueluche : infection bactérienne, toux en quintes</p>
<p>2. Reconnaître la quinte : toux + reprise inspiratoire, chant du coq</p>
<p>3. Savoir que c'est mortel chez le nourrisson de moins de 3 mois</p>
<p>4. Savoir traiter : macrolide, isolement, hospitalisation si nourrisson</p>
<p>5. Savoir prévenir : vaccin DTC, cocooning</p>
<p>6. Répondre à un cas clinique de coqueluche</p>

<h2>📖 INTRODUCTION</h2>
<p>Un bébé de 2 mois tousse par quintes, il devient tout bleu, il vomit après la toux, il n'arrive plus à respirer. C'est la coqueluche, la toux des 100 jours. Chez l'adulte, c'est une toux qui dure 3 semaines. Chez le nourrisson, c'est une urgence vitale, il peut mourir d'apnée. C'est pour ça qu'on vaccine la femme enceinte, pour protéger le bébé avant sa naissance.</p>
<p>Dans ce cours, on va apprendre à écouter le chant du coq.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La coqueluche = infection bactérienne aiguë, très contagieuse, due à Bordetella pertussis, qui attaque les bronches.</b> Elle touche surtout les nourrissons non vaccinés, et les adolescents, adultes dont le vaccin s'est estompé. Transmission par l'air, par la toux. Incubation 7-10 jours. Contagieux 3 semaines sans traitement, 5 jours avec macrolide. Maladie à déclaration obligatoire. Vaccin DTC : diphtérie, tétanos, coqueluche, à 2, 4, 11 mois, puis rappels.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LES BRONCHES</h2>
<p>Trachée → Bronches → Bronchioles. La bactérie se colle sur les cils des bronches, elle les paralyse, elle fabrique une toxine qui fait tousser. Le mucus ne peut plus sortir, il bouche les bronches, le bébé tousse pour l'expulser, en quintes, jusqu'à vomir, jusqu'à manquer d'air.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Phase Catarrhale - J1-J7 :</b></p>
<p>Rhume + Toux sèche + Fièvre légère. On croit que c'est un rhume, mais c'est déjà contagieux.</p>
<p><b>3.2 Phase Des Quintes - J7-J30 :</b></p>
<p>Quintes de toux : 10-20 secousses de toux d'affilée, sans respirer, puis reprise inspiratoire bruyante, le chant du coq, puis vomissements. Visage rouge, puis bleu. Le bébé s'épuise, il ne mange plus.</p>
<p><b>3.3 Phase De Convalescence - J30-J90 :</b></p>
<p>Les quintes diminuent, la toux dure encore 2-3 mois, d'où le nom : la toux des 100 jours.</p>
<p><b>3.4 Pourquoi C'Est Mortel Chez Le Nourrisson ?</b></p>
<p>Le nourrisson ne sait pas tousser fort, il fait des apnées, il devient bleu, il manque d'oxygène, il peut mourir. C'est pour ça qu'on vaccine la femme enceinte au 3ème trimestre, les anticorps passent au bébé.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Phase Catarrhale :</b> Rhume + Toux sèche + Fièvre légère, 1 semaine.</p>
<p><b>Phase Des Quintes :</b> Quintes de toux : 10-20 secousses sans respirer + Reprise inspiratoire bruyante, chant du coq + Vomissements après la quinte + Visage rouge, puis bleu + La nuit, plus fréquentes.</p>
<p><b>Signes de gravité :</b> Nourrisson moins de 3 mois + Apnées + Cyanose (bleu) + Refus de boire + Épuisement + Convulsions = hospitalisation en urgence.</p>

<h2>5. EXAMENS</h2>
<p><b>Clinique :</b> Quintes + chant du coq + vomissements = coqueluche.</p>
<p><b>PCR Coqueluche :</b> Prélèvement de nez, confirme le diagnostic.</p>
<p><b>NFS :</b> Lymphocytes augmentés.</p>

<h2>6. TRAITEMENT</h2>
<p><b>Macrolide :</b> Azithromycine 5 jours, ou Clarithromycine 7 jours. Il diminue la contagion, il ne guérit pas la toux si on le donne tard. Il faut le donner vite, dans les 3 premières semaines.</p>
<p><b>À la maison :</b> Repos + Hydratation + Petits repas fréquents + Éviter la fumée, la poussière + Isolement 5 jours après le début du macrolide, sinon 3 semaines.</p>
<p><b>Nourrisson :</b> Hospitalisation systématique si moins de 3 mois + Oxygène + Surveillance des apnées + Alimentation par sonde.</p>
<p><b>Prévention :</b> Vaccin DTC à 2, 4, 11 mois + Rappels + Vaccin femme enceinte au 3ème trimestre + Cocooning : vacciner l'entourage du nouveau-né + Déclaration obligatoire.</p>

<h2>7. COMPLICATIONS</h2>
<p>Apnées + Cyanose + Pneumonie + Convulsions + Encéphalopathie + Décès chez le nourrisson + Hernie, fracture de côte chez l'adulte à force de tousser.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Léo, 2 mois, non vacciné, vient pour toux par quintes depuis 5 jours, il devient bleu pendant la toux, il vomit après, il ne boit plus. Il a eu un rhume il y a 1 semaine. Sa mère tousse depuis 3 semaines.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Pourquoi faut-il l'hospitaliser ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Coqueluche.</b> Pourquoi ? Quintes + chant du coq + vomissements + cyanose + nourrisson = coqueluche.</p>
<p><b>R2 : Nourrisson moins de 3 mois + apnées + cyanose + refus de boire.</b> Pourquoi ? Risque de décès par apnée, il faut surveiller l'oxygène, l'alimentation.</p>
<p><b>R3 : 1) Hospitalisation en urgence 2) Macrolide 3) Oxygène + surveillance apnées 4) Alimentation par sonde 5) Isolement 5 jours 6) Traiter la mère et l'entourage avec macrolide 7) Déclaration obligatoire 8) Vaccin femme enceinte pour la prochaine grossesse.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Coqueluche = quintes + chant du coq + vomissements.</p>
<p>✅ Mortel chez le nourrisson moins de 3 mois, apnées, cyanose.</p>
<p>✅ Traitement = macrolide, vite, pour diminuer la contagion.</p>
<p>✅ Toux dure 100 jours, même avec traitement.</p>
<p>✅ Vaccin femme enceinte + cocooning = protège le bébé.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Coqueluche = : A) Virus B) Bactérie Bordetella C) Allergie. Réponse : B</p>
<p><b>Q2 :</b> Quinte = : A) 1 toux B) 10-20 secousses + chant du coq C) Rien. Réponse : B</p>
<p><b>Q3 :</b> Mortel chez = : A) Adulte B) Nourrisson moins de 3 mois C) Enfant. Réponse : B</p>
<p><b>Q4 :</b> Traitement = : A) Amoxicilline B) Macrolide C) Rien. Réponse : B</p>
<p><b>Q5 :</b> Toux dure = : A) 3 jours B) 100 jours C) 1 jour. Réponse : B</p>
</div>

{/* ============ COURS N°49 : LA MÉNINGITE - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🧠 COURS N°49 : LA MÉNINGITE</h1>
<p style={{ textAlign: "center" }}>Module : Neurologie / Infectieux | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est la méningite : inflammation des méninges, autour du cerveau</p>
<p>2. Reconnaître la triade : fièvre + maux de tête + raideur de nuque</p>
<p>3. Différencier virale (bénigne) et bactérienne (mortelle en heures)</p>
<p>4. Reconnaître le purpura : taches violettes qui ne disparaissent pas = urgence</p>
<p>5. Savoir que la ponction lombaire fait le diagnostic, mais on traite avant</p>
<p>6. Répondre à un cas clinique de méningite</p>

<h2>📖 INTRODUCTION</h2>
<p>Un enfant a 40°C, il a très mal à la tête, il vomit, il ne supporte plus la lumière, son cou est raide, il ne peut plus toucher son menton avec sa poitrine, et il a des petites taches violettes sur la peau. C'est la méningite bactérienne, une urgence vitale. En quelques heures, elle peut tuer, ou laisser des séquelles : surdité, retard, amputation. Chaque minute compte. Il ne faut jamais attendre la ponction lombaire pour traiter.</p>
<p>Dans ce cours, on va apprendre à ne jamais rater une méningite.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>La méningite = inflammation aiguë des méninges, les membranes qui entourent le cerveau et la moelle épinière.</b> 2 causes : Virale (80%) : entérovirus, bénigne, guérit en 7 jours, sans antibiotiques. Bactérienne (20%) : méningocoque, pneumocoque, Hib, mortelle en quelques heures, avec antibiotiques en urgence, hospitalisation en réanimation. Maladie à déclaration obligatoire. Vaccins : méningocoque, pneumocoque, Hib.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LES MÉNINGES</h2>
<p>Cerveau → Dure-mère (épaisse) → Arachnoïde → Pie-mère (fine, collée au cerveau) → Liquide céphalo-rachidien (LCR) entre les 2. Dans la méningite, les méninges gonflent, le LCR devient purulent, le cerveau est comprimé, ça fait mal à la tête, ça fait vomir, ça fait raidir le cou.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 Méningite Virale :</b></p>
<p>Virus dans les méninges → Inflammation légère → Fièvre + maux de tête + vomissements + raideur légère → Guérison en 7 jours, sans séquelles.</p>
<p><b>3.2 Méningite Bactérienne :</b></p>
<p>Bactérie dans le sang → Elle traverse dans les méninges → Pus dans le LCR → Fièvre 40°C + maux de tête intenses + vomissements en jet + raideur de nuque + photophobie + purpura + troubles de conscience → Mort en quelques heures si pas traité.</p>
<p><b>3.3 Le Purpura - Le Signe Qui Tue :</b></p>
<p>Taches violettes, qui ne disparaissent pas quand on appuie dessus avec un verre, test du verre. C'est le sang qui sort des vaisseaux, c'est la septicémie à méningocoque. Si purpura + fièvre = antibiotiques tout de suite, on n'attend pas la ponction lombaire.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Triade :</b> Fièvre 39-40°C + Maux de tête intenses + Raideur de nuque (ne peut pas toucher le menton avec la poitrine).</p>
<p><b>Autres signes :</b> Vomissements en jet + Photophobie (ne supporte pas la lumière) + Somnolence, confusion + Convulsions + Chez le nourrisson : fontanelle bombée + pleurs + refus de boire.</p>
<p><b>Purpura :</b> Taches violettes qui ne disparaissent pas au test du verre = méningocoque = antibiotiques tout de suite, on n'attend pas.</p>
<p><b>Signes de Kernig et Brudzinski :</b> Douleur quand on étend la jambe, flexion des jambes quand on fléchit le cou = méninges irritées.</p>

<h2>5. EXAMENS</h2>
<p><b>Ponction Lombaire :</b> L'examen de référence. On prélève du LCR dans le bas du dos. Bactérienne : LCR trouble, purulent, beaucoup de polynucléaires, protéines hautes, sucre bas. Virale : LCR clair, lymphocytes, protéines normales, sucre normal.</p>
<p><b>ATTENTION :</b> Si purpura + troubles de conscience + instable, on donne les antibiotiques avant la ponction lombaire, on ne perd pas de temps.</p>
<p><b>Hémocultures + NFS + CRP :</b> Pour trouver la bactérie dans le sang.</p>

<h2>6. TRAITEMENT - URGENCE VITALE</h2>
<p><b>Antibiotiques en urgence :</b> Ceftriaxone IV, tout de suite, sans attendre la ponction si purpura ou instable. Puis 7-14 jours selon la bactérie.</p>
<p><b>Corticoïdes :</b> Dexaméthasone, pour diminuer l'inflammation, avant ou avec les antibiotiques.</p>
<p><b>Réanimation :</b> Hospitalisation en réanimation, oxygène, hydratation, surveillance conscience, convulsions.</p>
<p><b>Entourage :</b> Prophylaxie antibiotique pour les contacts proches + Vaccination + Déclaration obligatoire + Isolement.</p>
<p><b>Méningite virale :</b> Repos + paracétamol + hydratation, guérit en 7 jours, pas d'antibiotiques.</p>

<h2>7. COMPLICATIONS</h2>
<p>Décès + Surdité + Retard mental + Épilepsie + Amputation (purpura fulminans) + Hydrocéphalie.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Karim, 5 ans, vient pour fièvre 40°C depuis 6h, maux de tête intenses, vomissements en jet, il ne supporte pas la lumière, son cou est raide. Sur sa peau, des taches violettes qui ne disparaissent pas quand on appuie avec un verre.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Que fais-tu en urgence ?</p>
<p>Q3 : Que montre la ponction lombaire ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Méningite bactérienne à méningocoque.</b> Pourquoi ? Triade + purpura + vomissements + photophobie = méningite bactérienne.</p>
<p><b>R2 : Antibiotiques tout de suite, sans attendre la ponction.</b> Pourquoi ? Purpura + fièvre = septicémie à méningocoque, chaque minute compte. Ceftriaxone IV + dexaméthasone + réanimation.</p>
<p><b>R3 : LCR trouble, purulent, polynucléaires, protéines hautes, sucre bas.</b> Pourquoi ? C'est le LCR bactérien. Virale = LCR clair, lymphocytes, sucre normal.</p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Méningite = fièvre + maux de tête + raideur de nuque.</p>
<p>✅ Purpura = antibiotiques tout de suite, on n'attend pas.</p>
<p>✅ Bactérienne = mortelle en heures. Virale = bénigne, 7 jours.</p>
<p>✅ Ponction lombaire = diagnostic, mais on traite avant si purpura.</p>
<p>✅ Vaccins : méningocoque, pneumocoque, Hib.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Méningite = : A) Poumons B) Méninges C) Coeur. Réponse : B</p>
<p><b>Q2 :</b> Triade = : A) Fièvre, maux de tête, raideur B) Toux, rhume, fièvre C) Rien. Réponse : A</p>
<p><b>Q3 :</b> Purpura = : A) Attendre B) Antibiotiques tout de suite C) Paracétamol. Réponse : B</p>
<p><b>Q4 :</b> LCR bactérien = : A) Clair B) Trouble, purulent C) Normal. Réponse : B</p>
<p><b>Q5 :</b> LCR viral = : A) Trouble B) Clair, lymphocytes C) Purulent. Réponse : B</p>
</div>

{/* ============ COURS N°50 : L'HÉPATITE A - PARTIE 1 ============ */}
<div style={{ background: "white", padding: 20, borderRadius: 20, marginTop: 25 }}>
<h1 style={{ textAlign: "center" }}>🟡 COURS N°50 : L'HÉPATITE A</h1>
<p style={{ textAlign: "center" }}>Module : Gastro / Infectieux | Niveau : 1ère Année | Durée : 45 min</p>

<h2>🎯 OBJECTIFS DU COURS</h2>
<p>À la fin de ce cours, tu dois être capable de :</p>
<p>1. Expliquer ce qu'est l'hépatite A : infection virale du foie, par l'eau sale</p>
<p>2. Reconnaître les signes : jaunisse + urines foncées + selles claires</p>
<p>3. Savoir que c'est bénin chez l'enfant, grave chez l'adulte</p>
<p>4. Savoir traiter : repos, hydratation, pas d'alcool, pas de paracétamol en excès</p>
<p>5. Savoir prévenir : eau propre, se laver les mains, vaccin</p>
<p>6. Répondre à un cas clinique d'hépatite A</p>

<h2>📖 INTRODUCTION</h2>
<p>Un enfant revient de l'école avec de la fièvre, il vomit, il ne veut plus manger, puis ses yeux deviennent jaunes, ses urines deviennent marron, ses selles deviennent blanches. C'est l'hépatite A, la maladie des mains sales. Le virus est dans l'eau, dans la nourriture, il attaque le foie. Chez l'enfant, ça guérit en 2-3 semaines, sans séquelles, et on est immunisé à vie. Chez l'adulte, ça peut être grave. Et ça se prévient avec de l'eau propre, des mains propres, un vaccin.</p>
<p>Dans ce cours, on va apprendre à reconnaître les yeux jaunes.</p>

<h2>1. DÉFINITION COMPLÈTE</h2>
<p><b>L'hépatite A = infection virale aiguë du foie, due au virus de l'hépatite A (VHA).</b> Transmission féco-orale : mains sales, eau contaminée, fruits de mer, crudités. Incubation 15-50 jours. Contagieux 2 semaines avant la jaunisse jusqu'à 1 semaine après. 1 fois dans la vie, on est immunisé. Pas de passage à la chronicité, contrairement à l'hépatite B et C. Vaccin hépatite A, 2 doses.</p>

<h2>2. ANATOMIE DÉTAILLÉE - LE FOIE</h2>
<p>Foie : à droite, sous les côtes. Il fabrique la bile, il filtre le sang, il élimine la bilirubine. Dans l'hépatite A, le virus attaque les cellules du foie, elles gonflent, elles ne peuvent plus éliminer la bilirubine, elle s'accumule dans le sang, elle jaunit les yeux, la peau. La bile ne passe plus dans l'intestin, les selles deviennent claires. La bilirubine passe dans les urines, elles deviennent foncées, comme du coca.</p>

<h2>3. PHYSIOPATHOLOGIE - EN DÉTAIL</h2>
<p><b>3.1 La Contamination :</b></p>
<p>Mains sales / Eau contaminée → Virus dans la bouche → Il va dans l'intestin → Il va dans le foie → Il attaque les cellules du foie.</p>
<p><b>3.2 La Jaunisse :</b></p>
<p>Foie malade → Bilirubine non éliminée → Yeux jaunes + Peau jaune + Urines foncées + Selles claires + Démangeaisons.</p>
<p><b>3.3 La Guérison :</b></p>
<p>En 2-3 semaines, le foie guérit, la jaunisse disparaît, on est immunisé à vie. Pas de chronicité. Chez l'adulte, risque d'hépatite fulminante, rare, mais grave.</p>
<h2>4. SIGNES CLINIQUES</h2>
<p><b>Phase Pré-Ictérique :</b> Fièvre 38-39°C + Fatigue + Nausées, vomissements + Douleur sous les côtes à droite + Perte d'appétit + Urines foncées.</p>
<p><b>Phase Ictérique :</b> Yeux jaunes + Peau jaune + Urines foncées, comme du coca + Selles claires, blanches + Démangeaisons + Foie gros, douloureux.</p>
<p><b>Signes de gravité :</b> Somnolence + Confusion + Saignements + Hépatite fulminante = urgence, réanimation.</p>

<h2>5. EXAMENS</h2>
<p><b>Bilan Hépatique :</b> Transaminases très hautes (1000-2000) + Bilirubine haute + TP bas si grave.</p>
<p><b>Sérologie Hépatite A :</b> IgM = infection aiguë. IgG = immunisé, ancienne infection ou vaccin.</p>
<p><b>Échographie :</b> Foie gros, normal, pas de calcul.</p>

<h2>6. TRAITEMENT</h2>
<p><b>À la maison :</b> 1) Repos, au lit 2) Hydratation, alimentation légère, sans graisses 3) Paracétamol à petites doses, pas d'excès, il fatigue le foie 4) Pas d'alcool, pas de médicaments inutiles 5) Isolement, se laver les mains, ne pas préparer à manger pour les autres pendant 1 semaine après la jaunisse.</p>
<p><b>INTERDIT :</b> Pas d'antibiotiques, pas d'alcool, pas de paracétamol en excès.</p>
<p><b>Prévention :</b> Eau propre, se laver les mains, laver les fruits, légumes, vaccin hépatite A, 2 doses, immunoglobulines si contact.</p>

<h2>7. COMPLICATIONS</h2>
<p>Hépatite fulminante (rare, adulte) + Cholestase prolongée + Rechute + Pas de chronicité, contrairement à B et C.</p>

<h2>8. CAS CLINIQUE COMPLET</h2>
<p><b>Histoire :</b> Yasmine, 7 ans, vient pour fièvre 38,5°C depuis 3 jours, vomissements, elle ne veut plus manger, puis ses yeux sont devenus jaunes, ses urines marron foncé, ses selles blanches. Elle a bu de l'eau du puits pendant les vacances.</p>
<p><b>Questions :</b></p>
<p>Q1 : Quel est le diagnostic ?</p>
<p>Q2 : Quelle est la voie de transmission ?</p>
<p>Q3 : Quel est ton traitement ?</p>
<p><b>Correction détaillée :</b></p>
<p><b>R1 : Hépatite A.</b> Pourquoi ? Fièvre + vomissements + jaunisse + urines foncées + selles claires + eau du puits = hépatite A.</p>
<p><b>R2 : Féco-orale, mains sales, eau contaminée.</b> Pourquoi ? Virus dans les selles, il passe dans l'eau, dans la bouche.</p>
<p><b>R3 : 1) Repos + hydratation + alimentation légère 2) Paracétamol à petites doses 3) Pas d'alcool, pas de médicaments inutiles 4) Isolement, mains propres, ne pas préparer à manger 5) Vaccin pour l'entourage, eau propre.</b></p>

<h2>9. POINTS CLÉS À RETENIR</h2>
<p>✅ Hépatite A = foie + jaunisse + urines foncées + selles claires.</p>
<p>✅ Transmission féco-orale, mains sales, eau contaminée.</p>
<p>✅ Bénigne chez l'enfant, guérit en 2-3 semaines, immunisé à vie.</p>
<p>✅ Pas de chronicité, contrairement à B et C.</p>
<p>✅ Traitement = repos + hydratation, pas d'antibiotiques.</p>

<h2>10. QCM D'ENTRAÎNEMENT</h2>
<p><b>Q1 :</b> Hépatite A = : A) Sang B) Féco-orale C) Air. Réponse : B</p>
<p><b>Q2 :</b> Jaunisse = : A) Yeux bleus B) Yeux jaunes C) Yeux rouges. Réponse : B</p>
<p><b>Q3 :</b> Urines = : A) Claires B) Foncées, coca C) Rouges. Réponse : B</p>
<p><b>Q4 :</b> Selles = : A) Noires B) Claires, blanches C) Normales. Réponse : B</p>
<p><b>Q5 :</b> Chronicité = : A) Oui B) Non, jamais C) Parfois. Réponse : B</p>
</div>

<p style={{ textAlign: "center", marginTop: 20 }}>Cours N°51 : La Mononucléose - en cours d'ajout...</p>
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
