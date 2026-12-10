import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./ChoiceCard.module.css";

interface ChoiceCardProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "title" | "children"> {
  title: string;
  description: string;
  icon: ReactNode;
  loading?: boolean;
}

/** Cartão grande clicável para escolher entre opções (ex.: perfil Adotante ou ONG). */
export function ChoiceCard({
  title,
  description,
  icon,
  loading,
  disabled,
  className,
  type = "button",
  ...rest
}: ChoiceCardProps) {
  return (
    <button
      type={type}
      className={[styles.card, className].filter(Boolean).join(" ")}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      <span className={styles.icon} aria-hidden="true">
        {loading ? <span className={styles.spinner} /> : icon}
      </span>
      <span className={styles.body}>
        <span className={styles.title}>{title}</span>
        <span className={styles.text}>{description}</span>
      </span>
      <span className={styles.arrow} aria-hidden="true">
        →
      </span>
    </button>
  );
}
