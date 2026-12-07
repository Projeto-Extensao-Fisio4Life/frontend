import { Link, useSearchParams } from "react-router";
import { OperationalHeader } from "../components/operational/LoginLayout";
import { RegistrationForm } from "../components/operational/RegistrationForm";

const clinicContactUrl =
  "https://wa.me/5511930710406?text=Ol%C3%A1%2C%20quero%20cadastrar%20minha%20cl%C3%ADnica%20na%20Fisio4Life.";

function OwnerAccessNotice() {
  return (
    <section className="registration-owner" aria-labelledby="owner-access-title">
      <p className="registration-owner-eyebrow">Acesso para clínicas</p>
      <h1 id="owner-access-title">O acesso da clínica é criado junto com a nossa equipe.</h1>
      <p>
        O cadastro de clínicas não é feito pelo formulário público. Nossa equipe valida os dados da
        clínica, configura a equipe de fisioterapeutas e orienta o primeiro acesso do responsável.
      </p>
      <ul>
        <li>Validação dos dados da clínica e do responsável.</li>
        <li>Configuração de unidades, equipe e permissões de acesso.</li>
        <li>Acompanhamento para o primeiro acesso à área da clínica.</li>
      </ul>
      <div className="registration-owner-actions">
        <a
          className="op-button op-button--primary"
          href={clinicContactUrl}
          target="_blank"
          rel="noreferrer"
        >
          Falar com a equipe
        </a>
        <Link className="op-button op-button--secondary" to="/entrar/dono">
          Já tenho acesso
        </Link>
      </div>
  
    </section>
  );
}

export function RegistrationPage() {
  const [params] = useSearchParams();
  const profile = params.get("perfil");
  const owner = profile === "dono";

  const context = owner
    ? "Para dono da clínica · Conectando pessoas ao cuidado."
    : profile === "fisioterapeuta"
      ? "Para fisioterapeutas · Conectando pessoas ao cuidado."
      : "Para pacientes · Conectando pessoas ao cuidado.";

  return (
    <div className="op-root">
      <OperationalHeader context={context} />
      <main className="registration-page">
        {owner ? <OwnerAccessNotice /> : <RegistrationForm />}
      </main>
    </div>
  );
}
