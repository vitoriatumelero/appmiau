import styles from "./StepList.module.css";

interface Step {
  titulo: string;
  descricao: string;
}

interface StepListProps {
  steps: Step[];
  label?: string;
}

/** Lista numerada de passos, com linha de conexão entre os números. */
export function StepList({ steps, label }: StepListProps) {
  return (
    <ol className={styles.list} aria-label={label}>
      {steps.map((step, i) => (
        <li key={step.titulo} className={styles.item}>
          <span className={styles.number} aria-hidden="true">
            {i + 1}
          </span>
          <div className={styles.body}>
            <h3 className={styles.title}>{step.titulo}</h3>
            <p className={styles.text}>{step.descricao}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
