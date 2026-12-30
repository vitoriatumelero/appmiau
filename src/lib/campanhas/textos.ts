import type { CampanhaDoc } from "@/models";
import { formatarData } from "./datas";

/** Resumo de quantas campanhas aparecem no mural. */
export function textoQuantidadeCampanhas(total: number): string {
  if (total === 0) return "Nenhuma campanha por aqui";
  return total === 1 ? "1 campanha para você conhecer" : `${total} campanhas para você conhecer`;
}

/** Quando acontece: data por extenso e horário, ou aviso de que a campanha segue aberta. */
export function textoQuando(campanha: Pick<CampanhaDoc, "data" | "horario">): string {
  const data = formatarData(campanha.data);
  if (!data) return "Campanha aberta, sem data para acabar";
  return campanha.horario ? `${data}, às ${campanha.horario.replace(":", "h")}` : data;
}

/** Frase para o leitor de tela diferenciar os cartões do mural. */
export function textoAcessivelCampanha(campanha: Pick<CampanhaDoc, "titulo" | "ongNome" | "data" | "horario">): string {
  return `${campanha.titulo}, da ${campanha.ongNome}. ${textoQuando(campanha)}.`;
}

export const AVISO_CAMPANHA_PUBLICADA = "Campanha publicada! Ela já está no mural.";
export const AVISO_CAMPANHA_REMOVIDA = "Campanha removida do mural.";
