import type { Especie, FaixaEtaria, NivelEnergia, Pelagem, Porte } from "@/models";

export interface AnimalInput {
  nome: string;
  especie: Especie | "";
  porte: Porte | "";
  faixaEtaria: FaixaEtaria | "";
  nivelEnergia: NivelEnergia | "";
  pelagem: Pelagem | "";
  descricao: string;
}

export type AnimalErrors = Partial<Record<keyof AnimalInput, string>>;

export const LIMITE_DESCRICAO = 600;

export function validarAnimal(input: AnimalInput): AnimalErrors {
  const erros: AnimalErrors = {};
  const nome = input.nome.trim();
  if (!nome) erros.nome = "Informe o nome do animal.";
  else if (nome.length < 2) erros.nome = "O nome precisa ter pelo menos 2 letras.";

  if (!input.especie) erros.especie = "Escolha se é cachorro ou gato.";
  if (!input.porte) erros.porte = "Escolha o porte do animal.";
  if (!input.faixaEtaria) erros.faixaEtaria = "Escolha a faixa etária.";
  if (!input.nivelEnergia) erros.nivelEnergia = "Escolha o nível de energia.";
  if (!input.pelagem) erros.pelagem = "Escolha o tipo de pelagem.";

  const descricao = input.descricao.trim();
  if (!descricao) erros.descricao = "Conte um pouco sobre o jeitinho e a aparência do animal.";
  else if (descricao.length < 20) erros.descricao = "Escreva pelo menos 20 letras para os adotantes conhecerem o animal.";
  else if (descricao.length > LIMITE_DESCRICAO) erros.descricao = `A descrição pode ter até ${LIMITE_DESCRICAO} letras.`;
  return erros;
}
