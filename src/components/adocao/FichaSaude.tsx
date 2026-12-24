import { cuidadosDoAnimal, itensDeSaude } from "@/lib/pets/saude";
import type { FichaPet } from "@/models";
import styles from "./FichaSaude.module.css";

interface FichaSaudeProps {
  ficha?: FichaPet;
  nome: string;
}

/** Ficha de saúde do animal em frases claras, com os cuidados escritos pela ONG. */
export function FichaSaude({ ficha, nome }: FichaSaudeProps) {
  const itens = itensDeSaude(ficha);
  const cuidados = cuidadosDoAnimal(ficha);
  return (
    <section className={styles.ficha} aria-labelledby="ficha-saude">
      <h2 id="ficha-saude" className={styles.title}>
        Saúde e cuidados
      </h2>
      {itens.length === 0 && !cuidados && <p className={styles.empty}>A ONG ainda não preencheu a ficha de saúde de {nome}. Pergunte pelo WhatsApp!</p>}
      {itens.length > 0 && (
        <ul className={styles.list}>
          {itens.map((item) => (
            <li key={item.rotulo} className={[styles.item, item.positivo && styles.positivo].filter(Boolean).join(" ")}>
              <span className={styles.icon} aria-hidden="true">
                {item.positivo ? "✅" : "💊"}
              </span>
              {item.rotulo}
            </li>
          ))}
        </ul>
      )}
      {cuidados && (
        <p className={styles.care}>
          <span className={styles.careTitle}>Cuidados necessários</span>
          {cuidados}
        </p>
      )}
    </section>
  );
}
