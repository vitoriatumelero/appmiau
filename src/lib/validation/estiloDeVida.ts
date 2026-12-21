import type { RespostasResponsabilidade } from "@/models";
import type { CampoSimNao, RespostasEmEdicao } from "@/lib/estiloDeVida/opcoes";

export const MOTIVO_MINIMO = 10;
export const MOTIVO_MAXIMO = 500;

export type EstiloDeVidaErrors = Partial<Record<CampoSimNao | "motivoDevolucao", string>>;

const CAMPOS_OBRIGATORIOS: CampoSimNao[] = [
  "moraDeAluguel",
  "levariaNaMudanca",
  "temCondicoesFinanceiras",
  "casaSegura",
  "apartamentoTelado",
  "temPaciencia",
  "criancasOuIdosos",
];

/** Confere se todas as perguntas foram respondidas e se o campo aberto foi preenchido com carinho. */
export function validarEstiloDeVida(input: RespostasEmEdicao): EstiloDeVidaErrors {
  const erros: EstiloDeVidaErrors = {};
  for (const campo of CAMPOS_OBRIGATORIOS) {
    if (input[campo] === null) erros[campo] = "Escolha uma resposta para continuar.";
  }
  if (input.moraDeAluguel === true && input.proprietarioPermite === null) {
    erros.proprietarioPermite = "Conte se o proprietário permite animais.";
  }

  const motivo = input.motivoDevolucao.trim();
  if (motivo.length < MOTIVO_MINIMO) {
    erros.motivoDevolucao = `Conte um pouquinho mais (pelo menos ${MOTIVO_MINIMO} letras). Essa resposta ajuda a ONG a conhecer você.`;
  } else if (motivo.length > MOTIVO_MAXIMO) {
    erros.motivoDevolucao = `A resposta pode ter no máximo ${MOTIVO_MAXIMO} letras.`;
  }
  return erros;
}

/** Converte o formulário (já validado) nas respostas que serão salvas no perfil. */
export function montarRespostas(input: RespostasEmEdicao): RespostasResponsabilidade {
  const moraDeAluguel = input.moraDeAluguel === true;
  return {
    moraDeAluguel,
    ...(moraDeAluguel ? { proprietarioPermite: input.proprietarioPermite === true } : {}),
    levariaNaMudanca: input.levariaNaMudanca === true,
    temCondicoesFinanceiras: input.temCondicoesFinanceiras === true,
    casaSegura: input.casaSegura === true,
    apartamentoTelado: input.apartamentoTelado === true,
    temPaciencia: input.temPaciencia === true,
    criancasOuIdosos: input.criancasOuIdosos === true,
    motivoDevolucao: input.motivoDevolucao.trim().replace(/\s+/g, " "),
  };
}
