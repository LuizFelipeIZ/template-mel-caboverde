"use client";

import { useState } from "react";
import { VIDEO } from "../content";

/**
 * Player "leve": mostra uma thumbnail customizada e só carrega o iframe do
 * YouTube no clique (página mais rápida e sem cookies de terceiros antes do play).
 */
export default function VideoInstitucional() {
  const [tocando, setTocando] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const disponivel = Boolean(VIDEO.youtubeId);

  const compartilhar = async () => {
    const url = `${window.location.origin}${window.location.pathname}#video`;
    const dados = { title: "Associação dos Apicultores de Cabo Verde", text: VIDEO.titulo, url };
    try {
      if (navigator.share) {
        await navigator.share(dados);
      } else {
        await navigator.clipboard.writeText(url);
        setCopiado(true);
        setTimeout(() => setCopiado(false), 2200);
      }
    } catch {
      /* usuário cancelou */
    }
  };

  return (
    <div>
      <div className="group relative aspect-video w-full overflow-hidden rounded-[8px] border border-mel/30 bg-mata-escuro">
        {tocando && disponivel ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${VIDEO.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
            title={VIDEO.titulo}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => disponivel && setTocando(true)}
            disabled={!disponivel}
            aria-label={disponivel ? `Assistir: ${VIDEO.titulo}` : "Vídeo institucional em breve"}
            className="absolute inset-0 h-full w-full text-left disabled:cursor-default"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={VIDEO.thumbnail}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-[var(--ease-mel)] group-hover:scale-[1.04]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-mata-escuro via-mata-escuro/35 to-mata-escuro/10" />
            <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(18,34,26,.55))]" />

            {/* Moldura de "visor" */}
            {["top-4 left-4 border-t border-l", "top-4 right-4 border-t border-r", "bottom-4 left-4 border-b border-l", "bottom-4 right-4 border-b border-r"].map((c) => (
              <span key={c} className={`absolute h-6 w-6 border-mel-claro/70 md:h-9 md:w-9 ${c}`} />
            ))}

            <span className="absolute top-5 left-6 font-display text-[14px] italic text-mel-claro md:top-7 md:left-9 md:text-[16px]">
              Filme institucional · Cabo Verde, MG
            </span>
            {VIDEO.duracao && (
              <span className="absolute top-5 right-6 num text-[13px] text-linho/80 md:top-7 md:right-9">{VIDEO.duracao}</span>
            )}

            {/* Botão play */}
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="pulso relative flex h-16 w-16 items-center justify-center rounded-full bg-mel text-mel transition-transform duration-500 group-hover:scale-110 md:h-28 md:w-28">
                <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-tinta md:h-10 md:w-10" aria-hidden="true">
                  <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5Z" />
                </svg>
              </span>
            </span>

            <span className="absolute inset-x-6 bottom-5 flex items-end justify-end gap-4 sm:justify-between md:inset-x-9 md:bottom-8">
              <span className="font-display hidden text-[22px] sm:block leading-tight text-linho md:text-[40px]">{VIDEO.titulo}</span>
              {!disponivel && (
                <span className="shrink-0 rounded-[4px] border border-mel-claro/40 bg-mata-escuro/70 px-3 py-1 font-display text-[14px] italic text-mel-claro">
                  Em breve
                </span>
              )}
            </span>
          </button>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={compartilhar}
          className="btn btn-linha-claro"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v14" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {copiado ? "Link copiado!" : "Compartilhar vídeo"}
        </button>
        <a
          href="#contato"
          className="btn btn-mel"
        >
          Quero conhecer a associação
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}
