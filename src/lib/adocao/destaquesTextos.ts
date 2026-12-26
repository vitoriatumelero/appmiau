import type { FiltroDestaque } from "./destaques";

export const ROTULO_DESTAQUE: Record<FiltroDestaque, string> = {
  todos: "Todos",
  especiais: "Animais especiais",
  cronicas: "Doenças crônicas",
  idosos: "Idosos",
};

export const ICONE_DESTAQUE: Record<FiltroDestaque, string> = {
  todos: "🐾",
  especiais: "🦽",
  cronicas: "💊",
  idosos: "🧓",
};

/** Explica o filtro escolhido, com um tom acolhedor. */
export const DESCRICAO_DESTAQUE: Record<FiltroDestaque, string> = {
  todos: "",
  especiais: "Cegos, amputados, paraplégicos e outros que precisam de um olhar cuidadoso. Eles se adaptam muito bem com paciência.",
  cronicas: "Animais com doenças como FIV e FeLV vivem bem com acompanhamento. Muitos só precisam de um lar que não desista deles.",
  idosos: "Calmos, carinhosos e já com a personalidade formada. Os mais velhinhos também merecem um final de vida em família.",
};

/** Título do estado vazio quando o filtro não encontra ninguém. */
export function tituloVazioDestaque(filtro: FiltroDestaque): string {
  return filtro === "todos" ? "Nenhum animal por enquanto" : `Nenhum animal em "${ROTULO_DESTAQUE[filtro]}" agora`;
}

/** Contagem exibida no botão do filtro, lida por leitores de tela. */
export function textoContagemDestaque(filtro: FiltroDestaque, total: number): string {
  const animais = total === 1 ? "1 animal" : `${total} animais`;
  return `${ROTULO_DESTAQUE[filtro]}: ${animais}`;
}
