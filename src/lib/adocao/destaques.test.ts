import { describe, expect, it } from "vitest";
import { branquinha, luna, thor } from "@/lib/compatibility/catalogoExemplo";
import { criarAnimal, fichaSaudavel } from "@/lib/compatibility/exemplos";
import { ehAnimalEspecial, ehIdoso, temDoencaCronica } from "./destaques";

describe("destaques da vitrine", () => {
  it("reconhece o animal especial pela ficha", () => {
    const cego = criarAnimal({ id: "cego", ficha: { ...fichaSaudavel, animalEspecial: true } });
    expect(ehAnimalEspecial(cego)).toBe(true);
    expect(ehAnimalEspecial(branquinha)).toBe(false);
  });

  it("não considera especial quem ainda não tem ficha", () => {
    expect(ehAnimalEspecial(thor)).toBe(false);
    expect(temDoencaCronica(thor)).toBe(false);
  });

  it("reconhece doença crônica", () => {
    expect(temDoencaCronica(luna)).toBe(true);
    expect(temDoencaCronica(branquinha)).toBe(false);
  });

  it("reconhece o idoso pela faixa etária", () => {
    expect(ehIdoso(thor)).toBe(true);
    expect(ehIdoso(luna)).toBe(false);
  });
});
