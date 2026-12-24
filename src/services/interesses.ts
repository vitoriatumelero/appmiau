import type { AnimalDoc, InteresseDoc } from "@/models";
import { idDoInteresse, montarInteresse } from "@/lib/adocao/interesse";
import { COLLECTIONS, lerDocumento, salvarDocumento } from "./db";

/** O adotante já demonstrou interesse neste animal? */
export const lerInteresse = (adotanteUid: string, animalId: string) =>
  lerDocumento<InteresseDoc>(COLLECTIONS.interesses, idDoInteresse(adotanteUid, animalId));

/**
 * Registra o interesse para a ONG ver na triagem. Se a pessoa já tinha demonstrado,
 * mantém o registro antigo (e a data original) em vez de criar outro.
 */
export async function registrarInteresse(adotanteUid: string, animal: Pick<AnimalDoc, "id" | "nome" | "ongUid">): Promise<InteresseDoc> {
  const existente = await lerInteresse(adotanteUid, animal.id);
  if (existente) return existente;
  const interesse = montarInteresse(adotanteUid, animal);
  await salvarDocumento(COLLECTIONS.interesses, interesse.id, interesse);
  return interesse;
}
