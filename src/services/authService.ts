import { apiRequest } from "./api";
import type { AuthRequestDto, AuthResponseDto, UserRole } from "../types/auth";

export function login(tipo: UserRole, payload: AuthRequestDto) {
  return apiRequest<AuthResponseDto>(`/auth/login/${encodeURIComponent(tipo)}`, {
    method: "POST",
    body: payload,
    authenticated: false,
  });
}
