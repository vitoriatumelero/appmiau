import { describe, expect, it } from "vitest";
import { criarRespostasIniciais, respostasParaEdicao } from "./opcoes";

describe("respostas do estilo de vida", () => {
  it("começa sem nenhuma pergunta respondida", () => {
    const inicial = criarRespostasIniciais();
    const { motivoDevolucao, ...perguntas } = inicial;
    expect(motivoDevolucao).toBe("");
    expect(Object.values(perguntas).every((v) => v === null)).toBe(true);
  });

  it("converte respostas salvas para edição", () => {
    const edicao = respostasParaEdicao({
      moraDeAluguel: true,
      proprietarioPermite: true,
      levariaNaMudanca: true,
      temCondicoesFinanceiras: true,
      casaSegura: false,
      apartamentoTelado: true,
      temPaciencia: true,
      criancasOuIdosos: false,
      motivoDevolucao: "Nada.",
    });
    expect(edicao).toMatchObject({ moraDeAluguel: true, proprietarioPermite: true, casaSegura: false, motivoDevolucao: "Nada." });
  });

  it("ignora a resposta do proprietário quando não mora de aluguel", () => {
    const edicao = respostasParaEdicao({
      moraDeAluguel: false,
      proprietarioPermite: true,
      levariaNaMudanca: true,
      temCondicoesFinanceiras: true,
      casaSegura: true,
      apartamentoTelado: true,
      temPaciencia: true,
      criancasOuIdosos: false,
      motivoDevolucao: "",
    });
    expect(edicao.proprietarioPermite).toBeNull();
  });
});
