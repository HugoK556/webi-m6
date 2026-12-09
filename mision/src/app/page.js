// MISION 6 - BOSS FINAL: NEXT.JS / HUGO COBOS GUTIERREZ INSO3ºB

import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      <nav className="flex items-center justify-between border-b border-zinc-800 px-8 py-6">
        <h1 className="text-xl font-bold tracking-widest">
          PELICULAS
        </h1>

        <Link
          href="/blog"
          className="text-sm text-zinc-300 hover:text-white"
        >
          Peliculas
        </Link>
      </nav>

      <section className="mx-auto flex max-w-5xl flex-col items-center px-6 py-32 text-center">
        <p className="mb-6 text-sm font-semibold tracking-[0.3em] text-red-500">
          MISION 6 - BOSS FINAL: NEXT.JS / HUGO COBOS GUTIERREZ INSO3ºB
        </p>

        <h2 className="mb-6 text-5xl font-bold md:text-7xl">
          Peliculas
        </h2>

        <Link
          href="/blog"
          className="bg-red-600 px-8 py-3 font-semibold transition hover:bg-red-700"
        >
          Ver peliculas
        </Link>
      </section>
    </main>
  );
}