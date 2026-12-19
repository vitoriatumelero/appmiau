/** "1 pessoa interessada" / "3 pessoas interessadas". */
export const textoContagem = (total: number) =>
  total === 1 ? "1 pessoa interessada" : `${total} pessoas interessadas`;

/** Data curta em português (ex.: "12 de dez."), ou null se a data for inválida. */
export function dataCurta(momento: number): string | null {
  const data = new Date(momento);
  if (!Number.isFinite(momento) || Number.isNaN(data.getTime())) return null;
  return new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "short", timeZone: "America/Sao_Paulo" }).format(data);
}

/** "120 de 500 letras", usado no contador do campo de apresentação. */
export const textoContadorLetras = (usadas: number, maximo: number) => `${usadas} de ${maximo} letras`;
