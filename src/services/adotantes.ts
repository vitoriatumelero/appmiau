import type { AdotanteDoc, InteresseDoc, PreferenciasPet } from "@/models";
import { agruparInteressados, uidsDosInteressados, type Interessado } from "@/lib/adotantes/interessados";
import { normalizarWhatsapp } from "@/lib/ong/contato";
import type { PerfilAdotanteInput } from "@/lib/validation/perfilAdotante";
import { AppError } from "./firebase";
import { COLLECTIONS, lerDocumento, listarPorCampo, salvarDocumento } from "./db";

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

/** Limpa os campos do formulário e salva o perfil do adotante, sem apagar as respostas já guardadas. */
export function salvarPerfilAdotante(uid: string, dados: PerfilAdotanteInput, fotoUrl?: string) {
  const perfil = {
    uid,
    nome: dados.nome.trim().replace(/\s+/g, " "),
    whatsapp: normalizarWhatsapp(dados.whatsapp),
    bio: dados.bio.trim(),
    atualizadoEm: Date.now(),
    ...(fotoUrl ? { fotoUrl } : {}),
  };
  return salvarDocumento(COLLECTIONS.adotantes, uid, perfil).then(() => perfil as AdotanteDoc);
}

/** Lê as preferências já respondidas, ou null se a pessoa ainda não preencheu o Formulário 1. */
export async function lerPreferenciasPet(uid: string): Promise<PreferenciasPet | null> {
  const perfil = await lerAdotante(uid);
  return perfil?.preferencias ?? null;
}

/** Salva o Formulário 1 no perfil do adotante (que precisa existir) sem mexer nos outros dados. */
export async function salvarPreferenciasPet(uid: string, dados: PreferenciasPet): Promise<PreferenciasPet> {
  if (!(await lerAdotante(uid))) {
    throw new AppError("perfil/inexistente", "Complete o seu perfil antes de responder às preferências.");
  }
  const preferencias: PreferenciasPet = {
    ...dados,
    portes: [...new Set(dados.portes)],
    portesDetalhe: dados.portesDetalhe.trim().replace(/\s+/g, " "),
    atualizadoEm: Date.now(),
  };
  await salvarDocumento(COLLECTIONS.adotantes, uid, { preferencias });
  return preferencias;
}
