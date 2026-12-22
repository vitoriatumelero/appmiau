import { describe, expect, it } from "vitest";
import { criarPreferenciasIniciais } from "@/lib/preferencias/opcoes";
import { avaliarCriteriosDeSaude } from "./criterios";
import { criarAnimal, fichaSaudavel } from "./exemplos";

describe("avaliarCriteriosDeSaude", () => {
  it("não avalia nada quando nada foi marcado", () => {
    const prefs = { ...criarPreferenciasIniciais(), aceitaEspeciais: true };
    expect(avaliarCriteriosDeSaude(criarAnimal(), prefs)).toEqual([]);
  });

  it("marca como atendido quando a ficha confirma", () => {
    const prefs = { ...criarPreferenciasIniciais(), precisaCastradoVacinado: true, semDoenca: true, semAlergia: true };
    const lista = avaliarCriteriosDeSaude(criarAnimal(), prefs);
    expect(lista.map((c) => c.situacao)).toEqual(["atende", "atende", "atende"]);
  });

  it("marca como não atendido quando a ficha contradiz", () => {
    const ficha = { ...fichaSaudavel, castradoVacinado: false, possuiDoenca: true, possuiAlergia: true, animalEspecial: true };
    const prefs = {
      ...criarPreferenciasIniciais(),
      precisaCastradoVacinado: true,
      semDoenca: true,
      semAlergia: true,
      aceitaEspeciais: false,
    };
    const lista = avaliarCriteriosDeSaude(criarAnimal({ ficha }), prefs);
    expect(lista).toHaveLength(4);
    expect(lista.every((c) => c.situacao === "nao_atende")).toBe(true);
  });

  it("fica desconhecido quando o animal não tem ficha", () => {
    const prefs = { ...criarPreferenciasIniciais(), semDoenca: true };
    const [item] = avaliarCriteriosDeSaude(criarAnimal({ ficha: undefined }), prefs);
    expect(item.situacao).toBe("desconhecido");
    expect(item.texto).toMatch(/ficha/i);
  });
});
