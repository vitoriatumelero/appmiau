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
});
