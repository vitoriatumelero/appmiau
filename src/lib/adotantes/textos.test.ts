import { describe, expect, it } from "vitest";
import { dataCurta, textoContagem } from "./textos";

describe("textoContagem", () => {
  it("usa o singular para uma pessoa", () => {
    expect(textoContagem(1)).toBe("1 pessoa interessada");
  });

  it("usa o plural nos demais casos", () => {
    expect(textoContagem(3)).toBe("3 pessoas interessadas");
  });
});

describe("dataCurta", () => {
  it("formata dia e mês abreviado", () => {
    expect(dataCurta(Date.UTC(2026, 11, 12, 15))).toMatch(/^12 de dez/);
  });

  it("devolve null para data inválida", () => {
    expect(dataCurta(Number.NaN)).toBeNull();
  });
});
