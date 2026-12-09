/** Modelos de dados do MiAu (coleções do Firestore). */
export type UserRole = "adotante" | "ong";

export interface UserDoc {
  uid: string;
  nome: string;
  email: string;
  role?: UserRole;
  criadoEm?: number;
}
