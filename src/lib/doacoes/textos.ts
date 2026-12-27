/** Resumo de quantas ONGs aparecem na lista. */
export function textoQuantidadeOngs(total: number): string {
  if (total === 0) return "Nenhuma ONG encontrada";
  return total === 1 ? "1 ONG para você ajudar" : `${total} ONGs para você ajudar`;
}

/** Aviso lido por leitores de tela depois de copiar a chave Pix. */
export const AVISO_PIX_COPIADO = "Chave Pix copiada!";
export const AVISO_PIX_FALHOU = "Não deu para copiar. Selecione a chave e copie manualmente.";
export const AVISO_ENDERECO_COPIADO = "Endereço copiado!";

/** Endereço do mapa para ajudar a chegar na ONG (abre a busca, sem chave de API). */
export function linkMapa(endereco: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(endereco.trim())}`;
}
