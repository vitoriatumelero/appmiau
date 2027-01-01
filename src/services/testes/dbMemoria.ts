/** Banco falso em memória, só para os testes de fluxo (sem rede e sem Firebase). */
type Doc = Record<string, unknown>;

const colecoes = new Map<string, Map<string, Doc>>();
let sequencia = 0;

const da = (colecao: string) => {
  if (!colecoes.has(colecao)) colecoes.set(colecao, new Map());
  return colecoes.get(colecao)!;
};

export const COLLECTIONS = {
  users: "Users",
  adotantes: "Adotantes",
  ongs: "Ongs",
  animais: "Animais",
  interesses: "Interesses",
  campanhas: "Campanhas",
  perdidos: "Perdidos",
} as const;

export async function lerDocumento<T>(colecao: string, id: string): Promise<T | null> {
  const doc = da(colecao).get(id);
  return doc ? (structuredClone(doc) as T) : null;
}

/** Mesmo comportamento do Firestore com merge: campos novos se juntam aos que já existiam. */
export async function salvarDocumento(colecao: string, id: string, dados: Doc): Promise<void> {
  da(colecao).set(id, { ...(da(colecao).get(id) ?? {}), ...structuredClone(dados) });
}

export async function listarPorCampo<T>(colecao: string, campo: string, valor: string): Promise<T[]> {
  return [...da(colecao).values()].filter((d) => d[campo] === valor).map((d) => structuredClone(d) as T);
}

export async function listarColecao<T>(colecao: string): Promise<T[]> {
  return [...da(colecao).values()].map((d) => structuredClone(d) as T);
}

export async function excluirDocumento(colecao: string, id: string): Promise<void> {
  da(colecao).delete(id);
}

export async function novoIdDocumento(): Promise<string> {
  sequencia += 1;
  return `id-${sequencia}`;
}

/** Esvazia tudo entre um teste e outro. */
export function limparDbFalso() {
  colecoes.clear();
  sequencia = 0;
}
