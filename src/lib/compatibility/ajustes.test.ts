import { describe, expect, it } from "vitest";
import type { RespostasResponsabilidade } from "@/models";
import { calcularAjustes } from "./ajustes";
import { criarAnimal, fichaSaudavel } from "./exemplos";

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

describe("calcularAjustes", () => {
  it("não ajusta nada sem respostas", () => {
    expect(calcularAjustes(criarAnimal(), undefined)).toEqual({ pontos: 0, motivos: [], alertas: [] });
  });

  it("não ajusta nada quando está tudo certo", () => {
    expect(calcularAjustes(criarAnimal(), respostas()).pontos).toBe(0);
  });

  it("tira mais pontos de gato em casa sem tela", () => {
    const sem = respostas({ casaSegura: false, apartamentoTelado: false });
    const gato = calcularAjustes(criarAnimal({ especie: "gato" }), sem);
    const cao = calcularAjustes(criarAnimal({ especie: "cachorro" }), sem);
    expect(gato.pontos).toBe(-15);
    expect(cao.pontos).toBe(-10);
    expect(gato.alertas[0]).toMatch(/telad/);
    expect(cao.alertas[0]).toMatch(/portão/);
  });

  it("aceita apartamento telado como lar seguro", () => {
    const telado = respostas({ casaSegura: false, apartamentoTelado: true });
    expect(calcularAjustes(criarAnimal(), telado).pontos).toBe(0);
  });

  it("avisa quando falta paciência para um animal que exige cuidado", () => {
    const impaciente = respostas({ temPaciencia: false });
    expect(calcularAjustes(criarAnimal({ nivelEnergia: "ativo" }), impaciente).pontos).toBe(-10);
    expect(calcularAjustes(criarAnimal({ ficha: { ...fichaSaudavel, animalEspecial: true } }), impaciente).pontos).toBe(-10);
    expect(calcularAjustes(criarAnimal({ nivelEnergia: "calmo" }), impaciente).pontos).toBe(0);
  });

  it("dá um bônus ao animal calmo para casa com crianças ou idosos", () => {
    const familia = respostas({ criancasOuIdosos: true });
    const calmo = calcularAjustes(criarAnimal({ nivelEnergia: "calmo" }), familia);
    expect(calmo.pontos).toBe(5);
    expect(calmo.motivos).toHaveLength(1);
    expect(calcularAjustes(criarAnimal({ nivelEnergia: "ativo" }), familia).motivos).toEqual([]);
  });
});
