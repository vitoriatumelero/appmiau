import { telefoneValido } from "@/lib/ong/contato";

export interface PerfilOngInput {
  nome: string;
  whatsapp: string;
  instagram: string;
  facebook: string;
  site: string;
  enderecoDoacoes: string;
  chavePix: string;
}

export type PerfilOngErrors = Partial<Record<keyof PerfilOngInput, string>>;

const USUARIO_REDE = /^[A-Za-z0-9._]{1,50}$/;

function siteValido(valor: string): boolean {
  try {
    const url = new URL(/^https?:\/\//i.test(valor) ? valor : `https://${valor}`);
    return url.hostname.includes(".");
  } catch {
    return false;
  }
}

export function validarPerfilOng(input: PerfilOngInput): PerfilOngErrors {
  const erros: PerfilOngErrors = {};
  const nome = input.nome.trim();
  if (!nome) erros.nome = "Informe o nome da ONG.";
  else if (nome.length < 3) erros.nome = "O nome precisa ter pelo menos 3 letras.";

  if (!input.whatsapp.trim()) erros.whatsapp = "Informe o WhatsApp para os adotantes falarem com você.";
  else if (!telefoneValido(input.whatsapp)) erros.whatsapp = "Use o DDD e o número, ex.: (11) 98765-4321.";

  if (input.instagram.trim() && !USUARIO_REDE.test(input.instagram.trim().replace(/^@/, "")))
    erros.instagram = "Informe só o nome de usuário, ex.: @suaong.";
  if (input.facebook.trim() && !/^[A-Za-z0-9._-]{1,80}$/.test(input.facebook.trim().replace(/^@/, "")))
    erros.facebook = "Informe só o nome da página, ex.: suaong.";
  if (input.site.trim() && !siteValido(input.site.trim())) erros.site = "Informe um endereço válido, ex.: suaong.org.br.";

  if (!input.enderecoDoacoes.trim()) erros.enderecoDoacoes = "Informe onde as pessoas podem entregar doações.";
  else if (input.enderecoDoacoes.trim().length < 10)
    erros.enderecoDoacoes = "Descreva o endereço com rua, número e bairro.";

  if (!input.chavePix.trim()) erros.chavePix = "Informe a chave Pix para receber doações.";
  else if (input.chavePix.trim().length < 5) erros.chavePix = "A chave Pix parece curta demais.";
  return erros;
}
