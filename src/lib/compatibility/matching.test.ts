import { describe, expect, it } from "vitest";
import type { PreferenciasPet, RespostasResponsabilidade } from "@/models";
import { criarPreferenciasIniciais } from "@/lib/preferencias/opcoes";
import { criarAnimal } from "./exemplos";
import { calcularCompatibilidade } from "./matching";

const prefs = (extra: Partial<PreferenciasPet> = {}): PreferenciasPet => ({ ...criarPreferenciasIniciais(), ...extra });

const respostas = (extra: Partial<RespostasResponsabilidade> = {}): RespostasResponsabilidade => ({
  moraDeAluguel: false,
  levariaNaMudanca: true,
  temCondicoesFinanceiras: true,
  casaSegura: true,
  apartamentoTelado: false,
  temPaciencia: true,
  criancasOuIdosos: false,
  motivoDevolucao: "",
  ...extra,
});

describe("calcularCompatibilidade: restrições obrigatórias", () => {
  it("bloqueia animal já adotado", () => {
    const r = calcularCompatibilidade(criarAnimal({ status: "adotado" }), {});
    expect(r.compativel).toBe(false);
    expect(r.score).toBe(0);
    expect(r.selo).toBeNull();
    expect(r.bloqueios).toHaveLength(1);
  });

  it("bloqueia quando o proprietário não permite animais", () => {
    const r = calcularCompatibilidade(criarAnimal(), {
      responsabilidade: respostas({ moraDeAluguel: true, proprietarioPermite: false }),
    });
    expect(r.compativel).toBe(false);
  });

  it("filtra por necessidade: porte errado bloqueia", () => {
    const perfil = { preferencias: prefs({ portes: ["G"], apenasPreferencia: false }) };
    const r = calcularCompatibilidade(criarAnimal({ porte: "P" }), perfil);
    expect(r.compativel).toBe(false);
    expect(r.bloqueios[0]).toMatch(/porte/i);
  });

  it("filtra por necessidade: animal que atende tudo passa", () => {
    const perfil = { preferencias: prefs({ portes: ["P"], semDoenca: true, apenasPreferencia: false }) };
    const r = calcularCompatibilidade(criarAnimal({ porte: "P" }), perfil);
    expect(r.compativel).toBe(true);
    expect(r.score).toBe(100);
  });

  it("não bloqueia por ficha pendente, só avisa", () => {
    const perfil = { preferencias: prefs({ semDoenca: true, apenasPreferencia: false }) };
    const r = calcularCompatibilidade(criarAnimal({ ficha: undefined }), perfil);
    expect(r.compativel).toBe(true);
    expect(r.alertas.some((a) => /ficha/i.test(a))).toBe(true);
  });
});
