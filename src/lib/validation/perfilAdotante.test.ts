import { describe, expect, it } from "vitest";
import { BIO_MAXIMA, validarPerfilAdotante, type PerfilAdotanteInput } from "./perfilAdotante";

const ok: PerfilAdotanteInput = {
  nome: "Maria Souza",
  whatsapp: "(11) 98765-4321",
  bio: "Moro com a família numa casa com quintal e sempre tive gatos.",
};

describe("validarPerfilAdotante", () => {
  it("aceita dados válidos", () => {
    expect(validarPerfilAdotante(ok)).toEqual({});
  });
  it("exige nome, WhatsApp e apresentação", () => {
    const erros = validarPerfilAdotante({ nome: "", whatsapp: "", bio: "" });
    expect(Object.keys(erros).sort()).toEqual(["bio", "nome", "whatsapp"]);
  });
  it("pede nome e sobrenome", () => {
    expect(validarPerfilAdotante({ ...ok, nome: "Maria" }).nome).toBeDefined();
    expect(validarPerfilAdotante({ ...ok, nome: "  Maria   Souza " }).nome).toBeUndefined();
  });
  it("rejeita WhatsApp sem DDD", () => {
    expect(validarPerfilAdotante({ ...ok, whatsapp: "98765-4321" }).whatsapp).toBeDefined();
  });
  it("rejeita apresentação curta ou longa demais", () => {
    expect(validarPerfilAdotante({ ...ok, bio: "Amo gatos" }).bio).toMatch(/pelo menos/);
    expect(validarPerfilAdotante({ ...ok, bio: "a".repeat(BIO_MAXIMA + 1) }).bio).toMatch(/no máximo/);
  });
});
