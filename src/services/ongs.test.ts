import { beforeEach, describe, expect, it, vi } from "vitest";

const salvarDocumento = vi.fn().mockResolvedValue(undefined);
vi.mock("./db", () => ({
  COLLECTIONS: { ongs: "Ongs" },
  lerDocumento: vi.fn(),
  salvarDocumento: (...args: unknown[]) => salvarDocumento(...args),
}));

import { salvarPerfilOng } from "./ongs";

const dados = {
  nome: "  ONG   Patinhas ",
  whatsapp: "(11) 98765-4321",
  instagram: "@patinhas",
  facebook: "",
  site: "patinhas.org",
  enderecoDoacoes: " Rua das Flores, 10 ",
  chavePix: " contato@patinhas.org ",
};

describe("salvarPerfilOng", () => {
  beforeEach(() => salvarDocumento.mockClear());

  it("limpa e normaliza os dados antes de salvar", async () => {
    const perfil = await salvarPerfilOng("u1", dados);
    expect(salvarDocumento).toHaveBeenCalledWith("Ongs", "u1", perfil);
    expect(perfil).toMatchObject({
      uid: "u1",
      nome: "ONG Patinhas",
      whatsapp: "5511987654321",
      instagram: "patinhas",
      site: "https://patinhas.org",
      enderecoDoacoes: "Rua das Flores, 10",
      chavePix: "contato@patinhas.org",
    });
    expect(perfil.logoUrl).toBeUndefined();
  });

  it("guarda a logo quando ela existe", async () => {
    const perfil = await salvarPerfilOng("u1", dados, "https://img/logo.png");
    expect(perfil.logoUrl).toBe("https://img/logo.png");
  });
});
