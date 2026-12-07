import { BrandLogo } from "./ui";
import { SiteBackLink } from "./SiteBackLink";
import type { UserRole } from "../../types/auth";

const copy: Record<
  UserRole,
  { context: string; area: string; panel: string; support: string; dark: boolean }
> = {
  PACIENTE: {
    context: "Para pacientes · Conectando pessoas ao cuidado.",
    area: "ÁREA DO PACIENTE",
    panel: "Acesso às suas sessões, agendamentos e pacote.",
    support: "Precisa de ajuda? Fale com sua unidade.",
    dark: false,
  },
  FISIOTERAPEUTA: {
    context: "Para fisioterapeutas · Conectando pessoas ao cuidado.",
    area: "ÁREA DO FISIOTERAPEUTA",
    panel: "Acesso à agenda, pacientes e disponibilidade.",
    support: "Precisa de ajuda? Fale com a administração.",
    dark: true,
  },
  DONO_CLINICA: {
    context: "Para dono da clínica · Conectando pessoas ao cuidado.",
    area: "ÁREA DO DONO DA CLÍNICA",
    panel: "Acesso à gestão da clínica, equipe e financeiro.",
    support: "Precisa de ajuda? Fale com sua unidade.",
    dark: true,
  },
};

export function OperationalHeader({ context }: { context: string }) {
  return (
    <header className="op-header">
      <div className="op-header-leading">
        <SiteBackLink />
        <p>{context}</p>
      </div>
    </header>
  );
}

export function LoginLayout({ role, children }: { role: UserRole; children: React.ReactNode }) {
  const content = copy[role];
  return (
    <div className="op-root">
      <OperationalHeader context={content.context} />
      <main className={`login-layout ${content.dark ? "login-layout--dark" : ""}`}>
        <section className="login-brand" aria-label="Fisio4Life">
          <BrandLogo large tone={content.dark ? "light" : "default"} />
          <div className="login-brand-copy">
            <h2>Seu cuidado em movimento.</h2>
            <p>Fisio4Life · Cuidado e acompanhamento em um só lugar.</p>
            <strong>{content.area}</strong>
          </div>
        </section>
        <section className="login-form-panel">{children}</section>
      </main>
    </div>
  );
}

export function LoginSupport({ role }: { role: UserRole }) {
  return (
    <>
      <p className="op-small-copy">{copy[role].panel}</p>
      <div className="op-support">
        <strong>Seus dados são protegidos.</strong>
        <span>{copy[role].support}</span>
      </div>
    </>
  );
}
