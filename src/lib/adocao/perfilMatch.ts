import type { PerfilParaMatch } from "@/lib/compatibility";
import type { AdotanteDoc } from "@/models";

/** Pega do perfil do adotante só o que o algoritmo de compatibilidade usa. */
export function perfilParaMatch(adotante: Pick<AdotanteDoc, "preferencias" | "responsabilidade">): PerfilParaMatch {
  return { preferencias: adotante.preferencias, responsabilidade: adotante.responsabilidade };
}

/** Falta responder algum formulário? Sem eles o feed funciona, mas com pouca precisão. */
export function formulariosPendentes(adotante: Pick<AdotanteDoc, "preferencias" | "responsabilidade">): string[] {
  const pendentes: string[] = [];
  if (!adotante.preferencias) pendentes.push("preferências sobre o pet");
  if (!adotante.responsabilidade) pendentes.push("estilo de vida");
  return pendentes;
}
