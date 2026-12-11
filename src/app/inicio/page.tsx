"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Alert, Button, Card, ChoiceCard, StepList } from "@/components/ui";
import type { UserRole } from "@/models";
import { destinoDoPerfil, PASSOS_TUTORIAL, ROTAS } from "@/lib/inicio/rotas";
import { observarSessao, sair } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import { escolherPapel, verificarPerfil } from "@/services/perfil";
import styles from "./page.module.css";

type Estado = "carregando" | "pronto";

export default function InicioPage() {
  const router = useRouter();
  const [estado, setEstado] = useState<Estado>("carregando");
  const [uid, setUid] = useState("");
  const [nome, setNome] = useState("");
  const [escolhendo, setEscolhendo] = useState<UserRole | null>(null);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let cancelado = false;
    let cancelar = () => {};
    try {
      cancelar = observarSessao(async (user) => {
        if (cancelado) return;
        if (!user) {
          router.replace(ROTAS.login);
          return;
        }
        setUid(user.uid);
        setNome(user.displayName?.split(" ")[0] ?? "");
        try {
          const situacao = await verificarPerfil(user.uid);
          if (cancelado) return;
          // Quem já tem perfil criado vai direto para o seu fluxo.
          if (situacao.role && situacao.temPerfil) {
            router.replace(destinoDoPerfil(situacao.role, true));
            return;
          }
        } catch {
          // Se não der para consultar, mostramos a escolha normalmente.
        }
        if (!cancelado) setEstado("pronto");
      });
    } catch (err) {
      // Firebase não configurado: mostramos o aviso assim que possível.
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

  async function escolher(role: UserRole) {
    setErro("");
    setEscolhendo(role);
    try {
      const situacao = await escolherPapel(uid, role);
      router.push(destinoDoPerfil(role, situacao.temPerfil));
    } catch (err) {
      setErro(friendlyMessage(err));
      setEscolhendo(null);
    }
  }

  async function sairDaConta() {
    try {
      await sair();
    } finally {
      router.replace(ROTAS.login);
    }
  }

  if (estado === "carregando") {
    return (
      <main className={styles.page}>
        <div className={styles.loading} role="status">
          <span className={styles.spinner} aria-hidden="true" />
          <p>Preparando tudo para você...</p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Image
          src="/assets/img/logomiau.png"
          alt="MiAu"
          width={96}
          height={94}
          priority
          className={styles.logo}
        />
        <h1 className={styles.title}>{nome ? `Olá, ${nome}! Que bom ter você no MiAu` : "Que bom ter você no MiAu"}</h1>
        <p className={styles.subtitle}>
          Em 5 passos simples, você encontra o animal mais compatível com a sua vida.
        </p>
      </header>

      <div className={styles.content}>
        <Card>
          <h2 className={styles.sectionTitle}>Como funciona</h2>
          <StepList steps={PASSOS_TUTORIAL} label="Os 5 passos do MiAu" />
        </Card>

        <Card>
          <h2 className={styles.sectionTitle}>Como você quer começar?</h2>
          <div className={styles.choices}>
            <ChoiceCard
              icon="🐾"
              title="Quero Adotar"
              description="Descubra os animais mais compatíveis com você."
              onClick={() => escolher("adotante")}
              loading={escolhendo === "adotante"}
              disabled={escolhendo !== null}
            />
            <ChoiceCard
              icon="🏠"
              title="Cuido de ONG"
              description="Cadastre sua ONG e encontre adotantes responsáveis."
              onClick={() => escolher("ong")}
              loading={escolhendo === "ong"}
              disabled={escolhendo !== null}
            />
          </div>
          {erro && (
            <div className={styles.error}>
              <Alert>{erro}</Alert>
            </div>
          )}
        </Card>

        <div className={styles.footer}>
          <Button variant="ghost" onClick={sairDaConta}>
            Sair da conta
          </Button>
        </div>
      </div>
    </main>
  );
}
