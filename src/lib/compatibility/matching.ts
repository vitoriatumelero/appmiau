import type { AnimalDoc } from "@/models";
import { criarPreferenciasIniciais } from "@/lib/preferencias/opcoes";
import { calcularAjustes } from "./ajustes";
import { avaliarPreferencias } from "./criterios";
import { calcularScoreBase, limitarScore } from "./pontuacao";
import { restricoesDasPreferencias, restricoesDeResponsabilidade, restricoesDoAnimal } from "./restricoes";
import { obterSelo } from "./selo";
import type { PerfilParaMatch, ResultadoMatch } from "./tipos";

const FICHA_PENDENTE_ALERTA = "A ONG ainda não preencheu a ficha de saúde, alguns itens não puderam ser conferidos";

/**
 * Calcula a compatibilidade entre um adotante e um animal em duas etapas:
 * 1) restrições obrigatórias (animal adotado, responsabilidade e preferências marcadas como necessidade);
 * 2) pontuação ponderada por afinidade, com ajustes da rotina e da casa.
 */
export function calcularCompatibilidade(animal: AnimalDoc, perfil: PerfilParaMatch): ResultadoMatch {
  const prefs = perfil.preferencias ?? criarPreferenciasIniciais();
  const avaliacoes = avaliarPreferencias(animal, prefs);

  const bloqueios = [
    ...restricoesDoAnimal(animal),
    ...restricoesDeResponsabilidade(perfil.responsabilidade),
    ...restricoesDasPreferencias(avaliacoes, prefs.apenasPreferencia),
  ];

  if (bloqueios.length > 0) {
    return { animalId: animal.id, compativel: false, score: 0, selo: null, motivos: [], alertas: [], bloqueios };
  }

  const ajuste = calcularAjustes(animal, perfil.responsabilidade);
  const score = limitarScore(calcularScoreBase(avaliacoes) + ajuste.pontos);

  const motivos = [...avaliacoes.filter((a) => a.situacao === "atende" || a.situacao === "parcial").map((a) => a.texto), ...ajuste.motivos];
  const alertas = [
    ...avaliacoes.filter((a) => a.situacao === "nao_atende").map((a) => a.texto),
    ...ajuste.alertas,
  ];
  if (avaliacoes.some((a) => a.situacao === "desconhecido")) alertas.push(FICHA_PENDENTE_ALERTA);

  return { animalId: animal.id, compativel: true, score, selo: obterSelo(score), motivos, alertas, bloqueios: [] };
}
