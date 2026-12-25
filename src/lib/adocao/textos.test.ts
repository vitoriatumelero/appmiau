import { describe, expect, it } from "vitest";
import { textoAfinidade, textoBloqueios, textoOcultado, textoQuantidadeFeed, textoRestaurar } from "./textos";

describe("textos do feed de adoção", () => {
  it("arredonda e limita a afinidade", () => {
    expect(textoAfinidade(86.6)).toBe("87% de afinidade");
    expect(textoAfinidade(130)).toBe("100% de afinidade");
    expect(textoAfinidade(-3)).toBe("0% de afinidade");
  });

  it("trata singular e plural", () => {
    expect(textoQuantidadeFeed(0)).toBe("Nenhum animal por enquanto");
    expect(textoQuantidadeFeed(1)).toBe("1 animal combina com você");
    expect(textoQuantidadeFeed(4)).toBe("4 animais combinam com você");
    expect(textoRestaurar(1)).toBe("Rever 1 animal oculto");
    expect(textoRestaurar(2)).toBe("Rever 2 animais ocultos");
  });

  it("avisa quem saiu da lista", () => {
    expect(textoOcultado("Luna")).toBe("Luna saiu da sua lista.");
  });

  it("separa os motivos do bloqueio com ponto e vírgula e fecha a frase", () => {
    expect(textoBloqueios("Luna", ["Tem uma doença que exige cuidados", "Está em outra fase da vida."])).toBe(
      "Luna não atende a algo que você marcou como necessário: Tem uma doença que exige cuidados; Está em outra fase da vida. Você ainda pode conversar com a ONG.",
    );
  });

  it("funciona sem motivos detalhados", () => {
    expect(textoBloqueios("Bella", [])).toBe("Bella não atende a algo que você marcou como necessário. Você ainda pode conversar com a ONG.");
  });
});
