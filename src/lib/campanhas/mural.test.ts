import { describe, expect, it } from "vitest";
import type { CampanhaDoc } from "@/models";
import { contarPorTipo, filtrarCampanhas, organizarMural } from "./mural";

const campanha = (id: string, extra: Partial<CampanhaDoc> = {}): CampanhaDoc => ({
  id,
  ongUid: "o1",
  ongNome: "Patinhas",
  tipo: "feira_adocao",
  titulo: `Evento ${id}`,
  descricao: "Venha conhecer os bichinhos.",
  local: "Praça central",
  ...extra,
});

const HOJE = "2027-03-14";

describe("mural de campanhas", () => {
  it("coloca emergências primeiro e depois os eventos mais próximos", () => {
    const lista = [
      campanha("a", { data: "2027-05-01" }),
      campanha("b", { data: "2027-03-20" }),
      campanha("c", { tipo: "campanha_emergencial" }),
      campanha("d", { data: "2027-03-14", horario: "09:00" }),
    ];
    expect(organizarMural(lista, HOJE).abertas.map((c) => c.id)).toEqual(["c", "d", "b", "a"]);
  });

  it("separa os eventos que já aconteceram, do mais recente ao mais antigo", () => {
    const lista = [
      campanha("a", { data: "2027-01-10" }),
      campanha("b", { data: "2027-03-01" }),
      campanha("c", { data: "2027-03-30" }),
    ];
    const mural = organizarMural(lista, HOJE);
    expect(mural.abertas.map((c) => c.id)).toEqual(["c"]);
    expect(mural.encerradas.map((c) => c.id)).toEqual(["b", "a"]);
  });

  it("mantém aberta a emergência sem data, mesmo antiga", () => {
    const mural = organizarMural([campanha("e", { tipo: "campanha_emergencial", criadoEm: 1 })], HOJE);
    expect(mural.abertas).toHaveLength(1);
    expect(mural.encerradas).toHaveLength(0);
  });

  it("filtra por tipo e conta quantas há de cada um", () => {
    const lista = [
      campanha("a"),
      campanha("b", { tipo: "mutirao_castracao", data: "2027-04-01" }),
      campanha("c", { tipo: "mutirao_castracao", data: "2027-04-08" }),
    ];
    expect(filtrarCampanhas(lista, "todas")).toHaveLength(3);
    expect(filtrarCampanhas(lista, "mutirao_castracao").map((c) => c.id)).toEqual(["b", "c"]);
    expect(contarPorTipo(lista)).toEqual({ todas: 3, feira_adocao: 1, mutirao_castracao: 2, campanha_emergencial: 0 });
  });
});
