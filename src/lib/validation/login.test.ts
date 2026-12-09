import { describe, expect, it } from "vitest";
import { validarEmailRecuperacao, validarLogin } from "./login";

describe("validarLogin", () => {
  it("aceita e-mail e senha preenchidos", () => {
    expect(validarLogin({ email: "maria@exemplo.com", senha: "123456" })).toEqual({});
  });
  it("exige e-mail válido", () => {
    expect(validarLogin({ email: "", senha: "x" }).email).toBeDefined();
    expect(validarLogin({ email: "maria@", senha: "x" }).email).toBeDefined();
  });
  it("exige senha", () => {
    expect(validarLogin({ email: "maria@exemplo.com", senha: "" }).senha).toBeDefined();
  });
});

describe("validarEmailRecuperacao", () => {
  it("valida o e-mail", () => {
    expect(validarEmailRecuperacao("")).toBeDefined();
    expect(validarEmailRecuperacao("abc")).toBeDefined();
    expect(validarEmailRecuperacao("maria@exemplo.com")).toBeUndefined();
  });
});
