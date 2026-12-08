import { NextResponse } from "next/server";

// Obtenemos el almacenamiento compartido del servidor.
const almacen = globalThis;

almacen.__comentarios ??= [];

const comentarios = almacen.__comentarios;

// GET: obtener los comentarios de una pelicula.
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");

  const resultado = comentarios.filter(
    (comentario) => comentario.slug === slug
  );

  return NextResponse.json(resultado);
}

// POST: añadir un comentario nuevo.
export async function POST(request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Los datos enviados no son validos." },
      { status: 400 }
    );
  }

  const slug = typeof body.slug === "string" ? body.slug.trim() : "";
  const nombre = typeof body.nombre === "string" ? body.nombre.trim() : "";
  const texto = typeof body.texto === "string" ? body.texto.trim() : "";

  if (!slug || !nombre || !texto) {
    return NextResponse.json(
      { error: "Todos los campos son obligatorios." },
      { status: 400 }
    );
  }

  const nuevoComentario = {
    id: Date.now(),
    slug,
    nombre,
    texto,
  };

  comentarios.push(nuevoComentario);

  return NextResponse.json(nuevoComentario, { status: 201 });
}