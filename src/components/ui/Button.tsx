import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "ghost";

interface CommonProps {
  variant?: Variant;
  fullWidth?: boolean;
  children: ReactNode;
}

function classes(variant: Variant, fullWidth?: boolean, extra?: string) {
  return [styles.button, styles[variant], fullWidth && styles.fullWidth, extra]
    .filter(Boolean)
    .join(" ");
}

interface ButtonProps
  extends CommonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  loading?: boolean;
}

export function Button({
  variant = "primary",
  fullWidth,
  loading,
  disabled,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={classes(variant, fullWidth, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading && <span className={styles.spinner} aria-hidden="true" />}
      {children}
    </button>
  );
}

interface LinkButtonProps extends CommonProps {
  href: string;
  /** Abre em outra aba (usado para o WhatsApp e outros sites). */
  external?: boolean;
  /** Chamado ao tocar no link, sem impedir a navegação (útil para registrar o clique). */
  onClick?: () => void;
}

export function LinkButton({ href, variant = "primary", fullWidth, external, onClick, children }: LinkButtonProps) {
  return (
    <Link
      href={href}
      className={classes(variant, fullWidth)}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </Link>
  );
}
