"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { IconeProduto } from "./Ilustracoes";
import { CATEGORIAS, CONTATO, FLORACOES, whatsappLink, type CategoriaProduto, type Produtor } from "../content";

/**
 * Catálogo de um produtor: o botão no card mostra quantos produtos e de que tipo;
 * ao abrir, uma folha lateral (gaveta de baixo, no celular) lista tudo o que ele
 * vende, com filtro por categoria, embalagens e pedido direto.
 * Usa <dialog> nativo: Esc fecha, o foco fica preso dentro e volta ao botão.
 */
export default function CatalogoProdutor({ produtor }: { produtor: Produtor }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [aberto, setAberto] = useState(false);
  const [filtro, setFiltro] = useState<CategoriaProduto | null>(null);

  const { produtos } = produtor;
  const categorias = [...new Set(produtos.map((p) => p.categoria))];
  const visiveis = filtro ? produtos.filter((p) => p.categoria === filtro) : produtos;

  function abrir() {
    setFiltro(null);
    dialogo.current?.showModal();
    setAberto(true);
  }

  function fechar() {
    dialogo.current?.close();
  }

  // trava a rolagem da página enquanto o catálogo está aberto
  useEffect(() => {
    const el = dialogo.current;
    if (!el) return;
    const aoFechar = () => setAberto(false);
    el.addEventListener("close", aoFechar);
    return () => el.removeEventListener("close", aoFechar);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = aberto ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [aberto]);

  // sem WhatsApp configurado, o link leva ao formulário: fecha o catálogo antes
  const semCanal = !CONTATO.whatsapp;
  const linkPedido = (msg: string) => ({
    href: whatsappLink(msg),
    target: semCanal ? undefined : "_blank",
    rel: semCanal ? undefined : "noopener noreferrer",
  });

  const plural = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`;

  return (
    <>
      <button
        type="button"
        onClick={abrir}
        aria-haspopup="dialog"
        className="group/cat mt-5 flex w-full items-center gap-4 rounded-[6px] border border-fio bg-areia px-4 py-3 text-left transition-colors duration-300 hover:border-ambar/60 hover:bg-linho"
      >
        <span className="flex -space-x-1.5" aria-hidden="true">
          {categorias.slice(0, 4).map((c) => (
            <span key={c} className="flex h-9 w-9 items-center justify-center rounded-full border border-fio bg-linho text-terra">
              <IconeProduto categoria={c} className="h-6 w-6" />
            </span>
          ))}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[14.5px] font-semibold text-tinta">Ver os {plural(produtos.length, "produto", "produtos")}</span>
          <span className="block truncate text-[13px] text-tinta-suave">
            {categorias.map((c) => CATEGORIAS[c]).join(" · ")}
          </span>
        </span>
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-ambar transition-transform duration-300 group-hover/cat:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <dialog
        ref={dialogo}
        className="catalogo"
        aria-labelledby={`cat-${slug(produtor.nome)}`}
        data-visivel={aberto}
        onClick={(e) => {
          if (e.target === e.currentTarget) fechar();
        }}
      >
        <div className="flex h-full max-h-[inherit] flex-col">
          {/* cabeçalho */}
          <header className="border-b border-fio px-5 pt-5 pb-4 md:px-8 md:pt-8">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="rotulo text-ambar">Catálogo do produtor</p>
                <h3 id={`cat-${slug(produtor.nome)}`} className="titulo-md mt-2 text-[28px] md:text-[34px]">
                  {produtor.nome}
                </h3>
                <p className="mt-1 text-[14px] text-tinta-suave">
                  {produtor.local} · {produtor.cidade}
                </p>
              </div>
              <button
                type="button"
                onClick={fechar}
                aria-label="Fechar catálogo"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border border-fio text-tinta transition-colors hover:border-tinta"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {categorias.length > 1 && (
              <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filtrar produtos por tipo">
                <Filtro ativo={filtro === null} onClick={() => setFiltro(null)}>
                  Tudo <span className="num opacity-60">{produtos.length}</span>
                </Filtro>
                {categorias.map((c) => (
                  <Filtro key={c} ativo={filtro === c} onClick={() => setFiltro((f) => (f === c ? null : c))}>
                    {CATEGORIAS[c]} <span className="num opacity-60">{produtos.filter((p) => p.categoria === c).length}</span>
                  </Filtro>
                ))}
              </div>
            )}
          </header>

          {/* lista */}
          <ul className="flex-1 overflow-y-auto overscroll-contain px-5 py-2 md:px-8" aria-live="polite">
            {visiveis.map((p, i) => {
              const f = p.floracao ? FLORACOES.find((x) => x.id === p.floracao) : undefined;
              return (
                <li
                  key={`${filtro}-${p.nome}`}
                  className="item-catalogo grid grid-cols-[56px_1fr] gap-4 border-b border-fio/70 py-5 last:border-b-0"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-[6px] border border-fio bg-areia text-terra">
                    <IconeProduto categoria={p.categoria} className="h-10 w-10" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h4 className="font-display text-[19px] leading-tight text-tinta">{p.nome}</h4>
                      <a
                        {...linkPedido(`Olá! Vi no site da Associação e tenho interesse em "${p.nome}" de ${produtor.nome}.`)}
                        onClick={semCanal ? fechar : undefined}
                        className="text-[13.5px] font-semibold text-mata underline decoration-fio decoration-1 underline-offset-4 transition-colors hover:decoration-mata"
                      >
                        Pedir este
                      </a>
                    </div>
                    {(f || p.sazonal) && (
                      <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[12.5px] text-tinta-suave">
                        {f && (
                          <span className="inline-flex items-center gap-1.5">
                            <span className="h-2 w-2 rotate-45 rounded-[1px]" style={{ background: f.cor }} />
                            Florada {f.nome.toLowerCase()}
                          </span>
                        )}
                        {p.sazonal && <span className="italic">Sazonal · conforme a safra</span>}
                      </div>
                    )}
                    {p.nota && <p className="mt-2 text-[14px] leading-relaxed text-tinta-suave">{p.nota}</p>}
                    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Embalagens">
                      {p.embalagens.map((e) => (
                        <li key={e} className="rounded-[4px] border border-fio bg-linho px-2 py-1 text-[12.5px] text-tinta">
                          {e}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* rodapé */}
          <footer className="border-t border-fio bg-areia px-5 py-4 md:px-8 md:py-5">
            <a
              {...linkPedido(`Olá! Vi o site da Associação e quero conhecer os produtos de ${produtor.nome}.`)}
              onClick={semCanal ? fechar : undefined}
              className="btn btn-mata w-full justify-center"
            >
              Falar com {produtor.nome}
            </a>
            <p className="mt-2.5 text-center text-[12.5px] text-tinta-suave">
              Preços e disponibilidade direto com quem produz.
            </p>
          </footer>
        </div>
      </dialog>
    </>
  );
}

function Filtro({ ativo, onClick, children }: { ativo: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={ativo}
      className={`tag ${ativo ? "border-mata bg-mata text-linho" : "border-fio bg-linho text-tinta hover:border-ambar/60"}`}
    >
      {children}
    </button>
  );
}

const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");
