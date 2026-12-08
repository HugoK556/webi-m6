import "./globals.css";

export const metadata = {
  title: "PELICULAS",
  description: "Hugo Cobos Gutierrez INSO3ºB",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
    >
      <body className="min-h-screen bg-zinc-950 text-white">{children}</body>
    </html>
  );
}
