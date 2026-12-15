import { describe, expect, it } from "vitest";
import { FICHA_VAZIA, LIMITE_OBSERVACOES, exigeObservacoes, validarFicha } from "./fichaPet";

const ok = { ...FICHA_VAZIA, castradoVacinado: true, saudavel: true };

describe("validarFicha", () => {
  it("aceita uma ficha simples e saudável", () => {
    expect(validarFicha(ok)).toEqual({});
  });
  it("exige informar a castração", () => {
    expect(validarFicha({ ...ok, castradoVacinado: false }).castracao).toMatch(/castrado/i);
  });
  it("não aceita castrado e não castrado juntos", () => {
    expect(validarFicha({ ...ok, naoCastrado: true }).castracao).toMatch(/apenas uma/i);
  });
  it("não aceita doença e saudável juntos", () => {
    const erros = validarFicha({ ...ok, possuiDoenca: true, observacoes: "FIV positivo, sem sintomas." });
    expect(erros.saude).toBeDefined();
  });
  it("exige detalhes quando há doença, alergia, remédio ou deficiência", () => {
    for (const campo of ["possuiDoenca", "possuiAlergia", "tomaRemedio", "animalEspecial"] as const) {
      const ficha = { ...FICHA_VAZIA, castradoVacinado: true, [campo]: true };
      expect(exigeObservacoes(ficha)).toBe(true);
      expect(validarFicha(ficha).observacoes).toBeDefined();
      expect(validarFicha({ ...ficha, observacoes: "Toma remédio duas vezes ao dia." }).observacoes).toBeUndefined();
    }
  });
  it("limita o tamanho das observações", () => {
    const erros = validarFicha({ ...ok, observacoes: "a".repeat(LIMITE_OBSERVACOES + 1) });
    expect(erros.observacoes).toMatch(/até/);
  });
});
