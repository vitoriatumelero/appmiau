"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AdocaoCard } from "@/components/adocao/AdocaoCard";
import { Alert, Avatar, Button, Card, EmptyState, FilterChips, LinkButton, Skeleton } from "@/components/ui";
import { contarPorDestaque, filtrarPorDestaque, type FiltroDestaque } from "@/lib/adocao/destaques";
import { conjuntoDeOcultos } from "@/lib/adocao/ocultos";
import { formulariosPendentes, perfilParaMatch } from "@/lib/adocao/perfilMatch";
import { DESCRICAO_DESTAQUE, ICONE_DESTAQUE, ROTULO_DESTAQUE, textoContagemDestaque, tituloVazioDestaque } from "@/lib/adocao/destaquesTextos";
import { textoOcultado, textoQuantidadeFeed, textoRestaurar } from "@/lib/adocao/textos";
import { ranquearAnimais } from "@/lib/compatibility";
import { ROTAS } from "@/lib/inicio/rotas";
import type { AdotanteDoc, AnimalDoc } from "@/models";
import { lerAdotante, ocultarAnimal, restaurarAnimais } from "@/services/adotantes";
import { listarAnimaisDisponiveis } from "@/services/animais";
import { observarSessao } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import styles from "./page.module.css";

type Estado = "carregando" | "pronto";

const FILTROS: FiltroDestaque[] = ["todos", "especiais", "cronicas", "idosos"];

