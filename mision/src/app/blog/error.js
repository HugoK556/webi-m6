// MISION 6 - BOSS FINAL: NEXT.JS / HUGO COBOS GUTIERREZ INSO3ºB

"use client";

export default function Error({ error, reset }) {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center">
      <h1 className="mb-4 text-3xl font-bold">
        Algo ha salido mal
      </h1>

      <button
        onClick={() => reset()}
        className="bg-red-600 px-6 py-3 font-semibold hover:bg-red-700"
      >
        Reintentar
      </button>
    </main>
  );
}