import { afterEach, describe, expect, it, vi } from "vitest";
import { copiarTexto } from "./copiar";

afterEach(() => vi.unstubAllGlobals());

describe("copiarTexto", () => {
  it("usa a área de transferência do navegador", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    expect(await copiarTexto("contato@patinhas.org")).toBe(true);
    expect(writeText).toHaveBeenCalledWith("contato@patinhas.org");
  });

  it("não copia texto vazio", async () => {
    const writeText = vi.fn();
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    expect(await copiarTexto("")).toBe(false);
    expect(writeText).not.toHaveBeenCalled();
  });

  it("devolve false quando não há como copiar", async () => {
    vi.stubGlobal("navigator", { clipboard: { writeText: vi.fn().mockRejectedValue(new Error("negado")) } });
    expect(await copiarTexto("abc")).toBe(false);
  });
});
