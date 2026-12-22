import { LIMITE_SELO_ALTA, LIMITE_SELO_BOA } from "./pesos";
import type { Selo } from "./tipos";

/** Selo de afinidade mostrado no cartão do animal, conforme a pontuação. */
export function obterSelo(score: number): Selo {
  if (score >= LIMITE_SELO_ALTA) return { nivel: "alta", rotulo: "Combina muito com você" };
  if (score >= LIMITE_SELO_BOA) return { nivel: "boa", rotulo: "Boa combinação" };
  return { nivel: "possivel", rotulo: "Pode combinar" };
}
