import { describe, expect, it } from "vitest";
import { resumirAnimais } from "./resumoPainel";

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
