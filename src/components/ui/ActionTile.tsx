import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./ActionTile.module.css";

interface ActionTileProps {
  href: string;
  icon: ReactNode;
  title: string;
  description: string;
}

/** Atalho em formato de cartão para uma área do app (cadastrar pet, ver adotantes...). */
export function ActionTile({ href, icon, title, description }: ActionTileProps) {
  return (
    <Link href={href} className={styles.tile}>
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      <span className={styles.title}>{title}</span>
      <span className={styles.text}>{description}</span>
    </Link>
  );
}
