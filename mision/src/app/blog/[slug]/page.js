// MISION 6 - BOSS FINAL: NEXT.JS / HUGO COBOS GUTIERREZ INSO3ºB

import Link from "next/link";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import Comentarios from "@/components/Comentarios";

async function obtenerPeliculas() {
  const cabeceras = await headers();
  const host = cabeceras.get("host");
  const protocolo = cabeceras.get("x-forwarded-proto") || "http";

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

export default async function PeliculaPage({ params }) {
  const { slug } = await params;

  const peliculas = await obtenerPeliculas();

  const pelicula = peliculas.find((p) => p.slug === slug); // Pelicula cuyo slug coincide con el de la URL.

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
        <img
            src={pelicula.imagen}
            alt={`Cartel de ${pelicula.titulo}`}
            className="aspect-[3/4] w-full object-cover"
            />

        <div className="flex flex-col justify-center">
          <p className="mb-4 text-sm font-semibold tracking-widest text-red-500">
            DETALLES DE LA PELICULA
          </p>

          <h1 className="mb-4 text-4xl font-bold">
            {pelicula.titulo}
          </h1>

          <p className="mb-8 text-zinc-400">
            {pelicula.anio} · {pelicula.genero}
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