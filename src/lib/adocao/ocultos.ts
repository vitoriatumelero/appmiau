/** Junta o animal à lista de "Não Interessado" sem repetir ids. */
export function adicionarOculto(lista: readonly string[] | undefined, animalId: string): string[] {
  const atual = lista ?? [];
  return atual.includes(animalId) ? [...atual] : [...atual, animalId];
}

/** Tira o animal da lista (usado no "Desfazer"). */
export function removerOculto(lista: readonly string[] | undefined, animalId: string): string[] {
  return (lista ?? []).filter((id) => id !== animalId);
}

/** Conjunto pronto para o ranking; aceita perfil sem a lista. */
export function conjuntoDeOcultos(lista: readonly string[] | undefined): Set<string> {
  return new Set(lista ?? []);
}
