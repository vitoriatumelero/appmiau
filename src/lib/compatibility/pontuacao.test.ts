import { describe, expect, it } from "vitest";
import { SCORE_BASE_SEM_CRITERIOS } from "./pesos";
import { calcularScoreBase, limitarScore } from "./pontuacao";
import type { AvaliacaoCriterio, SituacaoCriterio } from "./tipos";

const item = (peso: number, situacao: SituacaoCriterio): AvaliacaoCriterio => ({
  id: "porte",
  peso,
  situacao,
  texto: "x",
});

describe("limitarScore", () => {
  it("mantém a nota entre 0 e 100 e arredonda", () => {
    expect(limitarScore(-8)).toBe(0);
    expect(limitarScore(130)).toBe(100);
    expect(limitarScore(66.6)).toBe(67);
  });
});

describe("calcularScoreBase", () => {
  it("usa a nota base quando nada foi marcado", () => {
    expect(calcularScoreBase([])).toBe(SCORE_BASE_SEM_CRITERIOS);
  });

  it("dá 100 quando tudo atende", () => {
    expect(calcularScoreBase([item(10, "atende"), item(15, "atende")])).toBe(100);
  });

  it("dá 0 quando nada atende", () => {
    expect(calcularScoreBase([item(10, "nao_atende"), item(15, "nao_atende")])).toBe(0);
  });

  it("pondera pelos pesos", () => {
    expect(calcularScoreBase([item(15, "atende"), item(10, "nao_atende")])).toBe(60);
  });

  it("conta o parcial como metade do peso", () => {
    expect(calcularScoreBase([item(10, "parcial"), item(10, "atende")])).toBe(75);
  });

  it("ignora critérios desconhecidos", () => {
    expect(calcularScoreBase([item(10, "atende"), item(50, "desconhecido")])).toBe(100);
    expect(calcularScoreBase([item(10, "desconhecido")])).toBe(SCORE_BASE_SEM_CRITERIOS);
  });
});
