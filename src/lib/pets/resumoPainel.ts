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

/** "1 animal" / "3 animais", para o título da lista do painel. */
export const textoQuantidadeAnimais = (total: number) => (total === 1 ? "1 animal" : `${total} animais`);
