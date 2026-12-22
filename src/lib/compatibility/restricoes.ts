import type { AnimalDoc, RespostasResponsabilidade } from "@/models";
import type { AvaliacaoCriterio } from "./tipos";

/** Restrições vindas da situação do animal: quem já foi adotado não aparece para ninguém. */
export function restricoesDoAnimal(animal: AnimalDoc): string[] {
  return animal.status === "adotado" ? ["Este animal já foi adotado"] : [];
}

/**
 * Restrições vindas das preferências. Só valem quando o adotante marcou que os itens
 * são necessidade (e não apenas preferência): aí o que não atende vira filtro rígido.
 */
export function restricoesDasPreferencias(avaliacoes: AvaliacaoCriterio[], apenasPreferencia: boolean): string[] {
  if (apenasPreferencia) return [];
  return avaliacoes.filter((a) => a.situacao === "nao_atende").map((a) => a.texto);
}

/** Restrições de adoção responsável: valem sempre, independentemente das preferências. */
export function restricoesDeResponsabilidade(respostas?: RespostasResponsabilidade): string[] {
  if (!respostas) return [];
  const lista: string[] = [];
  if (respostas.moraDeAluguel && respostas.proprietarioPermite === false) {
    lista.push("O proprietário do imóvel não permite animais");
  }
  if (!respostas.temCondicoesFinanceiras) {
    lista.push("Faltam condições para ração, vacinas e emergências veterinárias");
  }
  return lista;
}
