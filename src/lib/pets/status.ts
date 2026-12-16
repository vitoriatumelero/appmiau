import type { StatusAnimal } from "@/models";

/** Textos da área "Situação" da edição: o que a ONG vê e o que acontece ao trocar. */
export interface TextosStatus {
  titulo: string;
  descricao: string;
  acao: string;
  confirmacao: string;
  sucesso: string;
}

/** O status para onde o animal vai ao tocar no botão de situação. */
export const proximoStatus = (atual: StatusAnimal): StatusAnimal => (atual === "adotado" ? "disponivel" : "adotado");

export function textosDoStatus(atual: StatusAnimal, nome: string): TextosStatus {
  if (atual === "adotado") {
    return {
      titulo: "Já encontrou uma família",
      descricao: `${nome} está marcado como adotado e não aparece mais na vitrine de adoção.`,
      acao: "Voltar para a vitrine",
      confirmacao: `${nome} volta a aparecer para os adotantes. Confirmar?`,
      sucesso: `${nome} voltou para a vitrine de adoção.`,
    };
  }
  return {
    titulo: "Procurando uma família",
    descricao: `${nome} está disponível e aparece na vitrine de adoção.`,
    acao: "Marcar como adotado",
    confirmacao: `${nome} sai da vitrine ativa e deixa de receber novos interessados. Confirmar?`,
    sucesso: `Que notícia linda! ${nome} foi marcado como adotado. 🎉`,
  };
}
