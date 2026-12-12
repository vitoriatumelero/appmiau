"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Alert, Card } from "@/components/ui";
import { ROTAS } from "@/lib/inicio/rotas";
import { observarSessao } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import styles from "./page.module.css";

type Estado = "carregando" | "pronto";

export default function PerfilOngPage() {
  const router = useRouter();
  const [estado, setEstado] = useState<Estado>("carregando");
  const [uid, setUid] = useState("");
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
        setUid(user.uid);
        setEstado("pronto");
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

  if (estado === "carregando") {
    return (
      <main className={styles.page}>
        <div className={styles.loading} role="status">
          <span className={styles.spinner} aria-hidden="true" />
          <p>Carregando o perfil da ONG...</p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Image src="/assets/img/logomiau.png" alt="MiAu" width={80} height={78} priority className={styles.logo} />
        <h1 className={styles.title}>Perfil da ONG</h1>
        <p className={styles.subtitle}>Conte quem vocês são para que adotantes e doadores confiem e encontrem vocês.</p>
      </header>
      <div className={styles.content}>
        {erro ? (
          <Alert>{erro}</Alert>
        ) : (
          <Card>
            <p data-uid={uid}>Em breve: formulário.</p>
          </Card>
        )}
      </div>
    </main>
  );
}
