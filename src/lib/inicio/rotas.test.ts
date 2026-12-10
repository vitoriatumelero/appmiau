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
