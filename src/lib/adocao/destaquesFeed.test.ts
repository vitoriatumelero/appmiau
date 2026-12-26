import { describe, expect, it } from "vitest";
import { catalogo } from "@/lib/compatibility/catalogoExemplo";
import { ranquearAnimais } from "@/lib/compatibility";
import { filtrarPorDestaque } from "./destaques";

const feed = ranquearAnimais(catalogo, {});

describe("filtro do feed por destaque", () => {
  it("todos mantém a lista inteira na mesma ordem", () => {
    const resultado = filtrarPorDestaque(feed, "todos");
    expect(resultado.map((i) => i.animal.id)).toEqual(feed.map((i) => i.animal.id));
    expect(resultado).not.toBe(feed);
  });

  it("idosos traz só o Thor", () => {
    expect(filtrarPorDestaque(feed, "idosos").map((i) => i.animal.nome)).toEqual(["Thor"]);
  });

  it("crônicas traz só a Luna", () => {
    expect(filtrarPorDestaque(feed, "cronicas").map((i) => i.animal.nome)).toEqual(["Luna"]);
  });

  it("devolve lista vazia quando ninguém é do grupo", () => {
    expect(filtrarPorDestaque(feed, "especiais")).toEqual([]);
  });
});
