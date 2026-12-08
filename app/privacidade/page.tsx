import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import PaginaSimples from "../../src/components/PaginaSimples";
import { CONTATO, SITE } from "../../src/content";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: `Como o site da ${SITE.nome} trata os seus dados.`,
  alternates: { canonical: "/privacidade" },
};

// Data da última revisão do texto. Atualize ao mudar algo abaixo
// (por exemplo, ao ligar analytics ou um formulário com servidor).
const ATUALIZADO_EM = "8 de dezembro de 2026";

function Bloco({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="border-t border-fio py-8">
      <h2 className="titulo-md text-[24px] md:text-[28px]">{titulo}</h2>
      <div className="mt-4 space-y-4 text-[16.5px] leading-[1.7] text-tinta-suave [&_strong]:font-semibold [&_strong]:text-tinta">
        {children}
      </div>
    </section>
  );
}

export default function Privacidade() {
  return (
    <PaginaSimples>
      <article className="mx-auto max-w-3xl px-5 py-16 md:py-24">
        <p className="rotulo text-ambar">Transparência</p>
        <h1 className="titulo-lg mt-4">Política de privacidade</h1>
        <p className="mt-6 text-[17px] leading-relaxed text-tinta-suave">
          Este site apresenta a {SITE.nome}, seus produtores e o mapeamento dos apiários. Aqui explicamos, em
          linguagem simples, quais dados passam por ele, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
        </p>
        <p className="mt-3 text-[14px] text-tinta-suave">Última atualização: {ATUALIZADO_EM}.</p>

        <div className="mt-12">
          <Bloco titulo="O que coletamos">
            <p>
              <strong>Quase nada.</strong> O site não tem cadastro nem login, não guarda dados em banco de dados e não
              usa cookies nem ferramentas de publicidade.
            </p>
            <p>
              O <strong>formulário de contato não envia nada para um servidor nosso</strong>. Ele apenas monta a sua
              mensagem e abre o seu WhatsApp ou o seu aplicativo de e-mail. A associação só recebe o que você decidir
              enviar por lá. O mesmo vale para os botões “Pedir” e “Falar com” dos produtores.
            </p>
          </Bloco>

          <Bloco titulo="Serviços de terceiros">
            <p>Para funcionar, o site carrega conteúdo de alguns serviços externos, que têm as próprias políticas:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Vercel</strong> (hospedagem): registra dados técnicos de acesso, como endereço IP e navegador,
                para segurança e funcionamento do site.
              </li>
              <li>
                <strong>Vercel Web Analytics</strong> (estatísticas de visitas): conta quantas pessoas visitam o site e
                quais páginas e origens são mais comuns, de forma agregada e anônima, sem cookies e sem identificar quem
                você é.
              </li>
              <li>
                <strong>OpenStreetMap</strong>: fornece as imagens do mapa de apiários.
              </li>
              <li>
                <strong>Unsplash</strong>: hospeda parte das fotografias.
              </li>
              <li>
                <strong>YouTube</strong>: o vídeo institucional usa o modo de privacidade aprimorada e só é carregado
                quando você clica para assistir. A partir daí, valem as regras do Google/YouTube, que podem usar cookies.
              </li>
              <li>
                <strong>WhatsApp</strong>: quando você escolhe conversar por lá, a conversa segue as regras do WhatsApp.
              </li>
            </ul>
          </Bloco>

          <Bloco titulo="Cookies">
            <p>
              Não usamos cookies. Por isso o site não exibe banner de consentimento. Se isso mudar, esta página será
              atualizada e o seu consentimento será pedido antes.
            </p>
          </Bloco>

          <Bloco titulo="As mensagens que você nos envia">
            <p>
              Nome e mensagem enviados por WhatsApp ou e-mail são usados apenas para responder ao seu contato, combinar
              pedidos ou tratar de parcerias. Não vendemos nem repassamos esses dados.
            </p>
          </Bloco>

          <Bloco titulo="Seus direitos">
            <p>
              Pela LGPD, você pode pedir a qualquer momento para saber quais dados seus temos, corrigi-los ou apagá-los,
              por exemplo, as conversas trocadas com a associação.
            </p>
            <p>
              Para isso, fale com a gente{" "}
              {CONTATO.email ? (
                <>
                  pelo e-mail{" "}
                  <a href={`mailto:${CONTATO.email}`} className="text-mata underline underline-offset-4">
                    {CONTATO.email}
                  </a>
                </>
              ) : (
                <>
                  pelo{" "}
                  <Link href="/#contato" className="text-mata underline underline-offset-4">
                    formulário de contato
                  </Link>
                </>
              )}
              .
            </p>
          </Bloco>
        </div>
      </article>
    </PaginaSimples>
  );
}
