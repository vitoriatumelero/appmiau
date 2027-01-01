import { describe, expect, it } from "vitest";
import { mensagemDeContato, textoQuandoVisto, textoQuantidadePerdidos, tituloDoAviso } from "./textos";

describe("textos do mural de perdidos", () => {
  it("conta os avisos no singular e no plural", () => {
    expect(textoQuantidadePerdidos(0)).toBe("Nenhum aviso por aqui");
    expect(textoQuantidadePerdidos(1)).toBe("1 aviso para você ajudar");
    expect(textoQuantidadePerdidos(4)).toBe("4 avisos para você ajudar");
  });

  it("monta o título com o nome ou com a espécie", () => {
    expect(tituloDoAviso({ situacao: "perdido", especie: "cachorro", nome: "Thor" })).toBe("Thor está perdido(a)");
    expect(tituloDoAviso({ situacao: "perdido", especie: "gato" })).toBe("Gato perdido");
    expect(tituloDoAviso({ situacao: "encontrado", especie: "cachorro" })).toBe("Cachorro encontrado");
  });

  it("escreve quando o animal foi visto", () => {
    expect(textoQuandoVisto({ situacao: "perdido", data: "2027-03-13" })).toBe("Visto pela última vez sábado, 13 de março");
    expect(textoQuandoVisto({ situacao: "encontrado", data: "2027-03-13" })).toBe("Encontrado sábado, 13 de março");
    expect(textoQuandoVisto({ situacao: "perdido" })).toBe("Data não informada");
  });

  it("cita o bairro na mensagem de contato", () => {
    expect(mensagemDeContato({ situacao: "perdido", especie: "gato", nome: "Mia", bairro: "Centro" })).toContain("da Mia");
    expect(mensagemDeContato({ situacao: "encontrado", especie: "cachorro", bairro: "Vila Nova" })).toContain("Vila Nova");
  });
});
