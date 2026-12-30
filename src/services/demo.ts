import type { User } from "firebase/auth";
import type { AdotanteDoc, AnimalDoc, InteresseDoc, OngDoc, UserDoc } from "@/models";

export const DEMO_EMAIL = "demo@miau.local";
export const DEMO_PASSWORD = "miau1234";
export const DEMO_UID = "miau-demo";

const SESSION_KEY = "miau:demo-session";
const DATA_KEY = "miau:demo-data";

export function demoDisponivel(): boolean {
  return process.env.NODE_ENV !== "production";
}

export function demoAtivo(): boolean {
  return demoDisponivel() && typeof window !== "undefined" && window.localStorage.getItem(SESSION_KEY) === "1";
}

export function usuarioDemo(): User {
  return {
    uid: DEMO_UID,
    displayName: "Conta Demonstração",
    email: DEMO_EMAIL,
    emailVerified: true,
    isAnonymous: true,
    metadata: {},
    providerData: [],
    refreshToken: "",
    tenantId: null,
    delete: async () => {},
    getIdToken: async () => "demo-token",
    getIdTokenResult: async () => ({} as Awaited<ReturnType<User["getIdTokenResult"]>>),
    reload: async () => {},
    toJSON: () => ({ uid: DEMO_UID, displayName: "Conta Demonstração", email: DEMO_EMAIL }),
  } as unknown as User;
}

export function iniciarSessaoDemo(): User {
  if (!demoDisponivel() || typeof window === "undefined") {
    throw new Error("A conta demonstração só está disponível no ambiente de desenvolvimento.");
  }
  window.localStorage.setItem(SESSION_KEY, "1");
  return usuarioDemo();
}

export function encerrarSessaoDemo(): void {
  if (typeof window !== "undefined") window.localStorage.removeItem(SESSION_KEY);
}

export function validarCredenciaisDemo(email: string, senha: string): boolean {
  return demoDisponivel() && email.trim().toLowerCase() === DEMO_EMAIL && senha === DEMO_PASSWORD;
}

export type DemoColecoes = Record<string, Record<string, Record<string, unknown>>>;

const perfilAdotante: AdotanteDoc = {
  uid: DEMO_UID,
  nome: "Conta Demonstração",
  whatsapp: "5511999990000",
  bio: "Pessoa que ama animais e está pronta para oferecer um lar responsável.",
  preferencias: {
    precisaCastradoVacinado: false,
    semDoenca: false,
    semAlergia: false,
    precisaAtivo: false,
    portes: [],
    portesDetalhe: "",
    semPeludo: false,
    faseDeVida: "indiferente",
    aceitaEspeciais: true,
    apenasPreferencia: true,
  },
  responsabilidade: {
    moraDeAluguel: false,
    levariaNaMudanca: true,
    temCondicoesFinanceiras: true,
    casaSegura: true,
    apartamentoTelado: true,
    temPaciencia: true,
    criancasOuIdosos: false,
    motivoDevolucao: "Buscaria apoio e orientação antes de qualquer decisão.",
  },
  naoInteressados: [],
};

const perfilOng: OngDoc = {
  uid: DEMO_UID,
  nome: "ONG MiAu Demonstração",
  whatsapp: "5511999990001",
  instagram: "ongmiaudemo",
  enderecoDoacoes: "Rua dos Animais, 100 — São Paulo, SP",
  chavePix: "doacoes@miaudemo.local",
};

