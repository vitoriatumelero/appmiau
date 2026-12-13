import styles from "./Skeleton.module.css";

interface SkeletonProps {
  /** Tamanho do bloco: linha de texto, título ou imagem. */
  size?: "line" | "title" | "image";
  className?: string;
}

/** Bloco cinza animado usado enquanto o conteúdo carrega. */
export function Skeleton({ size = "line", className }: SkeletonProps) {
  return <span className={[styles.skeleton, styles[size], className].filter(Boolean).join(" ")} aria-hidden="true" />;
}
