import type { AnimalDoc, FichaPet } from "@/models";

export const fichaSaudavel: FichaPet = {
  castradoVacinado: true,
  naoCastrado: false,
  possuiDoenca: false,
  saudavel: true,
  srd: true,
  possuiAlergia: false,
  tomaRemedio: false,
  animalEspecial: false,
  observacoes: "",
};

export const criarAnimal = (extra: Partial<AnimalDoc> = {}): AnimalDoc => ({
  id: "a1",
  ongUid: "o1",
  nome: "Branquinha",
  especie: "gato",
  porte: "P",
  faixaEtaria: "adulto",
  nivelEnergia: "moderado",
  pelagem: "curta",
  descricao: "Dócil",
  status: "disponivel",
  ficha: fichaSaudavel,
  ...extra,
});
