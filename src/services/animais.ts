import type { AnimalDoc, Especie, FaixaEtaria, NivelEnergia, Pelagem, Porte } from "@/models";
import type { AnimalInput } from "@/lib/validation/animal";
import { COLLECTIONS, listarPorCampo, novoIdDocumento, salvarDocumento } from "./db";

/** Lista os animais de uma ONG: disponíveis primeiro, depois os adotados, do mais novo ao mais antigo. */
export async function listarAnimaisDaOng(ongUid: string): Promise<AnimalDoc[]> {
  const animais = await listarPorCampo<AnimalDoc>(COLLECTIONS.animais, "ongUid", ongUid);
  return ordenarAnimais(animais);
}

export function ordenarAnimais(animais: AnimalDoc[]): AnimalDoc[] {
  const peso = (a: AnimalDoc) => (a.status === "adotado" ? 1 : 0);
  return [...animais].sort((a, b) => peso(a) - peso(b) || (b.criadoEm ?? 0) - (a.criadoEm ?? 0));
}

/** Gera o identificador do animal antes de salvar, para a foto poder usar o mesmo nome. */
export const gerarIdAnimal = () => novoIdDocumento(COLLECTIONS.animais);

/** Limpa os campos do formulário e salva um animal novo, já disponível para adoção. */
export function criarAnimal(ongUid: string, id: string, dados: AnimalInput, fotoUrl?: string) {
  const animal: AnimalDoc = {
    id,
    ongUid,
    nome: dados.nome.trim().replace(/\s+/g, " "),
    especie: dados.especie as Especie,
    porte: dados.porte as Porte,
    faixaEtaria: dados.faixaEtaria as FaixaEtaria,
    nivelEnergia: dados.nivelEnergia as NivelEnergia,
    pelagem: dados.pelagem as Pelagem,
    descricao: dados.descricao.trim(),
    status: "disponivel",
    criadoEm: Date.now(),
    ...(fotoUrl ? { fotoUrl } : {}),
  };
  return salvarDocumento(COLLECTIONS.animais, id, animal).then(() => animal);
}
