"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

type Props = {
  label: string;
  name: string;
  opcoes: string[];
  placeholder?: string;
  valor: string;
  onChange: (v: string) => void;
  erro?: string;
};

/**
 * Select autoral: botão + listbox acessível (teclado, Esc, clique fora),
 * com chevron próprio, foco âmbar e menu no mesmo papel/fio do restante do site.
 */
export default function Selecao({ label, name, opcoes, placeholder = "Selecione", valor, onChange, erro }: Props) {
  const id = useId();
  const [aberto, setAberto] = useState(false);
  const [ativo, setAtivo] = useState(0);
  const raiz = useRef<HTMLDivElement>(null);
  const botao = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!aberto) return;
    const fora = (e: MouseEvent) => !raiz.current?.contains(e.target as Node) && setAberto(false);
    document.addEventListener("mousedown", fora);
    return () => document.removeEventListener("mousedown", fora);
  }, [aberto]);

  const abrir = () => {
    setAtivo(Math.max(0, opcoes.indexOf(valor)));
    setAberto(true);
  };

  const escolher = (i: number) => {
    onChange(opcoes[i]);
    setAberto(false);
    botao.current?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    if (!aberto) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        abrir();
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setAtivo((a) => Math.min(opcoes.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setAtivo((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      escolher(ativo);
    } else if (e.key === "Escape" || e.key === "Tab") {
      setAberto(false);
    }
  };

  return (
    <div ref={raiz} className="relative">
      <span id={`${id}-label`} className="mb-2 block text-[13px] font-medium text-tinta-suave">
        {label}
      </span>
      <input type="hidden" name={name} value={valor} />
      <button
        ref={botao}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={aberto}
        aria-labelledby={`${id}-label ${id}-valor`}
        aria-controls={`${id}-lista`}
        data-erro={erro ? true : undefined}
        aria-describedby={erro ? `${id}-erro` : undefined}
        data-campo={name}
        onClick={() => (aberto ? setAberto(false) : abrir())}
        onKeyDown={onKey}
        className="campo flex items-center justify-between text-left"
      >
        <span id={`${id}-valor`} className={valor ? "" : "text-[#7d6a50]"}>
          {valor || placeholder}
        </span>
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-ambar transition-transform duration-300 ${aberto ? "rotate-180" : ""}`}
        >
          <path d="M3.5 6 8 10.5 12.5 6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <ul
        id={`${id}-lista`}
        role="listbox"
        aria-labelledby={`${id}-label`}
        aria-activedescendant={aberto ? `${id}-op-${ativo}` : undefined}
        className={`absolute inset-x-0 top-full z-30 mt-1.5 origin-top overflow-hidden rounded-[6px] border border-fio bg-linho py-1.5 transition-all duration-200 ${
          aberto ? "visible scale-y-100 opacity-100" : "invisible scale-y-95 opacity-0"
        }`}
      >
        {opcoes.map((o, i) => {
          const selecionado = o === valor;
          return (
            <li
              key={o}
              id={`${id}-op-${i}`}
              role="option"
              aria-selected={selecionado}
              onMouseEnter={() => setAtivo(i)}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => escolher(i)}
              className={`flex cursor-pointer items-center justify-between gap-3 border-l-2 px-4 py-2.5 text-[15px] transition-colors ${
                i === ativo ? "border-mel bg-areia" : "border-transparent"
              } ${selecionado ? "text-tinta" : "text-tinta-suave"}`}
            >
              {o}
              {selecionado && (
                <svg viewBox="0 0 16 16" className="h-4 w-4 text-ambar" aria-hidden="true">
                  <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </li>
          );
        })}
      </ul>
      {erro && (
        <span id={`${id}-erro`} className="erro-campo">
          {erro}
        </span>
      )}
    </div>
  );
}
