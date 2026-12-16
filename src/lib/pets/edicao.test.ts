import { describe, expect, it } from "vitest";
import type { AnimalDoc } from "@/models";
import { animalParaInput, houveMudanca } from "./edicao";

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

describe("houveMudanca", () => {
  it("não acusa mudança quando nada foi alterado", () => {
    expect(houveMudanca(animal, animalParaInput(animal))).toBe(false);
  });

  it("ignora espaços a mais no nome e na descrição", () => {
    const input = { ...animalParaInput(animal), nome: "  Branquinha ", descricao: "Dócil e   carinhosa, adora colo. " };
    expect(houveMudanca(animal, input)).toBe(false);
  });

  it("acusa mudança em qualquer campo", () => {
    expect(houveMudanca(animal, { ...animalParaInput(animal), porte: "M" })).toBe(true);
    expect(houveMudanca(animal, { ...animalParaInput(animal), nome: "Bella" })).toBe(true);
  });

  it("acusa mudança quando há uma foto nova", () => {
    expect(houveMudanca(animal, animalParaInput(animal), true)).toBe(true);
  });
});