export default function AdocaoPage() {
  const router = useRouter();
  const [estado, setEstado] = useState<Estado>("carregando");
  const [adotante, setAdotante] = useState<AdotanteDoc | null>(null);
  const [animais, setAnimais] = useState<AnimalDoc[]>([]);
  const [erro, setErro] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const [filtro, setFiltro] = useState<FiltroDestaque>("todos");
  const [ultimo, setUltimo] = useState<{ id: string; nome: string } | null>(null);

  useEffect(() => {
    let cancelado = false;
    let cancelar = () => {};
    try {
      cancelar = observarSessao((user) => {
        if (cancelado) return;
        if (!user) {
          router.replace(ROTAS.login);
          return;
        }
        Promise.all([lerAdotante(user.uid), listarAnimaisDisponiveis()])
          .then(([perfil, lista]) => {
            if (cancelado) return;
            // Sem perfil, o primeiro passo é criá-lo.
            if (!perfil) {
              router.replace(ROTAS.adotante.perfil);
              return;
            }
            setAdotante(perfil);
            setAnimais(lista);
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

  const feed = useMemo(
    () => (adotante ? ranquearAnimais(animais, perfilParaMatch(adotante), conjuntoDeOcultos(adotante.naoInteressados)) : []),
    [adotante, animais],
  );

  const contagens = useMemo(() => contarPorDestaque(feed), [feed]);
  const visiveis = useMemo(() => filtrarPorDestaque(feed, filtro), [feed, filtro]);

  async function naoInteressado(animalId: string) {
    if (!adotante) return;
    setErro("");
    setOcupado(true);
    try {
      const naoInteressados = await ocultarAnimal(adotante.uid, animalId);
      setAdotante({ ...adotante, naoInteressados });
      setUltimo({ id: animalId, nome: animais.find((a) => a.id === animalId)?.nome ?? "O animal" });
    } catch (err) {
      setErro(friendlyMessage(err));
    } finally {
      setOcupado(false);
    }
  }

  async function desfazer() {
    if (!adotante || !ultimo) return;
    setOcupado(true);
    try {
      const naoInteressados = await restaurarAnimais(adotante.uid, ultimo.id);
      setAdotante({ ...adotante, naoInteressados });
      setUltimo(null);
    } catch (err) {
      setErro(friendlyMessage(err));
    } finally {
      setOcupado(false);
    }
  }

  const ocultos = adotante?.naoInteressados?.length ?? 0;
  const pendentes = adotante ? formulariosPendentes(adotante) : [];

  async function reverOcultos() {
    if (!adotante) return;
    setErro("");
    setOcupado(true);
    try {
      const naoInteressados = await restaurarAnimais(adotante.uid);
      setAdotante({ ...adotante, naoInteressados });
    } catch (err) {
      setErro(friendlyMessage(err));
    } finally {
      setOcupado(false);
    }
  }

  const primeiroNome = useMemo(() => adotante?.nome.split(" ")[0] ?? "", [adotante]);

  if (estado === "carregando") {
    return (
      <main className={styles.page} aria-busy="true">
        <p className={styles.srOnly} role="status">
          Procurando os animais que combinam com você...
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
        {adotante && <Avatar nome={adotante.nome} fotoUrl={adotante.fotoUrl} size="md" />}
        <div className={styles.greeting}>
          <p className={styles.eyebrow}>{primeiroNome ? `Olá, ${primeiroNome}!` : "Olá!"}</p>
          <h1 className={styles.title}>Quem está esperando por você</h1>
        </div>
        <div className={styles.headerAction}>
          <LinkButton href={ROTAS.doacoes} variant="secondary">
            💝 Ajudar as ONGs
          </LinkButton>
          <LinkButton href={ROTAS.campanhas} variant="secondary">
            📣 Campanhas
          </LinkButton>
          <LinkButton href={ROTAS.perdidos} variant="secondary">
            🔎 Perdidos e encontrados
          </LinkButton>
        </div>
      </header>
      <div className={styles.content}>
        {erro && (
          <div className={styles.retry}>
            <Alert>{erro}</Alert>
            <Button variant="secondary" onClick={() => window.location.reload()}>
              Tentar novamente
            </Button>
          </div>
        )}
        {pendentes.length > 0 && (
          <Card>
            <div className={styles.tip}>
              <p className={styles.tipText}>
                <strong>Deixe os matches mais certeiros.</strong> Faltam as suas respostas sobre: {pendentes.join(" e ")}.
              </p>
              <LinkButton href={!adotante?.preferencias ? ROTAS.adotante.preferencias : ROTAS.adotante.estiloDeVida} variant="secondary">
                Responder agora
              </LinkButton>
            </div>
          </Card>
        )}
        {feed.length > 0 && (
          <FilterChips
            legend="Filtro rápido"
            value={filtro}
            onChange={setFiltro}
            chips={FILTROS.map((f) => ({
              value: f,
              label: ROTULO_DESTAQUE[f],
              icon: ICONE_DESTAQUE[f],
              count: contagens[f],
              ariaLabel: textoContagemDestaque(f, contagens[f]),
            }))}
          />
        )}
        {feed.length > 0 && (
          <div className={styles.toolbar}>
            <p className={styles.count} role="status">
              {textoQuantidadeFeed(visiveis.length)}
            </p>
            <LinkButton href={ROTAS.adotante.preferencias} variant="ghost">
              Ajustar preferências
            </LinkButton>
          </div>
        )}
        {filtro !== "todos" && DESCRICAO_DESTAQUE[filtro] && feed.length > 0 && (
          <Card>
            <p className={styles.destaqueText}>
              <strong>
                <span aria-hidden="true">{ICONE_DESTAQUE[filtro]} </span>
                {ROTULO_DESTAQUE[filtro]}.
              </strong>{" "}
              {DESCRICAO_DESTAQUE[filtro]}
            </p>
          </Card>
        )}
        {feed.length > 0 && visiveis.length === 0 && !erro && (
          <EmptyState
            icon={ICONE_DESTAQUE[filtro]}
            title={tituloVazioDestaque(filtro)}
            description="Que tal olhar todos os animais? Novos amigos chegam sempre."
            action={<Button onClick={() => setFiltro("todos")}>Ver todos os animais</Button>}
          />
        )}
        {feed.length === 0 && !erro && (
          <>
            {animais.length === 0 ? (
              <EmptyState icon="🐾" title="Ainda não há animais na vitrine" description="Assim que as ONGs cadastrarem novos amigos, eles aparecem aqui. Volte em breve!" />
            ) : ocultos > 0 ? (
              <EmptyState
                icon="🙈"
                title="Você viu todos por enquanto"
                description="Os animais que você dispensou ficam guardados. Quer dar outra olhada neles?"
                action={
                  <Button onClick={reverOcultos} loading={ocupado}>
                    {textoRestaurar(ocultos)}
                  </Button>
                }
              />
            ) : (
              <EmptyState
                icon="🔍"
                title="Nenhum animal combina agora"
                description="Seus critérios obrigatórios deixaram a lista vazia. Que tal rever as suas preferências?"
                action={<LinkButton href={ROTAS.adotante.preferencias}>Rever preferências</LinkButton>}
              />
            )}
          </>
        )}
        <ul className={styles.feed}>
          {visiveis.map((item) => (
            <li key={item.animal.id}>
              <AdocaoCard item={item} onNaoInteressado={naoInteressado} ocupado={ocupado} />
            </li>
          ))}
        </ul>
      </div>
      {ultimo && (
        <div className={styles.toast} role="status">
          <span>{textoOcultado(ultimo.nome)}</span>
          <button type="button" className={styles.toastAction} onClick={desfazer} disabled={ocupado}>
            Desfazer
          </button>
          <button type="button" className={styles.toastClose} onClick={() => setUltimo(null)} aria-label="Fechar aviso">
            ×
          </button>
        </div>
      )}
    </main>
  );
}
