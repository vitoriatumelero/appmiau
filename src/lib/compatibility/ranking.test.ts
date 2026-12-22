import { describe, expect, it } from "vitest";
import { criarPreferenciasIniciais } from "@/lib/preferencias/opcoes";
import { criarAnimal, fichaSaudavel } from "./exemplos";
import { ranquearAnimais } from "./ranking";

const perfil = { preferencias: { ...criarPreferenciasIniciais(), portes: ["P" as const], semDoenca: true } };

describe("ranquearAnimais", () => {
  const branquinha = criarAnimal({ id: "1", nome: "Branquinha", porte: "P" });
  const bella = criarAnimal({ id: "2", nome: "Bella", porte: "G" });
  const luna = criarAnimal({ id: "3", nome: "Luna", porte: "P", ficha: { ...fichaSaudavel, possuiDoenca: true } });

  it("ordena do maior para o menor score", () => {
    const lista = ranquearAnimais([bella, luna, branquinha], perfil);
    expect(lista.map((i) => i.animal.nome)).toEqual(["Branquinha", "Luna", "Bella"]);
    expect(lista[0].match.score).toBeGreaterThan(lista[2].match.score);
  });

  it("desempata por ordem alfabética", () => {
    const a = criarAnimal({ id: "a", nome: "Zeca" });
    const b = criarAnimal({ id: "b", nome: "Amora" });
    expect(ranquearAnimais([a, b], {}).map((i) => i.animal.nome)).toEqual(["Amora", "Zeca"]);
  });

  it("tira os incompatíveis e os adotados", () => {
    const adotado = criarAnimal({ id: "4", nome: "Mel", status: "adotado" });
    const rigido = { preferencias: { ...perfil.preferencias, apenasPreferencia: false } };
    const lista = ranquearAnimais([branquinha, bella, adotado], rigido);
    expect(lista.map((i) => i.animal.id)).toEqual(["1"]);
  });

  it("não mostra os animais marcados como não interessado", () => {
    const lista = ranquearAnimais([branquinha, bella], perfil, new Set(["1"]));
    expect(lista.map((i) => i.animal.id)).toEqual(["2"]);
  });

  it("devolve lista vazia quando não há animais", () => {
    expect(ranquearAnimais([], perfil)).toEqual([]);
  });
});
