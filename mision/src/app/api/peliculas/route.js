// MISION 6 - BOSS FINAL: NEXT.JS / HUGO COBOS GUTIERREZ INSO3ºB

import { NextResponse } from "next/server";
import { peliculas } from "@/data/peliculas";

// GET: devolver todas las peliculas.
export async function GET() {
  return NextResponse.json(peliculas);
}