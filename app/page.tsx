/* eslint-disable @next/next/no-img-element */
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import SiteHeader from "../src/components/SiteHeader";
import Reveal from "../src/components/Reveal";
import VideoInstitucional from "../src/components/VideoInstitucional";
import MapaInterativo from "../src/components/MapaInterativo";
import FormContato from "../src/components/FormContato";
import CatalogoProdutor from "../src/components/CatalogoProdutor";
import Logo from "../src/components/Logo";
import { Abelha, Colmeia, FLORADA_ILUSTRACAO, Paisagem } from "../src/components/Ilustracoes";
import { CONTATO, FLORACOES, NAV, PRODUTORES, whatsappLink } from "../src/content";

const IMG = {
  hero: "https://images.unsplash.com/photo-1498936178812-4b2e558d2937?q=70&w=1800&auto=format&fit=crop",
};

/* ───────────── Pequenos blocos reutilizáveis ───────────── */

/** Rótulo de seção: favinho desenhado + nome da seção. */
function Rotulo({ children, claro = false }: { children: ReactNode; claro?: boolean }) {
  return (
    <p className={`rotulo flex items-center gap-2.5 ${claro ? "text-mel-claro" : "text-ambar"}`}>
      <Favo className="h-3.5 w-3.5" />
      <span>{children}</span>
    </p>
  );
}

/** Pequeno ornamento de favo, usado como separador. */
function Favo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 22" className={`h-3 w-3 ${className}`} aria-hidden="true">
      <polygon points="10,1 19,6 19,16 10,21 1,16 1,6" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

const icones = {
  familia: (
    <path d="M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 20c0-3 2.7-5.5 6-5.5s6 2.5 6 5.5M12.5 15.5c1-.7 2.2-1 3.5-1 3.3 0 6 2.5 6 5.5" />
  ),
  folha: <path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15M5 19l7-7" />,
  mapa: <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Zm0 0v14m6-12v14" />,
};

function Icone({ nome }: { nome: keyof typeof icones }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icones[nome]}
    </svg>
  );
}

