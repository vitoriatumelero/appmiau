"use client";

import { useId, useRef, type ChangeEvent } from "react";
import styles from "./ImageUpload.module.css";

interface ImageUploadProps {
  label: string;
  /** Endereço da imagem atual (prévia local ou já salva). */
  previewUrl?: string;
  placeholder?: string;
  accept?: string;
  hint?: string;
  error?: string;
  /** Formato da prévia: círculo (padrão, ideal para logos) ou retângulo (fotos de animais). */
  shape?: "round" | "wide";
  onSelect: (arquivo: File) => void;
  onRemove?: () => void;
}

export function ImageUpload({
  label,
  previewUrl,
  placeholder = "🐾",
  accept = "image/png,image/jpeg,image/webp",
  hint,
  error,
  shape = "round",
  onSelect,
  onRemove,
}: ImageUploadProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const descricao = [hint && !error ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");

  function aoEscolher(e: ChangeEvent<HTMLInputElement>) {
    const arquivo = e.target.files?.[0];
    if (arquivo) onSelect(arquivo);
    e.target.value = "";
  }

  return (
    <div className={styles.wrapper}>
      <span className={styles.label} id={`${id}-label`}>
        {label}
      </span>
      <div className={styles.row}>
        <div className={[styles.preview, shape === "wide" && styles.wide].filter(Boolean).join(" ")} aria-hidden="true">
          {previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={previewUrl} alt="" />
          ) : (
            placeholder
          )}
        </div>
        <div className={styles.actions}>
          <input
            ref={inputRef}
            id={id}
            type="file"
            accept={accept}
            className={styles.input}
            onChange={aoEscolher}
            aria-labelledby={`${id}-label`}
            aria-invalid={error ? true : undefined}
            aria-describedby={descricao || undefined}
          />
          <label htmlFor={id} className={styles.pick}>
            {previewUrl ? "Trocar imagem" : "Escolher imagem"}
          </label>
          {previewUrl && onRemove && (
            <button type="button" className={styles.remove} onClick={onRemove}>
              Remover
            </button>
          )}
        </div>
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
    </div>
  );
}
