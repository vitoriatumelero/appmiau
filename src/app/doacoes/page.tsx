"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { DoacaoCard } from "@/components/doacoes/DoacaoCard";
import { ItensDoacao } from "@/components/doacoes/ItensDoacao";
import { Alert, Button, EmptyState, LinkButton, Skeleton, TextField } from "@/components/ui";
import { buscarOngs } from "@/lib/doacoes/busca";
import { ongsParaDoacao } from "@/lib/doacoes/ongsDoacao";
import { textoQuantidadeOngs } from "@/lib/doacoes/textos";
import { ROTAS } from "@/lib/inicio/rotas";
import type { OngDoc } from "@/models";
import { observarSessao } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import { listarOngs } from "@/services/ongs";
import styles from "./page.module.css";

type Estado = "carregando" | "pronto";

export default function DoacoesPage() {
  const router = useRouter();
  const [estado, setEstado] = useState<Estado>("carregando");
  const [ongs, setOngs] = useState<OngDoc[]>([]);
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");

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
        listarOngs()
          .then((lista) => {
            if (cancelado) return;
            setOngs(ongsParaDoacao(lista));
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

  const visiveis = useMemo(() => buscarOngs(ongs, busca), [ongs, busca]);

  if (estado === "carregando") {
    return (
      <main className={styles.page} aria-busy="true">
        <p className={styles.srOnly} role="status">
          Procurando as ONGs que precisam de ajuda...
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
        <p className={styles.eyebrow}>Doações</p>
        <h1 className={styles.title}>Ajude quem cuida dos bichinhos</h1>
        <p className={styles.lead}>
          Toda ajuda faz diferença. Doe com Pix ou leve ração, remédios e cobertores direto no endereço da ONG.
        </p>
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
        {!erro && ongs.length > 0 && (
          <>
            <ItensDoacao />
            <TextField
              label="Buscar ONG"
              type="search"
              placeholder="Nome da ONG ou bairro"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
            <div className={styles.toolbar}>
              <p className={styles.count} role="status">
                {textoQuantidadeOngs(visiveis.length)}
              </p>
            </div>
          </>
        )}
        {!erro && ongs.length === 0 && (
          <EmptyState
            icon="🐾"
            title="Ainda não há ONGs para ajudar"
            description="Assim que as ONGs cadastrarem o Pix e o endereço de doação, elas aparecem aqui. Volte em breve!"
            action={<LinkButton href={ROTAS.inicio} variant="secondary">Voltar ao início</LinkButton>}
          />
        )}
        {!erro && ongs.length > 0 && visiveis.length === 0 && (
          <EmptyState
            icon="🔍"
            title="Nenhuma ONG com esse nome"
            description="Confira a escrita ou tente buscar só pelo bairro."
            action={<Button onClick={() => setBusca("")}>Limpar a busca</Button>}
          />
        )}
        <ul className={styles.list}>
          {visiveis.map((ong) => (
            <li key={ong.uid}>
              <DoacaoCard ong={ong} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