const animais: AnimalDoc[] = [
  {
    id: "demo-luna",
    ongUid: DEMO_UID,
    nome: "Luna",
    especie: "gato",
    porte: "P",
    faixaEtaria: "adulto",
    nivelEnergia: "calmo",
    pelagem: "curta",
    descricao: "Carinhosa e tranquila, gosta de um cantinho ensolarado.",
    status: "disponivel",
    ficha: { castradoVacinado: true, naoCastrado: false, possuiDoenca: false, saudavel: true, srd: true, possuiAlergia: false, tomaRemedio: false, animalEspecial: false, observacoes: "Vacinada e castrada." },
    criadoEm: 5,
  },
  {
    id: "demo-bento",
    ongUid: DEMO_UID,
    nome: "Bento",
    especie: "cachorro",
    porte: "M",
    faixaEtaria: "adulto",
    nivelEnergia: "moderado",
    pelagem: "media",
    descricao: "Companheiro alegre, adora passeios e se dá bem com pessoas.",
    status: "disponivel",
    ficha: { castradoVacinado: true, naoCastrado: false, possuiDoenca: false, saudavel: true, srd: true, possuiAlergia: false, tomaRemedio: false, animalEspecial: false, observacoes: "Pronto para adoção." },
    criadoEm: 4,
  },
  {
    id: "demo-nina",
    ongUid: DEMO_UID,
    nome: "Nina",
    especie: "gato",
    porte: "P",
    faixaEtaria: "idoso",
    nivelEnergia: "calmo",
    pelagem: "longa",
    descricao: "Uma gatinha especial que procura um lar tranquilo e acolhedor.",
    status: "disponivel",
    ficha: { castradoVacinado: true, naoCastrado: false, possuiDoenca: false, saudavel: true, srd: true, possuiAlergia: false, tomaRemedio: false, animalEspecial: true, observacoes: "Precisa de acompanhamento e muito carinho." },
    criadoEm: 3,
  },
  {
    id: "demo-toto",
    ongUid: DEMO_UID,
    nome: "Toto",
    especie: "cachorro",
    porte: "G",
    faixaEtaria: "filhote",
    nivelEnergia: "ativo",
    pelagem: "curta",
    descricao: "Filhote brincalhão, cheio de energia e pronto para descobrir o mundo.",
    status: "disponivel",
    ficha: { castradoVacinado: false, naoCastrado: true, possuiDoenca: false, saudavel: true, srd: true, possuiAlergia: false, tomaRemedio: false, animalEspecial: false, observacoes: "Vacinação em andamento." },
    criadoEm: 2,
  },
];

const usuario: UserDoc = { uid: DEMO_UID, nome: "Conta Demonstração", email: DEMO_EMAIL, criadoEm: 1 };
const adotanteExemplo: AdotanteDoc = {
  ...perfilAdotante,
  uid: "adotante-exemplo",
  nome: "Marina Oliveira",
  whatsapp: "5511988880000",
  bio: "Tenho muito carinho para compartilhar e uma casa preparada para receber um pet.",
};
const interesseExemplo: InteresseDoc = {
  id: "adotante-exemplo_demo-luna",
  ongUid: DEMO_UID,
  animalId: "demo-luna",
  animalNome: "Luna",
  adotanteUid: adotanteExemplo.uid,
  criadoEm: 6,
};

const dadosIniciais: DemoColecoes = {
  Users: { [DEMO_UID]: usuario as unknown as Record<string, unknown> },
  Adotantes: { [DEMO_UID]: perfilAdotante as unknown as Record<string, unknown>, [adotanteExemplo.uid]: adotanteExemplo as unknown as Record<string, unknown> },
  Ongs: { [DEMO_UID]: perfilOng as unknown as Record<string, unknown> },
  Animais: Object.fromEntries(animais.map((animal) => [animal.id, animal as unknown as Record<string, unknown>])),
  Interesses: { [interesseExemplo.id]: interesseExemplo as unknown as Record<string, unknown> },
};

function lerDados(): DemoColecoes {
  if (typeof window === "undefined") return structuredClone(dadosIniciais);
  try {
    const salvos = window.localStorage.getItem(DATA_KEY);
    return salvos ? (JSON.parse(salvos) as DemoColecoes) : structuredClone(dadosIniciais);
  } catch {
    return structuredClone(dadosIniciais);
  }
}

function gravarDados(dados: DemoColecoes): void {
  if (typeof window !== "undefined") window.localStorage.setItem(DATA_KEY, JSON.stringify(dados));
}

export async function demoLerDocumento<T>(colecao: string, id: string): Promise<T | null> {
  const doc = lerDados()[colecao]?.[id];
  return doc ? (structuredClone(doc) as T) : null;
}

export async function demoSalvarDocumento(colecao: string, id: string, dados: Record<string, unknown>): Promise<void> {
  const colecoes = lerDados();
  colecoes[colecao] ??= {};
  colecoes[colecao][id] = { ...(colecoes[colecao][id] ?? {}), ...structuredClone(dados) };
  gravarDados(colecoes);
}

export async function demoListarPorCampo<T>(colecao: string, campo: string, valor: string): Promise<T[]> {
  return Object.values(lerDados()[colecao] ?? {})
    .filter((doc) => doc[campo] === valor)
    .map((doc) => structuredClone(doc) as T);
}

export async function demoListarColecao<T>(colecao: string): Promise<T[]> {
  return Object.values(lerDados()[colecao] ?? {}).map((doc) => structuredClone(doc) as T);
}

export async function demoNovoIdDocumento(): Promise<string> {
  return `demo-${crypto.randomUUID()}`;
}
