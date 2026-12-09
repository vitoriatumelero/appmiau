import { describe, expect, it } from "vitest";
import { colors } from "./colors";

describe("paleta MiAu", () => {
  it("mantém as cores oficiais", () => {
    expect(colors.primary).toBe("#df87bb");
    expect(colors.secondary).toBe("#e0e0e0");
    expect(colors.background).toBe("#eecde2");
    expect(colors.text).toBe("#424242");
  });
});
