// MISION 6 - BOSS FINAL: NEXT.JS / HUGO COBOS GUTIERREZ INSO3ºB

import Link from "next/link";

export default function BlogLayout({ children }) {
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between border-b border-zinc-800 px-8 py-6">
        <Link href="/" className="text-xl font-bold tracking-widest">
          PELICULAS
        </Link>

        <Link href="/" className="text-sm text-zinc-400 hover:text-white">
          Inicio
        </Link>
      </header>

      {children}
    </div>
  );
}