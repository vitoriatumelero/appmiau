import { describe, expect, it } from "vitest";
import { linkAdocao, mensagemParaOng } from "./whatsappOng";

describe("whatsapp da ONG", () => {
  it("cumprimenta pelo primeiro nome e cita o animal", () => {
    const texto = mensagemParaOng("Maria Souza", "Luna");
    expect(texto).toContain("Me chamo Maria");
    expect(texto).toContain("Luna");
    expect(texto).not.toContain("Souza");
  });

  it("funciona sem o nome do adotante", () => {
    expect(mensagemParaOng("  ", "Bella")).toMatch(/^Olá! Eu vi o\(a\) Bella/);
  });

  it("limpa espaços do nome do animal e usa um texto neutro se ele estiver vazio", () => {
    expect(mensagemParaOng("Ana", "  Dona   Luna ")).toContain("o(a) Dona Luna no MiAu");
    expect(mensagemParaOng("Ana", "   ")).toContain("o(a) animal no MiAu");
  });

  it("gera o link wa.me com a mensagem codificada", () => {
    const link = linkAdocao("5511987654321", "Maria", "Luna");
    expect(link?.startsWith("https://wa.me/5511987654321?text=")).toBe(true);
    expect(decodeURIComponent(link!.split("?text=")[1])).toContain("Luna");
  });

  it("devolve null sem número válido", () => {
    expect(linkAdocao(undefined, "Maria", "Luna")).toBeNull();
    expect(linkAdocao("123", "Maria", "Luna")).toBeNull();
  });
});
