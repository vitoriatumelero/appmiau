"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { InteressadoCard } from "@/components/adotantes/InteressadoCard";
import { Alert, Button, EmptyState, LinkButton, Skeleton } from "@/components/ui";
import { ROTAS } from "@/lib/inicio/rotas";
import { textoContagem } from "@/lib/adotantes/textos";
import type { Interessado } from "@/lib/adotantes/interessados";
import { listarInteressados } from "@/services/adotantes";
import { observarSessao } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import styles from "./page.module.css";

type Estado = "carregando" | "pronto";

export default function AdotantesPage() {
  const router = useRouter();
  const [estado, setEstado] = useState<Estado>("carregando");
  const [interessados, setInteressados] = useState<Interessado[]>([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let cancelado = false;
    let cancelar = () => {};
    const falhar = (err: unknown) => {
      if (cancelado) return;
      setErro(friendlyMessage(err));
      setEstado("pronto");
    };
    try {
      cancelar = observarSessao((user) => {
        if (cancelado) return;
        if (!user) {
          router.replace(ROTAS.login);
          return;
        }
        listarInteressados(user.uid)
          .then((lista) => {
            if (cancelado) return;
            setInteressados(lista);
            setEstado("pronto");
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
  }, [router]);

  if (estado === "carregando") {
    return (
      <main className={styles.page} aria-busy="true">
        <p className={styles.srOnly} role="status">
          Carregando os adotantes interessados...
        </p>
        <div className={styles.content}>
          <Skeleton size="title" />
          <Skeleton size="image" />
          <Skeleton size="image" />
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Triagem de adotantes</p>
        <h1 className={styles.title}>Quem quer adotar seus animais</h1>
        <p className={styles.subtitle}>Conheça cada pessoa, leia as respostas de responsabilidade e converse pelo WhatsApp.</p>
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

        {!erro && interessados.length === 0 && (
          <EmptyState
            icon="💌"
            title="Ainda ninguém se interessou"
            description="Quando alguém tocar em “Me Interessei” em um dos seus animais, a pessoa aparece aqui."
            action={<LinkButton href={ROTAS.ong.painel}>Voltar para o painel</LinkButton>}
          />
        )}

        {interessados.length > 0 && (
          <>
            <p className={styles.count} role="status">
              {textoContagem(interessados.length)}
            </p>
            <h2 className={styles.srOnly}>Lista de interessados</h2>
            <ul className={styles.list}>
              {interessados.map((interessado) => (
                <li key={interessado.adotante.uid}>
                  <InteressadoCard interessado={interessado} />
                </li>
              ))}
            </ul>
          </>
        )}

        {(interessados.length > 0 || erro) && (
          <div className={styles.footer}>
            <LinkButton href={ROTAS.ong.painel} variant="ghost">
              Voltar para o painel
            </LinkButton>
          </div>
        )}
      </div>
    </main>
  );
}
