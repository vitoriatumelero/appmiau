import type { PerdidoDoc, SituacaoPerdido } from "@/models";

export type FiltroPerdido = "todos" | SituacaoPerdido;

export interface MuralPerdidos {
  /** Ainda procurando: os avisos mais novos primeiro. */
  abertos: PerdidoDoc[];
  /** Histórias que terminaram bem. */
  resolvidos: PerdidoDoc[];
}

const maisNovoPrimeiro = (a: PerdidoDoc, b: PerdidoDoc) => (b.criadoEm ?? 0) - (a.criadoEm ?? 0) || a.id.localeCompare(b.id);

/** Mantém só os avisos da situação escolhida ("todos" não filtra). */
export function filtrarPerdidos(avisos: PerdidoDoc[], filtro: FiltroPerdido): PerdidoDoc[] {
  return filtro === "todos" ? avisos : avisos.filter((a) => a.situacao === filtro);
}

/** Separa o que ainda está em aberto do que já foi resolvido. */
export function organizarPerdidos(avisos: PerdidoDoc[]): MuralPerdidos {
  return {
    abertos: avisos.filter((a) => !a.resolvido).sort(maisNovoPrimeiro),
    resolvidos: avisos.filter((a) => a.resolvido).sort(maisNovoPrimeiro),
  };
}

/** Busca por espécie, nome, bairro ou descrição, sem ligar para acentos ou maiúsculas. */
export function buscarPerdidos(avisos: PerdidoDoc[], busca: string): PerdidoDoc[] {
  const limpar = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const termo = limpar(busca);
  if (!termo) return avisos;
  return avisos.filter((a) => limpar(`${a.nome ?? ""} ${a.bairro} ${a.descricao} ${a.especie}`).includes(termo));
}

/** Quantos avisos de cada situação existem (para as etiquetas dos filtros). */
export function contarPerdidos(avisos: PerdidoDoc[]): Record<FiltroPerdido, number> {
  const contagem: Record<FiltroPerdido, number> = { todos: avisos.length, perdido: 0, encontrado: 0 };
  for (const a of avisos) contagem[a.situacao] += 1;
  return contagem;
}
