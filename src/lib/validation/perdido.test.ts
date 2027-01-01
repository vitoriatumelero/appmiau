import { describe, expect, it } from "vitest";
import { validarPerdido, type PerdidoInput } from "./perdido";

const HOJE = "2027-03-14";
const valido: PerdidoInput = {
  situacao: "perdido",
  especie: "cachorro",
  nome: "Thor",
  descricao: "Caramelo de porte médio, coleira azul.",
  bairro: "Centro",
  data: "2027-03-13",
  contato: "(11) 98765-4321",
};

describe("validação do aviso de perdido", () => {
  it("aceita um aviso completo", () => {
    expect(validarPerdido(valido, HOJE)).toEqual({});
  });

  it("nome e data são opcionais", () => {
    expect(validarPerdido({ ...valido, nome: "", data: "" }, HOJE)).toEqual({});
  });

  it("pede situação, espécie, descrição, bairro e contato", () => {
    const erros = validarPerdido({ situacao: "", especie: "", nome: "", descricao: "", bairro: "", data: "", contato: "" }, HOJE);
    expect(Object.keys(erros).sort()).toEqual(["bairro", "contato", "descricao", "especie", "situacao"]);
  });

  it("recusa descrição curta, bairro curto e WhatsApp incompleto", () => {
    const erros = validarPerdido({ ...valido, descricao: "preto", bairro: "ab", contato: "1234" }, HOJE);
    expect(erros.descricao).toMatch(/15 letras/);
    expect(erros.bairro).toMatch(/mais detalhes/);
    expect(erros.contato).toMatch(/DDD/);
  });

  it("não aceita data no futuro nem data que não existe", () => {
    expect(validarPerdido({ ...valido, data: "2027-03-15" }, HOJE).data).toMatch(/hoje/);
    expect(validarPerdido({ ...valido, data: "2027-02-30" }, HOJE).data).toMatch(/não existe/);
    expect(validarPerdido({ ...valido, data: HOJE }, HOJE).data).toBeUndefined();
  });
});
