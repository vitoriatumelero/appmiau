import { describe, expect, it } from "vitest";
import type { OngDoc } from "@/models";
import { buscarOngs } from "./busca";

const ong = (uid: string, nome: string, enderecoDoacoes: string): OngDoc => ({ uid, nome, whatsapp: "5511987654321", enderecoDoacoes, chavePix: "x" });
const lista = [ong("1", "Ágape Pets", "Rua das Flores, 10 - Pinheiros"), ong("2", "Patinhas", "Av. Brasil, 200 - Centro")];

describe("buscarOngs", () => {
  it("devolve tudo quando a busca está vazia", () => {
    expect(buscarOngs(lista, "  ")).toHaveLength(2);
  });

  it("acha pelo nome sem diferenciar acento", () => {
    expect(buscarOngs(lista, "agape").map((o) => o.uid)).toEqual(["1"]);
  });

  it("acha pelo bairro do endereço", () => {
    expect(buscarOngs(lista, "CENTRO").map((o) => o.uid)).toEqual(["2"]);
  });

  it("devolve vazio quando nada combina", () => {
    expect(buscarOngs(lista, "zebra")).toEqual([]);
  });
});
