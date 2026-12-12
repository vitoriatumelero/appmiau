import { describe, expect, it } from "vitest";
import { TAMANHO_MAXIMO_LOGO, validarArquivoLogo } from "./logo";

describe("validarArquivoLogo", () => {
  it("aceita imagens comuns dentro do limite", () => {
    expect(validarArquivoLogo({ type: "image/png", size: 1000 })).toBeUndefined();
    expect(validarArquivoLogo({ type: "image/jpeg", size: TAMANHO_MAXIMO_LOGO })).toBeUndefined();
  });
  it("rejeita outros tipos de arquivo", () => {
    expect(validarArquivoLogo({ type: "application/pdf", size: 1000 })).toBeDefined();
  });
  it("rejeita imagens grandes demais", () => {
    expect(validarArquivoLogo({ type: "image/png", size: TAMANHO_MAXIMO_LOGO + 1 })).toBeDefined();
  });
});
