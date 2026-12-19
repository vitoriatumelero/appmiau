import { telefoneValido } from "@/lib/ong/contato";

export const BIO_MINIMA = 20;
export const BIO_MAXIMA = 500;

export interface PerfilAdotanteInput {
  nome: string;
  whatsapp: string;
  bio: string;
}

export type PerfilAdotanteErrors = Partial<Record<keyof PerfilAdotanteInput, string>>;

export function validarPerfilAdotante(input: PerfilAdotanteInput): PerfilAdotanteErrors {
  const erros: PerfilAdotanteErrors = {};
  const nome = input.nome.trim().replace(/\s+/g, " ");
  if (!nome) erros.nome = "Informe seu nome completo.";
  else if (nome.length < 3 || !nome.includes(" ")) erros.nome = "Use nome e sobrenome para as ONGs conhecerem você.";

  if (!input.whatsapp.trim()) erros.whatsapp = "Informe seu WhatsApp para as ONGs falarem com você.";
  else if (!telefoneValido(input.whatsapp)) erros.whatsapp = "Use o DDD e o número, ex.: (11) 98765-4321.";

  const bio = input.bio.trim();
  if (!bio) erros.bio = "Conte um pouco sobre você e sua rotina.";
  else if (bio.length < BIO_MINIMA) erros.bio = `Escreva pelo menos ${BIO_MINIMA} letras para a ONG conhecer você.`;
  else if (bio.length > BIO_MAXIMA) erros.bio = `A apresentação pode ter no máximo ${BIO_MAXIMA} letras.`;
  return erros;
}
