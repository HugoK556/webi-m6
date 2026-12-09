// MISION 6 - BOSS FINAL: NEXT.JS / HUGO COBOS GUTIERREZ INSO3ºB

import { NextResponse } from "next/server"; // NextResponse para crear respuestas HTTP desde nuestra API.

const almacen = globalThis; // Objeto global del servidor para compartir los datos.

almacen.__comentarios ??= []; // ??= solo asigna el array si el valor es null o undefined.

// Guardamos una referencia al array de comentarios.
const comentarios = almacen.__comentarios; // Referencia al array de comentarios

// GET
export async function GET(request) { 
  const { searchParams } = new URL(request.url); // Obtenemos los parametros de busqueda de la URL.
  const slug = searchParams.get("slug"); // Slug de la pelicula.

  const resultado = comentarios.filter(
    (comentario) => comentario.slug === slug // Comprobamos que el slug de cada comentario coincida con el solicitado.
  );

  return NextResponse.json(resultado); // Devolvemos en formato JSON con estado HTTP 200.
}

// POST
export async function POST(request) { 
  let body; 

  try { 
    body = await request.json(); // Cuerpo de la peticion de JSON a un objeto JavaScript.
  } catch {
    return NextResponse.json( // Creamos una respuesta JSON para comunicar el error.
      { error: "Error con el comentario." },
      { status: 400 } // Peticion incorrecta.
    );
  }

  const slug = typeof body.slug === "string" ? body.slug.trim() : ""; 
  const nombre = typeof body.nombre === "string" ? body.nombre.trim() : ""; 
  const texto = typeof body.texto === "string" ? body.texto.trim() : ""; 

  // Los tres tienen que tener contenido.
  if (!slug || !nombre || !texto) { 
    return NextResponse.json( 
      { error: "Todos los campos tienen que tener contenido." }, 
      { status: 400 } 
    );
  }

  // Objeto con los datos del nuevo comentario.
  const nuevoComentario = { 
    id: Date.now(), 
    slug, 
    nombre, 
    texto,
  };

  comentarios.push(nuevoComentario); 

  return NextResponse.json(nuevoComentario, { status: 201 }); // Devolvemos el comentario creado y el codigo HTTP 201, que indica que se ha creado correctamente.
}