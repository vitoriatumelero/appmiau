import type { HTMLAttributes } from "react";
import styles from "./Badge.module.css";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "neutral" | "primary" | "success";
}

/** Etiqueta pequena para status e características (ex.: "Adotado", "Filhote"). */
export function Badge({ tone = "neutral", className, ...rest }: BadgeProps) {
  return <span className={[styles.badge, styles[tone], className].filter(Boolean).join(" ")} {...rest} />;
}
