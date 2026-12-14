"use client";

import { useId } from "react";
import styles from "./OptionGroup.module.css";

export interface Option<T extends string> {
  value: T;
  label: string;
  icon?: string;
}

interface OptionGroupProps<T extends string> {
  legend: string;
  name?: string;
  options: Option<T>[];
  value: T | "";
  onChange: (value: T) => void;
  hint?: string;
  error?: string;
}

/** Escolha de uma opção entre poucas (botões de rádio acessíveis, com cartões clicáveis). */
export function OptionGroup<T extends string>({ legend, name, options, value, onChange, hint, error }: OptionGroupProps<T>) {
  const id = useId();
  const groupName = name ?? id;
  const descricao = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <fieldset className={[styles.group, error && styles.invalid].filter(Boolean).join(" ")} aria-describedby={descricao}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.options}>
        {options.map((opcao, i) => (
          <label key={opcao.value} className={styles.option}>
            <input
              type="radio"
              className={styles.input}
              name={groupName}
              value={opcao.value}
              checked={value === opcao.value}
              onChange={() => onChange(opcao.value)}
              aria-invalid={error && i === 0 ? true : undefined}
            />
            <span className={styles.card}>
              {opcao.icon && (
                <span className={styles.icon} aria-hidden="true">
                  {opcao.icon}
                </span>
              )}
              {opcao.label}
            </span>
          </label>
        ))}
      </div>
      {hint && !error && (
        <span id={`${id}-hint`} className={styles.hint}>
          {hint}
        </span>
      )}
      {error && (
        <span id={`${id}-error`} className={styles.error} role="alert">
          {error}
        </span>
      )}
    </fieldset>
  );
}
