import { describe, expect, it } from "vitest";
import { criarPreferenciasIniciais } from "@/lib/preferencias/opcoes";
import { formulariosPendentes, perfilParaMatch } from "./perfilMatch";

describe("perfil para o match", () => {
  it("repassa apenas preferências e responsabilidade", () => {
    const preferencias = criarPreferenciasIniciais();
    const perfil = perfilParaMatch({ preferencias, responsabilidade: undefined });
    expect(perfil).toEqual({ preferencias, responsabilidade: undefined });
  });

  it("lista os formulários que faltam", () => {
    expect(formulariosPendentes({})).toEqual(["preferências sobre o pet", "estilo de vida"]);
    expect(formulariosPendentes({ preferencias: criarPreferenciasIniciais() })).toEqual(["estilo de vida"]);
  });

  it("não lista nada quando os dois formulários foram respondidos", () => {
    const preferencias = criarPreferenciasIniciais();
    const responsabilidade = { moraDeAluguel: false, levariaNaMudanca: true, temCondicoesFinanceiras: true, casaSegura: true, apartamentoTelado: false, temPaciencia: true, criancasOuIdosos: false, motivoDevolucao: "" };
    expect(formulariosPendentes({ preferencias, responsabilidade })).toEqual([]);
  });

  it("lista só o formulário de estilo de vida quando as preferências já existem", () => {
    expect(formulariosPendentes({ preferencias: criarPreferenciasIniciais() })).toEqual(["estilo de vida"]);
  });
});
