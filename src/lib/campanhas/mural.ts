import type { CampanhaDoc, TipoCampanha } from "@/models";
import { hojeIso, jaAconteceu } from "./datas";

export type FiltroCampanha = "todas" | TipoCampanha;

export interface Mural {
  /** Emergências primeiro, depois os eventos mais próximos. */
  abertas: CampanhaDoc[];
  /** Eventos que já aconteceram, do mais recente para o mais antigo. */
  encerradas: CampanhaDoc[];
}

const chaveData = (c: CampanhaDoc) => `${c.data ?? "9999-99-99"}T${c.horario ?? "00:00"}`;
const desempate = (a: CampanhaDoc, b: CampanhaDoc) => (b.criadoEm ?? 0) - (a.criadoEm ?? 0) || a.id.localeCompare(b.id);

/** Mantém só as campanhas do tipo escolhido ("todas" não filtra). */
export function filtrarCampanhas(campanhas: CampanhaDoc[], filtro: FiltroCampanha): CampanhaDoc[] {
  return filtro === "todas" ? campanhas : campanhas.filter((c) => c.tipo === filtro);
}

/** Separa o que ainda está aberto do que já passou e coloca cada grupo na ordem certa. */
export function organizarMural(campanhas: CampanhaDoc[], hoje: string = hojeIso()): Mural {
  const encerradas = campanhas
    .filter((c) => jaAconteceu(c.data, hoje))
    .sort((a, b) => chaveData(b).localeCompare(chaveData(a)) || desempate(a, b));
  const abertas = campanhas
    .filter((c) => !jaAconteceu(c.data, hoje))
    .sort((a, b) => {
      const urgenteA = a.tipo === "campanha_emergencial" ? 0 : 1;
      const urgenteB = b.tipo === "campanha_emergencial" ? 0 : 1;
      return urgenteA - urgenteB || chaveData(a).localeCompare(chaveData(b)) || desempate(a, b);
    });
  return { abertas, encerradas };
}

/** Quantas campanhas de cada tipo existem (para mostrar nas etiquetas dos filtros). */
export function contarPorTipo(campanhas: CampanhaDoc[]): Record<FiltroCampanha, number> {
  const contagem: Record<FiltroCampanha, number> = { todas: campanhas.length, feira_adocao: 0, mutirao_castracao: 0, campanha_emergencial: 0 };
  for (const c of campanhas) contagem[c.tipo] += 1;
  return contagem;
}
