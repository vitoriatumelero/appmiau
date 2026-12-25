import { describe, expect, it } from "vitest";
import { linkAdocao } from "./whatsappOng";

const textoDoLink = (link: string | null) => decodeURIComponent(link!.split("?text=")[1]);

describe("link do WhatsApp para diferentes ONGs e adotantes", () => {
  it("aceita o número da ONG em vários formatos e chega no mesmo endereço", () => {
    const formatos = ["5511987654321", "+55 (11) 98765-4321", "(11) 98765-4321", "11987654321"];
    const bases = formatos.map((n) => linkAdocao(n, "Maria", "Luna")!.split("?")[0]);
    expect(new Set(bases)).toEqual(new Set(["https://wa.me/5511987654321"]));
  });

  it("aceita telefone fixo de 10 dígitos", () => {
    expect(linkAdocao("(21) 2345-6789", "Maria", "Luna")).toMatch(/^https:\/\/wa\.me\/552123456789\?text=/);
  });

  it("personaliza a mensagem com o primeiro nome e o animal", () => {
    const texto = textoDoLink(linkAdocao("5511987654321", "João Pedro da Silva", "Branquinha"));
    expect(texto).toContain("Me chamo João");
    expect(texto).not.toContain("Pedro");
    expect(texto).toContain("Branquinha");
  });

  it("codifica acentos e emoji para o link continuar válido", () => {
    const link = linkAdocao("5511987654321", "Conceição", "Bella")!;
    expect(link).not.toMatch(/\s/);
    expect(() => new URL(link)).not.toThrow();
    expect(textoDoLink(link)).toContain("🐾");
  });

  it("não gera link quando a ONG não cadastrou o número", () => {
    expect(linkAdocao("", "Maria", "Luna")).toBeNull();
    expect(linkAdocao("sem número", "Maria", "Luna")).toBeNull();
  });
});
