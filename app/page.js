"use client";

import { useState } from "react";

export default function Home() {
  const [language, setLanguage] = useState("fr");
  const [section, setSection] = useState("home");

  const content = {
    fr: {
      title: "MediSavoir",
      slogan: "Comprendre sa santé. Préserver sa vie.",
      intro: "La connaissance médicale à la portée de tous.",
      sections: ["Corps humain", "Maladies", "Prévention", "Nutrition", "Médecine naturelle", "Assistant santé"],
      footer: "L'information médicale accessible à tous."
    },
    en: {
      title: "MediSavoir",
      slogan: "Understand your health. Protect your life.",
      intro: "Medical knowledge within everyone's reach.",
      sections: ["Human body", "Diseases", "Prevention", "Nutrition", "Natural medicine", "Health assistant"],
      footer: "Medical information accessible to everyone."
    }
  };

  const t = content[language];

  return (
    <main style={{minHeight:"100vh",background:"#f3f8fa",fontFamily:"Arial,sans-serif",color:"#102b46"}}>
      <header style={{background:"#102b46",color:"white",padding:"28px 20px",textAlign:"center"}}>
        <h1 style={{fontSize:32,margin:"0 0 12px"}}>✚ {t.title}</h1>
        <p style={{color:"#55d6bd",fontWeight:"bold"}}>{t.slogan}</p>
        <button onClick={()=>setLanguage(language==="fr"?"en":"fr")} style={{padding:"9px 16px",borderRadius:20,border:0,background:"#d6b45c",color:"#102b46",fontWeight:"bold"}}>
          {language==="fr"?"English":"Français"}
        </button>
      </header>

      <section style={{padding:"35px 20px",textAlign:"center"}}>
        <h2 style={{fontSize:25}}>Bienvenue sur MediSavoir</h2>
        <p style={{fontSize:17,lineHeight:1.6}}>{t.intro}</p>
      </section>

      <section style={{padding:"10px 18px 35px",maxWidth:700,margin:"auto"}}>
        <h2 style={{fontSize:22}}>Explorer nos connaissances</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:14}}>
          {t.sections.map((item,index)=>(
            <button key={index} onClick={()=>setSection(item)} style={{background:"white",border:"1px solid #dce8ed",borderRadius:14,padding:"24px 10px",fontSize:16,fontWeight:"bold",color:"#102b46",minHeight:95}}>
              {["🫀","🔬","🛡️","🥗","🌿","💬"][index]}<br/>{item}
            </button>
          ))}
        </div>

        {section!=="home" && (
          <div style={{background:"white",padding:20,borderRadius:14,marginTop:20}}>
            <h3>{section}</h3>
            <p>Cette rubrique accueillera des informations médicales fiables, accessibles et vérifiées par des professionnels de santé.</p>
            <button onClick={()=>setSection("home")} style={{background:"#102b46",color:"white",padding:10,border:0,borderRadius:8}}>Retour</button>
          </div>
        )}
      </section>

      <footer style={{background:"#102b46",color:"white",textAlign:"center",padding:25}}>
        <p>{t.footer}</p>
        <small>© 2026 MediSavoir</small>
        <p style={{fontSize:12,color:"#b9d4dc"}}>MediSavoir informe et éduque. Il ne remplace pas une consultation médicale.</p>
      </footer>
    </main>
  );
}
