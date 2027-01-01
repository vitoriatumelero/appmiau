import Image from "next/image";
import type { PerdidoDoc } from "@/models";
import { Badge, Button, Card, LinkButton } from "@/components/ui";
import { linkWhatsapp } from "@/lib/adotantes/whatsapp";
import { linkMapa } from "@/lib/doacoes/textos";
import { mensagemDeContato, textoQuandoVisto, tituloDoAviso } from "@/lib/perdidos/textos";
import { infoDaEspecie, infoDaSituacao } from "@/lib/perdidos/tipos";
import styles from "./PerdidoCard.module.css";

interface PerdidoCardProps {
  aviso: PerdidoDoc;
  /** Mostra os botões de quem publicou: marcar como resolvido e remover. */
  onResolver?: () => void;
  onRemover?: () => void;
  ocupado?: boolean;
}

/** Cartão do mural: foto, situação, descrição, bairro e botão de falar no WhatsApp. */
export function PerdidoCard({ aviso, onResolver, onRemover, ocupado }: PerdidoCardProps) {
  const situacao = infoDaSituacao(aviso.situacao);
  const especie = infoDaEspecie(aviso.especie);
  const titulo = tituloDoAviso(aviso);
  const tituloId = `perdido-${aviso.id}`;
  const whatsapp = linkWhatsapp(aviso.contato, mensagemDeContato(aviso));

  return (
    <Card className={aviso.resolvido ? styles.resolvido : undefined}>
      <article className={styles.card} aria-labelledby={tituloId} aria-describedby={`${tituloId}-detalhes`}>
        <div className={[styles.foto, aviso.fotoUrl ? "" : styles.semFoto].filter(Boolean).join(" ")}>
          {aviso.fotoUrl ? (
            <Image src={aviso.fotoUrl} alt={`Foto do aviso: ${titulo}`} fill sizes="(min-width: 640px) 440px, 100vw" unoptimized className={styles.fotoImg} />
          ) : (
            <span aria-hidden="true">{especie.icon}</span>
          )}
        </div>
        <div className={styles.topo}>
          <span className={[styles.situacao, aviso.situacao === "encontrado" ? styles.achado : ""].filter(Boolean).join(" ")}>
            <span aria-hidden="true">{situacao.icon}</span> {aviso.situacao === "perdido" ? "Perdido" : "Encontrado"}
          </span>
          <Badge tone="neutral">{especie.label}</Badge>
          {aviso.resolvido && <Badge tone="success">Resolvido 💖</Badge>}
        </div>
        <div>
          <h2 id={tituloId} className={styles.titulo}>
            {titulo}
          </h2>
          <p className={styles.autor}>Publicado por {aviso.autorNome}</p>
        </div>
        <p className={styles.descricao}>{aviso.descricao}</p>
        <dl id={`${tituloId}-detalhes`} className={styles.detalhes}>
          <div>
            <dt>Onde</dt>
            <dd>{aviso.bairro}</dd>
          </div>
          <div>
            <dt>Quando</dt>
            <dd>{textoQuandoVisto(aviso)}</dd>
          </div>
        </dl>
        <div className={styles.acoes}>
          {whatsapp && !aviso.resolvido && (
            <LinkButton href={whatsapp} external>
              💬 Falar no WhatsApp
            </LinkButton>
          )}
          <LinkButton href={linkMapa(aviso.bairro)} variant="secondary" external>
            Ver no mapa
          </LinkButton>
          {onResolver && !aviso.resolvido && (
            <Button variant="secondary" onClick={onResolver} loading={ocupado} aria-label={`Marcar como resolvido: ${titulo}`}>
              Já foi resolvido
            </Button>
          )}
          {onRemover && (
            <Button variant="ghost" onClick={onRemover} loading={ocupado} aria-label={`Remover o aviso: ${titulo}`}>
              Remover
            </Button>
          )}
        </div>
      </article>
    </Card>
  );
}
