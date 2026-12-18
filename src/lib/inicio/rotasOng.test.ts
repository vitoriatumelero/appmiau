import { describe, expect, it } from "vitest";
import { ROTAS } from "./rotas";

describe("rotas da ONG", () => {
  it("monta os endereços de ficha e edição com o id do animal", () => {
    expect(ROTAS.ong.fichaAnimal("abc123")).toBe("/ong/animais/abc123/ficha");
    expect(ROTAS.ong.editarAnimal("abc123")).toBe("/ong/animais/abc123/editar");
  });

  it("todas as rotas fixas da ONG começam em /ong e são diferentes entre si", () => {
    const fixas = [ROTAS.ong.painel, ROTAS.ong.perfil, ROTAS.ong.novoAnimal, ROTAS.ong.adotantes];
    fixas.forEach((rota) => expect(rota.startsWith("/ong")).toBe(true));
    expect(new Set(fixas).size).toBe(fixas.length);
  });

  it("a rota de cadastro não se confunde com a de edição de um animal", () => {
    expect(ROTAS.ong.editarAnimal("novo")).not.toBe(ROTAS.ong.novoAnimal);
  });
});
