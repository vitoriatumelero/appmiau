import type { AdotanteDoc, InteresseDoc } from "@/models";

export interface Interessado {
  adotante: AdotanteDoc;
  /** Animais pelos quais a pessoa se interessou, do mais recente ao mais antigo. */
  animais: { id: string; nome: string }[];
  /** Momento do interesse mais recente. */
  ultimoInteresse: number;
}

/**
 * Junta os interesses por pessoa: quem demonstrou interesse em mais de um animal
 * aparece uma vez só. Interesses sem perfil de adotante são ignorados.
 * A pessoa mais recente vem primeiro.
 */
export function agruparInteressados(interesses: InteresseDoc[], adotantes: AdotanteDoc[]): Interessado[] {
  const porUid = new Map(adotantes.map((a) => [a.uid, a]));
  const grupos = new Map<string, Interessado>();

  const maisRecentesPrimeiro = [...interesses].sort((a, b) => b.criadoEm - a.criadoEm);
  for (const interesse of maisRecentesPrimeiro) {
    const adotante = porUid.get(interesse.adotanteUid);
    if (!adotante) continue;
    const grupo = grupos.get(adotante.uid) ?? { adotante, animais: [], ultimoInteresse: interesse.criadoEm };
    if (!grupo.animais.some((a) => a.id === interesse.animalId)) {
      grupo.animais.push({ id: interesse.animalId, nome: interesse.animalNome });
    }
    grupos.set(adotante.uid, grupo);
  }

  return [...grupos.values()];
}

/** Identificadores únicos das pessoas que aparecem nos interesses. */
export const uidsDosInteressados = (interesses: Pick<InteresseDoc, "adotanteUid">[]) => [
  ...new Set(interesses.map((i) => i.adotanteUid)),
];
