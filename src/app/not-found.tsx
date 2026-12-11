import Image from "next/image";
import { LinkButton } from "@/components/ui";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.page}>
      <Image src="/assets/img/logomiau.png" alt="MiAu" width={120} height={117} priority />
      <h1 className={styles.title}>Ops, essa página fugiu!</h1>
      <p className={styles.text}>
        Não encontramos o endereço que você procurou. Vamos voltar para um lugar conhecido?
      </p>
      <div className={styles.actions}>
        <LinkButton href="/inicio" fullWidth>
          Ir para o início
        </LinkButton>
      </div>
    </main>
  );
}
