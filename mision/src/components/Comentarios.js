// MISION 6 - BOSS FINAL: NEXT.JS / HUGO COBOS GUTIERREZ INSO3ºB

"use client"; // Se ejecuta en el clinete

import { useEffect, useState } from "react";

// Componente de comentarios (recibimos el slug de cual pelicula)
export default function Comentarios({ slug }) {
  const [comentarios, setComentarios] = useState([]);
  const [nombre, setNombre] = useState("");
  const [texto, setTexto] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  // Obtenemos los comentarios de la pelicula cuando el componente cambia
  useEffect(() => {
    async function cargarComentarios() {
      try {
        const res = await fetch(`/api/comentarios?slug=${slug}`);

        if (!res.ok) {
          throw new Error("Error al cargar los comentarios.");
        }

        const datos = await res.json();
        setComentarios(datos);
      } catch {
        setMensaje("No se han podido cargar los comentarios.");
      }
    }

    cargarComentarios();
  }, [slug]); // Ejecutamos cuando cambia el slug

  // Se ejecuta al enviar un comentario
  async function enviarComentario(event) {
    event.preventDefault(); // Que no recargue la pagina
    setMensaje("");
    setEnviando(true);

    try { // Lo enviamos a nuestra api
      const res = await fetch("/api/comentarios", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ slug, nombre, texto }),
      });

      const datos = await res.json();

      if (!res.ok) {
        throw new Error(datos.error);
      }

      setComentarios((actuales) => [...actuales, datos]); // Lo añadimos sin borrar el resto
      setNombre("");
      setTexto("");
      setMensaje("Comentario publicado.");
    } catch (error) {
      setMensaje(error.message || "No se ha podido publicar el comentario.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className="mt-20 border-t border-zinc-800 pt-12">
      <h2 className="mb-8 text-3xl font-bold">
        Comentarios
      </h2>

      <form onSubmit={enviarComentario} className="mb-12 space-y-5">
        <div>
          <label className="mb-2 block text-sm text-zinc-400">
            Tu nombre
          </label>

          <input
            type="text"
            value={nombre}
            onChange={(event) => setNombre(event.target.value)}
            required
            className="w-full border border-zinc-700 bg-zinc-900 p-3 outline-none focus:border-red-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-zinc-400">
            Tu comentario
          </label>

          <textarea
            value={texto}
            onChange={(event) => setTexto(event.target.value)}
            required
            rows={4}
            className="w-full border border-zinc-700 bg-zinc-900 p-3 outline-none focus:border-red-500"
          />
        </div>

        <button
          type="submit"
          disabled={enviando}
          className="bg-red-600 px-6 py-3 font-semibold hover:bg-red-700 disabled:opacity-50"
        >
          {enviando ? "Enviando..." : "Publicar comentario"}
        </button>

        {mensaje && (
          <p className="text-sm text-zinc-400">{mensaje}</p>
        )}
      </form>

      <div className="space-y-5">
        {comentarios.length === 0 ? (
          <p className="text-zinc-500">
            Todavia no hay comentarios.
          </p>
        ) : (
          comentarios.map((comentario) => (
            <article
              key={comentario.id}
              className="border-b border-zinc-800 pb-5"
            >
              <h3 className="mb-2 font-semibold">{comentario.nombre}</h3>
              <p className="text-zinc-400">{comentario.texto}</p>
            </article>
          ))
        )}
      </div>
    </section>
  );
}