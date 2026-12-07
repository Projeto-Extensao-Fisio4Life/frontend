import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ApiError, SESSION_KEY, UNAUTHORIZED_EVENT } from "../services/api";
import { login as requestLogin } from "../services/authService";
import type { Session, UserRole } from "../types/auth";

type AuthContextValue = {
  session: Session | null;
  login: (role: UserRole, email: string, password: string) => Promise<Session>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function readSession(): Session | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(readSession);

  const logout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setSession(null);
  };

  useEffect(() => {
    window.addEventListener(UNAUTHORIZED_EVENT, logout);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, logout);
  }, []);

  const login = async (role: UserRole, email: string, password: string) => {
    const result = await requestLogin(role, { email, senha: password });

    if (!result.tokenJwt) {
      throw new ApiError("A resposta do servidor não contém o token de acesso.");
    }

    const nextSession: Session = {
      token: result.tokenJwt,
      role,
      name: result.nome?.trim() || undefined,
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
    setSession(nextSession);
    return nextSession;
  };

  const value = useMemo(() => ({ session, login, logout }), [session]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth deve ser usado dentro de AuthProvider.");
  return context;
}
