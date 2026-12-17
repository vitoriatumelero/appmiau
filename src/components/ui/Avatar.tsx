import Image from "next/image";
import styles from "./Avatar.module.css";

interface AvatarProps {
  /** Nome da pessoa: vira o texto alternativo e as iniciais quando não há foto. */
  nome: string;
  fotoUrl?: string;
  size?: "sm" | "md" | "lg";
}

const TAMANHOS = { sm: 40, md: 64, lg: 96 } as const;

/** Duas letras (primeiro e último nome) para quem não tem foto. */
export function iniciais(nome: string): string {
  const partes = nome.trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return "?";
  const primeira = partes[0][0];
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : "";
  return (primeira + ultima).toUpperCase();
}

/** Foto redonda de uma pessoa, com as iniciais como alternativa. */
export function Avatar({ nome, fotoUrl, size = "md" }: AvatarProps) {
  return (
    <span className={[styles.avatar, styles[size]].join(" ")}>
      {fotoUrl ? (
        <Image src={fotoUrl} alt={`Foto de ${nome}`} fill sizes={`${TAMANHOS[size]}px`} unoptimized className={styles.image} />
      ) : (
        <span aria-hidden="true">{iniciais(nome)}</span>
      )}
    </span>
  );
}
