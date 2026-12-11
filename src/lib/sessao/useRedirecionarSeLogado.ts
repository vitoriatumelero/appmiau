"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ROTAS } from "@/lib/inicio/rotas";
import { observarSessao } from "@/services/auth";

/**
 * Quem já está com a sessão aberta não precisa ver a tela de entrada de novo:
 * é levado direto para o início. Use `ativo={false}` para pausar o redirecionamento.
 */
export function useRedirecionarSeLogado(ativo = true) {
  const router = useRouter();

  useEffect(() => {
    if (!ativo) return;
    let cancelar = () => {};
    try {
      cancelar = observarSessao((user) => {
        if (user) router.replace(ROTAS.inicio);
      });
    } catch {
      // Firebase não configurado: a tela segue normalmente e mostra o aviso ao enviar.
    }
    return () => cancelar();
  }, [ativo, router]);
}
