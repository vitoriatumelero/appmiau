import type { AnimalDoc } from "@/models";
import { COLLECTIONS, listarPorCampo } from "./db";

/** Lista os animais de uma ONG: disponíveis primeiro, depois os adotados, do mais novo ao mais antigo. */
export async function listarAnimaisDaOng(ongUid: string): Promise<AnimalDoc[]> {
  const animais = await listarPorCampo<AnimalDoc>(COLLECTIONS.animais, "ongUid", ongUid);
  return ordenarAnimais(animais);
}

export function ordenarAnimais(animais: AnimalDoc[]): AnimalDoc[] {
  const peso = (a: AnimalDoc) => (a.status === "adotado" ? 1 : 0);
  return [...animais].sort((a, b) => peso(a) - peso(b) || (b.criadoEm ?? 0) - (a.criadoEm ?? 0));
}
