import type { RespostasResponsabilidade } from "@/models";
import { criarPreferenciasIniciais } from "@/lib/preferencias/opcoes";
import type { PerfilParaMatch } from "./tipos";

/** Respostas de quem tem casa segura, dinheiro e paciência: nenhum ajuste negativo. */
export const responsabilidadeTranquila: RespostasResponsabilidade = {
  moraDeAluguel: false,
  levariaNaMudanca: true,
  temCondicoesFinanceiras: true,
  casaSegura: true,
  apartamentoTelado: false,
  temPaciencia: true,
  criancasOuIdosos: false,
  motivoDevolucao: "",
};

/** Adotante que ainda não respondeu nenhum formulário. */
export const perfilSemFormularios: PerfilParaMatch = {};

/** Família com crianças que quer um bichinho calmo, adulto e já cuidado. */
export const perfilFamilia: PerfilParaMatch = {
  preferencias: {
    ...criarPreferenciasIniciais(),
    precisaCastradoVacinado: true,
    semDoenca: true,
    faseDeVida: "adulto_idoso",
    portes: ["P", "M"],
  },
  responsabilidade: { ...responsabilidadeTranquila, criancasOuIdosos: true },
};

/** Pessoa esportista que exige um cão grande, ativo e saudável (tudo é necessidade). */
export const perfilEsportista: PerfilParaMatch = {
  preferencias: {
    ...criarPreferenciasIniciais(),
    precisaAtivo: true,
    portes: ["G"],
    semDoenca: true,
    apenasPreferencia: false,
  },
  responsabilidade: responsabilidadeTranquila,
};

/** Mora em apartamento sem tela e sem paciência para adaptação. */
export const perfilApartamento: PerfilParaMatch = {
  preferencias: { ...criarPreferenciasIniciais(), semPeludo: true },
  responsabilidade: {
    ...responsabilidadeTranquila,
    casaSegura: false,
    apartamentoTelado: false,
    temPaciencia: false,
  },
};
