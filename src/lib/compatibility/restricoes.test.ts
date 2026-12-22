import { describe, expect, it } from "vitest";
import type { RespostasResponsabilidade } from "@/models";
import { criarAnimal } from "./exemplos";
import { restricoesDasPreferencias, restricoesDeResponsabilidade, restricoesDoAnimal } from "./restricoes";
import type { AvaliacaoCriterio } from "./tipos";

const respostas = (extra: Partial<RespostasResponsabilidade> = {}): RespostasResponsabilidade => ({
  moraDeAluguel: false,
  levariaNaMudanca: true,
  temCondicoesFinanceiras: true,
  casaSegura: true,
  apartamentoTelado: false,
  temPaciencia: true,
  criancasOuIdosos: false,
  motivoDevolucao: "",
  ...extra,
});

const falha: AvaliacaoCriterio = { id: "porte", peso: 15, situacao: "nao_atende", texto: "Porte diferente" };
const ok: AvaliacaoCriterio = { id: "ativo", peso: 10, situacao: "atende", texto: "É ativo" };
const incerto: AvaliacaoCriterio = { id: "semDoenca", peso: 15, situacao: "desconhecido", texto: "Sem ficha" };

describe("restricoesDoAnimal", () => {
  it("bloqueia animal adotado", () => {
    expect(restricoesDoAnimal(criarAnimal({ status: "adotado" }))).toHaveLength(1);
  });

  it("libera animal disponível", () => {
    expect(restricoesDoAnimal(criarAnimal())).toEqual([]);
  });
});

describe("restricoesDasPreferencias", () => {
  it("não filtra nada quando é só preferência", () => {
    expect(restricoesDasPreferencias([falha], true)).toEqual([]);
  });

  it("filtra o que não atende quando é necessidade", () => {
    expect(restricoesDasPreferencias([falha, ok, incerto], false)).toEqual(["Porte diferente"]);
  });
});

describe("restricoesDeResponsabilidade", () => {
  it("não bloqueia quem ainda não respondeu", () => {
    expect(restricoesDeResponsabilidade(undefined)).toEqual([]);
  });

  it("bloqueia aluguel sem permissão do proprietário", () => {
    const lista = restricoesDeResponsabilidade(respostas({ moraDeAluguel: true, proprietarioPermite: false }));
    expect(lista).toHaveLength(1);
  });

  it("aceita aluguel com permissão", () => {
    expect(restricoesDeResponsabilidade(respostas({ moraDeAluguel: true, proprietarioPermite: true }))).toEqual([]);
  });

  it("bloqueia quem não tem condições financeiras", () => {
    expect(restricoesDeResponsabilidade(respostas({ temCondicoesFinanceiras: false }))).toHaveLength(1);
  });

  it("junta vários bloqueios", () => {
    const lista = restricoesDeResponsabilidade(
      respostas({ moraDeAluguel: true, proprietarioPermite: false, temCondicoesFinanceiras: false }),
    );
    expect(lista).toHaveLength(2);
  });
});
