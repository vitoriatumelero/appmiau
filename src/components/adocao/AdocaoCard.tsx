import Image from "next/image";
import { Badge, Button, LinkButton } from "@/components/ui";
import { CuidadosDestaque } from "./CuidadosDestaque";
import { SeloAfinidade } from "./SeloAfinidade";
import { ROTAS } from "@/lib/inicio/rotas";
import { EMOJI_ESPECIE, resumoDoAnimal } from "@/lib/pets/rotulos";
import { etiquetasDaFicha } from "@/lib/pets/ficha";
import type { AnimalComMatch } from "@/lib/compatibility";
import styles from "./AdocaoCard.module.css";

interface AdocaoCardProps {
  item: AnimalComMatch;
  /** Chamado ao tocar em "Não Interessado". */
  onNaoInteressado: (animalId: string) => void;
  ocupado?: boolean;
}

/** Cartão do feed: foto, selo de afinidade, motivos do match e as duas ações. */
export function AdocaoCard({ item, onNaoInteressado, ocupado }: AdocaoCardProps) {
  const { animal, match } = item;
  const etiquetas = etiquetasDaFicha(animal.ficha).slice(0, 3);
  return (
    <article className={styles.card} aria-labelledby={`pet-${animal.id}`}>
      <div className={styles.photo}>
        {animal.fotoUrl ? (
          <Image src={animal.fotoUrl} alt={`Foto de ${animal.nome}`} fill sizes="(min-width: 640px) 320px, 100vw" unoptimized className={styles.image} />
        ) : (
          <span className={styles.placeholder} aria-hidden="true">
            {EMOJI_ESPECIE[animal.especie]}
          </span>
        )}
        {match.selo && (
          <div className={styles.selo}>
            <SeloAfinidade selo={match.selo} score={match.score} />
          </div>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.head}>
          <h2 id={`pet-${animal.id}`} className={styles.name}>
            {animal.nome}
          </h2>
          <p className={styles.summary}>{resumoDoAnimal(animal)}</p>
        </div>

        {etiquetas.length > 0 && (
          <div className={styles.badges}>
            {etiquetas.map((e) => (
              <Badge key={e.texto} tone={e.tom}>
                {e.texto}
              </Badge>
            ))}
          </div>
        )}

        <CuidadosDestaque animal={animal} />

        {match.motivos.length > 0 && (
          <section className={styles.reasons} aria-label={`Por que ${animal.nome} combina com você`}>
            <h3 className={styles.reasonsTitle}>Por que combina</h3>
            <ul className={styles.list}>
              {match.motivos.slice(0, 3).map((motivo) => (
                <li key={motivo}>{motivo}</li>
              ))}
            </ul>
          </section>
        )}

        {match.alertas.length > 0 && (
          <p className={styles.alert}>
            <span aria-hidden="true">💡 </span>
            {match.alertas[0]}
          </p>
        )}

        <div className={styles.actions}>
          <LinkButton href={ROTAS.adotante.animal(animal.id)} fullWidth>
            Quero Adotar
          </LinkButton>
          <Button variant="secondary" fullWidth disabled={ocupado} onClick={() => onNaoInteressado(animal.id)} aria-label={`Não tenho interesse em ${animal.nome}`}>
            Não Interessado
          </Button>
        </div>
      </div>
    </article>
  );
}
