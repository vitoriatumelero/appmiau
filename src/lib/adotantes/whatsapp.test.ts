import { describe, expect, it } from "vitest";
import { linkWhatsapp, mensagemParaAdotante } from "./whatsapp";

describe("linkWhatsapp", () => {
  it("monta o link só com dígitos e a mensagem codificada", () => {
    expect(linkWhatsapp("+55 (11) 98765-4321", "Oi, tudo bem?")).toBe(
      "https://wa.me/5511987654321?text=Oi%2C%20tudo%20bem%3F",
    );
  });

  it("funciona sem mensagem", () => {
    expect(linkWhatsapp("5511987654321")).toBe("https://wa.me/5511987654321");
  });

  it("acrescenta o 55 quando o número vem só com DDD e telefone", () => {
    expect(linkWhatsapp("(11) 98765-4321")).toBe("https://wa.me/5511987654321");
    expect(linkWhatsapp("(11) 3456-7890")).toBe("https://wa.me/551134567890");
  });

  it("não repete o 55 quando o número já tem o DDI", () => {
    expect(linkWhatsapp("55 11 98765-4321")).toBe("https://wa.me/5511987654321");
  });

  it("devolve null para número incompleto", () => {
    expect(linkWhatsapp("1234")).toBeNull();
  });
});

describe("mensagemParaAdotante", () => {
  it("usa o primeiro nome e cita os animais", () => {
    expect(mensagemParaAdotante("Maria Souza", ["Bella", "Luna"])).toContain("Olá, Maria!");
    expect(mensagemParaAdotante("Maria Souza", ["Bella", "Luna"])).toContain("sobre Bella, Luna");
  });

  it("funciona sem animais", () => {
    expect(mensagemParaAdotante("Maria", [])).not.toContain("sobre");
  });
});
