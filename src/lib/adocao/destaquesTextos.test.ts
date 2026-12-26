import { describe, expect, it } from "vitest";
import type { FiltroDestaque } from "./destaques";
import { DESCRICAO_DESTAQUE, ICONE_DESTAQUE, ROTULO_DESTAQUE, textoContagemDestaque, tituloVazioDestaque } from "./destaquesTextos";

const filtros: FiltroDestaque[] = ["todos", "especiais", "cronicas", "idosos"];

describe("textos dos filtros rápidos", () => {
  it("todo filtro tem rótulo e ícone", () => {
    for (const f of filtros) {
      expect(ROTULO_DESTAQUE[f]).not.toBe("");
      expect(ICONE_DESTAQUE[f]).not.toBe("");
    }
  });

  it("só o filtro todos fica sem descrição", () => {
    expect(DESCRICAO_DESTAQUE.todos).toBe("");
    expect(DESCRICAO_DESTAQUE.idosos).toContain("velhinhos");
    expect(DESCRICAO_DESTAQUE.cronicas).toContain("FIV");
  });

  it("monta o título do estado vazio", () => {
    expect(tituloVazioDestaque("todos")).toBe("Nenhum animal por enquanto");
    expect(tituloVazioDestaque("idosos")).toBe('Nenhum animal em "Idosos" agora');
  });

  it("trata singular e plural na contagem", () => {
    expect(textoContagemDestaque("idosos", 1)).toBe("Idosos: 1 animal");
    expect(textoContagemDestaque("cronicas", 3)).toBe("Doenças crônicas: 3 animais");
    expect(textoContagemDestaque("especiais", 0)).toBe("Animais especiais: 0 animais");
  });
});
