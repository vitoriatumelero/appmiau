import type { CriterioId } from "./tipos";

/** Peso de cada critério das preferências na pontuação por afinidade. */
export const PESOS_CRITERIOS: Record<CriterioId, number> = {
  castradoVacinado: 15,
  semDoenca: 15,
  semAlergia: 10,
  ativo: 10,
  porte: 15,
  semPeludo: 10,
  faseDeVida: 15,
  especiais: 10,
};

/** Pontuação de quem ainda não marcou nenhum critério: nem alta nem baixa. */
export const SCORE_BASE_SEM_CRITERIOS = 70;

/** Notas mínimas de cada selo de afinidade. */
export const LIMITE_SELO_ALTA = 85;
export const LIMITE_SELO_BOA = 65;

/** Ajustes (em pontos) vindos das respostas de responsabilidade. */
export const AJUSTE_SEM_SEGURANCA_CAO = -10;
export const AJUSTE_SEM_SEGURANCA_GATO = -15;
export const AJUSTE_SEM_PACIENCIA = -10;
export const AJUSTE_CALMO_COM_CRIANCAS = 5;
