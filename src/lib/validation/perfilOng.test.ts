import { describe, expect, it } from "vitest";
import { validarPerfilOng, type PerfilOngInput } from "./perfilOng";

const ok: PerfilOngInput = {
  nome: "ONG Patinhas",
  whatsapp: "(11) 98765-4321",
  instagram: "@patinhas",
  facebook: "",
  site: "patinhas.org",
  enderecoDoacoes: "Rua das Flores, 10 - Centro",
  chavePix: "contato@patinhas.org",
};

describe("validarPerfilOng", () => {
  it("aceita dados válidos", () => {
    expect(validarPerfilOng(ok)).toEqual({});
  });
  it("aceita redes sociais e site em branco", () => {
    expect(validarPerfilOng({ ...ok, instagram: "", site: "" })).toEqual({});
  });
  it("exige nome, WhatsApp, endereço e Pix", () => {
    const erros = validarPerfilOng({ ...ok, nome: "", whatsapp: "", enderecoDoacoes: "", chavePix: "" });
    expect(Object.keys(erros).sort()).toEqual(["chavePix", "enderecoDoacoes", "nome", "whatsapp"]);
  });
  it("rejeita WhatsApp sem DDD", () => {
    expect(validarPerfilOng({ ...ok, whatsapp: "98765-4321" }).whatsapp).toBeDefined();
  });
  it("rejeita usuário e site inválidos", () => {
    expect(validarPerfilOng({ ...ok, instagram: "nome com espaço" }).instagram).toBeDefined();
    expect(validarPerfilOng({ ...ok, site: "semponto" }).site).toBeDefined();
  });
});
