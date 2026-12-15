import type { FichaPet } from "@/models";

export type FichaInput = Omit<FichaPet, "atualizadoEm">;
export type FichaErrors = Partial<Record<"castracao" | "saude" | "observacoes", string>>;

export const LIMITE_OBSERVACOES = 800;

export const FICHA_VAZIA: FichaInput = {
  castradoVacinado: false,
  naoCastrado: false,
  possuiDoenca: false,
  saudavel: false,
  srd: false,
  possuiAlergia: false,
  tomaRemedio: false,
  animalEspecial: false,
  observacoes: "",
};

/** Itens que exigem detalhes escritos para o adotante entender os cuidados. */
export function exigeObservacoes(ficha: FichaInput): boolean {
  return ficha.possuiDoenca || ficha.possuiAlergia || ficha.tomaRemedio || ficha.animalEspecial;
}

export function validarFicha(ficha: FichaInput): FichaErrors {
  const erros: FichaErrors = {};
  if (ficha.castradoVacinado && ficha.naoCastrado) {
    erros.castracao = "Escolha apenas uma opção: castrado e vacinado ou não castrado.";
  } else if (!ficha.castradoVacinado && !ficha.naoCastrado) {
    erros.castracao = "Informe se o animal já foi castrado e vacinado.";
  }
  if (ficha.possuiDoenca && ficha.saudavel) {
    erros.saude = "Um animal com doença não pode ser marcado como saudável. Escolha uma das duas opções.";
  }
  const obs = ficha.observacoes.trim();
  if (obs.length > LIMITE_OBSERVACOES) {
    erros.observacoes = `As observações podem ter até ${LIMITE_OBSERVACOES} letras.`;
  } else if (exigeObservacoes(ficha) && obs.length < 10) {
    erros.observacoes = "Conte os detalhes (doença, alergia, remédio ou cuidado) para os adotantes saberem o que esperar.";
  }
  return erros;
}
