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
