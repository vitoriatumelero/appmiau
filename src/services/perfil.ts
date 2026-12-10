import type { UserDoc, UserRole } from "@/models";
import { COLLECTIONS, lerDocumento, salvarDocumento } from "./db";

export interface SituacaoPerfil {
  role: UserRole | null;
  /** Já existe o perfil do adotante ou da ONG preenchido? */
  temPerfil: boolean;
}

const colecaoDoPapel = (role: UserRole) =>
  role === "ong" ? COLLECTIONS.ongs : COLLECTIONS.adotantes;

/** Descobre qual perfil a pessoa escolheu e se ele já foi criado. */
export async function verificarPerfil(uid: string): Promise<SituacaoPerfil> {
  const usuario = await lerDocumento<UserDoc>(COLLECTIONS.users, uid);
  const role = usuario?.role ?? null;
  if (!role) return { role: null, temPerfil: false };
  const perfil = await lerDocumento(colecaoDoPapel(role), uid);
  return { role, temPerfil: perfil !== null };
}

/** Guarda o papel escolhido ("Quero Adotar" ou "Cuido de ONG") e informa se o perfil já existe. */
export async function escolherPapel(uid: string, role: UserRole): Promise<SituacaoPerfil> {
  await salvarDocumento(COLLECTIONS.users, uid, { role });
  const perfil = await lerDocumento(colecaoDoPapel(role), uid);
  return { role, temPerfil: perfil !== null };
}
