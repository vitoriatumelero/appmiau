import { describe, expect, it } from "vitest";
import { ehTipoCampanha, infoDoTipo, TIPOS_CAMPANHA } from "./tipos";

describe("tipos de campanha", () => {
  it("tem os três tipos do mural, com nome e ícone", () => {
    expect(TIPOS_CAMPANHA.map((t) => t.value)).toEqual(["feira_adocao", "mutirao_castracao", "campanha_emergencial"]);
    for (const tipo of TIPOS_CAMPANHA) {
      expect(tipo.label).not.toBe("");
      expect(tipo.icon).not.toBe("");
    }
  });

  it("encontra as informações de um tipo", () => {
    expect(infoDoTipo("mutirao_castracao").label).toBe("Mutirão de castração");
  });

  it("reconhece só os tipos válidos", () => {
    expect(ehTipoCampanha("feira_adocao")).toBe(true);
    expect(ehTipoCampanha("churrasco")).toBe(false);
  });
});
