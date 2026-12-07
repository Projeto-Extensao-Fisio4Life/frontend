import { apiRequest } from "./api";
import type { PacienteRequestDto, PacienteResponseDto } from "../types/registration";

export function criarPaciente(payload: PacienteRequestDto) {
  return apiRequest<PacienteResponseDto>("/api/pacientes", {
    method: "POST",
    body: payload,
  });
}
