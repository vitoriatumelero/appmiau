import { describe, expect, it } from "vitest";
import { catalogo, bella, luna } from "./catalogoExemplo";
import { perfilEsportista } from "./perfisExemplo";
import { calcularCompatibilidade } from "./matching";
import { ranquearAnimais } from "./ranking";

describe("esportista com exigências rígidas", () => {
  it("só enxerga a Bella, que atende a tudo que foi marcado como necessidade", () => {
    const lista = ranquearAnimais(catalogo, perfilEsportista);
    expect(lista.map((i) => i.animal.id)).toEqual([bella.id]);
    expect(lista[0].match.selo?.nivel).toBe("alta");
  });

  it("explica por que os outros animais ficaram de fora", () => {
    const luna_ = calcularCompatibilidade(luna, perfilEsportista);
    expect(luna_.compativel).toBe(false);
    expect(luna_.score).toBe(0);
    expect(luna_.bloqueios.some((b) => b.includes("doença"))).toBe(true);
  });

  it("volta a ver todos se trocar para só preferência", () => {
    const flexivel = {
      ...perfilEsportista,
      preferencias: { ...perfilEsportista.preferencias!, apenasPreferencia: true },
    };
    expect(ranquearAnimais(catalogo, flexivel)).toHaveLength(catalogo.length);
    expect(ranquearAnimais(catalogo, flexivel)[0].animal.id).toBe(bella.id);
  });
});
