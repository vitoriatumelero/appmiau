import { describe, expect, it } from "vitest";
import { adicionarOculto, conjuntoDeOcultos, removerOculto } from "./ocultos";

describe("animais ocultos", () => {
  it("adiciona sem repetir", () => {
    expect(adicionarOculto(undefined, "a")).toEqual(["a"]);
    expect(adicionarOculto(["a"], "a")).toEqual(["a"]);
    expect(adicionarOculto(["a"], "b")).toEqual(["a", "b"]);
  });

  it("não altera a lista original", () => {
    const original = ["a"];
    adicionarOculto(original, "b");
    removerOculto(original, "a");
    expect(original).toEqual(["a"]);
  });

  it("remove e ignora ids que não estão na lista", () => {
    expect(removerOculto(["a", "b"], "a")).toEqual(["b"]);
    expect(removerOculto(undefined, "a")).toEqual([]);
  });

  it("monta o conjunto para o ranking", () => {
    expect(conjuntoDeOcultos(["a", "b"]).has("b")).toBe(true);
    expect(conjuntoDeOcultos(undefined).size).toBe(0);
  });
});
