// MISION 6 - BOSS FINAL: NEXT.JS / HUGO COBOS GUTIERREZ INSO3ºB

import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="mb-4 text-sm font-semibold tracking-widest text-red-500">
        ERROR 404
      </p>

      <h1 className="mb-4 text-4xl font-bold">
        Pelicula no encontrada
      </h1>

      <Link
        href="/blog"
        className="bg-red-600 px-6 py-3 font-semibold hover:bg-red-700"
      >
        Volver al catalogo
      </Link>
    </main>
  );
}