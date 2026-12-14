import { describe, expect, it, vi } from "vitest";

const listarPorCampo = vi.fn();
vi.mock("./db", () => ({
  COLLECTIONS: { animais: "Animais" },
  listarPorCampo: (...args: unknown[]) => listarPorCampo(...args),
}));

import { listarAnimaisDaOng, ordenarAnimais } from "./animais";
import type { AnimalDoc } from "@/models";

const animal = (id: string, status: AnimalDoc["status"], criadoEm: number): AnimalDoc => ({
  id,
  ongUid: "o1",
  nome: id,
  especie: "gato",
  porte: "P",
  faixaEtaria: "adulto",
  nivelEnergia: "moderado",
  pelagem: "curta",
  descricao: "",
  status,
  criadoEm,
});

describe("animais da ONG", () => {
  it("coloca os disponíveis antes dos adotados e os mais novos primeiro", () => {
    const ordem = ordenarAnimais([
      animal("a", "adotado", 5),
      animal("b", "disponivel", 1),
      animal("c", "disponivel", 3),
    ]);
    expect(ordem.map((x) => x.id)).toEqual(["c", "b", "a"]);
  });

  it("consulta pela ONG dona dos animais", async () => {
    listarPorCampo.mockResolvedValue([animal("x", "disponivel", 1)]);
    const lista = await listarAnimaisDaOng("o1");
    expect(listarPorCampo).toHaveBeenCalledWith("Animais", "ongUid", "o1");
    expect(lista).toHaveLength(1);
  });
});
