import { forwardRef, useState } from "react";
import logoDark from "../../assets/brand/logo-dark.png";
import logoLight from "../../assets/brand/logo-light.png";

type BrandLogoProps = {
  large?: boolean;
  tone?: "default" | "light";
};

export function BrandLogo({ large = false, tone = "default" }: BrandLogoProps) {
  return (
    <span
      className={`${large ? "op-brand-large" : "op-logo"} ${
        tone === "light" ? "op-brand--tone-light" : ""
      }`.trim()}
    >
      <img className="brand-logo brand-logo--light" src={logoLight} alt="Fisio4Life" />
      <img className="brand-logo brand-logo--dark" src={logoDark} alt="" aria-hidden="true" />
    </span>
  );
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "tertiary";
  full?: boolean;
};

export function Button({
  variant = "primary",
  full = false,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`op-button op-button--${variant} ${full ? "op-button--full" : ""} ${className}`}
      {...props}
    />
  );
}

type FieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export const TextField = forwardRef<HTMLInputElement, FieldProps>(function TextField(
  { label, error, id, className = "", ...props },
  ref,
) {
  const fieldId = id || props.name;
  return (
    <div className="op-field">
      <label htmlFor={fieldId}>{label}</label>
      <input
        ref={ref}
        id={fieldId}
        className={`${error ? "op-input--error" : ""} ${className}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        {...props}
      />
      {error && (
        <p className="op-field-error" id={`${fieldId}-error`} role="alert">
          <img src="/assets/operational/error.svg" alt="" />
          {error}
        </p>
      )}
    </div>
  );
});

export function PasswordField({ label, error, ...props }: FieldProps) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="op-password">
      <TextField label={label} error={error} type={visible ? "text" : "password"} {...props} />
      <button
        className="op-password-toggle"
        type="button"
        onClick={() => setVisible((value) => !value)}
        aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
      >
        {visible ? "Ocultar" : "Mostrar"}
      </button>
    </div>
  );
}

export function Select({
  label,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  return (
    <label className="op-field">
      <span>{label}</span>
      <select {...props}>{children}</select>
    </label>
  );
}

export function Checkbox({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="op-checkbox">
      <input type="checkbox" {...props} />
      <span>{label}</span>
    </label>
  );
}

export function Tabs({
  value,
  onChange,
}: {
  value: "paciente" | "fisioterapeuta";
  onChange: (value: "paciente" | "fisioterapeuta") => void;
}) {
  return (
    <div className="op-tabs" role="tablist" aria-label="Perfil principal">
      {(["paciente", "fisioterapeuta"] as const).map((tab) => (
        <button
          key={tab}
          role="tab"
          aria-selected={value === tab}
          className={value === tab ? "is-active" : ""}
          onClick={() => onChange(tab)}
          type="button"
        >
          {tab === "paciente" ? "Paciente" : "Fisioterapeuta"}
        </button>
      ))}
    </div>
  );
}

export function Alert({
  children,
  tone = "info",
}: {
  children: React.ReactNode;
  tone?: "info" | "error" | "success";
}) {
  return (
    <div className={`op-alert op-alert--${tone}`} role={tone === "error" ? "alert" : "status"}>
      {children}
    </div>
  );
}

export function MetricCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <article className="op-metric-card">
      <p>{label}</p>
      <strong>{value}</strong>
      <small>{detail}</small>
    </article>
  );
}

export function ReferenceList({
  title,
  subtitle,
  onClick,
}: {
  title: string;
  subtitle: string;
  onClick?: () => void;
}) {
  return (
    <button className="op-list-item" type="button" onClick={onClick}>
      <span>
        <strong>{title}</strong>
        <small>{subtitle}</small>
      </span>
      <span aria-hidden="true">→</span>
    </button>
  );
}

export function Badge({ children }: { children: React.ReactNode }) {
  return <span className="op-badge">{children}</span>;
}

export function ProgressBar({ used, total }: { used: number; total: number }) {
  return (
    <div className="op-progress">
      <div
        className="op-progress-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={used}
      >
        <span style={{ width: `${(used / total) * 100}%` }} />
      </div>
      <small>
        {used} de {total} sessões utilizadas
      </small>
    </div>
  );
}
