import { describe, expect, it } from "vitest";
import type { AnimalDoc } from "@/models";
import { criarPreferenciasIniciais } from "@/lib/preferencias/opcoes";
import { avaliarCriteriosDeComportamento, avaliarCriteriosDeSaude, avaliarPreferencias } from "./criterios";
import { criarAnimal, fichaSaudavel } from "./exemplos";

describe("avaliarCriteriosDeSaude", () => {
  it("não avalia nada quando nada foi marcado", () => {
    const prefs = { ...criarPreferenciasIniciais(), aceitaEspeciais: true };
    expect(avaliarCriteriosDeSaude(criarAnimal(), prefs)).toEqual([]);
  });

  it("marca como atendido quando a ficha confirma", () => {
    const prefs = { ...criarPreferenciasIniciais(), precisaCastradoVacinado: true, semDoenca: true, semAlergia: true };
    const lista = avaliarCriteriosDeSaude(criarAnimal(), prefs);
    expect(lista.map((c) => c.situacao)).toEqual(["atende", "atende", "atende"]);
  });

  it("marca como não atendido quando a ficha contradiz", () => {
    const ficha = { ...fichaSaudavel, castradoVacinado: false, possuiDoenca: true, possuiAlergia: true, animalEspecial: true };
    const prefs = {
      ...criarPreferenciasIniciais(),
      precisaCastradoVacinado: true,
      semDoenca: true,
      semAlergia: true,
      aceitaEspeciais: false,
    };
    const lista = avaliarCriteriosDeSaude(criarAnimal({ ficha }), prefs);
    expect(lista).toHaveLength(4);
    expect(lista.every((c) => c.situacao === "nao_atende")).toBe(true);
  });

  it("fica desconhecido quando o animal não tem ficha", () => {
    const prefs = { ...criarPreferenciasIniciais(), semDoenca: true };
    const [item] = avaliarCriteriosDeSaude(criarAnimal({ ficha: undefined }), prefs);
    expect(item.situacao).toBe("desconhecido");
    expect(item.texto).toMatch(/ficha/i);
  });
});

describe("avaliarCriteriosDeComportamento", () => {
  const base = { ...criarPreferenciasIniciais(), aceitaEspeciais: true };

  it("ignora o que não foi marcado", () => {
    expect(avaliarCriteriosDeComportamento(criarAnimal(), base)).toEqual([]);
  });

  it("avalia a energia em três níveis", () => {
    const prefs = { ...base, precisaAtivo: true };
    const situacao = (nivelEnergia: AnimalDoc["nivelEnergia"]) =>
      avaliarCriteriosDeComportamento(criarAnimal({ nivelEnergia }), prefs)[0].situacao;
    expect(situacao("ativo")).toBe("atende");
    expect(situacao("moderado")).toBe("parcial");
    expect(situacao("calmo")).toBe("nao_atende");
  });

  it("compara o porte com a lista de portes aceitos", () => {
    const prefs = { ...base, portes: ["M" as const, "G" as const] };
    expect(avaliarCriteriosDeComportamento(criarAnimal({ porte: "G" }), prefs)[0].situacao).toBe("atende");
    expect(avaliarCriteriosDeComportamento(criarAnimal({ porte: "P" }), prefs)[0].situacao).toBe("nao_atende");
  });

  it("rejeita só o pelo longo quando a pessoa não quer peludo", () => {
    const prefs = { ...base, semPeludo: true };
    expect(avaliarCriteriosDeComportamento(criarAnimal({ pelagem: "longa" }), prefs)[0].situacao).toBe("nao_atende");
    expect(avaliarCriteriosDeComportamento(criarAnimal({ pelagem: "media" }), prefs)[0].situacao).toBe("atende");
  });

  it("compara a fase de vida", () => {
    const filhote = { ...base, faseDeVida: "filhote" as const };
    const calmo = { ...base, faseDeVida: "adulto_idoso" as const };
    expect(avaliarCriteriosDeComportamento(criarAnimal({ faixaEtaria: "filhote" }), filhote)[0].situacao).toBe("atende");
    expect(avaliarCriteriosDeComportamento(criarAnimal({ faixaEtaria: "idoso" }), filhote)[0].situacao).toBe("nao_atende");
    expect(avaliarCriteriosDeComportamento(criarAnimal({ faixaEtaria: "idoso" }), calmo)[0].situacao).toBe("atende");
    expect(avaliarCriteriosDeComportamento(criarAnimal({ faixaEtaria: "filhote" }), calmo)[0].situacao).toBe("nao_atende");
  });
});

describe("avaliarPreferencias", () => {
  it("junta os critérios de saúde e de comportamento", () => {
    const prefs = { ...criarPreferenciasIniciais(), semDoenca: true, precisaAtivo: true };
    const ids = avaliarPreferencias(criarAnimal(), prefs).map((c) => c.id);
    expect(ids).toEqual(["semDoenca", "ativo"]);
  });
});
