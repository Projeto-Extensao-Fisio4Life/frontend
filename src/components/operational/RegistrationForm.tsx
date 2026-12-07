import { useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { ApiError } from "../../services/api";
import { criarFisioterapeuta } from "../../services/fisioterapeutaService";
import { criarPaciente } from "../../services/pacienteService";
import type {
  FisioterapeutaRequestDto,
  PacienteRequestDto,
  UsuarioRequestDto,
} from "../../types/registration";
import { Alert, Button, Checkbox, PasswordField, Tabs, TextField } from "./ui";

type Profile = "paciente" | "fisioterapeuta";

const initialValues = {
  nome: "",
  cpf: "",
  email: "",
  celular: "",
  dataNascimento: "",
  senha: "",
  confirmarSenha: "",
  cep: "",
  estado: "",
  cidade: "",
  bairro: "",
  logradouro: "",
  numero: "",
  complemento: "",
  crefito: "",
  especialidade: "",
  cnpj: "",
};

const onlyDigits = (value: string) => value.replace(/\D/g, "");

function requestErrorMessage(error: unknown) {
  return error instanceof ApiError
    ? error.message
    : "Não foi possível concluir o cadastro. Tente novamente.";
}

export function RegistrationForm() {
  const [params] = useSearchParams();
  const [profile, setProfile] = useState<Profile>(
    params.get("perfil") === "fisioterapeuta" ? "fisioterapeuta" : "paciente",
  );
  const [values, setValues] = useState(initialValues);
  const [accepted, setAccepted] = useState(false);
  const [cancellation, setCancellation] = useState(false);
  const [message, setMessage] = useState<{ tone: "error" | "success" | "info"; text: string }>();
  const [loading, setLoading] = useState(false);
  const submitting = useRef(false);
  const navigate = useNavigate();

  const change = (event: React.ChangeEvent<HTMLInputElement>) =>
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));

  const showError = (text: string) => setMessage({ tone: "error", text });

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting.current) return;
    setMessage(undefined);

    const professional = profile === "fisioterapeuta";

    const required: Array<keyof typeof initialValues> = [
      "nome",
      "cpf",
      "email",
      "celular",
      "dataNascimento",
      "senha",
      "confirmarSenha",
      "cep",
      "estado",
      "cidade",
      "bairro",
      "logradouro",
      "numero",
    ];
    if (professional) required.push("crefito", "especialidade", "cnpj");

    if (
      required.some((key) => !values[key].trim()) ||
      !accepted ||
      (!professional && !cancellation)
    ) {
      showError("Preencha os campos obrigatórios e aceite os termos.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      showError("Informe um e-mail válido.");
      return;
    }
    if (values.senha.length < 8 || values.senha.length > 60) {
      showError("A senha deve ter entre 8 e 60 caracteres.");
      return;
    }
    if (values.senha !== values.confirmarSenha) {
      showError("A confirmação de senha não corresponde à senha.");
      return;
    }

    const cpf = onlyDigits(values.cpf);
    if (cpf.length !== 11) {
      showError("Informe um CPF com 11 dígitos.");
      return;
    }

    const celular = onlyDigits(values.celular);
    if (celular.length < 13 || celular.length > 14) {
      showError("Informe o celular com DDI e DDD, totalizando 13 ou 14 dígitos.");
      return;
    }

    if (values.estado.trim().length !== 2) {
      showError("Informe o estado (UF) com 2 caracteres.");
      return;
    }

    const numero = Number(values.numero);
    if (!Number.isInteger(numero)) {
      showError("Informe um número de endereço válido.");
      return;
    }

    if (professional) {
      if (onlyDigits(values.cnpj).length !== 14) {
        showError("Informe um CNPJ com 14 dígitos.");
        return;
      }
      if (values.crefito.trim().length > 10) {
        showError("O CREFITO deve ter no máximo 10 caracteres.");
        return;
      }
      if (values.especialidade.trim().length > 45) {
        showError("A especialidade deve ter no máximo 45 caracteres.");
        return;
      }
    }

    const usuario: UsuarioRequestDto = {
      endereco: {
        logradouro: values.logradouro.trim(),
        numero,
        bairro: values.bairro.trim(),
        cidade: values.cidade.trim(),
        estado: values.estado.trim(),
        cep: onlyDigits(values.cep),
      },
      nome: values.nome.trim(),
      dataNascimento: values.dataNascimento,
      senha: values.senha,
      email: values.email.trim(),
      celular,
      tipoUsuario: professional ? "FISIOTERAPEUTA" : "PACIENTE",
      statusUsuario: "ATIVO",
    };

    submitting.current = true;
    setLoading(true);
    try {
      if (professional) {
        const payload: FisioterapeutaRequestDto = {
          usuario,
          crefito: values.crefito.trim(),
          especialidade: values.especialidade.trim(),
          cnpj: onlyDigits(values.cnpj),
        };
        await criarFisioterapeuta(payload);
        setMessage({
          tone: "success",
          text: "Conta de fisioterapeuta criada. Você já pode entrar.",
        });
      } else {
        const payload: PacienteRequestDto = {
          usuario,
          cpf,
          permiteAtendimentoGrupo: false,
        };
        await criarPaciente(payload);
        setMessage({ tone: "success", text: "Conta de paciente criada. Você já pode entrar." });
      }
    } catch (error) {
      showError(requestErrorMessage(error));
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  };

  return (
    <form className="registration-form" onSubmit={submit} noValidate>
      <header className="registration-header">
        <h1>Crie sua conta</h1>
        <p>Selecione seu perfil e informe seus dados. Campos com * são obrigatórios.</p>
      </header>
      {message && <Alert tone={message.tone}>{message.text}</Alert>}
      <div className="registration-profile">
        <span>Perfil principal *</span>
        <Tabs value={profile} onChange={setProfile} />
      </div>
      <div className="registration-columns">
        <section className="registration-card" aria-labelledby="registration-personal-title">
          <h2 className="registration-card-title" id="registration-personal-title">
            1. Dados pessoais
          </h2>
          <div className="registration-grid">
            <TextField
              label="Nome completo *"
              name="nome"
              maxLength={255}
              value={values.nome}
              onChange={change}
            />
            <TextField label="CPF *" name="cpf" value={values.cpf} onChange={change} />
            <TextField
              label="E-mail *"
              name="email"
              type="email"
              value={values.email}
              onChange={change}
            />
            <TextField label="Celular *" name="celular" value={values.celular} onChange={change} />
            <TextField
              label="Data de nascimento *"
              name="dataNascimento"
              type="date"
              value={values.dataNascimento}
              onChange={change}
            />
            <PasswordField label="Senha *" name="senha" value={values.senha} onChange={change} />
            <PasswordField
              label="Confirme a senha *"
              name="confirmarSenha"
              value={values.confirmarSenha}
              onChange={change}
            />
          </div>
        </section>
        <section className="registration-card" aria-labelledby="registration-address-title">
          <h2 className="registration-card-title" id="registration-address-title">
            2. Endereço
          </h2>
          <div className="registration-grid">
            <TextField
              label="CEP *"
              name="cep"
              maxLength={45}
              value={values.cep}
              onChange={change}
            />
            <TextField
              label="Estado *"
              name="estado"
              maxLength={2}
              value={values.estado}
              onChange={change}
            />
            <TextField
              label="Cidade *"
              name="cidade"
              maxLength={45}
              value={values.cidade}
              onChange={change}
            />
            <TextField
              label="Bairro *"
              name="bairro"
              maxLength={45}
              value={values.bairro}
              onChange={change}
            />
            <TextField
              label="Logradouro *"
              name="logradouro"
              maxLength={45}
              value={values.logradouro}
              onChange={change}
            />
            <TextField
              label="Número *"
              name="numero"
              type="number"
              value={values.numero}
              onChange={change}
            />
            <TextField
              label="Complemento (opcional)"
              name="complemento"
              value={values.complemento}
              onChange={change}
            />
          </div>
        </section>
      </div>
      {profile === "fisioterapeuta" && (
        <section
          className="registration-card registration-professional"
          aria-labelledby="registration-professional-title"
        >
          <h2 className="registration-card-title" id="registration-professional-title">
            3. Dados profissionais
          </h2>
          <div className="registration-grid registration-grid--three">
            <TextField
              label="CREFITO *"
              name="crefito"
              maxLength={10}
              value={values.crefito}
              onChange={change}
            />
            <TextField
              label="Especialidade *"
              name="especialidade"
              maxLength={45}
              value={values.especialidade}
              onChange={change}
            />
            <TextField label="CNPJ *" name="cnpj" value={values.cnpj} onChange={change} />
          </div>
        </section>
      )}
      <section
        className="registration-card registration-terms"
        aria-labelledby="registration-terms-title"
      >
        <h2 className="registration-card-title" id="registration-terms-title">
          {profile === "paciente" ? "3" : "4"}. Termos e privacidade
        </h2>
        <Checkbox
          label="Li e aceito os termos de uso e a política de privacidade."
          checked={accepted}
          onChange={(event) => setAccepted(event.target.checked)}
        />
        {profile === "paciente" && (
          <Checkbox
            label="Estou ciente dos termos de cancelamento."
            checked={cancellation}
            onChange={(event) => setCancellation(event.target.checked)}
          />
        )}
      </section>
      <div className="registration-actions">
        <Button
          variant="tertiary"
          type="button"
          onClick={() =>
            navigate(profile === "paciente" ? "/entrar/paciente" : "/entrar/fisioterapeuta")
          }
        >
          Já tenho conta · Entrar
        </Button>
        <Button disabled={loading} type="submit">
          {loading
            ? "Enviando…"
            : profile === "paciente"
              ? "Criar conta de paciente"
              : "Criar conta de fisioterapeuta"}
        </Button>
      </div>
      
    </form>
  );
}
