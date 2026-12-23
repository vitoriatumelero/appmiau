import type { Selo } from "@/lib/compatibility";
import { textoAfinidade } from "@/lib/adocao/textos";
import styles from "./SeloAfinidade.module.css";

interface SeloAfinidadeProps {
  selo: Selo;
  score: number;
}

const ICONE = { alta: "💖", boa: "💗", possivel: "🤍" } as const;

/** Selo do feed: rótulo da afinidade (ex.: "Combina muito com você") e o percentual. */
export function SeloAfinidade({ selo, score }: SeloAfinidadeProps) {
  return (
    <span className={[styles.selo, styles[selo.nivel]].join(" ")}>
      <span className={styles.icone} aria-hidden="true">
        {ICONE[selo.nivel]}
      </span>
      <span className={styles.texto}>
        <span className={styles.rotulo}>{selo.rotulo}</span>
        <span className={styles.percentual}>{textoAfinidade(score)}</span>
      </span>
    </span>
  );
}
