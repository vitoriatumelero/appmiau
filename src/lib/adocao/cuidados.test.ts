import { describe, expect, it } from "vitest";
import { bella, luna, thor } from "@/lib/compatibility/catalogoExemplo";
import { criarAnimal, fichaSaudavel } from "@/lib/compatibility/exemplos";
import { cuidadosDoAnimal } from "./cuidados";

describe("cuidados dos animais em destaque", () => {
  it("não destaca um animal comum", () => {
    expect(cuidadosDoAnimal(bella)).toBeNull();
  });

  it("explica a doença crônica e o remédio", () => {
    const cuidados = cuidadosDoAnimal(luna);
    expect(cuidados?.linhas).toHaveLength(2);
    expect(cuidados?.linhas[0]).toContain("doença crônica");
    expect(cuidados?.linhas[1]).toContain("remédio");
  });

  it("explica o cuidado com o idoso mesmo sem ficha", () => {
    expect(cuidadosDoAnimal(thor)?.linhas[0]).toContain("idoso");
  });

  it("usa o nome do animal especial e leva as observações da ONG", () => {
    const cego = criarAnimal({ nome: "Pipoca", ficha: { ...fichaSaudavel, animalEspecial: true, observacoes: "  Perdeu a visão aos 3 anos.  " } });
    const cuidados = cuidadosDoAnimal(cego);
    expect(cuidados?.linhas[0]).toContain("Pipoca");
    expect(cuidados?.observacoes).toBe("Perdeu a visão aos 3 anos.");
  });

  it("omite observações vazias", () => {
    expect(cuidadosDoAnimal(luna)).not.toHaveProperty("observacoes");
  });
});
