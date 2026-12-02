export default function Home() {
  return (
    <div style={{ padding: 20, fontFamily: "Arial", maxWidth: 800, margin: "auto", background: "#f8f9fa", minHeight: "100vh" }}>
      <h1 style={{ fontSize: 32, textAlign: "center" }}>🩺 MediSavoir</h1>
      <p style={{ textAlign: "center", color: "#555" }}>Apprends la medecine, simplement. Teste ton bien-etre.</p>
      <div style={{ display: "grid", gap: 12, marginTop: 20 }}>
        <a href="/bibliotheque" style={{ background: "white", padding: 18, borderRadius: 15, textDecoration: "none", color: "black", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
          <h3 style={{ margin: 0 }}>📚 Bibliotheque Medicale</h3>
          <p style={{ margin: "5px 0 0 0", color: "#666" }}>Fiches detaillees : Traditionnelle, Moderne et Encyclopedie</p>
        </a>
        <a href="/cours" style={{ background: "white", padding: 18, borderRadius: 15, textDecoration: "none", color: "black", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
          <h3 style={{ margin: 0 }}>🎓 Cours Complets</h3>
          <p style={{ margin: "5px 0 0 0", color: "#666" }}>Anatomie, Physiologie, Pathologie + Quiz</p>
        </a>
        <a href="/scanner" style={{ background: "#0d6efd", padding: 18, borderRadius: 15, textDecoration: "none", color: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}>
          <h3 style={{ margin: 0 }}>🖐️ Scanner Bien-etre - NOUVEAU</h3>
          <p style={{ margin: "5px 0 0 0", color: "#e0eaff" }}>Scan 5 sec + Bilan preventif personnalise</p>
        </a><a href="/recherche" style={{ display: "block", background: "#111", color: "white", padding: 18, borderRadius: 15, textAlign: "center", textDecoration: "none" }}>
<h3 style={{ margin: 0 }}>🌍 Recherche Universelle</h3>
<p style={{ margin: "5px 0 0 0", color: "#ddd" }}>Medecine + Sante Publique - Tapez n importe quel sujet</p>
</a>
      </div>
      <p style={{ textAlign: "center", marginTop: 30, color: "#888", fontSize: 12 }}>MediSavoir - Outil educatif, ne remplace pas un medecin</p>
    </div>
  );
}
