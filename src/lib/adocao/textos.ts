/** Percentual de afinidade mostrado no selo, ex.: "87% de afinidade". */
export function textoAfinidade(score: number): string {
  return `${Math.round(Math.min(100, Math.max(0, score)))}% de afinidade`;
}

/** Quantidade de animais no feed, ex.: "3 animais combinam com você". */
export function textoQuantidadeFeed(total: number): string {
  if (total === 0) return "Nenhum animal por enquanto";
  return total === 1 ? "1 animal combina com você" : `${total} animais combinam com você`;
}

/** Aviso mostrado depois de tocar em "Não Interessado". */
export function textoOcultado(nome: string): string {
  return `${nome} saiu da sua lista.`;
}

/** Texto do botão que traz de volta os animais ocultos. */
export function textoRestaurar(total: number): string {
  return total === 1 ? "Rever 1 animal oculto" : `Rever ${total} animais ocultos`;
}
