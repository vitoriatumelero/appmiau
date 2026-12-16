import type { AnimalDoc } from "@/models";
import type { AnimalInput } from "@/lib/validation/animal";

/** Transforma o animal salvo nos valores iniciais do formulário de edição. */
export function animalParaInput(animal: AnimalDoc): AnimalInput {
  return {
    nome: animal.nome,
    especie: animal.especie,
    porte: animal.porte,
    faixaEtaria: animal.faixaEtaria,
    nivelEnergia: animal.nivelEnergia,
    pelagem: animal.pelagem,
    descricao: animal.descricao,
  };
}
