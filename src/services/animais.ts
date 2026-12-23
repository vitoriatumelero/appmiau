import type { AnimalDoc, FichaPet, Especie, FaixaEtaria, NivelEnergia, Pelagem, Porte, StatusAnimal } from "@/models";
import type { AnimalInput } from "@/lib/validation/animal";
import type { FichaInput } from "@/lib/validation/fichaPet";
import { COLLECTIONS, lerDocumento, listarPorCampo, novoIdDocumento, salvarDocumento } from "./db";

/** Lista os animais de uma ONG: disponíveis primeiro, depois os adotados, do mais novo ao mais antigo. */
export async function listarAnimaisDaOng(ongUid: string): Promise<AnimalDoc[]> {
  const animais = await listarPorCampo<AnimalDoc>(COLLECTIONS.animais, "ongUid", ongUid);
  return ordenarAnimais(animais);
}

/** Vitrine de adoção: todos os animais ainda disponíveis, de qualquer ONG. */
export const listarAnimaisDisponiveis = () =>
  listarPorCampo<AnimalDoc>(COLLECTIONS.animais, "status", "disponivel");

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

/** Busca um animal pelo identificador (ou null se não existir). */
export const lerAnimal = (id: string) => lerDocumento<AnimalDoc>(COLLECTIONS.animais, id);

/** Limpa o texto e guarda a ficha técnica (FORM.PET) dentro do documento do animal. */
export function salvarFichaPet(animalId: string, dados: FichaInput) {
  const ficha: FichaPet = { ...dados, observacoes: dados.observacoes.trim(), atualizadoEm: Date.now() };
  return salvarDocumento(COLLECTIONS.animais, animalId, { ficha }).then(() => ficha);
}

/** Atualiza os dados principais do animal, mantendo o status e a ficha; a foto só muda se vier uma nova. */
export function atualizarAnimal(id: string, dados: AnimalInput, fotoUrl?: string) {
  const alteracoes = {
    nome: dados.nome.trim().replace(/\s+/g, " "),
    especie: dados.especie as Especie,
    porte: dados.porte as Porte,
    faixaEtaria: dados.faixaEtaria as FaixaEtaria,
    nivelEnergia: dados.nivelEnergia as NivelEnergia,
    pelagem: dados.pelagem as Pelagem,
    descricao: dados.descricao.trim(),
    ...(fotoUrl ? { fotoUrl } : {}),
  };
  return salvarDocumento(COLLECTIONS.animais, id, alteracoes).then(() => alteracoes);
}

/** Marca o animal como adotado (sai da vitrine) ou o devolve para a vitrine. */
export function alterarStatusAnimal(id: string, status: StatusAnimal) {
  return salvarDocumento(COLLECTIONS.animais, id, { status }).then(() => status);
}
