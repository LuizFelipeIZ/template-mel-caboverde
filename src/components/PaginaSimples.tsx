import type { ReactNode } from "react";
import Link from "next/link";
import Logo from "./Logo";

/** Moldura das páginas internas (404, privacidade): barra com a marca e rodapé curto. */
export default function PaginaSimples({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-papel text-tinta">
      <header className="border-b border-fio">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 md:px-10">
          <Link href="/" className="flex items-center gap-3">
            <Logo className="h-9 w-9" />
            <span className="leading-tight">
              <span className="font-display block text-[18px]">Apicultores</span>
              <span className="block text-[13px] italic text-tinta-suave">Cabo Verde · MG</span>
            </span>
          </Link>
          <Link href="/" className="text-[14px] font-semibold text-mata underline decoration-fio underline-offset-4 hover:decoration-mata">
            Voltar ao site
          </Link>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-fio">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-2 px-5 py-6 text-[13px] text-tinta-suave md:flex-row md:px-10">
          <span>© 2026 Associação dos Apicultores de Cabo Verde</span>
          <Link href="/privacidade" className="hover:text-tinta">Política de privacidade</Link>
        </div>
      </footer>
    </div>
  );
}
