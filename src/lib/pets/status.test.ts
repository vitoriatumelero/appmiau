import { describe, expect, it } from "vitest";
import { proximoStatus, textosDoStatus } from "./status";

describe("proximoStatus", () => {
  it("alterna entre disponível e adotado", () => {
    expect(proximoStatus("disponivel")).toBe("adotado");
    expect(proximoStatus("adotado")).toBe("disponivel");
  });
});

describe("textosDoStatus", () => {
  it("explica que o animal disponível aparece na vitrine", () => {
    const t = textosDoStatus("disponivel", "Luna");
    expect(t.acao).toBe("Marcar como adotado");
    expect(t.descricao).toContain("Luna");
    expect(t.sucesso).toContain("adotado");
  });

  it("explica que o animal adotado sai da vitrine e pode voltar", () => {
    const t = textosDoStatus("adotado", "Bella");
    expect(t.acao).toBe("Voltar para a vitrine");
    expect(t.descricao).toContain("não aparece mais");
    expect(t.confirmacao).toContain("Bella");
  });
});
