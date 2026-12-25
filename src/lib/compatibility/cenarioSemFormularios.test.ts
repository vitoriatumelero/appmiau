import { describe, expect, it } from "vitest";
import { catalogo } from "./catalogoExemplo";
import { perfilSemFormularios } from "./perfisExemplo";
import { ranquearAnimais } from "./ranking";

describe("adotante que ainda não respondeu os formulários", () => {
  const lista = ranquearAnimais(catalogo, perfilSemFormularios);

  it("vê todos os animais, com a nota base e ordem alfabética", () => {
    expect(lista.map((i) => i.animal.nome)).toEqual(["Bella", "Branquinha", "Luna", "Thor"]);
    expect(lista.every((i) => i.match.score === 70)).toBe(true);
  });

  it("recebe o selo de boa combinação, sem prometer afinidade alta", () => {
    expect(lista.every((i) => i.match.selo?.nivel === "boa")).toBe(true);
  });

  it("não recebe nenhum bloqueio", () => {
    expect(lista.every((i) => i.match.compativel && i.match.bloqueios.length === 0)).toBe(true);
  });
});
