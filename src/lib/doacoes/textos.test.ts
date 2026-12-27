import { describe, expect, it } from "vitest";
import { linkMapa, textoQuantidadeOngs } from "./textos";
import { ITENS_DOACAO } from "./itens";

describe("textoQuantidadeOngs", () => {
  it("fala no singular e no plural", () => {
    expect(textoQuantidadeOngs(0)).toBe("Nenhuma ONG encontrada");
    expect(textoQuantidadeOngs(1)).toBe("1 ONG para você ajudar");
    expect(textoQuantidadeOngs(4)).toBe("4 ONGs para você ajudar");
  });
});

describe("linkMapa", () => {
  it("codifica o endereço na busca do mapa", () => {
    expect(linkMapa(" Rua das Flores, 10 - Centro ")).toBe(
      "https://www.google.com/maps/search/?api=1&query=Rua%20das%20Flores%2C%2010%20-%20Centro",
    );
  });
});

describe("ITENS_DOACAO", () => {
  it("lista ração, remédios e cobertores", () => {
    expect(ITENS_DOACAO.map((i) => i.titulo)).toEqual(["Ração", "Remédios", "Cobertores"]);
  });
});
