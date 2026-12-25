import { describe, expect, it } from "vitest";
import { bella, branquinha, catalogo, luna } from "./catalogoExemplo";
import { perfilApartamento } from "./perfisExemplo";
import { calcularCompatibilidade } from "./matching";
import { ranquearAnimais } from "./ranking";

describe("morador de apartamento sem tela e sem paciência", () => {
  it("desconta pontos de gatos por causa da falta de tela", () => {
    const match = calcularCompatibilidade(branquinha, perfilApartamento);
    expect(match.score).toBe(85);
    expect(match.alertas.some((a) => a.includes("telar"))).toBe(true);
  });

  it("pede paciência para animais ativos, mas só desconta uma vez por tipo de ajuste", () => {
    const match = calcularCompatibilidade(bella, perfilApartamento);
    expect(match.score).toBe(80);
    expect(match.alertas.some((a) => a.includes("paciência"))).toBe(true);
  });

  it("nunca deixa a nota abaixo de zero", () => {
    expect(calcularCompatibilidade(luna, perfilApartamento).score).toBe(0);
  });

  it("mantém o ranking em ordem decrescente de nota", () => {
    const notas = ranquearAnimais(catalogo, perfilApartamento).map((i) => i.match.score);
    expect(notas).toEqual([...notas].sort((a, b) => b - a));
  });
});
