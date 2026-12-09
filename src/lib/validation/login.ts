import { emailValido } from "./cadastro";

export interface LoginInput {
  email: string;
  senha: string;
}

export type LoginErrors = Partial<Record<keyof LoginInput, string>>;

export function validarLogin(input: LoginInput): LoginErrors {
  const erros: LoginErrors = {};
  if (!input.email.trim()) erros.email = "Informe seu e-mail.";
  else if (!emailValido(input.email)) erros.email = "Informe um e-mail válido.";
  if (!input.senha) erros.senha = "Informe sua senha.";
  return erros;
}

/** Valida apenas o e-mail, usado na recuperação de senha. */
export function validarEmailRecuperacao(email: string): string | undefined {
  if (!email.trim()) return "Informe o e-mail da sua conta.";
  if (!emailValido(email)) return "Informe um e-mail válido.";
  return undefined;
}
