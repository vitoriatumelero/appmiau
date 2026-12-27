import { describe, expect, it } from "vitest";
import type { OngDoc } from "@/models";
import { aceitaDoacao, ongsParaDoacao } from "./ongsDoacao";

const ong = (uid: string, nome: string, extra: Partial<OngDoc> = {}): OngDoc => ({
  uid,
  nome,
  whatsapp: "5511987654321",
  enderecoDoacoes: "",
  chavePix: "",
  ...extra,
});

describe("aceitaDoacao", () => {
  it("aceita ONG com Pix ou com endereço", () => {
    expect(aceitaDoacao(ong("a", "A", { chavePix: "a@a.org" }))).toBe(true);
    expect(aceitaDoacao(ong("b", "B", { enderecoDoacoes: "Rua 1" }))).toBe(true);
  });

  it("recusa ONG sem nenhum dos dois ou só com espaços", () => {
    expect(aceitaDoacao(ong("c", "C"))).toBe(false);
    expect(aceitaDoacao(ong("d", "D", { chavePix: "  ", enderecoDoacoes: " " }))).toBe(false);
  });
});

describe("ongsParaDoacao", () => {
  it("tira as ONGs sem dados e ordena pelo nome", () => {
    const lista = ongsParaDoacao([
      ong("1", "Zelo Animal", { chavePix: "z" }),
      ong("2", "Sem dados"),
      ong("3", "Ágape Pets", { enderecoDoacoes: "Rua 2" }),
      ong("4", "Patinhas", { chavePix: "p" }),
    ]);
    expect(lista.map((o) => o.nome)).toEqual(["Ágape Pets", "Patinhas", "Zelo Animal"]);
  });

  it("não altera a lista original", () => {
    const original = [ong("1", "B", { chavePix: "b" }), ong("2", "A", { chavePix: "a" })];
    ongsParaDoacao(original);
    expect(original.map((o) => o.uid)).toEqual(["1", "2"]);
  });

  it("desempata pelo id quando o nome é igual", () => {
    const lista = ongsParaDoacao([ong("2", "Amigos", { chavePix: "x" }), ong("1", "Amigos", { chavePix: "y" })]);
    expect(lista.map((o) => o.uid)).toEqual(["1", "2"]);
  });
});
