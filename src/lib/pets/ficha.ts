import type { FichaPet } from "@/models";

export interface EtiquetaFicha {
  texto: string;
  tom: "neutral" | "primary" | "success";
}

/** Transforma a ficha técnica em etiquetas curtas para exibir nos cartões e perfis. */
export function etiquetasDaFicha(ficha?: FichaPet): EtiquetaFicha[] {
  if (!ficha) return [];
  const itens: EtiquetaFicha[] = [];
  if (ficha.castradoVacinado) itens.push({ texto: "Castrado e vacinado", tom: "success" });
  if (ficha.naoCastrado) itens.push({ texto: "Não castrado", tom: "neutral" });
  if (ficha.saudavel) itens.push({ texto: "Saudável", tom: "success" });
  if (ficha.possuiDoenca) itens.push({ texto: "Possui doença", tom: "primary" });
  if (ficha.possuiAlergia) itens.push({ texto: "Possui alergia", tom: "primary" });
  if (ficha.tomaRemedio) itens.push({ texto: "Toma remédio", tom: "primary" });
  if (ficha.animalEspecial) itens.push({ texto: "Animal especial", tom: "primary" });
  if (ficha.srd) itens.push({ texto: "SRD", tom: "neutral" });
  return itens;
}

/** Indica se o animal precisa de cuidados veterinários contínuos. */
export function temCuidadosEspeciais(ficha?: FichaPet): boolean {
  return !!ficha && (ficha.possuiDoenca || ficha.possuiAlergia || ficha.tomaRemedio || ficha.animalEspecial);
}
