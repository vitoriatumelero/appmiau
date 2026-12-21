import { describe, expect, it } from "vitest";
import { criarRespostasIniciais, type RespostasEmEdicao } from "@/lib/estiloDeVida/opcoes";
import { MOTIVO_MAXIMO, MOTIVO_MINIMO, validarEstiloDeVida } from "./estiloDeVida";

const completo = (): RespostasEmEdicao => ({
  moraDeAluguel: false,
  proprietarioPermite: null,
  levariaNaMudanca: true,
  temCondicoesFinanceiras: true,
  casaSegura: true,
  apartamentoTelado: true,
  temPaciencia: true,
  criancasOuIdosos: false,
  motivoDevolucao: "Só devolveria em caso extremo.",
});

describe("validarEstiloDeVida", () => {
  it("aceita um formulário completo", () => {
    expect(validarEstiloDeVida(completo())).toEqual({});
  });

  it("pede todas as respostas quando o formulário está em branco", () => {
    const erros = validarEstiloDeVida(criarRespostasIniciais());
    expect(Object.keys(erros).sort()).toEqual(
      ["apartamentoTelado", "casaSegura", "criancasOuIdosos", "levariaNaMudanca", "moraDeAluguel", "motivoDevolucao", "temCondicoesFinanceiras", "temPaciencia"].sort(),
    );
  });

  it("só exige a resposta do proprietário para quem mora de aluguel", () => {
    expect(validarEstiloDeVida({ ...completo(), moraDeAluguel: false }).proprietarioPermite).toBeUndefined();
    expect(validarEstiloDeVida({ ...completo(), moraDeAluguel: true }).proprietarioPermite).toMatch(/proprietário/);
    expect(validarEstiloDeVida({ ...completo(), moraDeAluguel: true, proprietarioPermite: false })).toEqual({});
  });

  it("exige o campo aberto com tamanho razoável", () => {
    expect(validarEstiloDeVida({ ...completo(), motivoDevolucao: "   curto " }).motivoDevolucao).toMatch(String(MOTIVO_MINIMO));
    expect(validarEstiloDeVida({ ...completo(), motivoDevolucao: "a".repeat(MOTIVO_MAXIMO + 1) }).motivoDevolucao).toMatch(/no máximo/);
  });
});

describe("montarRespostas", () => {
  it("guarda o proprietário só para quem mora de aluguel e limpa o texto", async () => {
    const { montarRespostas } = await import("./estiloDeVida");
    const alugado = montarRespostas({ ...completo(), moraDeAluguel: true, proprietarioPermite: true, motivoDevolucao: "  muda   de cidade " });
    expect(alugado).toMatchObject({ moraDeAluguel: true, proprietarioPermite: true, motivoDevolucao: "muda de cidade" });
    expect("proprietarioPermite" in montarRespostas(completo())).toBe(false);
  });
});
