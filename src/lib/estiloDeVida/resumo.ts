import type { RespostasEmEdicao } from "./opcoes";

/** Perguntas de sim ou não que precisam de resposta (a do proprietário só aparece para quem aluga). */
export function totalDePerguntas(r: RespostasEmEdicao): number {
  return r.moraDeAluguel === true ? 8 : 7;
}

export function contarRespondidas(r: RespostasEmEdicao): number {
  const { motivoDevolucao, proprietarioPermite, ...simNao } = r;
  void motivoDevolucao;
  const base = Object.values(simNao).filter((v) => v !== null).length;
  return base + (r.moraDeAluguel === true && proprietarioPermite !== null ? 1 : 0);
}

/** Frase de progresso mostrada acima do botão de salvar. */
export function textoProgresso(r: RespostasEmEdicao): string {
  const total = totalDePerguntas(r);
  const feitas = contarRespondidas(r);
  if (feitas === 0) return `Nenhuma das ${total} perguntas respondida ainda.`;
  if (feitas >= total) return "Tudo respondido! Falta só salvar.";
  return `${feitas} de ${total} perguntas respondidas.`;
}
