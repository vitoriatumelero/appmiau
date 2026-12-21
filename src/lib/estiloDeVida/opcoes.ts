import type { RespostasResponsabilidade } from "@/models";

/** Resposta de sim/não ainda em preenchimento: `null` significa que a pessoa não respondeu. */
export type RespostaSimNao = boolean | null;

/** Estado do Formulário 2 na tela, antes de validar e converter para as respostas salvas. */
export interface RespostasEmEdicao {
  moraDeAluguel: RespostaSimNao;
  proprietarioPermite: RespostaSimNao;
  levariaNaMudanca: RespostaSimNao;
  temCondicoesFinanceiras: RespostaSimNao;
  casaSegura: RespostaSimNao;
  apartamentoTelado: RespostaSimNao;
  temPaciencia: RespostaSimNao;
  criancasOuIdosos: RespostaSimNao;
  motivoDevolucao: string;
}

export type CampoSimNao = Exclude<keyof RespostasEmEdicao, "motivoDevolucao">;

/** Formulário em branco: nenhuma pergunta respondida, para a pessoa escolher de forma consciente. */
export const criarRespostasIniciais = (): RespostasEmEdicao => ({
  moraDeAluguel: null,
  proprietarioPermite: null,
  levariaNaMudanca: null,
  temCondicoesFinanceiras: null,
  casaSegura: null,
  apartamentoTelado: null,
  temPaciencia: null,
  criancasOuIdosos: null,
  motivoDevolucao: "",
});

/** Converte respostas já salvas para o estado de edição da tela. */
export const respostasParaEdicao = (r: RespostasResponsabilidade): RespostasEmEdicao => ({
  moraDeAluguel: r.moraDeAluguel,
  proprietarioPermite: r.moraDeAluguel ? (r.proprietarioPermite ?? null) : null,
  levariaNaMudanca: r.levariaNaMudanca,
  temCondicoesFinanceiras: r.temCondicoesFinanceiras,
  casaSegura: r.casaSegura,
  apartamentoTelado: r.apartamentoTelado,
  temPaciencia: r.temPaciencia,
  criancasOuIdosos: r.criancasOuIdosos,
  motivoDevolucao: r.motivoDevolucao,
});
