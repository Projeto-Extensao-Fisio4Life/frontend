import { RouterProvider } from "react-router";
import { ThemeToggle } from "../components/ThemeToggle";
import { AuthProvider } from "../contexts/AuthContext";
import { ThemeProvider } from "../contexts/ThemeContext";
import { router } from "./routes";

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RouterProvider router={router} />
        <ThemeToggle />
      </AuthProvider>
    </ThemeProvider>
  );
}
