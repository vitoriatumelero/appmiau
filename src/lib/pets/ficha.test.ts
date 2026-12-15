import { describe, expect, it } from "vitest";
import { FICHA_VAZIA } from "@/lib/validation/fichaPet";
import { etiquetasDaFicha, temCuidadosEspeciais } from "./ficha";

describe("etiquetasDaFicha", () => {
  it("não gera etiquetas sem ficha", () => {
    expect(etiquetasDaFicha(undefined)).toEqual([]);
  });
  it("lista só o que foi marcado, na ordem de importância", () => {
    const textos = etiquetasDaFicha({ ...FICHA_VAZIA, castradoVacinado: true, saudavel: true, srd: true }).map((e) => e.texto);
    expect(textos).toEqual(["Castrado e vacinado", "Saudável", "SRD"]);
  });
  it("destaca cuidados em tom rosa", () => {
    const [etiqueta] = etiquetasDaFicha({ ...FICHA_VAZIA, tomaRemedio: true });
    expect(etiqueta).toEqual({ texto: "Toma remédio", tom: "primary" });
  });
});

describe("temCuidadosEspeciais", () => {
  it("é falso para animal saudável ou sem ficha", () => {
    expect(temCuidadosEspeciais(undefined)).toBe(false);
    expect(temCuidadosEspeciais({ ...FICHA_VAZIA, saudavel: true })).toBe(false);
  });
  it("é verdadeiro com doença, alergia, remédio ou deficiência", () => {
    expect(temCuidadosEspeciais({ ...FICHA_VAZIA, animalEspecial: true })).toBe(true);
    expect(temCuidadosEspeciais({ ...FICHA_VAZIA, possuiAlergia: true })).toBe(true);
  });
});
