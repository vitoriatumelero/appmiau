import { describe, expect, it } from "vitest";
import type { PerdidoDoc } from "@/models";
import { buscarPerdidos, contarPerdidos, filtrarPerdidos, organizarPerdidos } from "./mural";

const aviso = (extra: Partial<PerdidoDoc>): PerdidoDoc => ({
  id: "a",
  autorUid: "u1",
  autorNome: "Ana",
  situacao: "perdido",
  especie: "cachorro",
  descricao: "Caramelo com coleira azul",
  bairro: "Centro",
  contato: "5511987654321",
  criadoEm: 1,
  ...extra,
});

describe("mural de perdidos e encontrados", () => {
  const avisos = [
    aviso({ id: "1", criadoEm: 10 }),
    aviso({ id: "2", situacao: "encontrado", especie: "gato", bairro: "São João", criadoEm: 30 }),
    aviso({ id: "3", resolvido: true, criadoEm: 20 }),
  ];

  it("põe os mais novos primeiro e separa os resolvidos", () => {
    const { abertos, resolvidos } = organizarPerdidos(avisos);
    expect(abertos.map((a) => a.id)).toEqual(["2", "1"]);
    expect(resolvidos.map((a) => a.id)).toEqual(["3"]);
  });

  it("filtra por situação e conta cada grupo", () => {
    expect(filtrarPerdidos(avisos, "encontrado").map((a) => a.id)).toEqual(["2"]);
    expect(filtrarPerdidos(avisos, "todos")).toHaveLength(3);
    expect(contarPerdidos(avisos)).toEqual({ todos: 3, perdido: 2, encontrado: 1 });
  });

  it("busca sem ligar para acentos e maiúsculas", () => {
    expect(buscarPerdidos(avisos, "sao joao").map((a) => a.id)).toEqual(["2"]);
    expect(buscarPerdidos(avisos, "COLEIRA")).toHaveLength(3);
    expect(buscarPerdidos(avisos, "  ")).toHaveLength(3);
    expect(buscarPerdidos(avisos, "zebra")).toEqual([]);
  });
});
