import type { AnimalDoc } from "@/models";
import { ehAnimalEspecial, ehIdoso, temDoencaCronica } from "./destaques";

export interface CuidadosDestaque {
  /** Frases curtas sobre o que o animal precisa de um novo lar. */
  linhas: string[];
  /** Texto escrito pela ONG sobre a história e os cuidados, quando houver. */
  observacoes?: string;
}

/** Resume os cuidados de um animal especial, crônico ou idoso; devolve null para os demais. */
export function cuidadosDoAnimal(animal: AnimalDoc): CuidadosDestaque | null {
  const linhas: string[] = [];
  if (ehAnimalEspecial(animal)) {
    linhas.push(`${animal.nome} é um animal especial: precisa de uma casa segura e de tutores pacientes.`);
  }
  if (temDoencaCronica(animal)) {
    linhas.push("Tem uma doença crônica e precisa de acompanhamento veterinário contínuo.");
  }
  if (animal.ficha?.tomaRemedio && linhas.length > 0) {
    linhas.push("Toma remédio com frequência.");
  }
  if (ehIdoso(animal)) {
    linhas.push("É idoso: gosta de rotina calma e precisa de consultas de rotina mais frequentes.");
  }
  if (linhas.length === 0) return null;
  const observacoes = animal.ficha?.observacoes?.trim();
  return observacoes ? { linhas, observacoes } : { linhas };
}
