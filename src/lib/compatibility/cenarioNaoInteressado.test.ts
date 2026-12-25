import { describe, expect, it } from "vitest";
import { adicionarOculto, conjuntoDeOcultos, removerOculto } from "@/lib/adocao/ocultos";
import { catalogo, bella, branquinha } from "./catalogoExemplo";
import { perfilFamilia } from "./perfisExemplo";
import { ranquearAnimais } from "./ranking";

describe("feed depois de tocar em Não Interessado", () => {
  it("tira o animal do topo e promove o próximo da fila", () => {
    const ocultos = conjuntoDeOcultos(adicionarOculto([], branquinha.id));
    const lista = ranquearAnimais(catalogo, perfilFamilia, ocultos);
    expect(lista.map((i) => i.animal.id)).not.toContain(branquinha.id);
    expect(lista[0].animal.nome).toBe("Thor");
  });

  it("traz o animal de volta ao desfazer, na posição que ele merece", () => {
    const ocultados = adicionarOculto(adicionarOculto([], bella.id), branquinha.id);
    const desfeito = removerOculto(ocultados, branquinha.id);
    const lista = ranquearAnimais(catalogo, perfilFamilia, conjuntoDeOcultos(desfeito));
    expect(lista[0].animal.id).toBe(branquinha.id);
    expect(lista.map((i) => i.animal.id)).not.toContain(bella.id);
  });

  it("esvazia o feed quando todos foram dispensados", () => {
    const todos = catalogo.reduce<string[]>((lista, a) => adicionarOculto(lista, a.id), []);
    expect(ranquearAnimais(catalogo, perfilFamilia, conjuntoDeOcultos(todos))).toEqual([]);
  });
});
