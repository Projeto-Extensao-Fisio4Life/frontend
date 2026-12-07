import { Link } from "react-router";

export function SiteBackLink({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/"
      className={`op-back-link${className ? ` ${className}` : ""}`}
      aria-label="Voltar ao site institucional"
      title="Voltar ao site institucional"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M19 12H5M11 18l-6-6 6-6" />
      </svg>
    </Link>
  );
}
