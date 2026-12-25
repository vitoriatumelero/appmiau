import type { AnimalDoc } from "@/models";
import { criarAnimal, fichaSaudavel } from "./exemplos";

/** Gata pequena, calma e saudável. */
export const branquinha: AnimalDoc = criarAnimal({ id: "branquinha", nome: "Branquinha", nivelEnergia: "calmo" });

/** Cadela grande, ativa e adulta, também saudável. */
export const bella: AnimalDoc = criarAnimal({
  id: "bella",
  nome: "Bella",
  especie: "cachorro",
  porte: "G",
  nivelEnergia: "ativo",
  pelagem: "curta",
});

/** Gata filhote de pelo longo, com uma doença crônica e que precisa de cuidados. */
export const luna: AnimalDoc = criarAnimal({
  id: "luna",
  nome: "Luna",
  faixaEtaria: "filhote",
  pelagem: "longa",
  nivelEnergia: "ativo",
  ficha: { ...fichaSaudavel, possuiDoenca: true, saudavel: false, tomaRemedio: true, castradoVacinado: false, naoCastrado: true },
});

/** Cão idoso de porte médio, sem ficha de saúde preenchida ainda. */
export const thor: AnimalDoc = criarAnimal({
  id: "thor",
  nome: "Thor",
  especie: "cachorro",
  porte: "M",
  faixaEtaria: "idoso",
  nivelEnergia: "calmo",
  ficha: undefined,
});

export const catalogo: AnimalDoc[] = [branquinha, bella, luna, thor];
