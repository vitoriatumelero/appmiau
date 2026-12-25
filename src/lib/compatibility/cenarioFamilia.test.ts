import { describe, expect, it } from "vitest";
import { catalogo, bella, branquinha, luna, thor } from "./catalogoExemplo";
import { perfilFamilia } from "./perfisExemplo";
import { calcularCompatibilidade } from "./matching";
import { ranquearAnimais } from "./ranking";

describe("família com crianças que procura um animal calmo", () => {
  const lista = ranquearAnimais(catalogo, perfilFamilia);

  it("coloca os animais calmos e saudáveis no topo", () => {
    expect(lista.slice(0, 2).map((i) => i.animal.nome)).toEqual(["Branquinha", "Thor"]);
    expect(lista[0].match.score).toBe(100);
  });

  it("deixa a Bella mais abaixo por ser grande e ativa", () => {
    const item = lista.find((i) => i.animal.id === bella.id);
    expect(item?.match.score).toBe(75);
    expect(item?.match.alertas.some((a) => a.includes("porte"))).toBe(true);
  });

  it("deixa a Luna por último, pois é filhote e tem doença", () => {
    expect(lista[lista.length - 1].animal.id).toBe(luna.id);
    expect(lista[lista.length - 1].match.selo?.nivel).toBe("possivel");
  });

  it("destaca o perfil calmo para quem tem crianças em casa", () => {
    const motivos = calcularCompatibilidade(branquinha, perfilFamilia).motivos;
    expect(motivos).toContain("Perfil calmo, combina com crianças e pessoas idosas em casa");
  });

  it("avisa que a ficha de saúde do Thor ainda não foi preenchida", () => {
    const alertas = calcularCompatibilidade(thor, perfilFamilia).alertas;
    expect(alertas.some((a) => a.includes("ficha de saúde"))).toBe(true);
  });
});
