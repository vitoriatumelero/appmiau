import type { RespostasResponsabilidade } from "@/models";

export interface ItemResponsabilidade {
  id: string;
  pergunta: string;
  resposta: string;
  /** Resposta que merece uma conversa mais atenta da ONG. */
  atencao: boolean;
}

const simNao = (valor: boolean) => (valor ? "Sim" : "Não");

/**
 * Transforma as respostas do Formulário 2 em linhas de leitura rápida para a ONG.
 * Marca com "atenção" as respostas que pedem uma conversa mais cuidadosa.
 */
export function resumirResponsabilidade(respostas: RespostasResponsabilidade): ItemResponsabilidade[] {
  const itens: ItemResponsabilidade[] = [
    {
      id: "aluguel",
      pergunta: "Mora de aluguel?",
      resposta: simNao(respostas.moraDeAluguel),
      atencao: false,
    },
  ];

  if (respostas.moraDeAluguel) {
    itens.push({
      id: "proprietario",
      pergunta: "O proprietário permite animais?",
      resposta: simNao(respostas.proprietarioPermite === true),
      atencao: respostas.proprietarioPermite !== true,
    });
  }

  itens.push(
    {
      id: "mudanca",
      pergunta: "Levaria o animal numa mudança?",
      resposta: simNao(respostas.levariaNaMudanca),
      atencao: !respostas.levariaNaMudanca,
    },
    {
      id: "financeiro",
      pergunta: "Tem condições financeiras para os cuidados?",
      resposta: simNao(respostas.temCondicoesFinanceiras),
      atencao: !respostas.temCondicoesFinanceiras,
    },
    {
      id: "casa",
      pergunta: "Casa com portão seguro, sem acesso à rua?",
      resposta: simNao(respostas.casaSegura),
      atencao: !respostas.casaSegura,
    },
    {
      id: "tela",
      pergunta: "Apartamento telado ou pretende telar?",
      resposta: simNao(respostas.apartamentoTelado),
      atencao: !respostas.apartamentoTelado,
    },
    {
      id: "paciencia",
      pergunta: "Tem paciência para a adaptação?",
      resposta: simNao(respostas.temPaciencia),
      atencao: !respostas.temPaciencia,
    },
    {
      id: "criancas",
      pergunta: "Há crianças pequenas ou pessoas idosas na casa?",
      resposta: simNao(respostas.criancasOuIdosos),
      atencao: false,
    },
  );

  return itens;
}

/** Quantas respostas pedem atenção da ONG. */
export const contarAtencoes = (itens: ItemResponsabilidade[]) => itens.filter((i) => i.atencao).length;

/** Texto livre sobre devolução, ou null quando ficou em branco. */
export function motivoDevolucao(respostas: RespostasResponsabilidade): string | null {
  const texto = respostas.motivoDevolucao.trim();
  return texto ? texto : null;
}
