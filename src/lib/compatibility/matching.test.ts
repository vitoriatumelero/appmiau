import { describe, expect, it } from "vitest";
import type { PreferenciasPet, RespostasResponsabilidade } from "@/models";
import { criarPreferenciasIniciais } from "@/lib/preferencias/opcoes";
import { criarAnimal, fichaSaudavel } from "./exemplos";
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

describe("calcularCompatibilidade: pontuação por afinidade", () => {
  it("só preferência: o que não atende reduz a nota, mas não bloqueia", () => {
    const perfil = { preferencias: prefs({ portes: ["G"], semDoenca: true, apenasPreferencia: true }) };
    const r = calcularCompatibilidade(criarAnimal({ porte: "P" }), perfil);
    expect(r.compativel).toBe(true);
    expect(r.score).toBe(50);
    expect(r.alertas.length).toBe(1);
    expect(r.motivos.length).toBe(1);
  });

  it("sem respostas, usa a nota base com selo bom", () => {
    const r = calcularCompatibilidade(criarAnimal(), {});
    expect(r.score).toBe(70);
    expect(r.selo?.nivel).toBe("boa");
  });

  it("combinação perfeita ganha o selo alto e motivos", () => {
    const perfil = {
      preferencias: prefs({ precisaCastradoVacinado: true, semPeludo: true, faseDeVida: "adulto_idoso" }),
      responsabilidade: respostas(),
    };
    const r = calcularCompatibilidade(criarAnimal(), perfil);
    expect(r.score).toBe(100);
    expect(r.selo?.nivel).toBe("alta");
    expect(r.motivos).toHaveLength(3);
    expect(r.alertas).toEqual([]);
  });

  it("os ajustes de responsabilidade mexem na nota sem bloquear", () => {
    const perfil = { responsabilidade: respostas({ casaSegura: false, apartamentoTelado: false }) };
    const r = calcularCompatibilidade(criarAnimal({ especie: "gato" }), perfil);
    expect(r.compativel).toBe(true);
    expect(r.score).toBe(55);
    expect(r.selo?.nivel).toBe("possivel");
    expect(r.alertas).toHaveLength(1);
  });

  it("a nota nunca passa de 100", () => {
    const perfil = { responsabilidade: respostas({ criancasOuIdosos: true }), preferencias: prefs({ semDoenca: true }) };
    const r = calcularCompatibilidade(criarAnimal({ nivelEnergia: "calmo" }), perfil);
    expect(r.score).toBe(100);
  });

  it("o resultado leva o id do animal", () => {
    expect(calcularCompatibilidade(criarAnimal({ id: "xyz", ficha: fichaSaudavel }), {}).animalId).toBe("xyz");
  });
});
