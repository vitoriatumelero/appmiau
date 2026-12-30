"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CampanhaCard } from "@/components/campanhas/CampanhaCard";
import { Alert, Button, EmptyState, FilterChips, LinkButton, Skeleton } from "@/components/ui";
import { hojeIso } from "@/lib/campanhas/datas";
import { contarPorTipo, filtrarCampanhas, organizarMural, type FiltroCampanha } from "@/lib/campanhas/mural";
import { AVISO_CAMPANHA_PUBLICADA, AVISO_CAMPANHA_REMOVIDA, textoQuantidadeCampanhas } from "@/lib/campanhas/textos";
import { TIPOS_CAMPANHA } from "@/lib/campanhas/tipos";
import { ROTAS } from "@/lib/inicio/rotas";
import type { CampanhaDoc } from "@/models";
import { observarSessao } from "@/services/auth";
import { listarCampanhas, removerCampanha } from "@/services/campanhas";
import { friendlyMessage } from "@/services/firebase";
import { lerPerfilOng } from "@/services/ongs";
import styles from "./page.module.css";

type Estado = "carregando" | "pronto";

export default function CampanhasPage() {
  const router = useRouter();
  const [estado, setEstado] = useState<Estado>("carregando");
  const [campanhas, setCampanhas] = useState<CampanhaDoc[]>([]);
  const [uid, setUid] = useState("");
  const [ehOng, setEhOng] = useState(false);
  const [erro, setErro] = useState("");
  const [aviso, setAviso] = useState("");
  const [filtro, setFiltro] = useState<FiltroCampanha>("todas");
  const [removendo, setRemovendo] = useState("");
  const [hoje] = useState(() => hojeIso());

  useEffect(() => {
    let cancelado = false;
    let cancelar = () => {};
    // A tela de publicar volta para cá com ?publicada=1 para mostrar a confirmação.
    if (new URLSearchParams(window.location.search).get("publicada") === "1") queueMicrotask(() => !cancelado && setAviso(AVISO_CAMPANHA_PUBLICADA));
    try {
      cancelar = observarSessao((user) => {
        if (cancelado) return;
        if (!user) {
          router.replace(ROTAS.login);
          return;
        }
        setUid(user.uid);
        Promise.all([listarCampanhas(), lerPerfilOng(user.uid)])
          .then(([lista, perfil]) => {
            if (cancelado) return;
            setCampanhas(lista);
            setEhOng(Boolean(perfil));
            setEstado("pronto");
          })
          .catch((err) => {
            if (cancelado) return;
            setErro(friendlyMessage(err));
            setEstado("pronto");
          });
      });
    } catch (err) {
      queueMicrotask(() => {
        if (cancelado) return;
        setErro(friendlyMessage(err));
        setEstado("pronto");
      });
    }
    return () => {
      cancelado = true;
      cancelar();
    };
  }, [router]);

  const contagem = useMemo(() => contarPorTipo(campanhas), [campanhas]);
  const mural = useMemo(() => organizarMural(filtrarCampanhas(campanhas, filtro), hoje), [campanhas, filtro, hoje]);
  const visiveis = mural.abertas.length + mural.encerradas.length;

  async function remover(campanha: CampanhaDoc) {
    if (!window.confirm(`Remover "${campanha.titulo}" do mural?`)) return;
    setRemovendo(campanha.id);
    setErro("");
    try {
      await removerCampanha(campanha.id);
      setCampanhas((atual) => atual.filter((c) => c.id !== campanha.id));
      setAviso(AVISO_CAMPANHA_REMOVIDA);
    } catch (err) {
      setErro(friendlyMessage(err));
    } finally {
      setRemovendo("");
    }
  }

  const cartao = (c: CampanhaDoc, encerrada: boolean) => (
    <li key={c.id}>
      <CampanhaCard campanha={c} encerrada={encerrada} removendo={removendo === c.id} onRemover={c.ongUid === uid ? () => remover(c) : undefined} />
    </li>
  );

  if (estado === "carregando") {
    return (
      <main className={styles.page} aria-busy="true">
        <p className={styles.srOnly} role="status">
          Carregando o mural de campanhas...
        </p>
        <div className={styles.content}>
          <Skeleton size="title" />
          <Skeleton size="image" />
          <Skeleton size="line" />
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Mural</p>
        <h1 className={styles.title}>Campanhas e eventos</h1>
        <p className={styles.lead}>Feiras de adoção, mutirões de castração e pedidos de ajuda. Participe e espalhe para os amigos!</p>
        <div className={styles.headerAction}>
          {ehOng && <LinkButton href={ROTAS.ong.novaCampanha}>📣 Publicar campanha</LinkButton>}
          <LinkButton href={ehOng ? ROTAS.ong.painel : ROTAS.adotante.feed} variant="ghost">
            Voltar
          </LinkButton>
        </div>
      </header>
      <div className={styles.content}>
        {aviso && <Alert tone="success">{aviso}</Alert>}
        {erro && (
          <div className={styles.retry}>
            <Alert>{erro}</Alert>
            <Button variant="secondary" onClick={() => window.location.reload()}>
              Tentar novamente
            </Button>
          </div>
        )}
        {!erro && campanhas.length > 0 && (
          <>
            <FilterChips
              legend="Filtrar campanhas por tipo"
              value={filtro}
              onChange={setFiltro}
              chips={[
                { value: "todas", label: "Todas", icon: "📌", count: contagem.todas, ariaLabel: `Todas: ${contagem.todas}` },
                ...TIPOS_CAMPANHA.map((t) => ({ value: t.value, label: t.label, icon: t.icon, count: contagem[t.value], ariaLabel: `${t.label}: ${contagem[t.value]}` })),
              ]}
            />
            <p className={styles.count} role="status">
              {textoQuantidadeCampanhas(visiveis)}
            </p>
          </>
        )}
        {!erro && campanhas.length === 0 && (
          <EmptyState
            icon="📣"
            title="O mural ainda está vazio"
            description="Quando as ONGs publicarem feiras de adoção, mutirões e campanhas, elas aparecem aqui."
            action={ehOng ? <LinkButton href={ROTAS.ong.novaCampanha}>Publicar a primeira campanha</LinkButton> : <LinkButton href={ROTAS.adotante.feed} variant="secondary">Voltar ao feed</LinkButton>}
          />
        )}
        {!erro && campanhas.length > 0 && visiveis === 0 && (
          <EmptyState icon="🔍" title="Nada nesse tipo por enquanto" description="Tente outro filtro para ver o que está acontecendo." action={<Button onClick={() => setFiltro("todas")}>Ver todas</Button>} />
        )}
        {mural.abertas.length > 0 && (
          <section className={styles.group} aria-labelledby="titulo-abertas">
            <h2 id="titulo-abertas" className={styles.groupTitle}>Acontecendo em breve</h2>
            <ul className={styles.list}>{mural.abertas.map((c) => cartao(c, false))}</ul>
          </section>
        )}
        {mural.encerradas.length > 0 && (
          <section className={styles.group} aria-labelledby="titulo-encerradas">
            <h2 id="titulo-encerradas" className={styles.groupTitle}>Já aconteceram</h2>
            <ul className={styles.list}>{mural.encerradas.map((c) => cartao(c, true))}</ul>
          </section>
        )}
      </div>
    </main>
  );
}
