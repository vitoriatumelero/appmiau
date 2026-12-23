"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Alert, Avatar, Button, Skeleton } from "@/components/ui";
import { ROTAS } from "@/lib/inicio/rotas";
import type { AdotanteDoc, AnimalDoc } from "@/models";
import { lerAdotante } from "@/services/adotantes";
import { listarAnimaisDisponiveis } from "@/services/animais";
import { observarSessao } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import styles from "./page.module.css";

type Estado = "carregando" | "pronto";

export default function AdocaoPage() {
  const router = useRouter();
  const [estado, setEstado] = useState<Estado>("carregando");
  const [adotante, setAdotante] = useState<AdotanteDoc | null>(null);
  const [animais, setAnimais] = useState<AnimalDoc[]>([]);
  const [erro, setErro] = useState("");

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
        <p>{animais.length} animais</p>
      </div>
    </main>
  );
}
