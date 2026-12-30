import { describe, expect, it } from "vitest";
import { textoAcessivelCampanha, textoQuando, textoQuantidadeCampanhas } from "./textos";

describe("textos do mural de campanhas", () => {
  it("conta as campanhas no singular e no plural", () => {
    expect(textoQuantidadeCampanhas(0)).toBe("Nenhuma campanha por aqui");
    expect(textoQuantidadeCampanhas(1)).toBe("1 campanha para você conhecer");
    expect(textoQuantidadeCampanhas(3)).toBe("3 campanhas para você conhecer");
  });

  it("diz quando acontece, com ou sem horário", () => {
    expect(textoQuando({ data: "2027-03-13", horario: "09:30" })).toBe("sábado, 13 de março, às 09h30");
    expect(textoQuando({ data: "2027-03-13" })).toBe("sábado, 13 de março");
    expect(textoQuando({})).toBe("Campanha aberta, sem data para acabar");
  });

  it("monta a frase para leitores de tela", () => {
    expect(textoAcessivelCampanha({ titulo: "Feira na praça", ongNome: "Patinhas", data: "2027-03-13" })).toBe(
      "Feira na praça, da Patinhas. sábado, 13 de março.",
    );
  });
});
