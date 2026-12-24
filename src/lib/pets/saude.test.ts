import { describe, expect, it } from "vitest";
import type { FichaPet } from "@/models";
import { cuidadosDoAnimal, itensDeSaude } from "./saude";

const base: FichaPet = {
  castradoVacinado: false,
  naoCastrado: false,
  possuiDoenca: false,
  saudavel: false,
  srd: false,
  possuiAlergia: false,
  tomaRemedio: false,
  animalEspecial: false,
  observacoes: "",
};

describe("saúde do animal", () => {
  it("não inventa itens sem ficha", () => {
    expect(itensDeSaude(undefined)).toEqual([]);
    expect(itensDeSaude(base)).toEqual([]);
  });

  it("separa as boas notícias dos cuidados", () => {
    const itens = itensDeSaude({ ...base, castradoVacinado: true, tomaRemedio: true, animalEspecial: true });
    expect(itens.map((i) => [i.rotulo, i.positivo])).toEqual([
      ["Castrado e vacinado", true],
      ["Toma remédio ou faz consultas periódicas", false],
      ["Animal especial, com deficiência física ou sensorial", false],
    ]);
  });

  it("devolve os cuidados escritos pela ONG", () => {
    expect(cuidadosDoAnimal({ ...base, observacoes: "  FIV positivo.  " })).toBe("FIV positivo.");
    expect(cuidadosDoAnimal({ ...base, observacoes: "   " })).toBeNull();
    expect(cuidadosDoAnimal(undefined)).toBeNull();
  });
});
