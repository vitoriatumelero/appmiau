import type { AnimalDoc, Especie, FaixaEtaria, NivelEnergia, Pelagem, Porte, StatusAnimal } from "@/models";

export const ROTULO_ESPECIE: Record<Especie, string> = {
  cachorro: "Cachorro",
  gato: "Gato",
};

export const ROTULO_PORTE: Record<Porte, string> = {
  P: "Porte pequeno",
  M: "Porte médio",
  G: "Porte grande",
};

export const ROTULO_FAIXA: Record<FaixaEtaria, string> = {
  filhote: "Filhote",
  adulto: "Adulto",
  idoso: "Idoso",
};

export const ROTULO_STATUS: Record<StatusAnimal, string> = {
  disponivel: "Disponível",
  adotado: "Adotado",
};

export const ROTULO_ENERGIA: Record<NivelEnergia, string> = {
  calmo: "Calmo",
  moderado: "Moderado",
  ativo: "Muito ativo",
};

export const ROTULO_PELAGEM: Record<Pelagem, string> = {
  curta: "Pelo curto",
  media: "Pelo médio",
  longa: "Pelo longo",
  sem_pelo: "Sem pelo",
};

export const EMOJI_ESPECIE: Record<Especie, string> = {
  cachorro: "🐶",
  gato: "🐱",
};

/** Resumo em uma linha, ex.: "Cachorro · Porte médio · Adulto". */
export function resumoDoAnimal(animal: Pick<AnimalDoc, "especie" | "porte" | "faixaEtaria">): string {
  return [ROTULO_ESPECIE[animal.especie], ROTULO_PORTE[animal.porte], ROTULO_FAIXA[animal.faixaEtaria]].join(" · ");
}
