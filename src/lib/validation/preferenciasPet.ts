import type { PreferenciasPet } from "@/models";
import { OPCOES_FASE_DE_VIDA, OPCOES_PORTE } from "@/lib/preferencias/opcoes";

export const DETALHE_PORTE_MAXIMO = 200;

export type PreferenciasPetErrors = Partial<Record<"portes" | "portesDetalhe" | "faseDeVida", string>>;

export function validarPreferenciasPet(input: PreferenciasPet): PreferenciasPetErrors {
  const erros: PreferenciasPetErrors = {};
  const portesValidos = OPCOES_PORTE.map((o) => o.value);
  if (input.portes.some((p) => !portesValidos.includes(p))) erros.portes = "Escolha entre pequeno, médio e grande.";

  if (input.portesDetalhe.trim().length > DETALHE_PORTE_MAXIMO) {
    erros.portesDetalhe = `Os detalhes podem ter no máximo ${DETALHE_PORTE_MAXIMO} letras.`;
  }

  if (!OPCOES_FASE_DE_VIDA.some((o) => o.value === input.faseDeVida)) {
    erros.faseDeVida = "Escolha a fase de vida que combina com você.";
  }
  return erros;
}
