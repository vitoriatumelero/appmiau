import { describe, expect, it } from "vitest";
import { formatarData, hojeIso, jaAconteceu, lerData, partesDoSelo } from "./datas";

describe("datas das campanhas", () => {
  it("lê datas válidas e recusa as que não existem", () => {
    expect(lerData("2027-03-14")).toEqual({ ano: 2027, mes: 3, dia: 14 });
    expect(lerData("2027-02-30")).toBeNull();
    expect(lerData("14/03/2027")).toBeNull();
    expect(lerData(undefined)).toBeNull();
  });

  it("escreve a data por extenso em português", () => {
    expect(formatarData("2027-03-13")).toBe("sábado, 13 de março");
    expect(formatarData("2027-12-25")).toBe("sábado, 25 de dezembro");
    expect(formatarData("lixo")).toBe("");
  });

  it("monta o selo com dia e mês abreviado", () => {
    expect(partesDoSelo("2027-09-05")).toEqual({ dia: "05", mes: "set" });
    expect(partesDoSelo("")).toBeNull();
  });

  it("usa o relógio local para saber o dia de hoje", () => {
    expect(hojeIso(new Date(2027, 0, 9, 23, 59))).toBe("2027-01-09");
  });

  it("considera passado só o que veio antes de hoje", () => {
    expect(jaAconteceu("2027-03-13", "2027-03-14")).toBe(true);
    expect(jaAconteceu("2027-03-14", "2027-03-14")).toBe(false);
    expect(jaAconteceu("2027-03-15", "2027-03-14")).toBe(false);
    expect(jaAconteceu(undefined, "2027-03-14")).toBe(false);
  });
});
