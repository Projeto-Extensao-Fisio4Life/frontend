const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080").replace(/\/+$/, "");
const SESSION_KEY = "fisio4life.session";
const UNAUTHORIZED_EVENT = "fisio4life:unauthorized";

export type QueryValue = string | number | boolean | null | undefined;

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type ApiRequestOptions = {
  method?: HttpMethod;
  body?: unknown;
  query?: Record<string, QueryValue>;
  headers?: HeadersInit;
  authenticated?: boolean;
  signal?: AbortSignal;
};

export class ApiError extends Error {
  status?: number;
  data?: unknown;

  constructor(message: string, status?: number, data?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

const statusMessages: Record<number, string> = {
  400: "Não foi possível concluir a solicitação. Revise os dados informados.",
  401: "Sua sessão expirou. Entre novamente para continuar.",
  403: "Você não tem permissão para realizar esta ação.",
  404: "O recurso solicitado não foi encontrado.",
  409: "Já existe um registro conflitante com os dados informados.",
  500: "O servidor encontrou um erro interno. Tente novamente em alguns instantes.",
};

const ignoredMessageFields = new Set([
  "timestamp",
  "status",
  "path",
  "requestId",
  "instance",
  "type",
  "title",
  "message",
  "mensagem",
  "detail",
  "erro",
  "error",
]);

const genericMessages = new Set([
  "bad request",
  "unauthorized",
  "forbidden",
  "not found",
  "conflict",
  "internal server error",
  "method not allowed",
  "unprocessable entity",
]);

function usefulMessage(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const message = value.trim();
  return message && !genericMessages.has(message.toLowerCase()) ? message : undefined;
}

function getToken() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as { token?: unknown }).token : undefined;
  } catch {
    return undefined;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function extractBackendMessage(data: unknown): string | undefined {
  const directMessage = usefulMessage(data);
  if (directMessage) return directMessage;

  if (Array.isArray(data)) {
    const messages = data
      .map((item) => (typeof item === "string" ? usefulMessage(item) : extractBackendMessage(item)))
      .filter((message): message is string => Boolean(message));
    return messages.length ? messages.join(" ") : undefined;
  }

  if (!isRecord(data)) return undefined;

  for (const key of ["message", "mensagem", "detail", "erro", "error", "title"]) {
    const message = usefulMessage(data[key]);
    if (message) return message;
  }

  const fieldMessages = Object.entries(data)
    .filter(
      ([key, value]) => !ignoredMessageFields.has(key) && typeof value === "string" && value.trim(),
    )
    .map(([key, value]) => `${key}: ${String(value).trim()}`);

  return fieldMessages.length ? fieldMessages.join(" ") : undefined;
}

function buildErrorMessage(status: number, data: unknown) {
  return (
    extractBackendMessage(data) ?? statusMessages[status] ?? `Falha na requisição (${status}).`
  );
}

function buildQuery(query?: Record<string, QueryValue>) {
  if (!query) return "";

  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  }

  const serialized = params.toString();
  return serialized ? serialized : "";
}

async function parseResponse(response: Response): Promise<unknown> {
  if (response.status === 204 || response.status === 205) return undefined;

  const text = await response.text();
  if (!text) return undefined;

  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    try {
      return JSON.parse(text) as unknown;
    } catch {
      return text;
    }
  }

  return text;
}

export async function apiRequest<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const {
    method = "GET",
    body,
    query,
    headers: rawHeaders,
    authenticated = true,
    signal,
  } = options;

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const queryString = buildQuery(query);
  const separator = normalizedPath.includes("?") ? "&" : "?";
  const url = `${API_URL}${normalizedPath}${queryString ? `${separator}${queryString}` : ""}`;

  const headers = new Headers(rawHeaders);
  headers.set("Accept", "application/json");
  if (body !== undefined) headers.set("Content-Type", "application/json");

  if (authenticated) {
    const token = getToken();
    if (typeof token === "string" && token) headers.set("Authorization", `Bearer ${token}`);
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    });
  } catch {
    throw new ApiError(
      "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.",
    );
  }

  const data = await parseResponse(response);

  if (!response.ok) {
    if (response.status === 401) {
      window.dispatchEvent(new CustomEvent(UNAUTHORIZED_EVENT));
    }

    throw new ApiError(buildErrorMessage(response.status, data), response.status, data);
  }

  return data as T;
}

export const api = {
  get: <T>(path: string, query?: Record<string, QueryValue>) => apiRequest<T>(path, { query }),
  post: <T>(
    path: string,
    body: unknown,
    options: Omit<ApiRequestOptions, "method" | "body"> = {},
  ) => apiRequest<T>(path, { ...options, method: "POST", body }),
};

export { SESSION_KEY, UNAUTHORIZED_EVENT };
