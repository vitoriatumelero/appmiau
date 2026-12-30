import type { TipoCampanha } from "@/models";
import { hojeIso, lerData } from "@/lib/campanhas/datas";

export interface CampanhaInput {
  tipo: TipoCampanha | "";
  titulo: string;
  descricao: string;
  data: string;
  horario: string;
  local: string;
}

export type CampanhaErrors = Partial<Record<keyof CampanhaInput, string>>;

export const LIMITE_TITULO = 80;
export const LIMITE_DESCRICAO_CAMPANHA = 500;

const HORARIO = /^([01]\d|2[0-3]):[0-5]\d$/;

export function validarCampanha(input: CampanhaInput, hoje: string = hojeIso()): CampanhaErrors {
  const erros: CampanhaErrors = {};
  if (!input.tipo) erros.tipo = "Escolha que tipo de campanha é essa.";

  const titulo = input.titulo.trim();
  if (!titulo) erros.titulo = "Dê um título para a campanha.";
  else if (titulo.length < 5) erros.titulo = "O título precisa ter pelo menos 5 letras.";
  else if (titulo.length > LIMITE_TITULO) erros.titulo = `O título pode ter até ${LIMITE_TITULO} letras.`;

  const descricao = input.descricao.trim();
  if (!descricao) erros.descricao = "Conte o que vai acontecer e como as pessoas podem ajudar.";
  else if (descricao.length < 20) erros.descricao = "Escreva pelo menos 20 letras para explicar a campanha.";
  else if (descricao.length > LIMITE_DESCRICAO_CAMPANHA) erros.descricao = `A descrição pode ter até ${LIMITE_DESCRICAO_CAMPANHA} letras.`;

  // Feiras e mutirões têm dia marcado; a campanha emergencial pode ficar sem data.
  const dataObrigatoria = input.tipo !== "campanha_emergencial";
  if (!input.data) {
    if (dataObrigatoria) erros.data = "Informe o dia do evento.";
  } else if (!lerData(input.data)) erros.data = "Essa data não existe. Confira o dia e o mês.";
  else if (input.data < hoje) erros.data = "Escolha uma data de hoje em diante.";

  if (input.horario && !HORARIO.test(input.horario)) erros.horario = "Use o formato 14:30.";

  const local = input.local.trim();
  if (!local) erros.local = "Diga onde vai acontecer ou onde entregar a ajuda.";
  else if (local.length < 5) erros.local = "Escreva o endereço ou o nome do local com mais detalhes.";
  return erros;
}
