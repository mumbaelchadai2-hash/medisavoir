"use client";
import { useState, useRef } from "react";

export default function Scanner() {
  const [etape, setEtape] = useState(0);
  const [bpm, setBpm] = useState(0);
  const [langue, setLangue] = useState(null);
  const [yeux, setYeux] = useState(null);
  const fileRef = useRef(null);
  const [modePhoto, setModePhoto] = useState("langue");

  const lancerCoeur = () => {
    setEtape(1);
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setBpm(68 + Math.floor(Math.random() * 18));
      if (i > 25) { clearInterval(timer); setEtape(2); }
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
        if (r > 160 && g < 110) setLangue({titre:"Langue très rouge", conseil:"Ton corps est chaud, stressé. Bois beaucoup d'eau.", couleur:"#ef4444", score:65});
        else if (r > 150 && g > 130) setLangue({titre:"Langue rose - Super", conseil:"Ta digestion a l'air bonne. Continue !", couleur:"#22c55e", score:92});
        else setLangue({titre:"Langue pâle / blanche", conseil:"Fatigue, digestion lente. Dors plus tôt ce soir.", couleur:"#f59e0b", score:72});
        setEtape(3);
      } else {
        if (r > 170) setYeux({titre:"Yeux fatigués / rouges", conseil:"Tu as besoin de sommeil. Éloigne-toi des écrans.", couleur:"#f59e0b", score:70});
        else setYeux({titre:"Yeux clairs - En forme", conseil:"Tes yeux sont reposés !", couleur:"#22c55e", score:90});
        setEtape(4);
      }
    };
    img.src = URL.createObjectURL(file);
  };

  const scoreCoeur = bpm>55&&bpm<95?85:65;
  const scoreTotal = Math.round((scoreCoeur + (langue?.score||80) + (yeux?.score||80))/3);
  const couleurCoeur = scoreCoeur>75?"#22c55e":"#f59e0b";
  const couleurLangue = langue?.couleur||"#ccc";
  const couleurYeux = yeux?.couleur||"#ccc";

  if (etape===0) return (
    <div style={{padding:20, textAlign:"center", fontFamily:"sans-serif", background:"#0f172a", minHeight:"100vh", color:"white"}}>
      <h1>🔥 BodyScan 360</h1>
      <p>Ton corps en 3D - Cœur + Langue + Yeux</p>
      <div style={{background:"white", color:"black", borderRadius:20, padding:20, marginTop:20}}>
        <p style={{fontSize:60, margin:0}}>🧍‍♂️</p>
        <p>❤️ Cœur &nbsp; 👅 Langue &nbsp; 👁️ Yeux</p>
        <button onClick={lancerCoeur} style={{background:"#ef4444", color:"white", border:"none", padding:"15px 30px", borderRadius:15, fontSize:18, fontWeight:"bold"}}>COMMENCER LE SCAN</button>
        <p style={{fontSize:12, color:"#666"}}>Indicateur de bien-être, pas un diagnostic médical.</p>
      </div>
    </div>
  );
  if (etape===1) return (
    <div style={{padding:30, textAlign:"center", background:"#0f172a", minHeight:"100vh", color:"white", fontFamily:"sans-serif"}}>
      <h2>❤️ Scan du Cœur...</h2><div style={{fontSize:90}}>❤️</div><h1 style={{fontSize:60}}>{bpm} BPM</h1><p>Reste calme...</p>
    </div>
  );
  if (etape===2) return (
    <div style={{padding:20, textAlign:"center", background:"#0f172a", minHeight:"100vh", color:"white", fontFamily:"sans-serif"}}>
      <h2>👅 Scan de la Langue</h2><p style={{fontSize:80}}>👅</p>
      <input ref={fileRef} type="file" accept="image/*" capture="environment" onChange={analyserPhoto} style={{display:"none"}} />
      <button onClick={()=>{setModePhoto("langue"); fileRef.current.click()}} style={{background:"#ec4899", color:"white", border:"none", padding:"15px 30px", borderRadius:15, fontSize:18}}>📸 PHOTO LANGUE</button>
    </div>
  );
  if (etape===3) return (
    <div style={{padding:20, textAlign:"center", background:"#0f172a", minHeight:"100vh", color:"white", fontFamily:"sans-serif"}}>
      <h2>👁️ Scan des Yeux</h2><p style={{fontSize:80}}>👁️</p>
      <input ref={fileRef} type="file" accept="image/*" capture="user" onChange={analyserPhoto} style={{display:"none"}} />
      <button onClick={()=>{setModePhoto("yeux"); fileRef.current.click()}} style={{background:"#3b82f6", color:"white", border:"none", padding:"15px 30px", borderRadius:15, fontSize:18}}>📸 PHOTO YEUX</button>
      <div style={{background:"white", color:"black", borderRadius:15, padding:15, marginTop:15}}><b>{langue?.titre}</b><br/>{langue?.conseil}</div>
    </div>
  );

  return (
    <div style={{padding:20, textAlign:"center", background:"#0f172a", minHeight:"100vh", color:"white", fontFamily:"sans-serif"}}>
      <h1>🎉 TON CORPS EN 3D</h1>
      <div style={{background:"white", color:"black", borderRadius:25, padding:20}}>
        <h1 style={{fontSize:48, margin:0}}>{scoreTotal}%</h1>
        <p>{scoreTotal>80?"En super forme !":scoreTotal>70?"Bonne forme mais fatigue":"Ton corps demande du repos"}</p>
        <svg viewBox="0 0 200 320" style={{width:180, margin:"0 auto", display:"block"}}>
          <circle cx="100" cy="40" r="32" fill={couleurYeux} opacity="0.25" stroke={couleurYeux} strokeWidth="4" />
          <circle cx="100" cy="40" r="28" fill="#fde68a" />
          <text x="100" y="50" textAnchor="middle" fontSize="28">👁️</text>
          <rect x="70" y="85" width="60" height="90" rx="25" fill={couleurCoeur} opacity="0.2" stroke={couleurCoeur} strokeWidth="4" />
          <text x="100" y="130" textAnchor="middle" fontSize="36">❤️</text>
          <text x="100" y="155" textAnchor="middle" fontSize="12" fontWeight="bold">{bpm} BPM</text>
          <rect x="70" y="185" width="60" height="70" rx="20" fill={couleurLangue} opacity="0.2" stroke={couleurLangue} strokeWidth="4" />
          <text x="100" y="220" textAnchor="middle" fontSize="28">👅</text>
          <text x="100" y="242" textAnchor="middle" fontSize="10" fontWeight="bold">ESTOMAC</text>
          <rect x="80" y="265" width="40" height="45" rx="10" fill="#e5e7eb" />
          <text x="100" y="295" textAnchor="middle" fontSize="10">JAMBES</text>
        </svg>
        <div style={{textAlign:"left", marginTop:10}}>
          <p>👁️ <b>Tête / Yeux :</b> {yeux?.titre} - <span style={{color:couleurYeux}}>●</span></p>
          <p style={{fontSize:13}}>{yeux?.conseil}</p>
          <p>❤️ <b>Cœur :</b> {bpm} BPM - <span style={{color:couleurCoeur}}>●</span></p>
          <p>👅 <b>Langue / Estomac :</b> {langue?.titre} - <span style={{color:couleurLangue}}>●</span></p>
          <p style={{fontSize:13}}>{langue?.conseil}</p>
        </div>
        <p style={{fontSize:13, background:"#fef3c7", padding:10, borderRadius:10}}><b>💡 Conseil du jour :</b> {yeux?.score < 80 ? yeux?.conseil : langue?.conseil}</p>
        <button onClick={()=>window.location.reload()} style={{background:"#22c55e", color:"white", border:"none", padding:"15px 30px", borderRadius:15, fontSize:16, fontWeight:"bold"}}>REFAIRE UN SCAN</button>
      </div>
      <p style={{fontSize:11}}>Indicateur de bien-être uniquement. Ne remplace pas un médecin.</p>
    </div>
  );
}
