"use client";

import { useEffect, useRef, useState } from "react";
import { copiarTexto } from "@/lib/doacoes/copiar";
import { Button } from "./Button";
import styles from "./CopyButton.module.css";

interface CopyButtonProps {
  /** O que vai para a área de transferência. */
  texto: string;
  /** Texto do botão antes de copiar. */
  children: string;
  /** Aviso mostrado e lido em voz alta depois de copiar. */
  avisoCopiado: string;
  avisoErro: string;
  /** Descrição completa para leitores de tela (opcional). */
  ariaLabel?: string;
}

/** Botão que copia um texto e avisa o resultado com uma mensagem acessível. */
export function CopyButton({ texto, children, avisoCopiado, avisoErro, ariaLabel }: CopyButtonProps) {
  const [estado, setEstado] = useState<"parado" | "copiado" | "erro">("parado");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  async function copiar() {
    const deu = await copiarTexto(texto);
    setEstado(deu ? "copiado" : "erro");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setEstado("parado"), 4000);
  }

  return (
    <div className={styles.wrap}>
      <Button variant="secondary" onClick={copiar} aria-label={ariaLabel}>
        <span aria-hidden="true">{estado === "copiado" ? "✅" : "📋"}</span>
        {estado === "copiado" ? "Copiado!" : children}
      </Button>
      <p className={[styles.status, estado === "copiado" ? styles.ok : styles.fail].join(" ")} role="status">
        {estado === "copiado" ? avisoCopiado : estado === "erro" ? avisoErro : ""}
      </p>
    </div>
  );
}
