import { describe, expect, it } from "vitest";
import { destinoDoPerfil, PASSOS_TUTORIAL, ROTAS } from "./rotas";

describe("destinoDoPerfil", () => {
  it("leva adotante sem perfil para o cadastro do perfil", () => {
    expect(destinoDoPerfil("adotante", false)).toBe(ROTAS.adotante.perfil);
  });
  it("leva adotante com perfil para o feed de adoção", () => {
    expect(destinoDoPerfil("adotante", true)).toBe(ROTAS.adotante.feed);
  });
  it("leva ONG sem perfil para o cadastro da ONG", () => {
    expect(destinoDoPerfil("ong", false)).toBe(ROTAS.ong.perfil);
  });
  it("leva ONG com perfil para o painel", () => {
    expect(destinoDoPerfil("ong", true)).toBe(ROTAS.ong.painel);
  });
});

describe("PASSOS_TUTORIAL", () => {
  it("tem exatamente 5 passos preenchidos", () => {
    expect(PASSOS_TUTORIAL).toHaveLength(5);
    PASSOS_TUTORIAL.forEach((p) => {
      expect(p.titulo).not.toBe("");
      expect(p.descricao).not.toBe("");
    });
  });
});

describe("fluxo da semana 1", () => {
  it("todos os destinos depois do início são rotas diferentes e absolutas", () => {
    const destinos = [
      destinoDoPerfil("adotante", false),
      destinoDoPerfil("adotante", true),
      destinoDoPerfil("ong", false),
      destinoDoPerfil("ong", true),
    ];
    expect(new Set(destinos).size).toBe(4);
    destinos.forEach((d) => expect(d.startsWith("/")).toBe(true));
  });
  it("o login e o início não se confundem", () => {
    expect(ROTAS.login).toBe("/login");
    expect(ROTAS.inicio).toBe("/inicio");
  });
});

describe("rotas do adotante", () => {
  it("separa o perfil, as preferências e o feed", () => {
    expect(ROTAS.adotante.preferencias).toBe("/adotante/preferencias");
    expect(new Set([ROTAS.adotante.perfil, ROTAS.adotante.preferencias, ROTAS.adotante.feed]).size).toBe(3);
  });
});
