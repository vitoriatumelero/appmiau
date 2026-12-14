import { describe, expect, it } from "vitest";
import { LIMITE_DESCRICAO, validarAnimal, type AnimalInput } from "./animal";

const ok: AnimalInput = {
  nome: "Branquinha",
  especie: "gato",
  porte: "P",
  faixaEtaria: "adulto",
  nivelEnergia: "calmo",
  pelagem: "curta",
  descricao: "Gatinha carinhosa, branca e de olhos verdes.",
};

describe("validarAnimal", () => {
  it("aceita dados completos", () => {
    expect(validarAnimal(ok)).toEqual({});
  });
  it("exige todas as escolhas e o nome", () => {
    const erros = validarAnimal({ ...ok, nome: "", especie: "", porte: "", faixaEtaria: "", nivelEnergia: "", pelagem: "" });
    expect(Object.keys(erros).sort()).toEqual(["especie", "faixaEtaria", "nivelEnergia", "nome", "pelagem", "porte"]);
  });
  it("rejeita nome de uma letra só", () => {
    expect(validarAnimal({ ...ok, nome: " A " }).nome).toBeDefined();
  });
  it("exige descrição com tamanho razoável", () => {
    expect(validarAnimal({ ...ok, descricao: "" }).descricao).toBeDefined();
    expect(validarAnimal({ ...ok, descricao: "Curta demais" }).descricao).toBeDefined();
    expect(validarAnimal({ ...ok, descricao: "a".repeat(LIMITE_DESCRICAO + 1) }).descricao).toBeDefined();
  });
});
