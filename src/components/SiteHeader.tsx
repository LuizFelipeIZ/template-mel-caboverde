"use client";

import { useEffect, useState } from "react";
import { NAV } from "../content";
import Logo from "./Logo";

export default function SiteHeader() {
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);
  const [ativo, setAtivo] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setRolou(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Destaca no menu a seção que está na tela
    const secoes = NAV.map((n) => document.querySelector(n.href)).filter(Boolean) as Element[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setAtivo(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    secoes.forEach((s) => io.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [aberto]);

  const claro = rolou || aberto;

  return (
    <header
      className="fixed inset-x-0 top-0 z-50"
    >
      {/* Fundo com blur numa camada própria: backdrop-filter no <header> faria o menu
          mobile (position: fixed) se prender ao header em vez da viewport. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 bg-papel/85 shadow-[0_1px_0_rgba(107,62,30,0.12)] backdrop-blur-xl transition-opacity duration-500 ${
          claro ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:h-[84px] md:px-10">
        <a href="#topo" className="group flex items-center gap-3" aria-label="Início">
          <Logo className="h-9 w-9 transition-transform duration-500 group-hover:rotate-[30deg]" />
          <span className={`leading-none transition-colors ${claro ? "text-tinta" : "text-linho"}`}>
            <span className="font-display block text-[17px] font-semibold md:text-[19px]">Apicultores</span>
            <span className={`font-display block text-[13px] italic ${claro ? "text-ambar" : "text-mel-claro"}`}>
              Cabo Verde · MG
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`relative px-4 py-2 text-[14.5px] transition-colors ${
                claro ? "text-tinta-suave hover:text-tinta" : "text-linho/80 hover:text-linho"
              } ${ativo === n.href ? (claro ? "!text-tinta" : "!text-linho") : ""}`}
            >
              {n.destaque && (
                <span className="relative mr-2 inline-flex h-2 w-2 align-middle">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mel opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-mel" />
                </span>
              )}
              {n.label}
              <span
                className={`absolute inset-x-4 -bottom-0.5 h-[2px] origin-left rounded-full bg-mel transition-transform duration-500 ${
                  ativo === n.href ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contato"
            className={`btn hidden !py-2.5 text-[14px] sm:inline-flex ${
              claro
                ? "btn-mata"
                : "border-linho/40 text-linho hover:bg-linho hover:text-tinta"
            }`}
          >
            Fale conosco
          </a>
          <button
            type="button"
            onClick={() => setAberto((v) => !v)}
            aria-expanded={aberto}
            aria-controls="menu-mobile"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            className={`relative flex h-11 w-11 items-center justify-center rounded-full lg:hidden ${
              claro ? "text-tinta" : "text-linho"
            }`}
          >
            <span className={`absolute h-[2px] w-5 rounded bg-current transition-transform duration-300 ${aberto ? "rotate-45" : "-translate-y-[5px]"}`} />
            <span className={`absolute h-[2px] w-5 rounded bg-current transition-transform duration-300 ${aberto ? "-rotate-45" : "translate-y-[5px]"}`} />
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        className={`fixed inset-x-0 top-[72px] bottom-0 bg-papel transition-all duration-500 lg:hidden ${
          aberto ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav className="favo flex h-full flex-col px-6 pt-6 pb-10" aria-label="Menu mobile">
          {NAV.map((n, i) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setAberto(false)}
              className={`font-display flex items-baseline justify-between border-b border-fio py-5 text-[34px] tracking-[-0.03em] text-tinta transition-all duration-500 ${
                aberto ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{ transitionDelay: aberto ? `${120 + i * 60}ms` : "0ms" }}
            >
              <span>
                {n.label}
                {n.destaque && <em className="ml-3 align-middle text-[15px] text-ambar">novo</em>}
              </span>
              <span className="num text-[13px] italic text-tinta-suave">0{i + 1}</span>
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setAberto(false)}
            className="btn btn-mata mt-auto justify-center !py-4 text-[16px]"
          >
            Fale conosco
          </a>
        </nav>
      </div>
    </header>
  );
}
