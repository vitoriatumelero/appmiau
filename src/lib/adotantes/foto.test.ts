import { describe, expect, it } from "vitest";
import { TAMANHO_MAXIMO_FOTO, validarArquivoFoto } from "./foto";

describe("validarArquivoFoto", () => {
  it("aceita fotos comuns dentro do limite", () => {
    expect(validarArquivoFoto({ type: "image/jpeg", size: 1000 })).toBeUndefined();
    expect(validarArquivoFoto({ type: "image/webp", size: TAMANHO_MAXIMO_FOTO })).toBeUndefined();
  });
  it("rejeita arquivos que não são imagem aceita", () => {
    expect(validarArquivoFoto({ type: "image/gif", size: 1000 })).toMatch(/PNG, JPG ou WebP/);
  });
  it("rejeita fotos grandes demais", () => {
    expect(validarArquivoFoto({ type: "image/png", size: TAMANHO_MAXIMO_FOTO + 1 })).toMatch(/3 MB/);
  });
});
