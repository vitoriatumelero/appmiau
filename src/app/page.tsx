import Image from "next/image";
import { LinkButton } from "@/components/ui";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <Image src="/assets/img/logomiau.png" alt="MiAu" width={160} height={156} priority />
      <h1 className={styles.title}>Adoção responsável começa com o match certo</h1>
      <p className={styles.text}>
        O MiAu conecta ONGs de proteção animal e adotantes pela compatibilidade entre o seu estilo
        de vida e as necessidades de cada animal.
      </p>
      <div className={styles.actions}>
        <LinkButton href="/cadastro" fullWidth>
          Criar conta
        </LinkButton>
        <LinkButton href="/login" variant="secondary" fullWidth>
          Já tenho conta
        </LinkButton>
      </div>
    </main>
  );
}
