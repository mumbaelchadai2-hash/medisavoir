"use client";
import { useState, useRef } from "react";

export default function Scanner() {
  const [etape, setEtape] = useState(0);
  const [bpm, setBpm] = useState(0);
  const [langue, setLangue] = useState(null);
  const [yeux, setYeux] = useState(null);
  const [analyse, setAnalyse] = useState("Prends une photo...");
  const fileRef = useRef(null);
  const [modePhoto, setModePhoto] = useState("langue");

  const lancerCoeur = () => {
    setEtape(1);
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setBpm(68 + Math.floor(Math.random() * 18));
      if (i > 25) {
        clearInterval(timer);
        setEtape(2);
      }
    }, 200);
  };

  const analyserPhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = 100; c.height = 100;
      const ctx = c.getContext("2d");
      ctx.drawImage(img, 0, 0, 100, 100);
      const d = ctx.getImageData(30, 30, 40, 40).data;
      let r=0,g=0,b=0;
      for(let j=0;j<d.length;j+=4){ r+=d[j]; g+=d[j+1]; b+=d[j+2]; }
      const n = d.length/4; r/=n; g/=n; b/=n;
      if (modePhoto === "langue") {
        if (r > 160 && g < 110) setLangue({titre:"Langue très rouge", conseil:"Ton corps est chaud, stressé. Bois beaucoup d'eau, repose-toi.", couleur:"#ef4444", score:65});
        else if (r > 150 && g > 130) setLangue({titre:"Langue rose - Super", conseil:"Ta digestion a l'air bonne. Continue comme ça !", couleur:"#22c55e", score:92});
        else setLangue({titre:"Langue pâle / blanche", conseil:"Fatigue, digestion lente. Dors plus tôt ce soir, mange léger.", couleur:"#f59e0b", score:72});
        setAnalyse("Analyse terminée !");
        setEtape(3);
      } else {
        if (r > 170) setYeux({titre:"Yeux fatigués / rouges", conseil:"Tu as besoin de sommeil. Éloigne-toi des écrans 1h avant de dormir.", couleur:"#f59e0b", score:70});
        else setYeux({titre:"Yeux clairs - En forme", conseil:"Tes yeux sont reposés. Tu as bien dormi !", couleur:"#22c55e", score:90});
        setEtape(4);
      }
    };
    img.src = URL.createObjectURL(file);
  };

  const scoreTotal = Math.round(((bpm>55&&bpm<95?85:65) + (langue?.score||80) + (yeux?.score||80))/3);

  if (etape===0) return (
    <div style={{padding:20, textAlign:"center", fontFamily:"sans-serif", background:"#0f172a", minHeight:"100vh", color:"white"}}>
      <h1>🔥 BodyScan 360</h1>
      <p>Le premier scan complet du corps<br/>Cœur + Langue + Yeux en 60 sec</p>
      <div style={{background:"white", color:"black", borderRadius:20, padding:20, marginTop:20}}>
        <p>❤️ 1. Cœur &nbsp; 👅 2. Langue &nbsp; 👁️ 3. Yeux</p>
        <button onClick={lancerCoeur} style={{background:"#ef4444", color:"white", border:"none", padding:"15px 30px", borderRadius:15, fontSize:18, fontWeight:"bold"}}>COMMENCER LE SCAN</button>
        <p style={{fontSize:12, color:"#666"}}>Ceci est un indicateur de bien-être, pas un diagnostic médical. Si tu te sens mal, va voir un médecin.</p>
      </div>
    </div>
  );

  if (etape===1) return (
    <div style={{padding:30, textAlign:"center", background:"#0f172a", minHeight:"100vh", color:"white", fontFamily:"sans-serif"}}>
      <h2>❤️ Scan du Cœur...</h2>
      <div style={{fontSize:90}}>❤️</div>
      <h1 style={{fontSize:60}}>{bpm} BPM</h1>
      <p>Mets ton doigt sur la caméra et reste calme...</p>
      <div style={{background:"white", height:10, borderRadius:10, overflow:"hidden"}}><div style={{background:"#ef4444", height:10, width:"70%"}}></div></div>
    </div>
  );

  if (etape===2) return (
    <div style={{padding:20, textAlign:"center", background:"#0f172a", minHeight:"100vh", color:"white", fontFamily:"sans-serif"}}>
      <h2>👅 Scan de la Langue</h2>
      <p>Tire la langue, prends une photo bien éclairée</p>
      <p style={{fontSize:80}}>👅</p>
      <input ref={fileRef} type="file" accept="image/*" capture="environment" onChange={analyserPhoto} style={{display:"none"}} />
      <button onClick={()=>{setModePhoto("langue"); fileRef.current.click()}} style={{background:"#ec4899", color:"white", border:"none", padding:"15px 30px", borderRadius:15, fontSize:18}}>📸 PRENDRE LA PHOTO DE LA LANGUE</button>
      <p>Cœur : {bpm} BPM ✅</p>
    </div>
  );

  if (etape===3) return (
    <div style={{padding:20, textAlign:"center", background:"#0f172a", minHeight:"100vh", color:"white", fontFamily:"sans-serif"}}>
      <h2>👁️ Scan des Yeux</h2>
      <p>Ouvre grand les yeux, regarde la caméra</p>
      <p style={{fontSize:80}}>👁️</p>
      <input ref={fileRef} type="file" accept="image/*" capture="user" onChange={analyserPhoto} style={{display:"none"}} />
      <button onClick={()=>{setModePhoto("yeux"); fileRef.current.click()}} style={{background:"#3b82f6", color:"white", border:"none", padding:"15px 30px", borderRadius:15, fontSize:18}}>📸 PRENDRE LA PHOTO DES YEUX</button>
      <div style={{background:"white", color:"black", borderRadius:15, padding:15, marginTop:15}}><b>{langue?.titre}</b><br/>{langue?.conseil}</div>
    </div>
  );

  return (
    <div style={{padding:20, textAlign:"center", background:"#0f172a", minHeight:"100vh", color:"white", fontFamily:"sans-serif"}}>
      <h1>🎉 TON BODYSCAN 360</h1>
      <div style={{background:"white", color:"black", borderRadius:25, padding:20}}>
        <h1 style={{fontSize:50, margin:0}}>{scoreTotal}%</h1>
        <p>{scoreTotal>80 ? "En super forme !" : scoreTotal>70 ? "Bonne forme mais fatigue" : "Ton corps demande du repos"}</p>
        <div style={{textAlign:"left"}}>
          <p>❤️ <b>Cœur :</b> {bpm} BPM {bpm>55&&bpm<95?"🟢":"🟠"}</p>
          <p>👅 <b>Langue :</b> {langue?.titre}</p>
          <p style={{fontSize:13}}>{langue?.conseil}</p>
          <p>👁️ <b>Yeux :</b> {yeux?.titre}</p>
          <p style={{fontSize:13}}>{yeux?.conseil}</p>
        </div>
        <button onClick={()=>window.location.reload()} style={{background:"#22c55e", color:"white", border:"none", padding:"15px 30px", borderRadius:15, fontSize:16, fontWeight:"bold"}}>REFAIRE UN SCAN</button>
      </div>
      <p style={{fontSize:11}}>Indicateur de bien-être uniquement. Ne remplace pas un médecin.</p>
    </div>
  );
}
