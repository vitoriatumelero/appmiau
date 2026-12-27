import { ITENS_DOACAO } from "@/lib/doacoes/itens";
import styles from "./ItensDoacao.module.css";

/** Ideias do que levar para as ONGs além da doação em dinheiro. */
export function ItensDoacao() {
  return (
    <section className={styles.box} aria-labelledby="itens-doacao">
      <h2 id="itens-doacao" className={styles.title}>
        O que você pode levar
      </h2>
      <ul className={styles.list}>
        {ITENS_DOACAO.map((item) => (
          <li key={item.titulo} className={styles.item}>
            <span className={styles.icon} aria-hidden="true">
              {item.icone}
            </span>
            <div>
              <p className={styles.name}>{item.titulo}</p>
              <p className={styles.text}>{item.descricao}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
