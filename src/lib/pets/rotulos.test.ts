import { describe, expect, it } from "vitest";
import { EMOJI_ESPECIE, ROTULO_ENERGIA, ROTULO_PELAGEM, ROTULO_STATUS, resumoDoAnimal } from "./rotulos";

describe("rótulos dos animais", () => {
  it("monta o resumo em uma linha", () => {
    expect(resumoDoAnimal({ especie: "cachorro", porte: "M", faixaEtaria: "adulto" })).toBe(
      "Cachorro · Porte médio · Adulto",
    );
    expect(resumoDoAnimal({ especie: "gato", porte: "P", faixaEtaria: "filhote" })).toBe(
      "Gato · Porte pequeno · Filhote",
    );
  });

  it("tem emoji e status para todos os casos", () => {
    expect(EMOJI_ESPECIE.gato).toBe("🐱");
    expect(ROTULO_STATUS.adotado).toBe("Adotado");
  });

  it("tem rótulo para cada nível de energia e pelagem", () => {
    expect(Object.keys(ROTULO_ENERGIA)).toEqual(["calmo", "moderado", "ativo"]);
    expect(ROTULO_PELAGEM.sem_pelo).toBe("Sem pelo");
  });
});
