import type { OngDoc } from "@/models";

/** A ONG só entra na tela de doações se tiver Pix ou endereço para entrega. */
export function aceitaDoacao(ong: OngDoc): boolean {
  return Boolean(ong.chavePix?.trim() || ong.enderecoDoacoes?.trim());
}

/** Mantém só as ONGs que aceitam doação, em ordem alfabética (sem diferenciar acentos). */
export function ongsParaDoacao(ongs: OngDoc[]): OngDoc[] {
  return ongs
    .filter(aceitaDoacao)
    .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" }) || a.uid.localeCompare(b.uid));
}
