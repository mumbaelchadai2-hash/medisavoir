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
    { nom: "Paracétamol", pour: "Fièvre et douleur légère", dose: "Adulte : 500mg - 1000mg, max 3x par jour. Enfant : selon poids.", attention: "Ne jamais dépasser 4g par jour. Dangereux pour le foie." },
    { nom: "Ibuprofène", pour: "Douleur, inflammation, fièvre", dose: "Adulte : 200-400mg, max 3x par jour, avec nourriture.", attention: "Pas à jeun. Pas si ulcère, pas si femme enceinte 3e trimestre." },
    { nom: "Amoxicilline", pour: "Infection bactérienne - Angine, otite, infection urinaire", dose: "Seulement sur ordonnance. Finir tout le traitement.", attention: "Ne jamais arrêter avant la fin. Allergie possible." },
    { nom: "Ciprofloxacine", pour: "Infection urinaire, diarrhée bactérienne", dose: "Sur ordonnance uniquement.", attention: "Boire beaucoup d'eau. Pas pour les enfants sauf avis médecin." },
    { nom: "Métronidazole (Flagyl)", pour: "Infection, diarrhée, infection vaginale", dose: "Sur ordonnance. Ne pas boire d'alcool pendant le traitement.", attention: "Alcool interdit pendant + 2 jours après." },
    { nom: "Oméprazole", pour: "Brûlure d'estomac, ulcère, reflux", dose: "1 par jour le matin avant de manger.", attention: "Si douleur forte + vomissement sang, va à l'hôpital." },
    { nom: "SRO - Sel de Réhydratation", pour: "Diarrhée, déshydratation", dose: "1 sachet dans 1L d'eau propre. Boire petit à petit.", attention: "Si enfant ne boit plus, va vite au centre." },
    { nom: "Artéméther / Coartem", pour: "Paludisme", dose: "Sur test palu positif uniquement. Suivre ordonnance 3 jours.", attention: "Ne pas prendre sans test palu. Finir les 3 jours." },
    { nom: "Vitamine C", pour: "Fatigue, renforcer immunité", dose: "1 par jour.", attention: "Ne remplace pas une bonne alimentation." },
    { nom: "Fer", pour: "Anémie, manque de fer", dose: "1 par jour avec jus d'orange. Pendant 2-3 mois.", attention: "Peut donner selles noires, c'est normal." },
    { nom: "Doliprane", pour: "Fièvre, douleur - C'est du Paracétamol", dose: "Comme Paracétamol.", attention: "Ne pas prendre Doliprane + Paracétamol en même temps." },
    { nom: "Aspirine", pour: "Douleur, fièvre, coeur", dose: "Sur avis médecin uniquement.", attention: "Interdit chez l'enfant. Pas si ulcère." },
  ],
  en: [
    { nom: "Paracetamol", pour: "Fever and mild pain", dose: "Adult: 500mg - 1000mg, max 3x per day. Child: by weight.", attention: "Never exceed 4g per day. Dangerous for liver." },
    { nom: "Ibuprofen", pour: "Pain, inflammation, fever", dose: "Adult: 200-400mg, max 3x per day, with food.", attention: "Not on empty stomach. No if ulcer, no if pregnant 3rd trimester." },
    { nom: "Amoxicillin", pour: "Bacterial infection - Angina, otitis, urinary infection", dose: "Only on doctor prescription. Finish all treatment.", attention: "Never stop early. Allergy possible." },
    { nom: "Ciprofloxacin", pour: "Urinary infection, bacterial diarrhea", dose: "On prescription only.", attention: "Drink a lot of water. Not for children unless doctor says." },
    { nom: "Metronidazole (Flagyl)", pour: "Infection, diarrhea, vaginal infection", dose: "On prescription. No alcohol during treatment.", attention: "Alcohol forbidden during + 2 days after." },
    { nom: "Omeprazole", pour: "Stomach burn, ulcer, reflux", dose: "1 per day in morning before eating.", attention: "If strong pain + vomiting blood, go to hospital." },
    { nom: "ORS - Rehydration Salt", pour: "Diarrhea, dehydration", dose: "1 sachet in 1L clean water. Drink little by little.", attention: "If child doesn't drink anymore, go fast to center." },
    { nom: "Artemether / Coartem", pour: "Malaria", dose: "Only if malaria test positive. Follow prescription 3 days.", attention: "Don't take without malaria test. Finish 3 days." },
    { nom: "Vitamin C", pour: "Fatigue, boost immunity", dose: "1 per day.", attention: "Does not replace good food." },
    { nom: "Iron", pour: "Anemia, iron deficiency", dose: "1 per day with orange juice. For 2-3 months.", attention: "Can give black stools, it's normal." },
    { nom: "Doliprane", pour: "Fever, pain - It's Paracetamol", dose: "Same as Paracetamol.", attention: "Don't take Doliprane + Paracetamol together." },
    { nom: "Aspirin", pour: "Pain, fever, heart", dose: "On doctor advice only.", attention: "Forbidden in child. No if ulcer." },
  ]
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

  if (page === "scanner") {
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
      <button onClick={() => go("scanner")} style={btn}><span style={{ fontSize: 22 }}>{T.scanner}</span><br /><span style={{ fontWeight: "normal", color: "#666", fontSize: 13 }}>{T.scannerDesc}</span></button>
      <button onClick={() => go("conseil")} style={btn}><span style={{ fontSize: 22 }}>{T.conseil}</span><br /><span style={{ fontWeight: "normal", color: "#666", fontSize: 13 }}>{T.conseilDesc}</span></button>
      <p style={{ textAlign: "center", color: "#888", fontSize: 11, marginTop: 30 }}>{lang === "fr" ? "Apprentissage uniquement - Ne remplace pas un médecin." : "Learning only - Does not replace a doctor."}</p>
    </div>
  );
}
