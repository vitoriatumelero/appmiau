import { describe, expect, it } from "vitest";
import { LIMITE_SELO_ALTA, LIMITE_SELO_BOA } from "./pesos";
import { obterSelo } from "./selo";

describe("obterSelo", () => {
  it("dá o selo alto a partir do limite", () => {
    expect(obterSelo(LIMITE_SELO_ALTA).nivel).toBe("alta");
    expect(obterSelo(100).rotulo).toBe("Combina muito com você");
  });

  it("dá o selo bom entre os limites", () => {
    expect(obterSelo(LIMITE_SELO_ALTA - 1).nivel).toBe("boa");
    expect(obterSelo(LIMITE_SELO_BOA).nivel).toBe("boa");
  });

  it("dá o selo possível abaixo do limite bom", () => {
    expect(obterSelo(LIMITE_SELO_BOA - 1).nivel).toBe("possivel");
    expect(obterSelo(0).rotulo).toBe("Pode combinar");
  });
});
