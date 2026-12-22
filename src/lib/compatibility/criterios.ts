import type { AnimalDoc, PreferenciasPet } from "@/models";
import { PESOS_CRITERIOS } from "./pesos";
import type { AvaliacaoCriterio, CriterioId, SituacaoCriterio } from "./tipos";

const avaliacao = (id: CriterioId, situacao: SituacaoCriterio, texto: string): AvaliacaoCriterio => ({
  id,
  peso: PESOS_CRITERIOS[id],
  situacao,
  texto,
});

const FICHA_PENDENTE = "A ONG ainda não preencheu a ficha de saúde";

/** Critérios de saúde: dependem da ficha técnica (FORM.PET) do animal. */
export function avaliarCriteriosDeSaude(animal: AnimalDoc, prefs: PreferenciasPet): AvaliacaoCriterio[] {
  const ficha = animal.ficha;
  const lista: AvaliacaoCriterio[] = [];

  if (prefs.precisaCastradoVacinado) {
    if (!ficha) lista.push(avaliacao("castradoVacinado", "desconhecido", FICHA_PENDENTE));
    else if (ficha.castradoVacinado) lista.push(avaliacao("castradoVacinado", "atende", "Já é castrado e vacinado"));
    else lista.push(avaliacao("castradoVacinado", "nao_atende", "Ainda não é castrado e vacinado"));
  }

  if (prefs.semDoenca) {
    if (!ficha) lista.push(avaliacao("semDoenca", "desconhecido", FICHA_PENDENTE));
    else if (!ficha.possuiDoenca) lista.push(avaliacao("semDoenca", "atende", "Não tem nenhuma doença"));
    else lista.push(avaliacao("semDoenca", "nao_atende", "Tem uma doença que exige cuidados"));
  }

  if (prefs.semAlergia) {
    if (!ficha) lista.push(avaliacao("semAlergia", "desconhecido", FICHA_PENDENTE));
    else if (!ficha.possuiAlergia) lista.push(avaliacao("semAlergia", "atende", "Não tem alergias"));
    else lista.push(avaliacao("semAlergia", "nao_atende", "Tem alergia que exige cuidados"));
  }

  if (!prefs.aceitaEspeciais) {
    if (!ficha) lista.push(avaliacao("especiais", "desconhecido", FICHA_PENDENTE));
    else if (!ficha.animalEspecial) lista.push(avaliacao("especiais", "atende", "Não tem deficiência física ou sensorial"));
    else lista.push(avaliacao("especiais", "nao_atende", "É um animal especial, com deficiência"));
  }

  return lista;
}

/** Critérios de comportamento e aparência: energia, porte, pelagem e fase de vida. */
export function avaliarCriteriosDeComportamento(animal: AnimalDoc, prefs: PreferenciasPet): AvaliacaoCriterio[] {
  const lista: AvaliacaoCriterio[] = [];

  if (prefs.precisaAtivo) {
    if (animal.nivelEnergia === "ativo") lista.push(avaliacao("ativo", "atende", "É ativo e brincalhão, ótimo para passear"));
    else if (animal.nivelEnergia === "moderado") lista.push(avaliacao("ativo", "parcial", "Tem energia moderada"));
    else lista.push(avaliacao("ativo", "nao_atende", "É mais calmo do que você procura"));
  }

  if (prefs.portes.length > 0) {
    if (prefs.portes.includes(animal.porte)) lista.push(avaliacao("porte", "atende", "Tem o porte que você prefere"));
    else lista.push(avaliacao("porte", "nao_atende", "Tem um porte diferente do que você prefere"));
  }

  if (prefs.semPeludo) {
    if (animal.pelagem === "longa") lista.push(avaliacao("semPeludo", "nao_atende", "Tem pelo longo e solta bastante pelo"));
    else lista.push(avaliacao("semPeludo", "atende", "Tem pelo curto, dá pouco trabalho"));
  }

  if (prefs.faseDeVida !== "indiferente") {
    const filhote = animal.faixaEtaria === "filhote";
    const combina = prefs.faseDeVida === "filhote" ? filhote : !filhote;
    if (combina) {
      const texto = filhote ? "É filhote, cheio de energia" : "É um animal mais calmo, adulto ou idoso";
      lista.push(avaliacao("faseDeVida", "atende", texto));
    } else {
      lista.push(avaliacao("faseDeVida", "nao_atende", "Está em outra fase da vida do que você procura"));
    }
  }

  return lista;
}

/** Todos os critérios marcados pelo adotante, avaliados para o animal. */
export function avaliarPreferencias(animal: AnimalDoc, prefs: PreferenciasPet): AvaliacaoCriterio[] {
  return [...avaliarCriteriosDeSaude(animal, prefs), ...avaliarCriteriosDeComportamento(animal, prefs)];
}
