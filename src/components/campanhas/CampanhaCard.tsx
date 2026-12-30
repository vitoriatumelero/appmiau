import Image from "next/image";
import type { CampanhaDoc } from "@/models";
import { Badge, Button, Card, CopyButton, LinkButton } from "@/components/ui";
import { partesDoSelo } from "@/lib/campanhas/datas";
import { textoQuando } from "@/lib/campanhas/textos";
import { infoDoTipo } from "@/lib/campanhas/tipos";
import { linkMapa } from "@/lib/doacoes/textos";
import styles from "./CampanhaCard.module.css";

interface CampanhaCardProps {
  campanha: CampanhaDoc;
  /** Cartão de um evento que já aconteceu: aparece mais apagado. */
  encerrada?: boolean;
  /** Mostra o botão de remover (só para a ONG que publicou). */
  onRemover?: () => void;
  removendo?: boolean;
}

/** Cartão do mural: tipo, data, foto, descrição, local e quem publicou. */
export function CampanhaCard({ campanha, encerrada, onRemover, removendo }: CampanhaCardProps) {
  const tipo = infoDoTipo(campanha.tipo);
  const selo = partesDoSelo(campanha.data);
  const urgente = campanha.tipo === "campanha_emergencial";
  const tituloId = `campanha-${campanha.id}`;

  return (
    <Card className={encerrada ? styles.encerrada : undefined}>
      <article className={styles.card} aria-labelledby={tituloId} aria-describedby={`${tituloId}-detalhes`}>
        {campanha.fotoUrl && (
          <div className={styles.foto}>
            <Image src={campanha.fotoUrl} alt={`Divulgação: ${campanha.titulo}`} fill sizes="(min-width: 640px) 440px, 100vw" unoptimized className={styles.fotoImg} />
          </div>
        )}
        <div className={styles.head}>
          {selo && (
            <div className={styles.selo} aria-hidden="true">
              <span className={styles.seloDia}>{selo.dia}</span>
              <span className={styles.seloMes}>{selo.mes}</span>
            </div>
          )}
          <div className={styles.titulos}>
            <span className={[styles.tipo, urgente ? styles.urgente : ""].filter(Boolean).join(" ")}>
              <span aria-hidden="true">{tipo.icon}</span> {tipo.label}
            </span>
            {encerrada && <Badge tone="neutral">Já aconteceu</Badge>}
            <h2 id={tituloId} className={styles.titulo}>
              {campanha.titulo}
            </h2>
            <p className={styles.ong}>Publicado por {campanha.ongNome}</p>
          </div>
        </div>
        <p className={styles.descricao}>{campanha.descricao}</p>
        <dl id={`${tituloId}-detalhes`} className={styles.detalhes}>
          <div>
            <dt>Quando</dt>
            <dd>{encerrada ? `Aconteceu em ${textoQuando(campanha)}` : textoQuando(campanha)}</dd>
          </div>
          <div>
            <dt>Onde</dt>
            <dd>{campanha.local}</dd>
          </div>
        </dl>
        <div className={styles.acoes}>
          <LinkButton href={linkMapa(campanha.local)} variant="secondary" external>
            Ver no mapa
          </LinkButton>
          <CopyButton texto={campanha.local} avisoCopiado="Endereço copiado!" avisoErro="Não deu para copiar. Selecione o endereço e copie manualmente." ariaLabel={`Copiar o local de ${campanha.titulo}`}>
            Copiar local
          </CopyButton>
          {onRemover && (
            <Button variant="ghost" onClick={onRemover} loading={removendo} aria-label={`Remover a campanha ${campanha.titulo}`}>
              Remover
            </Button>
          )}
        </div>
      </article>
    </Card>
  );
}
