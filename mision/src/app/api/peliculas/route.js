import { NextResponse } from "next/server";
import { peliculas } from "@/data/peliculas";

// GET: devolver todas las peliculas.
export async function GET() {
  return NextResponse.json(peliculas);
}