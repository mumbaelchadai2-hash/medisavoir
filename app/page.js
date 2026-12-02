export default function Home() {
  return (
    <div style={{ padding: 20, fontFamily: "Arial", maxWidth: 800, margin: "auto", background: "#f8f9fa", minHeight: "100vh" }}>
      <h1 style={{ fontSize: 32, textAlign: "center" }}>🩺 MediSavoir</h1>
      <p style={{ textAlign: "center", color: "#555" }}>Apprends la médecine, simplement</p>

      <div style={{ display: "grid", gap: 12, marginTop: 20 }}>
        <a href="/bibliotheque" style={{ background: "white", padding: 18, borderRadius: 15, textDecoration: "none", color: "black", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
          <h3 style={{ margin: 0 }}>📚 Bibliothèque Médicale</h3>
          <p style={{ margin: "5px 0 0 0", color: "#666" }}>Traditionnelle, Moderne et Encyclopédie</p>
        </a>

        <a href="/cours" style={{ background: "white", padding: 18, borderRadius: 15, textDecoration: "none", color: "black", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
          <h3 style={{ margin: 0 }}>🎓 Cours</h3>
          <p style={{ margin: "5px 0 0 0", color: "#666" }}>Anatomie, Physiologie, Pathologie</p>
        </a>

        <a href="/anatomie" style={{ background: "white", padding: 18, borderRadius: 15, textDecoration: "none", color: "black", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
          <h3 style={{ margin: 0 }}>🦴 Anatomie</h3>
          <p style={{ margin: "5px 0 0 0", color: "#666" }}>Le corps humain en images</p>
        </a>
      </div>

      <p style={{ textAlign: "center", marginTop: 30, color: "#888", fontSize: 12 }}>MediSavoir - Pour les étudiants</p>
    </div>
  );
}
