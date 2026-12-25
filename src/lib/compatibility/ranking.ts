import type { AnimalDoc } from "@/models";
import { calcularCompatibilidade } from "./matching";
import type { PerfilParaMatch, ResultadoMatch } from "./tipos";

export interface AnimalComMatch {
  animal: AnimalDoc;
  match: ResultadoMatch;
}

/**
 * Monta o feed de adoção: descarta os incompatíveis e os ids em `ocultos`
 * (os "Não Interessado") e ordena do maior para o menor score; empate vai em ordem alfabética (e, com o mesmo nome, pelo id, para a ordem não mudar a cada carregamento).
 */
export function ranquearAnimais(
  animais: AnimalDoc[],
  perfil: PerfilParaMatch,
  ocultos: ReadonlySet<string> = new Set(),
): AnimalComMatch[] {
  return animais
    .filter((animal) => !ocultos.has(animal.id))
    .map((animal) => ({ animal, match: calcularCompatibilidade(animal, perfil) }))
    .filter((item) => item.match.compativel)
    .sort((a, b) => b.match.score - a.match.score || a.animal.nome.localeCompare(b.animal.nome, "pt-BR") || a.animal.id.localeCompare(b.animal.id));
}
