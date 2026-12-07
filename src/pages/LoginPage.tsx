import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import { ApiError } from "../services/api";
import { roleHome, type UserRole } from "../types/auth";
import { LoginLayout, LoginSupport } from "../components/operational/LoginLayout";
import { Alert, Button, PasswordField, TextField } from "../components/operational/ui";

const labels: Record<UserRole, { title: string; intro: string; button: string; create: string }> = {
  PACIENTE: {
    title: "Acesso do paciente",
    intro: "Entre para acompanhar seu cuidado e suas próximas sessões.",
    button: "Entrar como paciente",
    create: "Criar conta de paciente",
  },
  FISIOTERAPEUTA: {
    title: "Acesso do fisioterapeuta",
    intro: "Entre para acompanhar sua agenda e seus pacientes.",
    button: "Entrar como fisioterapeuta",
    create: "Criar conta de fisioterapeuta",
  },
  DONO_CLINICA: {
    title: "Acesso do dono da clínica",
    intro: "Entre para acompanhar sua clínica, equipe e atendimentos.",
    button: "Entrar como dono da clínica",
    create: "Solicitar acesso da clínica",
  },
};

export function LoginPage({ role }: { role: UserRole }) {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const content = labels[role];

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    const nextEmailError = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? ""
      : "Informe um e-mail válido.";
    const nextPasswordError = password ? "" : "Informe sua senha.";

    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);

    if (nextEmailError || nextPasswordError) return;

    setLoading(true);
    try {
      await login(role, email, password);
      navigate(roleHome[role], { replace: true });
    } catch (requestError) {
      if (!(requestError instanceof ApiError)) {
        setError("Não foi possível entrar. Tente novamente.");
      } else if (requestError.status === 400 || requestError.status === 401) {
        setPasswordError("E-mail ou senha inválidos. Confira e tente novamente.");
      } else {
        setError(requestError.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <LoginLayout role={role}>
      <form className="login-form" onSubmit={submit} noValidate>
        <div className="login-form-header">
          <h1>{content.title}</h1>
          <p>{content.intro}</p>
        </div>
        {error && <Alert tone="error">{error}</Alert>}
        <div className="login-fields">
          <TextField
            label="E-mail"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Informe seu e-mail"
            value={email}
            error={emailError}
            onChange={(event) => {
              setEmail(event.target.value);
              if (emailError) setEmailError("");
            }}
          />
          <PasswordField
            label="Senha"
            name="password"
            autoComplete="current-password"
            placeholder="Informe sua senha"
            value={password}
            error={passwordError}
            onChange={(event) => {
              setPassword(event.target.value);
              if (passwordError) setPasswordError("");
            }}
          />
        </div>
        <Link className="op-link op-link--forgot" to="/recuperar-senha">
          Esqueci minha senha
        </Link>
        <Button full disabled={loading} type="submit">
          {loading ? "Entrando..." : content.button}
        </Button>
        <div className="login-create">
          <p>Ainda não tem uma conta?</p>
          <Link
            className="op-button op-button--secondary op-button--full"
            to={
              role === "DONO_CLINICA"
                ? "/cadastro?perfil=dono"
                : role === "FISIOTERAPEUTA"
                  ? "/cadastro?perfil=fisioterapeuta"
                  : "/cadastro"
            }
          >
            {content.create}
          </Link>
        </div>
        <LoginSupport role={role} />
      </form>
    </LoginLayout>
  );
}
