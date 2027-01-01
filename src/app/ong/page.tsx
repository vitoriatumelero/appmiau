"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ActionTile, Alert, Button, EmptyState, LinkButton, PetCard, Skeleton } from "@/components/ui";
import { ROTAS } from "@/lib/inicio/rotas";
import { resumirAnimais, textoQuantidadeAnimais } from "@/lib/pets/resumoPainel";
import type { AnimalDoc, OngDoc } from "@/models";
import { listarAnimaisDaOng } from "@/services/animais";
import { observarSessao, sair } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import { lerPerfilOng } from "@/services/ongs";
import styles from "./page.module.css";

type Estado = "carregando" | "pronto";

export default function PainelOngPage() {
  const router = useRouter();
  const [estado, setEstado] = useState<Estado>("carregando");
  const [ong, setOng] = useState<OngDoc | null>(null);
  const [animais, setAnimais] = useState<AnimalDoc[]>([]);
  const [erro, setErro] = useState("");
  const [saindo, setSaindo] = useState(false);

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
        Promise.all([lerPerfilOng(user.uid), listarAnimaisDaOng(user.uid)])
          .then(([perfil, lista]) => {
            if (cancelado) return;
            // Sem perfil da ONG preenchido, o primeiro passo é criá-lo.
            if (!perfil) {
              router.replace(ROTAS.ong.perfil);
              return;
            }
            setOng(perfil);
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

  async function sairDaConta() {
    setSaindo(true);
    try {
      await sair();
      router.replace(ROTAS.login);
    } catch (err) {
      setErro(friendlyMessage(err));
      setSaindo(false);
    }
  }

  if (estado === "carregando") {
    return (
      <main className={styles.page} aria-busy="true">
        <p className={styles.srOnly} role="status">
          Carregando o painel da ONG...
        </p>
        <div className={styles.content}>
          <Skeleton size="title" />
          <Skeleton size="image" />
          <Skeleton size="line" />
          <Skeleton size="line" />
        </div>
      </main>
    );
  }

  const resumo = resumirAnimais(animais);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <span className={styles.logo}>
          {ong?.logoUrl ? (
            <Image src={ong.logoUrl} alt={`Logo da ${ong.nome}`} fill sizes="64px" unoptimized className={styles.logoImg} />
          ) : (
            <span aria-hidden="true">🏠</span>
          )}
        </span>
        <div className={styles.greeting}>
          <p className={styles.eyebrow}>Painel da ONG</p>
          <h1 className={styles.title}>{ong?.nome ?? "Sua ONG"}</h1>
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

        <dl className={styles.stats} aria-label="Resumo dos animais">
          <div className={styles.stat}>
            <dt className={styles.statLabel}>Disponíveis</dt>
            <dd className={styles.statValue}>{resumo.disponiveis}</dd>
          </div>
          <div className={styles.stat}>
            <dt className={styles.statLabel}>Adotados</dt>
            <dd className={styles.statValue}>{resumo.adotados}</dd>
          </div>
          <div className={styles.stat}>
            <dt className={styles.statLabel}>No total</dt>
            <dd className={styles.statValue}>{resumo.total}</dd>
          </div>
        </dl>

        <nav className={styles.shortcuts} aria-label="Atalhos">
          <ActionTile href={ROTAS.ong.novoAnimal} icon="🐾" title="Cadastrar pet" description="Adicione um novo amigo à vitrine." />
          <ActionTile href={ROTAS.ong.adotantes} icon="💌" title="Ver adotantes" description="Conheça quem se interessou." />
          <ActionTile href={ROTAS.ong.perfil} icon="✏️" title="Editar perfil" description="Atualize contato, Pix e logo." />
          <ActionTile href={ROTAS.doacoes} icon="💝" title="Ver doações" description="Veja como as ONGs recebem ajuda." />
          <ActionTile href={ROTAS.campanhas} icon="📣" title="Campanhas" description="Divulgue feiras, mutirões e pedidos de ajuda." />
          <ActionTile href={ROTAS.perdidos} icon="🔎" title="Perdidos e encontrados" description="Ajude a reunir bichinhos e suas famílias." />
        </nav>

        <section className={styles.section} aria-labelledby="titulo-animais">
          <div className={styles.sectionHead}>
            <h2 id="titulo-animais" className={styles.sectionTitle}>
              Seus animais
            </h2>
            {animais.length > 0 && <span className={styles.sectionCount}>{textoQuantidadeAnimais(animais.length)}</span>}
          </div>
          {animais.length === 0 && erro ? null : animais.length === 0 ? (
            <EmptyState
              icon="🐱"
              title="Nenhum animal por aqui ainda"
              description="Cadastre o primeiro pet para ele aparecer na vitrine de adoção."
              action={<LinkButton href={ROTAS.ong.novoAnimal}>Cadastrar o primeiro pet</LinkButton>}
            />
          ) : (
            <ul className={styles.list}>
              {animais.map((animal) => (
                <li key={animal.id}>
                  <PetCard animal={animal} href={ROTAS.ong.editarAnimal(animal.id)} />
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className={styles.footer}>
          <Button variant="ghost" onClick={sairDaConta} loading={saindo}>
            Sair da conta
          </Button>
        </div>
      </div>
    </main>
  );
}
