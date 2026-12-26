import { cuidadosDoAnimal } from "@/lib/adocao/cuidados";
import type { AnimalDoc } from "@/models";
import styles from "./CuidadosDestaque.module.css";

interface CuidadosDestaqueProps {
  animal: AnimalDoc;
}

/** Caixa com a história e os cuidados de animais especiais, crônicos ou idosos; não aparece para os demais. */
export function CuidadosDestaque({ animal }: CuidadosDestaqueProps) {
  const cuidados = cuidadosDoAnimal(animal);
  if (!cuidados) return null;
  return (
    <section className={styles.box} aria-label={`Cuidados de ${animal.nome}`}>
      <h3 className={styles.title}>
        <span aria-hidden="true">💗 </span>Um cuidado a mais
      </h3>
      <ul className={styles.list}>
        {cuidados.linhas.map((linha) => (
          <li key={linha}>{linha}</li>
        ))}
      </ul>
      {cuidados.observacoes && <p className={styles.note}>“{cuidados.observacoes}”</p>}
    </section>
  );
}
