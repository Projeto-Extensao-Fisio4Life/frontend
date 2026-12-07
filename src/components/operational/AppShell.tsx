import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../contexts/AuthContext";
import type { UserRole } from "../../types/auth";
import { Alert, BrandLogo } from "./ui";
import { SiteBackLink } from "./SiteBackLink";

type MenuItem = { label: string; icon: string };

const commonUtility: MenuItem[] = [
  { label: "Configurações", icon: "98775.svg" },
  { label: "Ajuda e suporte", icon: "8d69d.svg" },
];

const menus: Record<UserRole, MenuItem[]> = {
  PACIENTE: [
    { label: "Visão geral", icon: "09499.svg" },
    { label: "Agendamentos", icon: "2fbbd.svg" },
    { label: "Meu perfil", icon: "fe8eb.svg" },
    { label: "Meu pacote", icon: "6e1f8.svg" },
    { label: "Meus exercícios", icon: "33a86.svg" },
  ],
  FISIOTERAPEUTA: [
    { label: "Visão geral", icon: "09499.svg" },
    { label: "Agendamentos", icon: "2fbbd.svg" },
    { label: "Pacientes", icon: "fe8eb.svg" },
    { label: "Serviços e pacotes", icon: "6e1f8.svg" },
    { label: "Mais", icon: "33a86.svg" },
  ],
  DONO_CLINICA: [
    { label: "Visão geral", icon: "09499.svg" },
    { label: "Agendamentos", icon: "2fbbd.svg" },
    { label: "Pacientes", icon: "fe8eb.svg" },
    { label: "Financeiro", icon: "6e1f8.svg" },
    { label: "Serviços", icon: "33a86.svg" },
  ],
};

const profileLabel: Record<UserRole, string> = {
  PACIENTE: "Para pacientes",
  FISIOTERAPEUTA: "Para fisioterapeutas",
  DONO_CLINICA: "Para dono da clínica",
};

export function AppShell({
  role,
  children,
}: {
  role: UserRole;
  children: (showPending: () => void) => React.ReactNode;
}) {
  const { session, logout } = useAuth();
  const navigate = useNavigate();
  const [notice, setNotice] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const name = session?.name?.split(" ")[0];
  const context = `${profileLabel[role]}${name ? ` · ${name}` : ""} · Área ${role === "FISIOTERAPEUTA" ? "clínica" : role === "PACIENTE" ? "do paciente" : "administrativa"}`;

  const pending = () => setNotice(true);
  const signOut = () => {
    logout();
    navigate(
      role === "PACIENTE"
        ? "/entrar/paciente"
        : role === "FISIOTERAPEUTA"
          ? "/entrar/fisioterapeuta"
          : "/entrar/dono",
    );
  };

  return (
    <div className="app-shell op-root">
      <aside className={`op-sidebar ${menuOpen ? "is-open" : ""}`}>
        <div className="sidebar-brand">
          <strong>Fisio4Life</strong>
          <span>Gestão clínica</span>
          <button type="button" onClick={() => setMenuOpen(false)} aria-label="Fechar menu">
            ‹
          </button>
        </div>
        <div className="sidebar-divider" />
        <nav aria-label="Navegação da área autenticada">
          <small>PRINCIPAL</small>
          {menus[role].map((item, index) => (
            <button
              type="button"
              className={index === 0 ? "is-active" : ""}
              key={item.label}
              onClick={index === 0 ? () => setNotice(false) : pending}
            >
              <img src={`/assets/operational/${item.icon}`} alt="" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-utility">
          {commonUtility.map((item) => (
            <button type="button" key={item.label} onClick={pending}>
              <img src={`/assets/operational/${item.icon}`} alt="" />
              {item.label}
            </button>
          ))}
          <div className="sidebar-divider" />
          <button type="button" onClick={signOut}>
            <img src="/assets/operational/9a8bf.svg" alt="" />
            Sair da conta
          </button>
        </div>
      </aside>
      <div className="app-main">
        <header className="op-header app-header">
          <div className="op-header-leading">
            <SiteBackLink />
            <button
              className="app-menu-button"
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu"
            >
              Menu
            </button>
            <p>{context}</p>
          </div>
          <BrandLogo tone="light" />
        </header>
        <main className="app-content">
          {notice && <Alert>Módulo de referência ainda não integrado nesta entrega.</Alert>}
          {children(pending)}
        </main>
      </div>
    </div>
  );
}
