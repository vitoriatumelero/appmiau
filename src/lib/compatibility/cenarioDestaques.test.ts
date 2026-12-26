import { describe, expect, it } from "vitest";
import { contarPorDestaque, filtrarPorDestaque } from "@/lib/adocao/destaques";
import { catalogo } from "./catalogoExemplo";
import { perfilFamilia, perfilSemFormularios } from "./perfisExemplo";
import { ranquearAnimais } from "./ranking";

describe("filtros rápidos no feed de perfis diferentes", () => {
  it("quem aceita tudo vê a Luna no filtro de doenças crônicas", () => {
    const feed = ranquearAnimais(catalogo, perfilSemFormularios);
    expect(filtrarPorDestaque(feed, "cronicas").map((i) => i.animal.nome)).toEqual(["Luna"]);
  });

  it("quem prefere animal sem doença ainda vê a Luna, mas depois dos demais", () => {
    const feed = ranquearAnimais(catalogo, perfilFamilia);
    expect(contarPorDestaque(feed).cronicas).toBe(1);
    expect(feed[feed.length - 1].animal.nome).toBe("Luna");
    expect(filtrarPorDestaque(feed, "idosos").map((i) => i.animal.nome)).toEqual(["Thor"]);
  });

  it("o filtro mantém a ordem de afinidade do ranking", () => {
    const feed = ranquearAnimais(catalogo, perfilSemFormularios);
    const todos = filtrarPorDestaque(feed, "todos").map((i) => i.animal.id);
    expect(todos).toEqual(feed.map((i) => i.animal.id));
  });
});
