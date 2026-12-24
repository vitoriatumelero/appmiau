import type { AnimalDoc, NivelEnergia, Pelagem } from "@/models";
import { ROTULO_ENERGIA, ROTULO_PELAGEM } from "./rotulos";

export interface TracoAnimal {
  titulo: string;
  valor: string;
  /** Explicação curta para quem está decidindo. */
  detalhe: string;
}

const DETALHE_ENERGIA: Record<NivelEnergia, string> = {
  calmo: "Gosta de sossego e combina com uma rotina tranquila.",
  moderado: "Curte brincar e passear, mas também sabe relaxar.",
  ativo: "Precisa de passeios e brincadeiras todos os dias.",
};

const DETALHE_PELAGEM: Record<Pelagem, string> = {
  curta: "Solta pouco pelo e dá pouco trabalho para escovar.",
  media: "Pede escovação algumas vezes por semana.",
  longa: "Solta bastante pelo e precisa de escovação frequente.",
  sem_pelo: "Não solta pelo, mas precisa de cuidados com a pele.",
};

/** Traços de personalidade e aparência mostrados no perfil do animal. */
export function tracosDoAnimal(animal: Pick<AnimalDoc, "nivelEnergia" | "pelagem">): TracoAnimal[] {
  return [
    { titulo: "Energia", valor: ROTULO_ENERGIA[animal.nivelEnergia], detalhe: DETALHE_ENERGIA[animal.nivelEnergia] },
    { titulo: "Pelagem", valor: ROTULO_PELAGEM[animal.pelagem], detalhe: DETALHE_PELAGEM[animal.pelagem] },
  ];
}
