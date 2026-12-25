import { LinkButton } from "@/components/ui";
import styles from "./BarraAdotar.module.css";

interface BarraAdotarProps {
  nome: string;
  /** Link do WhatsApp da ONG; null quando a ONG não tem número válido. */
  href: string | null;
  /** O interesse já está registrado para a ONG. */
  interessado: boolean;
  /** Chamado ao tocar no botão, para registrar o interesse. */
  onInteresse: () => void;
}

/** Barra fixa no rodapé do perfil com o botão de 1 clique para o WhatsApp da ONG. */
export function BarraAdotar({ nome, href, interessado, onInteresse }: BarraAdotarProps) {
  if (!href) {
    return (
      <div className={styles.barra}>
        <p className={styles.aviso} role="status">
          <span className={styles.avisoIcone} aria-hidden="true">
            💬
          </span>
          A ONG ainda não tem um WhatsApp válido cadastrado. Tente de novo mais tarde.
        </p>
      </div>
    );
  }
  return (
    <div className={styles.barra}>
      <LinkButton href={href} external fullWidth onClick={onInteresse}>
        {interessado ? `Conversar sobre ${nome}` : "Adotar / Me Interessei"}
        <span className={styles.srOnly}> (abre o WhatsApp da ONG em outra aba)</span>
      </LinkButton>
      <p className={styles.status} role="status">
        {interessado ? <span className={styles.registrado}>✓ A ONG já sabe do seu interesse em {nome}.</span> : "Abrimos o WhatsApp da ONG e avisamos que você se interessou."}
      </p>
    </div>
  );
}
