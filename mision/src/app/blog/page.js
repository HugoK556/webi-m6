// MISION 6 - BOSS FINAL: NEXT.JS / HUGO COBOS GUTIERREZ INSO3ºB

import Link from "next/link"; // Navegar entre paginas sin recargar
import { headers } from "next/headers"; // Informacion de la peticion

// Obtener las peliculas desde nuestra API.
async function obtenerPeliculas() {
  const cabeceras = await headers(); // Cabeceras de la peticion actual
  const host = cabeceras.get("host"); // Dominio y puerto del server
  const protocolo = cabeceras.get("x-forwarded-proto") || "http"; // Obtenemos el protocolo, si no hay, usamos http

  const url = `${protocolo}://${host}/api/peliculas`;

  console.log("URL:", url);

  const respuesta = await fetch(url, { cache: "no-store" });

  console.log("Estado:", respuesta.status);
  console.log("Tipo:", respuesta.headers.get("content-type"));

  if (!respuesta.ok) {
    throw new Error("No se han podido cargar las peliculas.");
  }

  return respuesta.json();
}

export default async function BlogPage() {
  const peliculas = await obtenerPeliculas();

  return (
    <main className="mx-auto max-w-6xl px-8 py-16">
      <p className="mb-3 text-sm font-semibold tracking-widest text-red-500">
        CATALOGO DE PELICULAS
      </p>

      <h1 className="mb-4 text-4xl font-bold">
        Peliculas
      </h1>

      <br/>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {peliculas.map((pelicula) => (
          <article
            key={pelicula.slug}
            className="overflow-hidden border border-zinc-800 bg-zinc-900"
          >
            <Link href={`/blog/${pelicula.slug}`}>
              <img
                src={pelicula.imagen}
                alt={`Cartel de ${pelicula.titulo}`}
                className="aspect-[3/4] w-full object-cover"
                />

              <div className="p-5">
                <h2 className="mb-2 text-xl font-bold">
                  {pelicula.titulo}
                </h2>

                <p className="mb-3 text-sm text-zinc-400">
                  {pelicula.anio} · {pelicula.genero}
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