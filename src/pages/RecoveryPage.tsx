import { Link } from "react-router";
import { OperationalHeader } from "../components/operational/LoginLayout";
import { Alert, BrandLogo, Button } from "../components/operational/ui";

export function RecoveryPage() {
  return (
    <div className="op-root">
      <OperationalHeader context="Fisio4Life · Suporte de acesso" />
      <main className="recovery-page">
        <BrandLogo large />
        <h1>Recuperação de senha</h1>
        <Alert>
          A recuperação de senha ainda não está disponível nesta versão. Nenhum e-mail foi enviado.
        </Alert>
        <p>Entre em contato com a unidade Paraíso ou Moema para receber orientação de acesso.</p>
        <Link to="/entrar/paciente">
          <Button>Voltar para o login</Button>
        </Link>
      </main>
    </div>
  );
}
