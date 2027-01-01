import { describe, expect, it } from "vitest";
import { ESPECIES_PERDIDO, SITUACOES, infoDaEspecie, infoDaSituacao } from "./tipos";

describe("tipos dos animais perdidos", () => {
  it("tem as duas situações e as três espécies", () => {
    expect(SITUACOES.map((s) => s.value)).toEqual(["perdido", "encontrado"]);
    expect(ESPECIES_PERDIDO.map((e) => e.value)).toEqual(["cachorro", "gato", "outro"]);
  });

  it("devolve as informações de cada opção", () => {
    expect(infoDaSituacao("encontrado").icon).toBe("🙋");
    expect(infoDaEspecie("gato").label).toBe("Gato");
  });

  it("usa um valor padrão se o dado vier com algo desconhecido", () => {
    expect(infoDaEspecie("coelho" as never).value).toBe("outro");
    expect(infoDaSituacao("x" as never).value).toBe("perdido");
  });
});
