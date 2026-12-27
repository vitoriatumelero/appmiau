import type { OngDoc } from "@/models";

const simplificar = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

/** Filtra as ONGs pelo nome ou pelo endereço, sem se importar com acentos e maiúsculas. */
export function buscarOngs(ongs: OngDoc[], termo: string): OngDoc[] {
  const alvo = simplificar(termo);
  if (!alvo) return ongs;
  return ongs.filter((o) => simplificar(`${o.nome} ${o.enderecoDoacoes ?? ""}`).includes(alvo));
}
