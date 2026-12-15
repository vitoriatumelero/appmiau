import Image from "next/image";
import Link from "next/link";
import type { AnimalDoc } from "@/models";
import { EMOJI_ESPECIE, ROTULO_STATUS, resumoDoAnimal } from "@/lib/pets/rotulos";
import { temCuidadosEspeciais } from "@/lib/pets/ficha";
import { Badge } from "./Badge";
import styles from "./PetCard.module.css";

interface PetCardProps {
  animal: AnimalDoc;
  /** Destino ao tocar no cartão (opcional). */
  href?: string;
}

/** Cartão de um animal com foto, nome, resumo e status. */
export function PetCard({ animal, href }: PetCardProps) {
  const adotado = animal.status === "adotado";
  const conteudo = (
    <>
      <span className={styles.photo}>
        {animal.fotoUrl ? (
          <Image src={animal.fotoUrl} alt={`Foto de ${animal.nome}`} fill sizes="96px" unoptimized className={styles.image} />
        ) : (
          <span className={styles.placeholder} aria-hidden="true">
            {EMOJI_ESPECIE[animal.especie]}
          </span>
        )}
      </span>
      <span className={styles.body}>
        <span className={styles.name}>{animal.nome}</span>
        <span className={styles.summary}>{resumoDoAnimal(animal)}</span>
        <span className={styles.badges}>
          <Badge tone={adotado ? "success" : "primary"}>{ROTULO_STATUS[animal.status]}</Badge>
          {!animal.ficha && !adotado && <Badge>Ficha pendente</Badge>}
          {temCuidadosEspeciais(animal.ficha) && <Badge tone="primary">Cuidados especiais</Badge>}
        </span>
      </span>
    </>
  );
  const classe = [styles.card, adotado && styles.adopted, href && styles.link].filter(Boolean).join(" ");
  return href ? (
    <Link href={href} className={classe}>
      {conteudo}
    </Link>
  ) : (
    <div className={classe}>{conteudo}</div>
  );
}
