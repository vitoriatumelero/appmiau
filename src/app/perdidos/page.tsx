"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { PerdidoCard } from "@/components/perdidos/PerdidoCard";
import { Alert, Button, EmptyState, FilterChips, LinkButton, Skeleton, TextField } from "@/components/ui";
import { ROTAS } from "@/lib/inicio/rotas";
import { buscarPerdidos, contarPerdidos, filtrarPerdidos, organizarPerdidos, type FiltroPerdido } from "@/lib/perdidos/mural";
import { AVISO_PERDIDO_PUBLICADO, AVISO_PERDIDO_REMOVIDO, AVISO_PERDIDO_RESOLVIDO, textoQuantidadePerdidos } from "@/lib/perdidos/textos";
import { SITUACOES } from "@/lib/perdidos/tipos";
import type { PerdidoDoc } from "@/models";
import { observarSessao } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import { lerPerfilOng } from "@/services/ongs";
import { listarPerdidos, marcarPerdidoResolvido, removerPerdido } from "@/services/perdidos";
import styles from "./page.module.css";

type Estado = "carregando" | "pronto";

export default function PerdidosPage() {
  const router = useRouter();
  const [estado, setEstado] = useState<Estado>("carregando");
  const [avisos, setAvisos] = useState<PerdidoDoc[]>([]);
  const [uid, setUid] = useState("");
  const [ehOng, setEhOng] = useState(false);
  const [erro, setErro] = useState("");
  const [aviso, setAviso] = useState("");
  const [filtro, setFiltro] = useState<FiltroPerdido>("todos");
  const [busca, setBusca] = useState("");
  const [ocupado, setOcupado] = useState("");

  useEffect(() => {
    let cancelado = false;
    let cancelar = () => {};
    // A tela de publicar volta para cá com ?publicado=1 para mostrar a confirmação.
    if (new URLSearchParams(window.location.search).get("publicado") === "1") queueMicrotask(() => !cancelado && setAviso(AVISO_PERDIDO_PUBLICADO));
    try {
      cancelar = observarSessao((user) => {
        if (cancelado) return;
        if (!user) {
          router.replace(ROTAS.login);
          return;
        }
        setUid(user.uid);
        Promise.all([listarPerdidos(), lerPerfilOng(user.uid)])
          .then(([lista, perfil]) => {
            if (cancelado) return;
            setAvisos(lista);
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

  const contagem = useMemo(() => contarPerdidos(avisos), [avisos]);
  const mural = useMemo(() => organizarPerdidos(buscarPerdidos(filtrarPerdidos(avisos, filtro), busca)), [avisos, filtro, busca]);
  const visiveis = mural.abertos.length + mural.resolvidos.length;

  async function resolver(item: PerdidoDoc) {
    setOcupado(item.id);
    setErro("");
    try {
      await marcarPerdidoResolvido(item.id);
      setAvisos((atual) => atual.map((p) => (p.id === item.id ? { ...p, resolvido: true } : p)));
      setAviso(AVISO_PERDIDO_RESOLVIDO);
    } catch (err) {
      setErro(friendlyMessage(err));
    } finally {
      setOcupado("");
    }
  }

  async function remover(item: PerdidoDoc) {
    if (!window.confirm("Remover este aviso do mural?")) return;
    setOcupado(item.id);
    setErro("");
    try {
      await removerPerdido(item.id);
      setAvisos((atual) => atual.filter((p) => p.id !== item.id));
      setAviso(AVISO_PERDIDO_REMOVIDO);
    } catch (err) {
      setErro(friendlyMessage(err));
    } finally {
      setOcupado("");
    }
  }

  const cartao = (p: PerdidoDoc) => (
    <li key={p.id}>
      <PerdidoCard aviso={p} ocupado={ocupado === p.id} onResolver={p.autorUid === uid ? () => resolver(p) : undefined} onRemover={p.autorUid === uid ? () => remover(p) : undefined} />
    </li>
  );

  if (estado === "carregando") {
    return (
      <main className={styles.page} aria-busy="true">
        <p className={styles.srOnly} role="status">
          Carregando o mural de animais perdidos e encontrados...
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
        <p className={styles.eyebrow}>Mural da comunidade</p>
        <h1 className={styles.title}>Perdidos e encontrados</h1>
        <p className={styles.lead}>Perdeu um bichinho ou encontrou um na rua? Publique um aviso e compartilhe com a vizinhança para ajudar na volta para casa.</p>
        <div className={styles.headerAction}>
          <LinkButton href={ROTAS.novoPerdido}>🐾 Publicar um aviso</LinkButton>
          <LinkButton href={ehOng ? ROTAS.ong.painel : ROTAS.adotante.feed} variant="ghost">
            Voltar
          </LinkButton>
        </div>
      </header>
      <div className={styles.content}>
        {aviso && <Alert tone="success">{aviso}</Alert>}
        <p className={styles.dica}>
          💡 Antes de entregar um animal, peça uma foto ou detalhes que só a família saberia. Combine o encontro em um lugar público e movimentado.
        </p>
        {erro && (
          <div className={styles.retry}>
            <Alert>{erro}</Alert>
            <Button variant="secondary" onClick={() => window.location.reload()}>
              Tentar novamente
            </Button>
          </div>
        )}
        {!erro && avisos.length > 0 && (
          <>
            <div className={styles.busca}>
              <TextField label="Buscar por bairro, nome ou descrição" type="search" placeholder="Ex.: Centro, caramelo, Mia" value={busca} onChange={(e) => setBusca(e.target.value)} />
            </div>
            <FilterChips
              legend="Filtrar avisos por situação"
              value={filtro}
              onChange={setFiltro}
              chips={[
                { value: "todos", label: "Todos", icon: "📌", count: contagem.todos, ariaLabel: `Todos: ${contagem.todos}` },
                ...SITUACOES.map((s) => ({
                  value: s.value,
                  label: s.value === "perdido" ? "Perdidos" : "Encontrados",
                  icon: s.icon,
                  count: contagem[s.value],
                  ariaLabel: `${s.value === "perdido" ? "Perdidos" : "Encontrados"}: ${contagem[s.value]}`,
                })),
              ]}
            />
            <p className={styles.count} role="status">
              {textoQuantidadePerdidos(visiveis)}
            </p>
          </>
        )}
        {!erro && avisos.length === 0 && (
          <EmptyState
            icon="🐾"
            title="Nenhum aviso por enquanto"
            description="Que bom! Se um bichinho sumir ou for encontrado, o aviso aparece aqui para toda a comunidade ajudar."
            action={<LinkButton href={ROTAS.novoPerdido}>Publicar o primeiro aviso</LinkButton>}
          />
        )}
        {!erro && avisos.length > 0 && visiveis === 0 && (
          <EmptyState
            icon="🔍"
            title="Nada encontrado com essa busca"
            description="Tente outro bairro ou outra palavra, ou limpe os filtros."
            action={
              <Button
                onClick={() => {
                  setFiltro("todos");
                  setBusca("");
                }}
              >
                Limpar filtros
              </Button>
            }
          />
        )}
        {mural.abertos.length > 0 && (
          <section className={styles.group} aria-labelledby="titulo-abertos">
            <h2 id="titulo-abertos" className={styles.groupTitle}>Ainda procurando</h2>
            <ul className={styles.list}>{mural.abertos.map(cartao)}</ul>
          </section>
        )}
        {mural.resolvidos.length > 0 && (
          <section className={styles.group} aria-labelledby="titulo-resolvidos">
            <h2 id="titulo-resolvidos" className={styles.groupTitle}>Finais felizes 💖</h2>
            <ul className={styles.list}>{mural.resolvidos.map(cartao)}</ul>
          </section>
        )}
      </div>
    </main>
  );
}
