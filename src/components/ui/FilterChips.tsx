"use client";

import { useId } from "react";
import styles from "./FilterChips.module.css";

export interface FilterChip<T extends string> {
  value: T;
  label: string;
  icon?: string;
  /** Quantidade mostrada ao lado do rótulo. */
  count?: number;
  /** Texto completo para leitores de tela (ex.: "Idosos: 2 animais"). */
  ariaLabel?: string;
}

interface FilterChipsProps<T extends string> {
  legend: string;
  chips: FilterChip<T>[];
  value: T;
  onChange: (value: T) => void;
}

/** Filtros rápidos em forma de etiquetas clicáveis; usa botões de rádio reais e rola na horizontal no celular. */
export function FilterChips<T extends string>({ legend, chips, value, onChange }: FilterChipsProps<T>) {
  const name = useId();
  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.chips}>
        {chips.map((chip) => (
          <label key={chip.value} className={styles.chip}>
            <input
              type="radio"
              className={styles.input}
              name={name}
              value={chip.value}
              checked={value === chip.value}
              onChange={() => onChange(chip.value)}
              aria-label={chip.ariaLabel}
            />
            <span className={styles.face}>
              {chip.icon && (
                <span aria-hidden="true">{chip.icon}</span>
              )}
              {chip.label}
              {chip.count !== undefined && (
                <span className={styles.count} aria-hidden="true">
                  {chip.count}
                </span>
              )}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
