"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { FLORACOES } from "../content";

const MapaOrigem = dynamic(() => import("./MapaOrigem"), {
  ssr: false,
  loading: () => (
    <div className="favo flex h-[380px] w-full items-center justify-center rounded-[8px] border border-mel/25 bg-mata-escuro font-display text-[16px] italic text-mel-claro md:h-[520px]">
      <span className="animate-pulse">Carregando apiários…</span>
    </div>
  ),
});

/** Legenda clicável que filtra os apiários por floração. */
export default function MapaInterativo() {
  const [ativo, setAtivo] = useState<string | null>(null);

  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar apiários por floração">
        <button
          type="button"
          onClick={() => setAtivo(null)}
          aria-pressed={ativo === null}
          className={`tag ${
            ativo === null ? "border-mel bg-mel text-tinta" : "border-linho/20 text-linho/80 hover:border-mel/60 hover:text-linho"
          }`}
        >
          Todas
        </button>
        {FLORACOES.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setAtivo((a) => (a === f.id ? null : f.id))}
            aria-pressed={ativo === f.id}
            className={`tag ${
              ativo === f.id ? "border-areia bg-areia text-tinta" : "border-linho/20 text-linho/80 hover:border-mel/60 hover:text-linho"
            }`}
          >
            <span className="h-2.5 w-2.5 rotate-45 rounded-[1px]" style={{ background: f.mapa }} />
            {f.nome}
          </button>
        ))}
      </div>
      <MapaOrigem ativo={ativo} />
    </div>
  );
}
