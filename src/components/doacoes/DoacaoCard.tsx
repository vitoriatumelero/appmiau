import Image from "next/image";
import type { OngDoc } from "@/models";
import { AVISO_ENDERECO_COPIADO, AVISO_PIX_COPIADO, AVISO_PIX_FALHOU, linkMapa } from "@/lib/doacoes/textos";
import { Card, CopyButton, LinkButton } from "@/components/ui";
import styles from "./DoacaoCard.module.css";

interface DoacaoCardProps {
  ong: OngDoc;
}

/** Cartão de uma ONG com a chave Pix e o endereço para doações físicas. */
export function DoacaoCard({ ong }: DoacaoCardProps) {
  const pix = ong.chavePix?.trim();
  const endereco = ong.enderecoDoacoes?.trim();

  return (
    <Card>
      <article className={styles.card} aria-labelledby={`ong-${ong.uid}`}>
        <div className={styles.head}>
          <div className={styles.logo}>
            {ong.logoUrl ? <Image src={ong.logoUrl} alt={`Logo da ${ong.nome}`} fill sizes="56px" unoptimized className={styles.logoImage} /> : <span aria-hidden="true">🏠</span>}
          </div>
          <h2 id={`ong-${ong.uid}`} className={styles.name}>
            {ong.nome}
          </h2>
        </div>
        <div className={styles.section}>
          <p className={styles.label}>Doe com Pix</p>
          {pix ? (
            <>
              <p className={styles.value}>{pix}</p>
              <CopyButton texto={pix} avisoCopiado={AVISO_PIX_COPIADO} avisoErro={AVISO_PIX_FALHOU} ariaLabel={`Copiar a chave Pix da ${ong.nome}`}>
                Copiar chave Pix
              </CopyButton>
            </>
          ) : (
            <p className={styles.empty}>Esta ONG ainda não informou uma chave Pix.</p>
          )}
        </div>
        <div className={styles.section}>
          <p className={styles.label}>Entrega de ração, remédios e cobertores</p>
          {endereco ? (
            <>
              <p className={styles.address}>{endereco}</p>
              <div className={styles.actions}>
                <CopyButton texto={endereco} avisoCopiado={AVISO_ENDERECO_COPIADO} avisoErro={AVISO_PIX_FALHOU} ariaLabel={`Copiar o endereço da ${ong.nome}`}>
                  Copiar endereço
                </CopyButton>
                <LinkButton href={linkMapa(endereco)} variant="ghost" external>
                  Ver no mapa
                </LinkButton>
              </div>
            </>
          ) : (
            <p className={styles.empty}>Combine a entrega pelo WhatsApp da ONG.</p>
          )}
        </div>
      </article>
    </Card>
  );
}
