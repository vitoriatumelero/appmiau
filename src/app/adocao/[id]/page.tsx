"use client";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { BarraAdotar } from "@/components/adocao/BarraAdotar";
import { FichaSaude } from "@/components/adocao/FichaSaude";
import { OngCard } from "@/components/adocao/OngCard";
import { SeloAfinidade } from "@/components/adocao/SeloAfinidade";
import { Alert, Badge, Button, EmptyState, LinkButton, Skeleton } from "@/components/ui";
import { calcularCompatibilidade } from "@/lib/compatibility";
import { linkAdocao } from "@/lib/adocao/whatsappOng";
import { perfilParaMatch } from "@/lib/adocao/perfilMatch";
import { ROTAS } from "@/lib/inicio/rotas";
import { etiquetasDaFicha } from "@/lib/pets/ficha";
import { tracosDoAnimal } from "@/lib/pets/personalidade";
import { EMOJI_ESPECIE, resumoDoAnimal } from "@/lib/pets/rotulos";
import type { AdotanteDoc, AnimalDoc, OngDoc } from "@/models";
import { lerAdotante } from "@/services/adotantes";
import { lerAnimal } from "@/services/animais";
import { observarSessao } from "@/services/auth";
import { lerInteresse, registrarInteresse } from "@/services/interesses";
import { lerPerfilOng } from "@/services/ongs";
import { friendlyMessage } from "@/services/firebase";
import styles from "./page.module.css";

export default function AnimalPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const [carregando, setCarregando] = useState(true);
  const [animal, setAnimal] = useState<AnimalDoc | null>(null);
  const [ong, setOng] = useState<OngDoc | null>(null);
  const [adotante, setAdotante] = useState<AdotanteDoc | null>(null);
  const [interessado, setInteressado] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let cancelado = false;
    let cancelar = () => {};
    const falhar = (err: unknown) => {
      if (cancelado) return;
      setErro(friendlyMessage(err));
      setCarregando(false);
    };
    try {
      cancelar = observarSessao((user) => {
        if (cancelado) return;
        if (!user) {
          router.replace(ROTAS.login);
          return;
        }
        lerAnimal(id)
          .then(async (doc) => {
            // A ONG, o perfil de quem adota e o interesse já registrado dependem do animal.
            const [perfilOng, perfil, interesse] = doc
              ? await Promise.all([lerPerfilOng(doc.ongUid), lerAdotante(user.uid), lerInteresse(user.uid, doc.id)])
              : [null, null, null];
            if (cancelado) return;
            if (doc && !perfil) {
              router.replace(ROTAS.adotante.perfil);
              return;
            }
            setAnimal(doc);
            setOng(perfilOng);
            setAdotante(perfil);
            setInteressado(!!interesse);
            setCarregando(false);
          })
          .catch(falhar);
      });
    } catch (err) {
      queueMicrotask(() => falhar(err));
    }
    return () => {
      cancelado = true;
      cancelar();
    };
  }, [id, router]);

  // O link abre na hora; o registro do interesse acontece em paralelo, sem travar a conversa.
  function registrar() {
    if (!animal || !adotante || interessado) return;
    setInteressado(true);
    registrarInteresse(adotante.uid, animal).catch((err) => {
      setInteressado(false);
      setErro(friendlyMessage(err));
    });
  }

  const match = useMemo(() => (animal && adotante ? calcularCompatibilidade(animal, perfilParaMatch(adotante)) : null), [animal, adotante]);

  if (carregando) {
    return (
      <main className={styles.page} aria-busy="true">
        <p className={styles.srOnly} role="status">
          Carregando o animal...
        </p>
        <div className={styles.content}>
          <Skeleton size="image" />
          <Skeleton size="title" />
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <LinkButton href={ROTAS.adotante.feed} variant="ghost">
          ← Voltar para a lista
        </LinkButton>
        {erro && (
          <div className={styles.retry}>
            <Alert>{erro}</Alert>
            <Button variant="secondary" onClick={() => window.location.reload()}>
              Tentar novamente
            </Button>
          </div>
        )}
        {!animal && !erro && (
          <EmptyState icon="🔍" title="Não encontramos este animal" description="Ele pode ter sido adotado ou o link está incorreto." action={<LinkButton href={ROTAS.adotante.feed}>Ver outros animais</LinkButton>} />
        )}
        {animal && (
          <article className={styles.card}>
            <div className={styles.photo}>
              {animal.fotoUrl ? (
                <Image src={animal.fotoUrl} alt={`Foto de ${animal.nome}`} fill sizes="(min-width: 640px) 560px, 100vw" unoptimized className={styles.image} />
              ) : (
                <span className={styles.placeholder} aria-hidden="true">
                  {EMOJI_ESPECIE[animal.especie]}
                </span>
              )}
            </div>
            <div className={styles.body}>
              {animal.status === "adotado" && <p className={styles.adopted}>🎉 {animal.nome} já encontrou uma família.</p>}
              <h1 className={styles.name}>{animal.nome}</h1>
              <p className={styles.summary}>{resumoDoAnimal(animal)}</p>
              <div className={styles.badges}>
                {etiquetasDaFicha(animal.ficha).map((e) => (
                  <Badge key={e.texto} tone={e.tom}>
                    {e.texto}
                  </Badge>
                ))}
              </div>
              <p className={styles.description}>{animal.descricao}</p>
              {match && (
                <section className={styles.section} aria-labelledby="afinidade">
                  <h2 id="afinidade" className={styles.sectionTitle}>
                    Por que combina com você
                  </h2>
                  {match.selo && <SeloAfinidade selo={match.selo} score={match.score} />}
                  {match.motivos.length > 0 && (
                    <ul className={styles.reasons}>
                      {match.motivos.map((motivo) => (
                        <li key={motivo}>{motivo}</li>
                      ))}
                    </ul>
                  )}
                  {match.alertas.map((alerta) => (
                    <p key={alerta} className={styles.attention}>
                      <span aria-hidden="true">💡 </span>
                      {alerta}
                    </p>
                  ))}
                  {!match.compativel && (
                    <Alert>
                      {animal.nome} não atende a algo que você marcou como necessário: {match.bloqueios.join(" ")} Você ainda pode conversar com a ONG.
                    </Alert>
                  )}
                  {match.compativel && match.motivos.length === 0 && match.alertas.length === 0 && (
                    <p className={styles.muted}>Responda os formulários de preferências e estilo de vida para ver o quanto vocês combinam.</p>
                  )}
                </section>
              )}
              <section className={styles.section} aria-labelledby="personalidade">
                <h2 id="personalidade" className={styles.sectionTitle}>
                  Jeito de ser
                </h2>
                <dl className={styles.traits}>
                  {tracosDoAnimal(animal).map((traco) => (
                    <div key={traco.titulo} className={styles.trait}>
                      <dt className={styles.traitName}>{traco.titulo}</dt>
                      <dd className={styles.traitValue}>
                        <strong>{traco.valor}</strong>
                        <span>{traco.detalhe}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
              <FichaSaude ficha={animal.ficha} nome={animal.nome} />
              {ong ? (
                <OngCard ong={ong} />
              ) : (
                <p className={styles.muted}>Os dados da ONG responsável não estão disponíveis no momento.</p>
              )}
            </div>
          </article>
        )}
      </div>
      {animal && animal.status === "disponivel" && adotante && (
        <BarraAdotar nome={animal.nome} href={linkAdocao(ong?.whatsapp, adotante.nome, animal.nome)} interessado={interessado} onInteresse={registrar} />
      )}
    </main>
  );
}
