import { describe, expect, it } from "vitest";
import { tracosDoAnimal } from "./personalidade";

describe("traços do animal", () => {
  it("descreve a energia e a pelagem", () => {
    const [energia, pelagem] = tracosDoAnimal({ nivelEnergia: "ativo", pelagem: "longa" });
    expect(energia).toMatchObject({ titulo: "Energia", valor: "Muito ativo" });
    expect(energia.detalhe).toContain("passeios");
    expect(pelagem).toMatchObject({ titulo: "Pelagem", valor: "Pelo longo" });
    expect(pelagem.detalhe).toContain("escovação");
  });

  it("tem texto para todos os níveis", () => {
    for (const nivel of ["calmo", "moderado", "ativo"] as const) {
      expect(tracosDoAnimal({ nivelEnergia: nivel, pelagem: "curta" })[0].detalhe.length).toBeGreaterThan(10);
    }
  });
});
