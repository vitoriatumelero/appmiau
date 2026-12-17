import { describe, expect, it } from "vitest";
import type { AdotanteDoc, InteresseDoc } from "@/models";
import { agruparInteressados, uidsDosInteressados } from "./interessados";

const adotante = (uid: string): AdotanteDoc => ({ uid, nome: `Pessoa ${uid}`, whatsapp: "5511987654321", bio: "" });
const interesse = (id: string, adotanteUid: string, animalId: string, criadoEm: number): InteresseDoc => ({
  id,
  ongUid: "o1",
  animalId,
  animalNome: `Pet ${animalId}`,
  adotanteUid,
  criadoEm,
});

describe("agruparInteressados", () => {
  it("junta os interesses da mesma pessoa e põe a mais recente primeiro", () => {
    const lista = agruparInteressados(
      [interesse("1", "a", "x", 10), interesse("2", "b", "x", 30), interesse("3", "a", "y", 20)],
      [adotante("a"), adotante("b")],
    );
    expect(lista.map((i) => i.adotante.uid)).toEqual(["b", "a"]);
    expect(lista[1].animais.map((p) => p.id)).toEqual(["y", "x"]);
    expect(lista[1].ultimoInteresse).toBe(20);
  });

  it("não repete o animal quando a pessoa clicou duas vezes", () => {
    const lista = agruparInteressados([interesse("1", "a", "x", 10), interesse("2", "a", "x", 20)], [adotante("a")]);
    expect(lista[0].animais).toHaveLength(1);
  });

  it("ignora interesses sem perfil de adotante", () => {
    expect(agruparInteressados([interesse("1", "fantasma", "x", 10)], [adotante("a")])).toEqual([]);
  });

  it("devolve lista vazia sem interesses", () => {
    expect(agruparInteressados([], [])).toEqual([]);
  });
});

describe("uidsDosInteressados", () => {
  it("remove repetidos", () => {
    expect(uidsDosInteressados([{ adotanteUid: "a" }, { adotanteUid: "b" }, { adotanteUid: "a" }])).toEqual(["a", "b"]);
  });
});
