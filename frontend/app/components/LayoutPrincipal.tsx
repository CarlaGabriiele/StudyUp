"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { MENU_ITENS } from "../lib/menu";

type Props = {
  nomeUsuario?: string;
  busca: ReactNode; // a <BarraDeBusca /> de cada tela
  children: ReactNode; // o conteúdo da tela
};

function pegarIniciais(nome?: string) {
  if (!nome) return "??";
  return nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();
}

export default function LayoutPrincipal({ nomeUsuario, busca, children }: Props) {
  const router = useRouter();
  const caminho = usePathname();

  function handleLogout() {
    localStorage.removeItem("studyup_token");
    router.push("/login");
  }

  return (
    <div className="layout">
      <aside className="menu-lateral">
        <div className="menu-lateral__marca">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="#ffffff">
            <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4l7 3.82 7-3.82v-4L12 17l-7-3.82z" />
          </svg>
          <div>
            <h1 className="menu-lateral__nome">StudyUp</h1>
            <p className="menu-lateral__slogan">Foco no ENEM</p>
          </div>
        </div>

        <nav className="menu-lateral__lista">
          {MENU_ITENS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={caminho === item.href ? "menu-lateral__item menu-lateral__item--ativo" : "menu-lateral__item"}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="layout__conteudo">
        <header className="topo">
          {busca}

          <button onClick={handleLogout} title="Sair da conta" className="perfil">
            <div className="perfil__avatar">{pegarIniciais(nomeUsuario)}</div>
            <div className="perfil__texto">
              <p className="perfil__nome">{nomeUsuario ?? "Estudante"}</p>
              <p className="perfil__cargo">Estudante</p>
            </div>
          </button>
        </header>

        <main className="layout__principal">{children}</main>
      </div>
    </div>
  );
}
