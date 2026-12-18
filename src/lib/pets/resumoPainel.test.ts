import { describe, expect, it } from "vitest";
import { resumirAnimais, textoQuantidadeAnimais } from "./resumoPainel";

describe("resumirAnimais", () => {
  it("conta disponíveis e adotados", () => {
    expect(resumirAnimais([{ status: "disponivel" }, { status: "adotado" }, { status: "disponivel" }])).toEqual({
      total: 3,
      disponiveis: 2,
      adotados: 1,
    });
  });

  it("devolve zeros para lista vazia", () => {
    expect(resumirAnimais([])).toEqual({ total: 0, disponiveis: 0, adotados: 0 });
  });
});

describe("textoQuantidadeAnimais", () => {
  it("usa o singular para um animal", () => {
    expect(textoQuantidadeAnimais(1)).toBe("1 animal");
  });

  it("usa o plural para os demais casos", () => {
    expect(textoQuantidadeAnimais(0)).toBe("0 animais");
    expect(textoQuantidadeAnimais(5)).toBe("5 animais");
  });
});
