"use client";

import { useEffect, useState } from "react";

export default function Comentarios({ slug }) {
  const [comentarios, setComentarios] = useState([]);
  const [nombre, setNombre] = useState("");
  const [texto, setTexto] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  // Obtenemos los comentarios de la pelicula.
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
        setMensaje("No se pudieron cargar los comentarios.");
      }
    }

    cargarComentarios();
  }, [slug]);

  // Enviamos un comentario a nuestra API.
  async function enviarComentario(event) {
    event.preventDefault();
    setMensaje("");
    setEnviando(true);

    try {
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

      setComentarios((actuales) => [...actuales, datos]);
      setNombre("");
      setTexto("");
      setMensaje("Comentario publicado correctamente.");
    } catch (error) {
      setMensaje(error.message || "No se pudo publicar el comentario.");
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
            Todavia no hay comentarios. Se el primero en comentar.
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