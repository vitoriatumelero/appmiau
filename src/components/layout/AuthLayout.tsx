import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Card } from "@/components/ui";
import styles from "./AuthLayout.module.css";

interface AuthLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

/** Moldura das telas de entrada (cadastro, login, recuperação de senha). */
export function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <main className={styles.page}>
      <Link href="/" aria-label="MiAu, página inicial">
        <Image
          src="/assets/img/logomiau.png"
          alt="MiAu"
          width={120}
          height={117}
          priority
          className={styles.logo}
        />
      </Link>
      <div className={styles.content}>
        <Card>
          <header className={styles.header}>
            <h1 className={styles.title}>{title}</h1>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </header>
          {children}
        </Card>
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </main>
  );
}