/* ───────────── Página ───────────── */

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="topo">
        {/* ═════════ HERO ═════════ */}
        <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-mata-escuro text-linho">
          <img src={IMG.hero} alt="" className="absolute inset-0 h-full w-full scale-105 object-cover opacity-45" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-b from-mata-escuro/80 via-mata-escuro/30 to-mata-escuro" />
          <div className="absolute inset-0 bg-gradient-to-r from-mata-escuro/90 via-mata-escuro/40 to-transparent" />

          {/* Abelha em voo — um único detalhe lúdico */}
          <svg viewBox="0 0 480 260" className="pointer-events-none absolute top-[18%] right-[4%] hidden w-[38vw] max-w-[560px] lg:block" aria-hidden="true">
            <path d="M10,120 C80,10 180,200 260,90 S420,20 470,130 S300,240 160,190 S-20,200 10,120" fill="none" stroke="#F3CD7F" strokeOpacity=".22" strokeDasharray="2 7" />
            <g className="voo">
              <ellipse cx="0" cy="-5" rx="6" ry="4" fill="#FAF8F5" opacity=".85" />
              <ellipse cx="-4" cy="-4" rx="5" ry="3.5" fill="#FAF8F5" opacity=".6" />
              <ellipse cx="0" cy="0" rx="8" ry="5" fill="#E3A12F" />
              <path d="M-3-4.5v9M2-4.8v9.6" stroke="#22170D" strokeWidth="2" />
            </g>
          </svg>

          {/* Paisagem do Sul de Minas em traço: serra, cafezal e apiário */}
          <Reveal delay={300} className="pointer-events-none absolute inset-x-0 bottom-0 text-mel-claro/35">
            <Paisagem className="h-auto w-full" />
          </Reveal>

          <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pt-32 pb-[23vw] md:px-10 lg:pb-[17vw]">
            <p className="font-sans mb-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-[16px] italic text-mel-claro">
              <span className="num not-italic text-[13px] tracking-[0.08em]">21°28′S — 46°23′W</span>
              <Favo className="text-mel-claro/70" />
              <span>Cabo Verde, Sul de Minas</span>
            </p>

            <h1 className="titulo-xl max-w-5xl">
              <span className="linha-mask"><span style={{ "--d": "100ms" } as CSSProperties}>Mel com</span></span>
              <span className="linha-mask">
                <span style={{ "--d": "250ms" } as CSSProperties}>
                  <em className="text-mel">endereço</em>.
                </span>
              </span>
            </h1>

            <div className="mt-10 grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-end">
              <Reveal delay={500}>
                <p className="max-w-lg text-[17px] leading-[1.65] text-linho/80 md:text-[18.5px]">
                  Cada pote tem uma família por trás, um apiário no mapa e uma florada que dá cor e sabor. Somos os
                  apicultores de Cabo Verde, cuidando das abelhas e do pasto apícola do Sul de Minas.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#video" className="btn btn-mel group !pl-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-tinta text-mel transition-transform duration-500 group-hover:scale-105">
                      <svg viewBox="0 0 24 24" className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true">
                        <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5Z" />
                      </svg>
                    </span>
                    Assistir ao filme
                  </a>
                  <a href="#produtores" className="btn btn-linha-claro">
                    Conhecer os produtores
                  </a>
                </div>
              </Reveal>

              <Reveal delay={700}>
                <dl className="grid grid-cols-3 border-t border-linho/20">
                  {[
                    ["4", "florações catalogadas"],
                    ["100%", "dos apiários georreferenciados"],
                    ["MG", "produção familiar do Sul de Minas"],
                  ].map(([n, l]) => (
                    <div key={l} className="border-r border-linho/15 pt-5 pr-3 last:border-0 [&:not(:first-child)]:pl-4">
                      <dt className="font-display text-[38px] leading-none font-light tracking-[-0.03em] text-mel-claro md:text-[50px]">{n}</dt>
                      <dd className="mt-2 text-[12.5px] leading-snug text-linho/65 md:text-[13px]">{l}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ═════════ FAIXA DE FLORAÇÕES ═════════ */}
        <div className="marquee-wrap relative overflow-hidden border-y border-[#c4861d] bg-mel py-4 text-tinta" aria-hidden="true">
          <div className="marquee flex w-max gap-10 whitespace-nowrap">
            {Array.from({ length: 2 }).flatMap((_, k) =>
              ["Silvestre", "Eucalipto", "Laranjeira", "Cipó-uva", "Produção familiar", "Origem mapeada", "Sul de Minas"].map((t) => (
                <span key={`${k}-${t}`} className="font-display flex items-center gap-10 text-[24px] md:text-[30px]">
                  {t}
                  <Favo className="text-tinta/60" />
                </span>
              )),
            )}
          </div>
        </div>

        {/* ═════════ A ASSOCIAÇÃO ═════════ */}
        <section id="associacao" className="grao relative overflow-hidden py-24 md:py-36">
          <div className="relative mx-auto grid max-w-7xl gap-16 px-5 md:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-24">
            <div>
              <Reveal><Rotulo>A associação</Rotulo></Reveal>
              <Reveal delay={100}>
                <h2 className="titulo-lg mt-6">
                  Antes do mel, existe <em className="text-ambar">gente</em>, mata e paciência.
                </h2>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-8 max-w-xl text-[17px] leading-[1.7] text-tinta-suave">
                  <span className="font-display float-left mt-1 mr-2 text-[64px] leading-[0.8] font-semibold text-ambar">A</span>
                  Associação dos Apicultores de Cabo Verde reúne famílias que fazem da apicultura um modo de vida.
                  Juntos, fortalecemos quem produz, valorizamos o mel da nossa terra e protegemos o pasto apícola —
                  as matas, pomares e floradas de onde as abelhas tiram o néctar.
                </p>
              </Reveal>

              <div className="mt-14 grid overflow-hidden rounded-[8px] border border-fio bg-linho sm:grid-cols-3">
                {[
                  { i: "familia" as const, t: "Produtor no centro", d: "Venda justa, troca de saberes e apoio técnico a cada associado." },
                  { i: "folha" as const, t: "Pasto preservado", d: "Abelha saudável depende de mata em pé e de floradas diversas." },
                  { i: "mapa" as const, t: "Ciência no campo", d: "Apiários mapeados com geotecnologia, em parceria com o IFSULDEMINAS." },
                ].map((p, k) => (
                  <Reveal
                    key={p.t}
                    delay={k * 120}
                    className="group border-fio p-6 transition-colors duration-500 hover:bg-areia max-sm:border-b max-sm:last:border-b-0 sm:border-r sm:last:border-r-0 lg:p-7"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-[6px] border border-fio text-ambar transition-colors duration-500 group-hover:border-mel group-hover:bg-mel group-hover:text-tinta">
                      <Icone nome={p.i} />
                    </span>
                    <h3 className="titulo-md mt-5 text-[20px]">{p.t}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-tinta-suave">{p.d}</p>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Prancha ilustrada, à moda de história natural */}
            <div className="relative lg:pt-4">
              <Reveal>
                <figure className="fio-duplo relative rounded-[6px] border border-fio bg-linho px-6 pt-7 pb-6 text-terra md:px-10 md:pt-9">
                  <div className="flex items-baseline justify-between border-b border-fio pb-3">
                    <span className="rotulo text-ambar">Prancha I</span>
                    <span className="font-sans text-[15px] text-tinta-suave italic">Apis mellifera</span>
                  </div>

                  <div className="mt-6 grid grid-cols-[1fr_1.15fr] items-end gap-4 md:gap-8">
                    <div>
                      <Abelha className="w-full text-tinta" titulo="Ilustração de abelha operária vista de cima" />
                      <p className="font-sans mt-3 text-center text-[14px] italic text-tinta-suave">1. a operária</p>
                    </div>
                    <div>
                      <Colmeia className="w-full text-tinta" titulo="Ilustração de colmeia em caixa sobre cavalete" />
                      <p className="font-sans mt-1 text-center text-[14px] italic text-tinta-suave">2. a caixa no apiário</p>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-4 gap-1 border-t border-dashed border-fio pt-5">
                    {FLORACOES.map((f, k) => {
                      const Ramo = FLORADA_ILUSTRACAO[f.id];
                      return (
                        <div key={f.id} className="text-center">
                          <Ramo className="mx-auto h-[70px] w-auto text-terra md:h-[84px]" />
                          <p className="font-sans mt-1 text-[12.5px] leading-tight italic text-tinta-suave md:text-[13.5px]">
                            {k + 3}. {f.nome.toLowerCase()}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <figcaption className="mt-5 text-center text-[12.5px] tracking-[0.04em] text-tinta-suave/80">
                    Da colmeia à florada: o que faz o mel de Cabo Verde
                  </figcaption>
                </figure>
              </Reveal>
              <Reveal delay={350} className="absolute -bottom-16 -left-1 md:-bottom-10 md:-left-8">
                <div className="fio-duplo flex h-24 w-24 rotate-[8deg] items-center justify-center rounded-full bg-mata text-center text-mel-claro md:h-32 md:w-32">
                  <span className="font-display px-3 text-[15px] leading-tight">feito no<br />Sul de Minas</span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ═════════ VÍDEO INSTITUCIONAL ═════════ */}
        <section id="video" className="favo relative overflow-hidden bg-mata py-24 text-linho md:py-32">
          <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-mel/12 blur-[120px]" />
          <div className="relative mx-auto max-w-6xl px-5 md:px-10">
            <div className="mb-12 grid gap-8 md:grid-cols-[1fr_1fr] md:items-end">
              <div>
                <Reveal><Rotulo claro>Vídeo institucional</Rotulo></Reveal>
                <Reveal delay={100}>
                  <h2 className="titulo-lg mt-6">
                    Veja de perto quem faz o <em className="text-mel">nosso mel</em>.
                  </h2>
                </Reveal>
              </div>
              <Reveal delay={200}>
                <p className="max-w-md text-[17px] leading-[1.7] text-linho/75 md:justify-self-end">
                  Em poucos minutos, o filme mostra o dia a dia nos apiários, as floradas que dão sabor ao mel e o
                  trabalho coletivo que faz da associação uma referência no Sul de Minas.
                </p>
              </Reveal>
            </div>
            <Reveal delay={150}>
              <VideoInstitucional />
            </Reveal>
          </div>
        </section>

        {/* ═════════ PRODUTORES ═════════ */}
        <section id="produtores" className="relative py-24 md:py-36">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <div className="mb-16 flex flex-col justify-between gap-6 border-b border-fio pb-10 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <Reveal><Rotulo>Produtores locais</Rotulo></Reveal>
                <Reveal delay={100}>
                  <h2 className="titulo-lg mt-6">
                    As mãos por trás <br className="hidden md:block" />de cada <em className="text-ambar">colheita</em>.
                  </h2>
                </Reveal>
              </div>
              <Reveal delay={200}>
                <p className="max-w-sm text-[16px] leading-relaxed text-tinta-suave">
                  Famílias que equilibram produção e conservação. Fale direto com quem produz.
                </p>
              </Reveal>
            </div>

            <div className="grid gap-12 md:grid-cols-3 md:gap-6 lg:gap-10">
              {PRODUTORES.map((p, i) => {
                const f = FLORACOES.find((x) => x.id === p.floracao)!;
                return (
                  <Reveal key={p.nome} delay={i * 140} className={i === 1 ? "md:mt-16" : ""}>
                    <article className="group">
                      <div className="relative overflow-hidden rounded-[6px]">
                        <img
                          src={p.imagem}
                          alt={`${p.nome}, ${p.local}`}
                          loading="lazy"
                          className="aspect-[4/5] w-full object-cover transition-transform duration-[1.4s] ease-[var(--ease-mel)] group-hover:scale-[1.05]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-tinta/85 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />
                        <span className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-[4px] border border-fio bg-linho px-2.5 py-1.5 text-[12.5px] font-medium text-tinta">
                          <span className="h-2.5 w-2.5 rotate-45 rounded-[1px]" style={{ background: f.cor }} />
                          Florada {f.nome.toLowerCase()}
                        </span>
                        <span className="absolute right-5 bottom-5 left-5 translate-y-3 text-[14.5px] leading-relaxed text-linho opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                          {p.desc}
                        </span>
                      </div>
                      <div className="mt-5 flex items-start justify-between gap-4 border-t border-fio pt-5">
                        <div>
                          <span className="rotulo text-[14px] text-ambar">{p.desde}</span>
                          <h3 className="titulo-md mt-1 text-[26px]">{p.nome}</h3>
                          <p className="mt-1 text-[14px] text-tinta-suave">{p.local} · {p.cidade}</p>
                          <p className="mt-3 text-[14.5px] leading-relaxed text-tinta-suave md:hidden">{p.desc}</p>
                        </div>
                        <a
                          href={whatsappLink(`Olá! Vi o site da Associação e quero falar com ${p.nome}.`)}
                          aria-label={`Falar com ${p.nome} pelo WhatsApp`}
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] border border-fio text-mata transition-all duration-300 hover:border-mata hover:bg-mata hover:text-linho"
                        >
                          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3a.5.5 0 0 0 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3Z" />
                          </svg>
                        </a>
                      </div>
                      <CatalogoProdutor produtor={p} />
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ═════════ MAPEAMENTO ═════════ */}
        <section id="mapeamento" className="relative overflow-hidden bg-mata-escuro py-24 text-linho md:py-36">
          <div className="favo pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative mx-auto grid max-w-7xl gap-14 px-5 md:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <Reveal><Rotulo claro>Projeto de mapeamento</Rotulo></Reveal>
              <Reveal delay={100}>
                <h2 className="titulo-lg mt-6">
                  A origem do mel, <em className="text-mel">no mapa</em>.
                </h2>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-6 text-[17px] leading-[1.7] text-linho/75">
                  Em parceria com o <strong className="font-semibold text-linho">IFSULDEMINAS</strong> e o{" "}
                  <strong className="font-semibold text-linho">GEGAM</strong>, estamos georreferenciando os apiários da
                  região e relacionando cada um à vegetação ao redor. Assim, a cor e o sabor do mel ganham uma explicação
                  — e uma prova de origem.
                </p>
              </Reveal>

              <ol className="mt-10">
                {[
                  ["Campo", "Cada apiário é visitado e marcado por GPS."],
                  ["Paisagem", "A vegetação ao redor é classificada: mata nativa, eucalipto, pomares."],
                  ["Origem", "Mel, produtor e florada ficam ligados num mapa aberto ao público."],
                ].map(([t, d], k) => (
                  <Reveal as="li" key={t} delay={250 + k * 120} className="group flex gap-5 border-t border-linho/12 py-5">
                    <span className="font-display num text-[22px] leading-none text-mel-claro/80">{k + 1}.</span>
                    <span>
                      <span className="titulo-md block text-[20px] transition-colors group-hover:text-mel-claro">{t}</span>
                      <span className="mt-1 block text-[14.5px] leading-relaxed text-linho/65">{d}</span>
                    </span>
                  </Reveal>
                ))}
              </ol>

              <Reveal delay={600}>
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-linho/12 pt-6">
                  <span className="rotulo mr-1 text-linho/60">em parceria com</span>
                  <span className="rounded-[4px] border border-linho/20 px-3.5 py-1.5 text-[13px] font-medium tracking-[0.04em] text-linho">IFSULDEMINAS</span>
                  <span className="rounded-[4px] border border-linho/20 px-3.5 py-1.5 text-[13px] font-medium tracking-[0.04em] text-linho">GEGAM</span>
                </div>
              </Reveal>
            </div>

            <Reveal delay={200}>
              <MapaInterativo />
              <p className="font-sans mt-4 text-[14px] italic text-linho/55">
                Toque nos pontos para ver o apiário; filtre pelas florações acima.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ═════════ FLORAÇÕES ═════════ */}
        <section id="floracoes" className="grao relative overflow-hidden bg-cera py-24 md:py-36">
          <div className="relative mx-auto max-w-7xl px-5 md:px-10">
            <div className="mx-auto mb-16 flex max-w-2xl flex-col items-center text-center">
              <Reveal><Rotulo>Safra 2026</Rotulo></Reveal>
              <Reveal delay={100}>
                <h2 className="titulo-lg mt-6">
                  Cada florada, <em className="text-ambar">um mel</em>.
                </h2>
              </Reveal>
              <Reveal delay={200}>
                <p className="mt-6 text-[17px] leading-[1.7] text-tinta-suave">
                  Cor, aroma e textura mudam conforme a paisagem onde as abelhas trabalharam.
                </p>
              </Reveal>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FLORACOES.map((f, i) => (
                <Reveal key={f.id} delay={i * 110}>
                  {/* Card como rótulo de pote: papel, fio duplo e nenhuma sombra */}
                  <article className="fio-duplo group relative h-full rounded-[6px] border border-fio bg-linho px-7 pt-9 pb-8 text-terra transition-all duration-500 hover:-translate-y-1 hover:border-ambar/50">
                    <div className="text-tinta">
                      <p className="num text-center text-[12px] tracking-[0.12em] text-tinta-suave">Nº {String(i + 1).padStart(2, "0")}</p>

                      <div className="relative mx-auto mt-3 mb-5 h-[150px] w-[150px]">
                        {(() => {
                          const Ramo = FLORADA_ILUSTRACAO[f.id];
                          return <Ramo className="absolute inset-0 h-full w-[128px] text-terra" />;
                        })()}
                        {/* Potinho com o tom do mel, enchendo ao aparecer */}
                        <svg viewBox="0 0 130 150" className="absolute right-0 bottom-0 h-[62px] w-[54px]" aria-hidden="true">
                          <defs>
                            <clipPath id={`hex-${f.id}`}>
                              <polygon points="65,4 126,39 126,111 65,146 4,111 4,39" />
                            </clipPath>
                            <linearGradient id={`g-${f.id}`} x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0" stopColor={f.claro} />
                              <stop offset="1" stopColor={f.cor} />
                            </linearGradient>
                          </defs>
                          <polygon points="65,4 126,39 126,111 65,146 4,111 4,39" fill="#F4F1EA" />
                          <g clipPath={`url(#hex-${f.id})`}>
                            <rect
                              className="nivel"
                              style={{ "--d": `${i * 110}ms` } as CSSProperties}
                              x="0"
                              y={150 - f.perfil[0].valor * 1.3}
                              width="130"
                              height="150"
                              fill={`url(#g-${f.id})`}
                            />
                            <rect x="16" y="30" width="8" height="90" rx="4" fill="#fff" opacity=".22" />
                          </g>
                          <polygon points="65,4 126,39 126,111 65,146 4,111 4,39" fill="none" stroke={f.cor} strokeOpacity=".7" strokeWidth="4" />
                        </svg>
                      </div>

                      <h3 className="font-display text-center text-[30px] leading-none font-medium tracking-[-0.025em]">{f.nome}</h3>
                      <p className="font-sans mt-1 text-center text-[14px] italic text-ambar">mel de florada</p>
                      <p className="mt-4 text-center text-[14.5px] leading-relaxed text-tinta-suave">{f.nota}</p>

                      <dl className="mt-6 space-y-2.5 border-t border-dashed border-fio pt-5">
                        {f.perfil.map((p) => (
                          <div key={p.label} className="grid grid-cols-[88px_1fr] items-center gap-3">
                            <dt className="font-sans text-[13.5px] italic text-tinta-suave">{p.label}</dt>
                            <dd className="h-[3px] overflow-hidden rounded-[1px] bg-areia">
                              <span
                                className="barra block h-full"
                                style={{ width: `${p.valor}%`, background: f.cor, "--d": `${i * 110}ms` } as CSSProperties}
                              />
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ═════════ CONTATO ═════════ */}
        <section id="contato" className="relative overflow-hidden bg-terra py-24 text-linho md:py-32">
          <div className="pointer-events-none absolute -right-40 -bottom-40 h-[520px] w-[520px] rounded-full bg-mel/20 blur-[120px]" />
          <div className="relative mx-auto grid max-w-7xl gap-14 px-5 md:px-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
            <div>
              <Reveal><Rotulo claro>Vamos conversar</Rotulo></Reveal>
              <Reveal delay={100}>
                <h2 className="titulo-lg mt-6 max-w-xl">
                  Prove o mel de quem <em className="text-mel-claro">conhece a flor</em>.
                </h2>
              </Reveal>

              <ul className="mt-12 border-t border-linho/15">
                {[
                  {
                    t: "Quero comprar mel",
                    d: "Encontre o produtor e a florada ideais para você ou sua loja.",
                    href: whatsappLink("Olá! Quero comprar mel da Associação dos Apicultores de Cabo Verde."),
                  },
                  {
                    t: "Quero me associar",
                    d: "Apicultor da região? Tenha apoio técnico e entre no mapeamento.",
                    href: whatsappLink("Olá! Sou apicultor e quero me associar."),
                  },
                ].map((c, k) => (
                  <Reveal as="li" key={c.t} delay={150 + k * 120} className="border-b border-linho/15">
                    <a href={c.href} className="group flex items-center justify-between gap-6 py-6">
                      <span>
                        <span className="font-display block text-[26px] tracking-[-0.02em] transition-colors group-hover:text-mel-claro md:text-[30px]">
                          {c.t}
                        </span>
                        <span className="mt-1 block text-[15px] text-linho/65">{c.d}</span>
                      </span>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] border border-linho/30 transition-all duration-500 group-hover:translate-x-1 group-hover:border-mel group-hover:bg-mel group-hover:text-tinta">
                        →
                      </span>
                    </a>
                  </Reveal>
                ))}
              </ul>
            </div>

            <Reveal delay={200}>
              <FormContato />
            </Reveal>
          </div>
        </section>
      </main>

      {/* ═════════ RODAPÉ ═════════ */}
      <footer className="bg-tinta text-linho/70">
        <Reveal className="pointer-events-none text-mel-claro/20">
          <Paisagem className="h-auto w-full" />
        </Reveal>
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-10">
          <div>
            <div className="flex items-center gap-3">
              <Logo className="h-10 w-10" />
              <span className="font-display text-[22px] leading-tight tracking-[-0.02em] text-linho">
                Associação dos Apicultores<br />
                <em className="text-mel-claro">de Cabo Verde</em>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed">
              Mel puro, produção familiar e origem mapeada no Sul de Minas Gerais.
            </p>
          </div>
          <nav aria-label="Rodapé">
            <h4 className="rotulo text-mel-claro">Navegue</h4>
            <ul className="mt-4 space-y-2 text-[15px]">
              {NAV.map((n) => (
                <li key={n.href}><a href={n.href} className="transition-colors hover:text-mel-claro">{n.label}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <h4 className="rotulo text-mel-claro">Onde estamos</h4>
            <p className="mt-4 text-[15px]">{CONTATO.cidade}</p>
            {CONTATO.email && <a href={`mailto:${CONTATO.email}`} className="mt-2 block text-[15px] hover:text-mel-claro">{CONTATO.email}</a>}
            {CONTATO.instagram && <a href={CONTATO.instagram} className="mt-2 block text-[15px] hover:text-mel-claro">Instagram</a>}
            <p className="mt-6 text-[13.5px]">Parceria técnica: IFSULDEMINAS e GEGAM</p>
          </div>
        </div>
        <div className="border-t border-linho/10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-6 text-[13px] md:flex-row md:px-10">
            <span>
              © 2026 Associação dos Apicultores de Cabo Verde ·{" "}
              <Link href="/privacidade" className="underline decoration-linho/30 underline-offset-4 transition-colors hover:text-mel-claro">
                Política de privacidade
              </Link>
            </span>
            <span>Desenvolvido por <strong className="font-normal text-mel-claro">Luiz Felipe Silva</strong></span>
          </div>
        </div>
      </footer>
    </>
  );
}
