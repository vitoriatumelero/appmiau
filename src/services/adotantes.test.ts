import { describe, expect, it, vi } from "vitest";

const listarPorCampo = vi.fn();
const lerDocumento = vi.fn();
vi.mock("./db", () => ({
  COLLECTIONS: { adotantes: "Adotantes", interesses: "Interesses" },
  lerDocumento: (...args: unknown[]) => lerDocumento(...args),
  listarPorCampo: (...args: unknown[]) => listarPorCampo(...args),
}));

import { listarInteressados } from "./adotantes";

const interesse = (id: string, adotanteUid: string, criadoEm: number) => ({
  id,
  ongUid: "o1",
  animalId: "p1",
  animalNome: "Bella",
  adotanteUid,
  criadoEm,
});

describe("listarInteressados", () => {
  it("consulta os interesses pela ONG e lê cada perfil uma vez", async () => {
    listarPorCampo.mockResolvedValue([interesse("1", "a", 10), interesse("2", "a", 20)]);
    lerDocumento.mockResolvedValue({ uid: "a", nome: "Ana", whatsapp: "5511987654321", bio: "" });
    const lista = await listarInteressados("o1");
    expect(listarPorCampo).toHaveBeenCalledWith("Interesses", "ongUid", "o1");
    expect(lerDocumento).toHaveBeenCalledTimes(1);
    expect(lerDocumento).toHaveBeenCalledWith("Adotantes", "a");
    expect(lista).toHaveLength(1);
  });

  it("ignora quem ainda não tem perfil", async () => {
    listarPorCampo.mockResolvedValue([interesse("1", "b", 10)]);
    lerDocumento.mockResolvedValue(null);
    expect(await listarInteressados("o1")).toEqual([]);
  });
});
