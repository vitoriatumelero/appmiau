import type { UserRole } from "@/models";

/** Rotas dos fluxos principais. */
export const ROTAS = {
  inicio: "/inicio",
  login: "/login",
  doacoes: "/doacoes",
  campanhas: "/campanhas",
  perdidos: "/perdidos",
  novoPerdido: "/perdidos/novo",
  adotante: {
    perfil: "/adotante/perfil",
    preferencias: "/adotante/preferencias",
    estiloDeVida: "/adotante/estilo-de-vida",
    feed: "/adocao",
    animal: (id: string) => `/adocao/${id}`,
  },
  ong: {
    perfil: "/ong/perfil",
    painel: "/ong",
    novoAnimal: "/ong/animais/novo",
    fichaAnimal: (id: string) => `/ong/animais/${id}/ficha`,
    editarAnimal: (id: string) => `/ong/animais/${id}/editar`,
    adotantes: "/ong/adotantes",
    novaCampanha: "/ong/campanhas/nova",
  },
} as const;

/**
 * Decide para onde levar a pessoa depois de escolher o perfil:
 * se o perfil já foi preenchido, vai direto para a home do fluxo;
 * se não, para o formulário de criação do perfil.
 */
export function destinoDoPerfil(role: UserRole, temPerfil: boolean): string {
  if (role === "ong") return temPerfil ? ROTAS.ong.painel : ROTAS.ong.perfil;
  return temPerfil ? ROTAS.adotante.feed : ROTAS.adotante.perfil;
}

export interface PassoTutorial {
  titulo: string;
  descricao: string;
}

/** Os 5 passos exibidos na tela de boas-vindas. */
export const PASSOS_TUTORIAL: PassoTutorial[] = [
  { titulo: "Crie seu perfil", descricao: "Conte quem você é para que as ONGs conheçam você." },
  {
    titulo: "Diga o que procura",
    descricao: "Responda sobre as preferências para o seu futuro companheiro.",
  },
  {
    titulo: "Fale sobre sua rotina",
    descricao: "Moradia, tempo e cuidados: adoção responsável começa aqui.",
  },
  {
    titulo: "Veja seus matches",
    descricao: "Mostramos os animais mais compatíveis com o seu estilo de vida.",
  },
  {
    titulo: "Fale com a ONG",
    descricao: "Escolha o seu amigo e converse direto pelo WhatsApp da ONG.",
  },
];
