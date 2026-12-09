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
}

export function LinkButton({ href, variant = "primary", fullWidth, children }: LinkButtonProps) {
  return (
    <Link href={href} className={classes(variant, fullWidth)}>
      {children}
    </Link>
  );
}
