import { apiRequest } from "./api";
import type { FisioterapeutaRequestDto, FisioterapeutaResponseDto } from "../types/registration";

export function criarFisioterapeuta(
  payload: FisioterapeutaRequestDto,
): Promise<FisioterapeutaResponseDto> {
  return apiRequest<FisioterapeutaResponseDto>("/api/fisioterapeutas", {
    method: "POST",
    body: payload,
  });
}
