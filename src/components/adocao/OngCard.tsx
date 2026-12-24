import Image from "next/image";
import type { OngDoc } from "@/models";
import styles from "./OngCard.module.css";

interface OngCardProps {
  ong: OngDoc;
}

/** Quem cuida do animal: logo, nome, endereço e redes da ONG. */
export function OngCard({ ong }: OngCardProps) {
  const redes = [
    ong.instagram && { texto: "Instagram", href: `https://instagram.com/${ong.instagram}` },
    ong.facebook && { texto: "Facebook", href: `https://facebook.com/${ong.facebook}` },
    ong.site && { texto: "Site", href: ong.site },
  ].filter((r): r is { texto: string; href: string } => Boolean(r));

  return (
    <section className={styles.ong} aria-labelledby="dados-ong">
      <div className={styles.head}>
        <div className={styles.logo}>
          {ong.logoUrl ? <Image src={ong.logoUrl} alt={`Logo da ${ong.nome}`} fill sizes="56px" unoptimized className={styles.logoImage} /> : <span aria-hidden="true">🏠</span>}
        </div>
        <div>
          <p className={styles.eyebrow}>Quem cuida dele(a)</p>
          <h2 id="dados-ong" className={styles.name}>
            {ong.nome}
          </h2>
        </div>
      </div>
      {ong.enderecoDoacoes && (
        <p className={styles.info}>
          <span className={styles.label}>Endereço</span>
          {ong.enderecoDoacoes}
        </p>
      )}
      {redes.length > 0 && (
        <ul className={styles.links} aria-label={`Redes da ${ong.nome}`}>
          {redes.map((rede) => (
            <li key={rede.texto}>
              <a href={rede.href} target="_blank" rel="noopener noreferrer">
                {rede.texto}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
