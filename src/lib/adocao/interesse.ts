import type { AnimalDoc, InteresseDoc } from "@/models";

/** Identificador fixo por pessoa e animal: tocar mais de uma vez não duplica o interesse. */
export const idDoInteresse = (adotanteUid: string, animalId: string) => `${adotanteUid}_${animalId}`;

/** Monta o registro de interesse que a ONG vê na triagem de adotantes. */
export function montarInteresse(adotanteUid: string, animal: Pick<AnimalDoc, "id" | "nome" | "ongUid">, agora = Date.now()): InteresseDoc {
  return {
    id: idDoInteresse(adotanteUid, animal.id),
    ongUid: animal.ongUid,
    animalId: animal.id,
    animalNome: animal.nome,
    adotanteUid,
    criadoEm: agora,
  };
}
