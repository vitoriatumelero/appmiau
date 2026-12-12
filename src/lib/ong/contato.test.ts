import { describe, expect, it } from "vitest";
import {
  formatarTelefone,
  normalizarSite,
  normalizarUsuarioRede,
  normalizarWhatsapp,
  telefoneValido,
} from "./contato";

describe("telefone", () => {
  it("valida celular e fixo com DDD", () => {
    expect(telefoneValido("(11) 98765-4321")).toBe(true);
    expect(telefoneValido("1133334444")).toBe(true);
    expect(telefoneValido("98765-4321")).toBe(false);
  });
  it("normaliza para o formato do WhatsApp", () => {
    expect(normalizarWhatsapp("(11) 98765-4321")).toBe("5511987654321");
    expect(normalizarWhatsapp("+55 11 98765-4321")).toBe("5511987654321");
  });
  it("aplica a máscara durante a digitação", () => {
    expect(formatarTelefone("11")).toBe("(11");
    expect(formatarTelefone("119876")).toBe("(11) 9876");
    expect(formatarTelefone("11987654321")).toBe("(11) 98765-4321");
    expect(formatarTelefone("1133334444")).toBe("(11) 3333-4444");
  });
});

describe("redes sociais e site", () => {
  it("extrai o usuário de @ ou link", () => {
    expect(normalizarUsuarioRede("@ongmiau")).toBe("ongmiau");
    expect(normalizarUsuarioRede("https://www.instagram.com/ongmiau/")).toBe("ongmiau");
  });
  it("adiciona https ao site", () => {
    expect(normalizarSite("ongmiau.org")).toBe("https://ongmiau.org");
    expect(normalizarSite("")).toBe("");
  });
});
