import { describe, expect, it } from "vitest";
import { validarCampanha, type CampanhaInput } from "./campanha";

const HOJE = "2027-03-14";
const valido: CampanhaInput = {
  tipo: "feira_adocao",
  titulo: "Feira de adoção na praça",
  descricao: "Mais de vinte cães e gatos esperando por uma família.",
  data: "2027-03-20",
  horario: "10:00",
  local: "Praça central, centro",
};

describe("validarCampanha", () => {
  it("aceita uma campanha completa", () => {
    expect(validarCampanha(valido, HOJE)).toEqual({});
  });

  it("pede os campos obrigatórios com mensagens claras", () => {
    const erros = validarCampanha({ tipo: "", titulo: "", descricao: "", data: "", horario: "", local: "" }, HOJE);
    expect(Object.keys(erros).sort()).toEqual(["data", "descricao", "local", "tipo", "titulo"]);
  });

  it("exige data para feiras e mutirões, mas não para emergências", () => {
    expect(validarCampanha({ ...valido, data: "" }, HOJE).data).toMatch(/dia do evento/);
    expect(validarCampanha({ ...valido, tipo: "mutirao_castracao", data: "" }, HOJE).data).toBeDefined();
    expect(validarCampanha({ ...valido, tipo: "campanha_emergencial", data: "", horario: "" }, HOJE)).toEqual({});
  });

  it("não aceita data passada nem inexistente", () => {
    expect(validarCampanha({ ...valido, data: "2027-03-13" }, HOJE).data).toMatch(/de hoje em diante/);
    expect(validarCampanha({ ...valido, data: "2027-02-31" }, HOJE).data).toMatch(/não existe/);
    expect(validarCampanha({ ...valido, data: HOJE }, HOJE).data).toBeUndefined();
  });

  it("confere o formato do horário quando ele é informado", () => {
    expect(validarCampanha({ ...valido, horario: "25:00" }, HOJE).horario).toBeDefined();
    expect(validarCampanha({ ...valido, horario: "9h" }, HOJE).horario).toBeDefined();
    expect(validarCampanha({ ...valido, horario: "" }, HOJE).horario).toBeUndefined();
  });

  it("limita o tamanho do título e da descrição", () => {
    expect(validarCampanha({ ...valido, titulo: "a".repeat(81) }, HOJE).titulo).toMatch(/80/);
    expect(validarCampanha({ ...valido, titulo: "Oi" }, HOJE).titulo).toBeDefined();
    expect(validarCampanha({ ...valido, descricao: "a".repeat(501) }, HOJE).descricao).toMatch(/500/);
  });
});
