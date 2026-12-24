import type { FichaPet } from "@/models";

export interface ItemSaude {
  rotulo: string;
  /** Verdadeiro quando a característica é uma boa notícia. */
  positivo: boolean;
}

/** Itens da ficha técnica em frases claras para o adotante, com o que é bom primeiro. */
export function itensDeSaude(ficha?: FichaPet): ItemSaude[] {
  if (!ficha) return [];
  const itens: ItemSaude[] = [];
  if (ficha.castradoVacinado) itens.push({ rotulo: "Castrado e vacinado", positivo: true });
  if (ficha.saudavel) itens.push({ rotulo: "Saudável", positivo: true });
  if (ficha.naoCastrado) itens.push({ rotulo: "Ainda não castrado", positivo: false });
  if (ficha.possuiDoenca) itens.push({ rotulo: "Tem uma doença acompanhada", positivo: false });
  if (ficha.possuiAlergia) itens.push({ rotulo: "Tem alergia", positivo: false });
  if (ficha.tomaRemedio) itens.push({ rotulo: "Toma remédio ou faz consultas periódicas", positivo: false });
  if (ficha.animalEspecial) itens.push({ rotulo: "Animal especial, com deficiência física ou sensorial", positivo: false });
  if (ficha.srd) itens.push({ rotulo: "Sem raça definida (SRD)", positivo: true });
  return itens;
}

/** Texto dos cuidados necessários, ou null quando a ONG não escreveu nada. */
export function cuidadosDoAnimal(ficha?: FichaPet): string | null {
  const texto = ficha?.observacoes?.trim();
  return texto ? texto : null;
}
