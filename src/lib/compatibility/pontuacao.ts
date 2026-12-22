import { SCORE_BASE_SEM_CRITERIOS } from "./pesos";
import type { AvaliacaoCriterio } from "./tipos";

export const limitarScore = (valor: number): number => Math.max(0, Math.min(100, Math.round(valor)));

/**
 * Pontuação ponderada (0 a 100) dos critérios marcados: "atende" vale o peso todo,
 * "parcial" metade e "nao_atende" nada. Critérios "desconhecido" (ficha pendente) ficam de fora.
 * Sem nenhum critério avaliável, devolve a nota base.
 */
export function calcularScoreBase(avaliacoes: AvaliacaoCriterio[]): number {
  const validas = avaliacoes.filter((a) => a.situacao !== "desconhecido");
  const total = validas.reduce((soma, a) => soma + a.peso, 0);
  if (total === 0) return SCORE_BASE_SEM_CRITERIOS;
  const ganho = validas.reduce((soma, a) => {
    if (a.situacao === "atende") return soma + a.peso;
    if (a.situacao === "parcial") return soma + a.peso / 2;
    return soma;
  }, 0);
  return limitarScore((ganho / total) * 100);
}
