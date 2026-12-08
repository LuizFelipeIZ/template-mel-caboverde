"use client";

import { useState, type FormEvent } from "react";
import { CONTATO } from "../content";
import Selecao from "./Selecao";

const PERFIS = [
  "Quero comprar mel",
  "Tenho loja ou empório",
  "Sou apicultor(a) e quero me associar",
  "Instituição ou parceiro",
];

/**
 * Sem backend: monta a mensagem e abre o WhatsApp (ou e-mail) da associação.
 */
export default function FormContato() {
  const [perfil, setPerfil] = useState("");
  const [aviso, setAviso] = useState("");

  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    const nome = String(dados.get("nome") || "").trim();
    const msg = String(dados.get("mensagem") || "").trim();
    if (!nome) return setAviso("Conte pra gente o seu nome.");
    if (!perfil) return setAviso("Escolha uma opção em “Você é…”.");

    const texto = `Olá! Sou ${nome}. ${perfil}.${msg ? `\n\n${msg}` : ""}`;
    if (CONTATO.whatsapp) {
      window.open(`https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
      setAviso("");
    } else if (CONTATO.email) {
      window.location.href = `mailto:${CONTATO.email}?subject=${encodeURIComponent("Contato pelo site")}&body=${encodeURIComponent(texto)}`;
      setAviso("");
    } else {
      setAviso("Canal de contato ainda não configurado. Em breve!");
    }
  };

  return (
    <form onSubmit={enviar} noValidate className="fio-duplo relative rounded-[8px] border border-fio bg-linho p-7 text-tinta md:p-10">
      <p className="rotulo text-ambar">Escreva pra gente</p>
      <h3 className="titulo-md mt-2 text-[28px] md:text-[32px]">Fale com a associação.</h3>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[13px] font-medium text-tinta-suave">Seu nome</span>
          <input name="nome" autoComplete="name" className="campo" placeholder="Como podemos te chamar?" />
        </label>
        <Selecao label="Você é…" name="perfil" opcoes={PERFIS} valor={perfil} onChange={setPerfil} />
      </div>

      <label className="mt-5 block">
        <span className="mb-2 block text-[13px] font-medium text-tinta-suave">Mensagem (opcional)</span>
        <textarea name="mensagem" rows={4} className="campo resize-none" placeholder="Florada preferida, quantidade, cidade…" />
      </label>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[13px] text-tinta-suave" role="status" aria-live="polite">
          {aviso || "Respondemos pelo WhatsApp da associação."}
        </p>
        <button type="submit" className="btn btn-mata">
          Enviar mensagem <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
