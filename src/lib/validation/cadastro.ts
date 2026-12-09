/** Validação do formulário de cadastro (sem dependência de rede). */
export const SENHA_MINIMA = 6;

export interface CadastroInput {
  nome: string;
  email: string;
  senha: string;
  confirmarSenha?: string;
}

export type CadastroErrors = Partial<Record<keyof CadastroInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const emailValido = (email: string) => EMAIL_RE.test(email.trim());

export function validarCadastro(input: CadastroInput): CadastroErrors {
  const erros: CadastroErrors = {};
  const nome = input.nome.trim().replace(/\s+/g, " ");
  if (!nome) erros.nome = "Informe seu nome completo.";
  else if (nome.length < 3 || !nome.includes(" ")) erros.nome = "Informe nome e sobrenome.";
  if (!input.email.trim()) erros.email = "Informe seu e-mail.";
  else if (!emailValido(input.email)) erros.email = "Informe um e-mail válido.";
  if (!input.senha) erros.senha = "Crie uma senha.";
  else if (input.senha.length < SENHA_MINIMA)
    erros.senha = `A senha deve ter pelo menos ${SENHA_MINIMA} caracteres.`;
  if (input.confirmarSenha !== undefined && input.confirmarSenha !== input.senha)
    erros.confirmarSenha = "As senhas não coincidem.";
  return erros;
}
