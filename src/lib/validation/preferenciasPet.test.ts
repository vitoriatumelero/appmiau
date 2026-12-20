import { describe, expect, it } from "vitest";
import type { FaseDeVida, PreferenciasPet, Porte } from "@/models";
import { criarPreferenciasIniciais } from "@/lib/preferencias/opcoes";
import { DETALHE_PORTE_MAXIMO, validarPreferenciasPet } from "./preferenciasPet";

describe("validarPreferenciasPet", () => {
  it("aceita as preferências iniciais, sem nada marcado", () => {
    expect(validarPreferenciasPet(criarPreferenciasIniciais())).toEqual({});
  });

  it("aceita vários portes e detalhes dentro do limite", () => {
    const prefs: PreferenciasPet = { ...criarPreferenciasIniciais(), portes: ["P", "M"], portesDetalhe: "Moro em apartamento." };
    expect(validarPreferenciasPet(prefs)).toEqual({});
  });

  it("recusa detalhes de porte longos demais", () => {
    const prefs = { ...criarPreferenciasIniciais(), portesDetalhe: "a".repeat(DETALHE_PORTE_MAXIMO + 1) };
    expect(validarPreferenciasPet(prefs).portesDetalhe).toMatch(/no máximo/);
  });

  it("recusa porte e fase de vida desconhecidos", () => {
    const prefs = { ...criarPreferenciasIniciais(), portes: ["X" as Porte], faseDeVida: "bebe" as FaseDeVida };
    const erros = validarPreferenciasPet(prefs);
    expect(erros.portes).toBeDefined();
    expect(erros.faseDeVida).toBeDefined();
  });
});
