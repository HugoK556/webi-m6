import Link from "next/link";
import { peliculas } from "@/data/peliculas";

export default function BlogPage() {
  return (
    <main className="mx-auto max-w-6xl px-8 py-16">
      <p className="mb-3 text-sm font-semibold tracking-widest text-red-500">
        CATALOGO DE PELICULAS
      </p>

      <h1 className="mb-4 text-4xl font-bold">
        Peliculas
      </h1>

      <p className="mb-12 text-zinc-400">
        Peliculas.
      </p>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {peliculas.map((pelicula) => (
          <article
            key={pelicula.slug}
            className="overflow-hidden border border-zinc-800 bg-zinc-900"
          >
            <Link href={`/blog/${pelicula.slug}`}>
              <div className="flex aspect-[3/4] items-center justify-center bg-zinc-800 text-zinc-500">
                Poster de la pelicula
              </div>

              <div className="p-5">
                <h2 className="mb-2 text-xl font-bold">
                  {pelicula.titulo}
                </h2>

                <p className="mb-3 text-sm text-zinc-400">
                  {pelicula.anio} · {pelicula.director}
                </p>

                <p className="text-sm text-zinc-300">
                  {pelicula.sinopsis}
                </p>

                <p className="mt-5 text-sm font-semibold text-red-500">
                  Ver pelicula →
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}