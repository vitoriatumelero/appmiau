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

const normalizar = (texto: string) => texto.trim().replace(/\s+/g, " ");

/** Diz se o formulário tem alguma diferença em relação ao animal salvo (ignora espaços a mais). */
export function houveMudanca(animal: AnimalDoc, input: AnimalInput, novaFoto = false): boolean {
  if (novaFoto) return true;
  const original = animalParaInput(animal);
  return (Object.keys(original) as (keyof AnimalInput)[]).some((campo) =>
    campo === "nome" || campo === "descricao"
      ? normalizar(original[campo]) !== normalizar(input[campo])
      : original[campo] !== input[campo],
  );
}
