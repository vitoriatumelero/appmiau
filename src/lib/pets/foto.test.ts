import { describe, expect, it } from "vitest";
import { TAMANHO_MAXIMO_FOTO, validarFotoAnimal } from "./foto";

describe("validarFotoAnimal", () => {
  it("aceita fotos comuns dentro do limite", () => {
    expect(validarFotoAnimal({ type: "image/jpeg", size: TAMANHO_MAXIMO_FOTO })).toBeUndefined();
  });
  it("rejeita outros tipos e fotos grandes", () => {
    expect(validarFotoAnimal({ type: "image/gif", size: 10 })).toBeDefined();
    expect(validarFotoAnimal({ type: "image/png", size: TAMANHO_MAXIMO_FOTO + 1 })).toBeDefined();
  });
});
