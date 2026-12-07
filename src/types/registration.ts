import type { StatusUsuario, UserRole } from "./auth";

export type EnderecoRequestDto = {
  logradouro: string;
  numero: number;
  bairro: string;
  cidade: string;
  estado: string;
  cep: string;
};

export type UsuarioRequestDto = {
  endereco: EnderecoRequestDto;
  nome: string;
  dataNascimento: string;
  senha: string;
  email: string;
  celular: string;
  telefone?: string;
  tipoUsuario: UserRole;
  statusUsuario: StatusUsuario;
};

export type EnderecoResponseDto = {
  idEndereco: number;
  logradouro: string;
  numero: number;
  bairro: string;
  cidade: string;
  estado: string;
  cep: string;
};

export type UsuarioResponseDto = {
  idUsuario: number;
  endereco: EnderecoResponseDto;
  nome: string;
  email: string;
  celular: string;
  telefone: string | null;
  dataNascimento: string;
  tipoUsuario: UserRole;
  dataCadastro: string;
  statusUsuario: StatusUsuario;
};

export type PacienteRequestDto = {
  usuario: UsuarioRequestDto;
  cpf: string;
  permiteAtendimentoGrupo: boolean;
};

export type PacienteResponseDto = {
  idPaciente: number;
  usuario: UsuarioResponseDto;
  cpf: string;
  permiteAtendimentoGrupo: boolean;
};

export type FisioterapeutaRequestDto = {
  usuario: UsuarioRequestDto;
  crefito: string;
  especialidade: string;
  cnpj: string;
};

export type FisioterapeutaResponseDto = {
  idFisioterapeuta: number;
  usuario: UsuarioResponseDto;
  crefito: string;
  especialidade: string;
  cnpj: string;
};
