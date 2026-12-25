import { describe, expect, it } from "vitest";
import { idDoInteresse, montarInteresse } from "./interesse";

describe("interesse do adotante", () => {
  it("usa o mesmo id para a mesma pessoa e o mesmo animal", () => {
    expect(idDoInteresse("u1", "a1")).toBe(idDoInteresse("u1", "a1"));
    expect(idDoInteresse("u1", "a1")).not.toBe(idDoInteresse("u2", "a1"));
  });

  it("monta o registro com os dados do animal e da ONG", () => {
    const interesse = montarInteresse("u1", { id: "a1", nome: "Luna", ongUid: "o1" }, 123);
    expect(interesse).toEqual({ id: "u1_a1", ongUid: "o1", animalId: "a1", animalNome: "Luna", adotanteUid: "u1", criadoEm: 123 });
  });

  it("registra um interesse diferente para cada animal da mesma pessoa", () => {
    const luna = montarInteresse("u1", { id: "a1", nome: "Luna", ongUid: "o1" }, 1);
    const bella = montarInteresse("u1", { id: "a2", nome: "Bella", ongUid: "o2" }, 1);
    expect(luna.id).not.toBe(bella.id);
    expect(bella.ongUid).toBe("o2");
  });

  it("repetir o toque gera o mesmo registro, só com a data mais nova", () => {
    const animal = { id: "a1", nome: "Luna", ongUid: "o1" };
    const primeiro = montarInteresse("u1", animal, 100);
    const segundo = montarInteresse("u1", animal, 200);
    expect({ ...segundo, criadoEm: 0 }).toEqual({ ...primeiro, criadoEm: 0 });
  });
});
