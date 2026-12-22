import { describe, expect, it } from "vitest";
import { LIMITE_SELO_ALTA, LIMITE_SELO_BOA, PESOS_CRITERIOS, SCORE_BASE_SEM_CRITERIOS } from "./pesos";

describe("pesos da compatibilidade", () => {
  it("todos os pesos são positivos", () => {
    for (const peso of Object.values(PESOS_CRITERIOS)) expect(peso).toBeGreaterThan(0);
  });

  it("os limites dos selos estão em ordem", () => {
    expect(LIMITE_SELO_ALTA).toBeGreaterThan(LIMITE_SELO_BOA);
    expect(LIMITE_SELO_BOA).toBeGreaterThan(0);
  });

  it("a nota base fica entre os limites extremos", () => {
    expect(SCORE_BASE_SEM_CRITERIOS).toBeGreaterThan(LIMITE_SELO_BOA);
    expect(SCORE_BASE_SEM_CRITERIOS).toBeLessThan(LIMITE_SELO_ALTA);
  });
});
