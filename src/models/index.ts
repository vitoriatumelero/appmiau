/** Modelos de dados do MiAu (coleções do Firestore). */
export type UserRole = "adotante" | "ong";

export interface UserDoc {
  uid: string;
  nome: string;
  email: string;
  role?: UserRole;
  criadoEm?: number;
}

/** Perfil público da ONG (coleção Ongs, um documento por usuário). */
export interface OngDoc {
  uid: string;
  nome: string;
  /** Somente dígitos, com DDI (ex.: 5511987654321). */
  whatsapp: string;
  instagram?: string;
  facebook?: string;
  site?: string;
  enderecoDoacoes: string;
  chavePix: string;
  logoUrl?: string;
  atualizadoEm?: number;
}
