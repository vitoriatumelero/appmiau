import type { AnimalDoc } from "@/models";

/** Filtros rápidos da vitrine de adoção. */
export type FiltroDestaque = "todos" | "especiais" | "cronicas" | "idosos";

/** Animal com deficiência física ou sensorial (cego, amputado, paraplégico...). */
export function ehAnimalEspecial(animal: AnimalDoc): boolean {
  return !!animal.ficha?.animalEspecial;
}

/** Animal com uma doença que exige tratamento contínuo (ex.: FIV/FeLV). */
export function temDoencaCronica(animal: AnimalDoc): boolean {
  return !!animal.ficha?.possuiDoenca;
}

/** Animal na faixa etária de idoso. */
export function ehIdoso(animal: AnimalDoc): boolean {
  return animal.faixaEtaria === "idoso";
}

const REGRAS: Record<FiltroDestaque, (animal: AnimalDoc) => boolean> = {
  todos: () => true,
  especiais: ehAnimalEspecial,
  cronicas: temDoencaCronica,
  idosos: ehIdoso,
};

/** Diz se o animal aparece no filtro escolhido. */
export function passaNoFiltro(animal: AnimalDoc, filtro: FiltroDestaque): boolean {
  return REGRAS[filtro](animal);
}

/** Mantém no feed só os animais do filtro escolhido, sem mudar a ordem do ranking. */
export function filtrarPorDestaque<T extends { animal: AnimalDoc }>(itens: readonly T[], filtro: FiltroDestaque): T[] {
  if (filtro === "todos") return [...itens];
  return itens.filter((item) => passaNoFiltro(item.animal, filtro));
}

/** Quantos animais do feed entram em cada filtro (usado nos números dos botões). */
export function contarPorDestaque(itens: readonly { animal: AnimalDoc }[]): Record<FiltroDestaque, number> {
  return {
    todos: itens.length,
    especiais: itens.filter((i) => ehAnimalEspecial(i.animal)).length,
    cronicas: itens.filter((i) => temDoencaCronica(i.animal)).length,
    idosos: itens.filter((i) => ehIdoso(i.animal)).length,
  };
}
