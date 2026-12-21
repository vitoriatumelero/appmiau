import { describe, expect, it } from "vitest";
import { criarRespostasIniciais } from "./opcoes";
import { contarRespondidas, textoProgresso, totalDePerguntas } from "./resumo";

describe("progresso do estilo de vida", () => {
  it("começa zerado com 7 perguntas", () => {
    const r = criarRespostasIniciais();
    expect(totalDePerguntas(r)).toBe(7);
    expect(textoProgresso(r)).toBe("Nenhuma das 7 perguntas respondida ainda.");
  });

  it("passa a contar a pergunta do proprietário só para quem aluga", () => {
    const aluga = { ...criarRespostasIniciais(), moraDeAluguel: true as const };
    expect(totalDePerguntas(aluga)).toBe(8);
    expect(contarRespondidas(aluga)).toBe(1);
    expect(contarRespondidas({ ...aluga, proprietarioPermite: true })).toBe(2);
    expect(textoProgresso(aluga)).toBe("1 de 8 perguntas respondidas.");
  });

  it("avisa quando tudo foi respondido", () => {
    const completo = {
      ...criarRespostasIniciais(),
      moraDeAluguel: false,
      levariaNaMudanca: true,
      temCondicoesFinanceiras: true,
      casaSegura: true,
      apartamentoTelado: true,
      temPaciencia: true,
      criancasOuIdosos: false,
    };
    expect(textoProgresso(completo)).toBe("Tudo respondido! Falta só salvar.");
  });
});
