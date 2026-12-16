import { describe, expect, it } from "vitest";
import type { AnimalDoc } from "@/models";
import { animalParaInput } from "./edicao";

const animal: AnimalDoc = {
  id: "a1",
  ongUid: "o1",
  nome: "Branquinha",
  especie: "gato",
  porte: "P",
  faixaEtaria: "adulto",
  nivelEnergia: "calmo",
  pelagem: "longa",
  descricao: "Dócil e carinhosa, adora colo.",
  fotoUrl: "https://img/a1.jpg",
  status: "disponivel",
  criadoEm: 10,
};

describe("animalParaInput", () => {
  it("copia só os campos que o formulário edita", () => {
    expect(animalParaInput(animal)).toEqual({
      nome: "Branquinha",
      especie: "gato",
      porte: "P",
      faixaEtaria: "adulto",
      nivelEnergia: "calmo",
      pelagem: "longa",
      descricao: "Dócil e carinhosa, adora colo.",
    });
  });
});
