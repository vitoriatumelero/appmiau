import { describe, expect, it } from "vitest";
import { validarCadastro } from "./cadastro";

const ok = { nome: "Maria Silva", email: "maria@exemplo.com", senha: "123456" };

describe("validarCadastro", () => {
  it("aceita dados válidos", () => {
    expect(validarCadastro({ ...ok, confirmarSenha: "123456" })).toEqual({});
  });
  it("exige nome completo", () => {
    expect(validarCadastro({ ...ok, nome: "" }).nome).toBeDefined();
    expect(validarCadastro({ ...ok, nome: "Maria" }).nome).toBeDefined();
  });
  it("valida e-mail", () => {
    expect(validarCadastro({ ...ok, email: "maria@" }).email).toBeDefined();
    expect(validarCadastro({ ...ok, email: "" }).email).toBeDefined();
  });
  it("exige senha mínima", () => {
    expect(validarCadastro({ ...ok, senha: "123" }).senha).toBeDefined();
  });
  it("confere confirmação de senha", () => {
    expect(validarCadastro({ ...ok, confirmarSenha: "outra" }).confirmarSenha).toBeDefined();
  });
});
