import type { Metadata } from "next";
import Link from "next/link";
import PaginaSimples from "../src/components/PaginaSimples";
import Reveal from "../src/components/Reveal";
import { Abelha } from "../src/components/Ilustracoes";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false },
};

export default function NaoEncontrada() {
  return (
    <PaginaSimples>
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center px-5 py-20 text-center md:py-28">
        <Abelha className="h-28 w-32 text-terra md:h-36 md:w-40" titulo="Abelha desenhada à mão" />
        <p className="rotulo mt-8 text-ambar">Erro 404</p>
        <h1 className="titulo-lg mt-4">
          Essa flor não tem <em className="text-ambar">néctar</em>.
        </h1>
        <p className="mx-auto mt-6 max-w-md text-[17px] leading-relaxed text-tinta-suave">
            A página que você procurou não existe ou mudou de lugar. A colmeia continua no mesmo endereço.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-mata">Voltar ao início</Link>
          <Link href="/#produtores" className="btn border border-fio text-tinta hover:border-tinta">Conhecer os produtores</Link>
        </div>
      </Reveal>
    </PaginaSimples>
  );
}
