const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const DIAS = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];

const FORMATO_DATA = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Lê uma data AAAA-MM-DD sem depender do fuso horário; devolve null se não existir no calendário. */
export function lerData(data: string | undefined): { ano: number; mes: number; dia: number } | null {
  const partes = data ? FORMATO_DATA.exec(data) : null;
  if (!partes) return null;
  const [ano, mes, dia] = [Number(partes[1]), Number(partes[2]), Number(partes[3])];
  const real = new Date(Date.UTC(ano, mes - 1, dia));
  if (real.getUTCFullYear() !== ano || real.getUTCMonth() !== mes - 1 || real.getUTCDate() !== dia) return null;
  return { ano, mes, dia };
}

/** O dia de hoje no formato AAAA-MM-DD, pelo relógio local de quem está usando o app. */
export function hojeIso(agora: Date = new Date()): string {
  const dois = (n: number) => String(n).padStart(2, "0");
  return `${agora.getFullYear()}-${dois(agora.getMonth() + 1)}-${dois(agora.getDate())}`;
}

/** Ex.: "sábado, 14 de março". Devolve vazio se a data for inválida. */
export function formatarData(data: string | undefined): string {
  const lida = lerData(data);
  if (!lida) return "";
  const diaDaSemana = DIAS[new Date(Date.UTC(lida.ano, lida.mes - 1, lida.dia)).getUTCDay()];
  return `${diaDaSemana}, ${lida.dia} de ${MESES[lida.mes - 1]}`;
}

/** Ex.: "14 mar". Usado no selo de data do cartão. */
export function partesDoSelo(data: string | undefined): { dia: string; mes: string } | null {
  const lida = lerData(data);
  if (!lida) return null;
  return { dia: String(lida.dia).padStart(2, "0"), mes: MESES[lida.mes - 1].slice(0, 3) };
}

/** Eventos de dias anteriores a hoje já aconteceram. Sem data, a campanha segue aberta. */
export function jaAconteceu(data: string | undefined, hoje: string = hojeIso()): boolean {
  return Boolean(lerData(data)) && (data as string) < hoje;
}
