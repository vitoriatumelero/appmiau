import type { EspeciePerdido, SituacaoPerdido } from "@/models";
import { hojeIso, lerData } from "@/lib/campanhas/datas";
import { telefoneValido } from "@/lib/ong/contato";

export interface PerdidoInput {
  situacao: SituacaoPerdido | "";
  especie: EspeciePerdido | "";
  nome: string;
  descricao: string;
  bairro: string;
  data: string;
  contato: string;
}

export type PerdidoErrors = Partial<Record<keyof PerdidoInput, string>>;

export const LIMITE_DESCRICAO_PERDIDO = 400;
export const LIMITE_NOME_PERDIDO = 40;

export function validarPerdido(input: PerdidoInput, hoje: string = hojeIso()): PerdidoErrors {
  const erros: PerdidoErrors = {};
  if (!input.situacao) erros.situacao = "Diga se o animal está perdido ou se você o encontrou.";
  if (!input.especie) erros.especie = "Escolha se é cachorro, gato ou outro animal.";

  if (input.nome.trim().length > LIMITE_NOME_PERDIDO) erros.nome = `O nome pode ter até ${LIMITE_NOME_PERDIDO} letras.`;

  const descricao = input.descricao.trim();
  if (!descricao) erros.descricao = "Descreva o animal: cor, tamanho, coleira e outras marcas.";
  else if (descricao.length < 15) erros.descricao = "Escreva pelo menos 15 letras para ajudar a reconhecer o animal.";
  else if (descricao.length > LIMITE_DESCRICAO_PERDIDO) erros.descricao = `A descrição pode ter até ${LIMITE_DESCRICAO_PERDIDO} letras.`;

  const bairro = input.bairro.trim();
  if (!bairro) erros.bairro = "Informe o bairro ou um ponto de referência.";
  else if (bairro.length < 3) erros.bairro = "Escreva o nome do bairro com mais detalhes.";

  if (input.data) {
    if (!lerData(input.data)) erros.data = "Essa data não existe. Confira o dia e o mês.";
    else if (input.data > hoje) erros.data = "Escolha o dia de hoje ou um dia que já passou.";
  }

  if (!input.contato.trim()) erros.contato = "Informe um WhatsApp para falarem com você.";
  else if (!telefoneValido(input.contato)) erros.contato = "Use o DDD e o número, ex.: (11) 98765-4321.";
  return erros;
}
