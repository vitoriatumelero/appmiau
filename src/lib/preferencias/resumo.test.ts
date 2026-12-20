import { describe, expect, it } from "vitest";
import { criarPreferenciasIniciais } from "./opcoes";
import { contarCriterios, textoResumoCriterios } from "./resumo";

describe("resumo dos critérios", () => {
  it("não conta nada nas preferências iniciais", () => {
    expect(contarCriterios(criarPreferenciasIniciais())).toBe(0);
    expect(textoResumoCriterios(criarPreferenciasIniciais())).toMatch(/todos os animais/);
  });

  it("conta itens marcados, porte, fase de vida e a recusa de animais especiais", () => {
    const prefs = {
      ...criarPreferenciasIniciais(),
      semDoenca: true,
      portes: ["P" as const],
      faseDeVida: "filhote" as const,
      aceitaEspeciais: false,
    };
    expect(contarCriterios(prefs)).toBe(4);
  });

  it("usa singular, plural e diz se é preferência ou necessidade", () => {
    const um = { ...criarPreferenciasIniciais(), semAlergia: true };
    expect(textoResumoCriterios(um)).toBe("1 critério marcado, como preferência.");
    const dois = { ...um, semPeludo: true, apenasPreferencia: false };
    expect(textoResumoCriterios(dois)).toBe("2 critérios marcados, como necessidade.");
  });
});
