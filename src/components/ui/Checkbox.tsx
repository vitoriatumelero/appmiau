import type { InputHTMLAttributes } from "react";
import styles from "./Checkbox.module.css";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  /** Explicação curta exibida abaixo do rótulo. */
  description?: string;
  invalid?: boolean;
}

/** Caixa de seleção em cartão clicável, com rótulo e descrição opcional. */
export function Checkbox({ label, description, invalid, className, id, ...rest }: CheckboxProps) {
  const descId = description && id ? `${id}-desc` : undefined;
  return (
    <label className={[styles.wrapper, invalid && styles.invalid, className].filter(Boolean).join(" ")}>
      <input id={id} type="checkbox" className={styles.input} aria-describedby={descId} aria-invalid={invalid ? true : undefined} {...rest} />
      <span className={styles.box}>
        <span className={styles.mark} aria-hidden="true">
          ✓
        </span>
        <span className={styles.text}>
          <span className={styles.label}>{label}</span>
          {description && (
            <span id={descId} className={styles.description}>
              {description}
            </span>
          )}
        </span>
      </span>
    </label>
  );
}
