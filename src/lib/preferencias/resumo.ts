import type { PreferenciasPet } from "@/models";

/** Quantos critérios estão marcados (porte e fase de vida só contam quando foram especificados). */
export function contarCriterios(p: PreferenciasPet): number {
  const marcados = [p.precisaCastradoVacinado, p.semDoenca, p.semAlergia, p.precisaAtivo, p.semPeludo, !p.aceitaEspeciais];
  return marcados.filter(Boolean).length + (p.portes.length > 0 ? 1 : 0) + (p.faseDeVida !== "indiferente" ? 1 : 0);
}

/** Frase curta com o resumo, usada ao lado do botão de salvar. */
export function textoResumoCriterios(p: PreferenciasPet): string {
  const total = contarCriterios(p);
  if (total === 0) return "Nenhum critério marcado: vamos mostrar todos os animais.";
  const criterios = total === 1 ? "1 critério marcado" : `${total} critérios marcados`;
  return p.apenasPreferencia ? `${criterios}, como preferência.` : `${criterios}, como necessidade.`;
}
