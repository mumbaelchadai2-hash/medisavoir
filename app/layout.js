import "./globals.css";

export const metadata = {
  title: "MediSavoir",
  description: "Comprendre sa santé. Préserver sa vie.",
  manifest: "/manifest.json",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
