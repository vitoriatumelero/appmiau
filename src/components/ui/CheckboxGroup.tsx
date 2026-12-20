"use client";

import { useId } from "react";
import styles from "./CheckboxGroup.module.css";

export interface CheckboxOption<T extends string> {
  value: T;
  label: string;
  description?: string;
}

interface CheckboxGroupProps<T extends string> {
  legend: string;
  options: CheckboxOption<T>[];
  value: T[];
  onChange: (value: T[]) => void;
  hint?: string;
  error?: string;
}

/** Escolha de várias opções entre poucas (caixas de seleção em cartões, dentro de um fieldset). */
export function CheckboxGroup<T extends string>({ legend, options, value, onChange, hint, error }: CheckboxGroupProps<T>) {
  const id = useId();
  const descricao = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  function alternar(opcao: T) {
    onChange(value.includes(opcao) ? value.filter((v) => v !== opcao) : [...value, opcao]);
  }

  return (
    <fieldset className={[styles.group, error && styles.invalid].filter(Boolean).join(" ")} aria-describedby={descricao}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.options}>
        {options.map((opcao, i) => (
          <label key={opcao.value} className={styles.option}>
            <input
              type="checkbox"
              className={styles.input}
              checked={value.includes(opcao.value)}
              onChange={() => alternar(opcao.value)}
              aria-invalid={error && i === 0 ? true : undefined}
            />
            <span className={styles.card}>
              <span className={styles.label}>{opcao.label}</span>
              {opcao.description && <span className={styles.description}>{opcao.description}</span>}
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
