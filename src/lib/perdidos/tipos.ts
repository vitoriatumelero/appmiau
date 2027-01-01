import type { EspeciePerdido, SituacaoPerdido } from "@/models";

export interface InfoSituacao {
  value: SituacaoPerdido;
  label: string;
  icon: string;
  descricao: string;
}

export const SITUACOES: InfoSituacao[] = [
  { value: "perdido", label: "Perdi meu bichinho", icon: "😿", descricao: "Seu animal sumiu e você quer a ajuda da vizinhança para encontrá-lo." },
  { value: "encontrado", label: "Encontrei um animal", icon: "🙋", descricao: "Você achou um animal e quer ajudar a encontrar a família dele." },
];

export interface InfoEspecie {
  value: EspeciePerdido;
  label: string;
  icon: string;
}

export const ESPECIES_PERDIDO: InfoEspecie[] = [
  { value: "cachorro", label: "Cachorro", icon: "🐶" },
  { value: "gato", label: "Gato", icon: "🐱" },
  { value: "outro", label: "Outro", icon: "🐾" },
];

export const infoDaSituacao = (situacao: SituacaoPerdido): InfoSituacao => SITUACOES.find((s) => s.value === situacao) ?? SITUACOES[0];
export const infoDaEspecie = (especie: EspeciePerdido): InfoEspecie => ESPECIES_PERDIDO.find((e) => e.value === especie) ?? ESPECIES_PERDIDO[2];
