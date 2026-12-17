import { contarAtencoes, motivoDevolucao, resumirResponsabilidade } from "@/lib/adotantes/responsabilidade";
import type { Interessado } from "@/lib/adotantes/interessados";
import { linkWhatsapp, mensagemParaAdotante } from "@/lib/adotantes/whatsapp";
import { dataCurta } from "@/lib/adotantes/textos";
import { formatarTelefone } from "@/lib/ong/contato";
import { Avatar } from "../ui/Avatar";
import { Badge } from "../ui/Badge";
import { LinkButton } from "../ui/Button";
import styles from "./InteressadoCard.module.css";

interface InteressadoCardProps {
  interessado: Interessado;
}

/** Cartão de triagem: quem é a pessoa, quais pets quer, bio e respostas de responsabilidade. */
export function InteressadoCard({ interessado }: InteressadoCardProps) {
  const { adotante, animais } = interessado;
  const respostas = adotante.responsabilidade;
  const itens = respostas ? resumirResponsabilidade(respostas) : [];
  const atencoes = contarAtencoes(itens);
  const motivo = respostas ? motivoDevolucao(respostas) : null;
  const bio = adotante.bio.trim();
  const data = dataCurta(interessado.ultimoInteresse);
  const whatsapp = linkWhatsapp(
    adotante.whatsapp,
    mensagemParaAdotante(
      adotante.nome,
      animais.map((a) => a.nome),
    ),
  );

  return (
    <article className={styles.card} aria-label={`Interessado: ${adotante.nome}`}>
      <div className={styles.head}>
        <Avatar nome={adotante.nome} fotoUrl={adotante.fotoUrl} />
        <div className={styles.identity}>
          <h3 className={styles.name}>{adotante.nome}</h3>
          <span className={styles.phone}>{formatarTelefone(adotante.whatsapp)}</span>
          {data && <span className={styles.date}>Interesse em {data}</span>}
        </div>
      </div>

      <div className={styles.pets}>
        <span className={styles.petsLabel}>Quer conhecer:</span>
        {animais.map((animal) => (
          <Badge key={animal.id} tone="primary">
            🐾 {animal.nome}
          </Badge>
        ))}
      </div>

      {bio ? <p className={styles.bio}>{bio}</p> : <p className={styles.noBio}>Esta pessoa ainda não escreveu uma bio.</p>}

      <details className={styles.details}>
        <summary className={styles.summary}>
          <span>
            Respostas de responsabilidade
            {respostas && (
              <>
                {" "}
                <Badge tone={atencoes ? "neutral" : "success"}>{atencoes ? `${atencoes} para conversar` : "Tudo certo"}</Badge>
              </>
            )}
          </span>
        </summary>
        {respostas ? (
          <>
            <dl className={styles.answers}>
              {itens.map((item) => (
                <div key={item.id} className={[styles.answer, item.atencao && styles.answerAlert].filter(Boolean).join(" ")}>
                  <dt className={styles.question}>{item.pergunta}</dt>
                  <dd className={styles.reply}>{item.resposta}</dd>
                </div>
              ))}
            </dl>
            {motivo && (
              <div className={styles.reason}>
                <span className={styles.reasonTitle}>Motivo que a faria devolver:</span>
                <p className={styles.reasonText}>{motivo}</p>
              </div>
            )}
          </>
        ) : (
          <p className={styles.noForm}>Esta pessoa ainda não respondeu o questionário de responsabilidade.</p>
        )}
      </details>

      {whatsapp && (
        <div className={styles.actions}>
          <LinkButton href={whatsapp} external>
            Conversar no WhatsApp
          </LinkButton>
        </div>
      )}
    </article>
  );
}
