import type { AdotanteDoc, InteresseDoc } from "@/models";
import { agruparInteressados, uidsDosInteressados, type Interessado } from "@/lib/adotantes/interessados";
import { COLLECTIONS, lerDocumento, listarPorCampo } from "./db";

export const lerAdotante = (uid: string) => lerDocumento<AdotanteDoc>(COLLECTIONS.adotantes, uid);

export const listarInteressesDaOng = (ongUid: string) =>
  listarPorCampo<InteresseDoc>(COLLECTIONS.interesses, "ongUid", ongUid);

/** Busca quem se interessou pelos animais da ONG, com o perfil de cada pessoa. */
export async function listarInteressados(ongUid: string): Promise<Interessado[]> {
  const interesses = await listarInteressesDaOng(ongUid);
  const perfis = await Promise.all(uidsDosInteressados(interesses).map(lerAdotante));
  return agruparInteressados(
    interesses,
    perfis.filter((p): p is AdotanteDoc => p !== null),
  );
}
