import { describe, expect, it } from "vitest";
import type { RespostasResponsabilidade } from "@/models";
import { contarAtencoes, motivoDevolucao, resumirResponsabilidade } from "./responsabilidade";

const base: RespostasResponsabilidade = {
  moraDeAluguel: false,
  levariaNaMudanca: true,
  temCondicoesFinanceiras: true,
  casaSegura: true,
  apartamentoTelado: true,
  temPaciencia: true,
  criancasOuIdosos: false,
  motivoDevolucao: "",
};

describe("resumirResponsabilidade", () => {
  it("não pergunta do proprietário quando a pessoa não mora de aluguel", () => {
    const itens = resumirResponsabilidade(base);
    expect(itens.map((i) => i.id)).not.toContain("proprietario");
    expect(contarAtencoes(itens)).toBe(0);
  });

  it("inclui o proprietário e pede atenção se ele não permite", () => {
    const itens = resumirResponsabilidade({ ...base, moraDeAluguel: true, proprietarioPermite: false });
    const proprietario = itens.find((i) => i.id === "proprietario");
    expect(proprietario).toMatchObject({ resposta: "Não", atencao: true });
  });

  it("não marca atenção quando o proprietário permite", () => {
    const itens = resumirResponsabilidade({ ...base, moraDeAluguel: true, proprietarioPermite: true });
    expect(itens.find((i) => i.id === "proprietario")).toMatchObject({ resposta: "Sim", atencao: false });
  });

  it("conta as respostas que pedem atenção", () => {
    const itens = resumirResponsabilidade({ ...base, temCondicoesFinanceiras: false, temPaciencia: false });
    expect(contarAtencoes(itens)).toBe(2);
  });

  it("crianças e idosos na casa são só informação, sem alerta", () => {
    const itens = resumirResponsabilidade({ ...base, criancasOuIdosos: true });
    expect(itens.find((i) => i.id === "criancas")).toMatchObject({ resposta: "Sim", atencao: false });
  });
});

describe("motivoDevolucao", () => {
  it("devolve o texto sem espaços sobrando", () => {
    expect(motivoDevolucao({ ...base, motivoDevolucao: "  Só devolveria se houvesse risco.  " })).toBe(
      "Só devolveria se houvesse risco.",
    );
  });

  it("devolve null quando ficou em branco", () => {
    expect(motivoDevolucao({ ...base, motivoDevolucao: "   " })).toBeNull();
  });
});
