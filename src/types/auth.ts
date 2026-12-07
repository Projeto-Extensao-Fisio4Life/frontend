export type UserRole = "PACIENTE" | "FISIOTERAPEUTA" | "DONO_CLINICA";

export type StatusUsuario = "ATIVO" | "INATIVO";

export type AuthRequestDto = {
  email: string;
  senha: string;
};

export type AuthResponseDto = {
  idUsuario: number;
  idEndereco: number;
  nome: string;
  dataNascimento: string;
  email: string;
  celular: string;
  telefone: string | null;
  tipoUsuario: UserRole;
  dataCadastro: string;
  statusUsuario: StatusUsuario;
  tokenJwt: string;
};

export type Session = {
  token: string;
  role: UserRole;
  name?: string;
};

export const roleHome: Record<UserRole, string> = {
  PACIENTE: "/app/paciente",
  FISIOTERAPEUTA: "/app/fisioterapeuta",
  DONO_CLINICA: "/app/administrador",
};

export const roleLogin: Record<UserRole, string> = {
  PACIENTE: "/entrar/paciente",
  FISIOTERAPEUTA: "/entrar/fisioterapeuta",
  DONO_CLINICA: "/entrar/dono",
};
