import { describe, expect, it } from "vitest";
import { criarPreferenciasIniciais, OPCOES_FASE_DE_VIDA, OPCOES_PORTE } from "./opcoes";

describe("opções das preferências", () => {
  it("oferece os três portes e as três fases de vida", () => {
    expect(OPCOES_PORTE.map((o) => o.value)).toEqual(["P", "M", "G"]);
    expect(OPCOES_FASE_DE_VIDA.map((o) => o.value)).toEqual(["filhote", "adulto_idoso", "indiferente"]);
  });

  it("começa sem exigir nada e aceitando qualquer animal", () => {
    const inicial = criarPreferenciasIniciais();
    expect(inicial.portes).toEqual([]);
    expect(inicial.aceitaEspeciais).toBe(true);
    expect(inicial.apenasPreferencia).toBe(true);
    expect(inicial.faseDeVida).toBe("indiferente");
  });

  it("devolve um objeto novo a cada chamada", () => {
    const a = criarPreferenciasIniciais();
    a.portes.push("G");
    expect(criarPreferenciasIniciais().portes).toEqual([]);
  });
});
