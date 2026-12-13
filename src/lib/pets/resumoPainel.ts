import type { AnimalDoc } from "@/models";

export interface ResumoPainel {
  total: number;
  disponiveis: number;
  adotados: number;
}

/** Números exibidos no topo do painel da ONG. */
export function resumirAnimais(animais: Pick<AnimalDoc, "status">[]): ResumoPainel {
  const adotados = animais.filter((a) => a.status === "adotado").length;
  return { total: animais.length, disponiveis: animais.length - adotados, adotados };
}
