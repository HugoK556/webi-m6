import Link from "next/link";
import { notFound } from "next/navigation";
import { peliculas } from "@/data/peliculas";
import Comentarios from "@/components/Comentarios";

export default async function PeliculaPage({ params }) {
  const { slug } = await params;

  const pelicula = peliculas.find((p) => p.slug === slug);

  if (!pelicula) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl px-8 py-16">
      <Link
        href="/blog"
        className="mb-10 inline-block text-sm text-zinc-400 hover:text-white"
      >
        ← Volver a peliculas
      </Link>

      <div className="grid gap-12 md:grid-cols-2">
        <div className="flex aspect-[3/4] items-center justify-center bg-zinc-800 text-zinc-500">
          Poster de la pelicula
        </div>

        <div className="flex flex-col justify-center">
          <p className="mb-4 text-sm font-semibold tracking-widest text-red-500">
            DETALLES DE LA PELICULA
          </p>

          <h1 className="mb-4 text-4xl font-bold">
            {pelicula.titulo}
          </h1>

          <p className="mb-8 text-zinc-400">
            {pelicula.anio} · {pelicula.director}
          </p>

          <h2 className="mb-3 text-xl font-semibold">
            Sinopsis
          </h2>

          <p className="leading-7 text-zinc-300">
            {pelicula.sinopsis}
          </p>
        </div>
      </div>
      <Comentarios slug={slug} />
    </main>
  );
}