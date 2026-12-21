import "./globals.css";

export const metadata = {
  title: "MediSavoir",
  description: "Comprendre sa santé. Préserver sa vie.",
  manifest: "/manifest.json",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <div style={{ background: "#7c3aed", padding: "10px 12px", display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap", position: "sticky", top: 0, zIndex: 50 }}>
          <span style={{ color: "white", fontWeight: "bold", fontSize: "14px" }}>✨ Nouveaux Cours :</span>
          <a href="/rhumatologie" style={{ background: "white", color: "#7c3aed", padding: "4px 10px", borderRadius: "20px", fontSize: "13px", fontWeight: "bold", textDecoration: "none" }}>Rhumatologie</a>
          <a href="/infectiologie" style={{ background: "white", color: "#7c3aed", padding: "4px 10px", borderRadius: "20px", fontSize: "13px", fontWeight: "bold", textDecoration: "none" }}>Infectiologie</a>
          <a href="/oncologie" style={{ background: "white", color: "#7c3aed", padding: "4px 10px", borderRadius: "20px", fontSize: "13px", fontWeight: "bold", textDecoration: "none" }}>Oncologie</a>
        </div>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js');
                });
              }
            `,
          }}
        />
        {children}
      </body>
    </html>
  );
}
