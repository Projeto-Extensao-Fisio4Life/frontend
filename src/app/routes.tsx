import { createBrowserRouter } from "react-router";
import InstitutionalPage from "../App";
import { ProtectedRoute } from "../components/operational/ProtectedRoute";
import { SiteBackLink } from "../components/operational/SiteBackLink";
import { AdministratorHome } from "../pages/AdministratorHome";
import { LoginPage } from "../pages/LoginPage";
import { PatientHome } from "../pages/PatientHome";
import { PhysiotherapistHome } from "../pages/PhysiotherapistHome";
import { RecoveryPage } from "../pages/RecoveryPage";
import { RegistrationPage } from "../pages/RegistrationPage";

function NotFound() {
  return (
    <main className="not-found">
      <SiteBackLink className="op-back-link--floating" />
      <h1>Página não encontrada</h1>
      <a href="/">Voltar ao início</a>
    </main>
  );
}

export const router = createBrowserRouter([
  { path: "/", Component: InstitutionalPage },
  { path: "/entrar/paciente", element: <LoginPage role="PACIENTE" /> },
  { path: "/entrar/fisioterapeuta", element: <LoginPage role="FISIOTERAPEUTA" /> },
  { path: "/entrar/dono", element: <LoginPage role="DONO_CLINICA" /> },
  { path: "/cadastro", Component: RegistrationPage },
  { path: "/recuperar-senha", Component: RecoveryPage },
  {
    element: <ProtectedRoute role="PACIENTE" />,
    children: [{ path: "/app/paciente", Component: PatientHome }],
  },
  {
    element: <ProtectedRoute role="FISIOTERAPEUTA" />,
    children: [{ path: "/app/fisioterapeuta", Component: PhysiotherapistHome }],
  },
  {
    element: <ProtectedRoute role="DONO_CLINICA" />,
    children: [{ path: "/app/administrador", Component: AdministratorHome }],
  },
  { path: "*", Component: NotFound },
]);
