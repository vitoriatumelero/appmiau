import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", async () => await import("./testes/dbMemoria"));

import { limparDbFalso } from "./testes/dbMemoria";
import { gerarIdCampanha, listarCampanhas, publicarCampanha, removerCampanha } from "./campanhas";
import { contarPorTipo, filtrarCampanhas, organizarMural } from "@/lib/campanhas/mural";
import { validarCampanha, type CampanhaInput } from "@/lib/validation/campanha";

const HOJE = "2027-03-14";
const ong = { uid: "o1", nome: "Patinhas" };
const base: CampanhaInput = {
  tipo: "feira_adocao",
  titulo: "Feira de adoção na praça",
  descricao: "Mais de vinte cães e gatos esperando por uma família.",
  data: "2027-03-20",
  horario: "",
  local: "Praça Central, centro",
};

async function publicar(dados: Partial<CampanhaInput>) {
  const completo = { ...base, ...dados };
  expect(validarCampanha(completo, HOJE)).toEqual({});
  return publicarCampanha(ong, await gerarIdCampanha(), completo);
}

describe("fluxo do mural de campanhas", () => {
  beforeEach(limparDbFalso);

  it("mostra a emergência no topo, depois os eventos por data", async () => {
    await publicar({ data: "2027-04-10" });
    await publicar({ tipo: "campanha_emergencial", titulo: "Ração acabando no abrigo", data: "" });
    await publicar({ tipo: "mutirao_castracao", titulo: "Mutirão de castração", data: "2027-03-21" });

    const { abertas } = organizarMural(await listarCampanhas(), HOJE);
    expect(abertas.map((c) => c.tipo)).toEqual(["campanha_emergencial", "mutirao_castracao", "feira_adocao"]);
  });

  it("filtra por tipo e conta cada grupo", async () => {
    await publicar({});
    await publicar({ tipo: "mutirao_castracao", titulo: "Mutirão de castração" });
    const todas = await listarCampanhas();
    expect(filtrarCampanhas(todas, "mutirao_castracao")).toHaveLength(1);
    expect(contarPorTipo(todas).todas).toBe(2);
  });

  it("move para 'já aconteceram' o evento de ontem e tira do mural o que foi removido", async () => {
    const salva = await publicarCampanha(ong, await gerarIdCampanha(), { ...base, data: "2027-03-13" });
    await publicar({});
    expect(organizarMural(await listarCampanhas(), HOJE).encerradas.map((c) => c.id)).toEqual([salva.id]);
    await removerCampanha(salva.id);
    expect(organizarMural(await listarCampanhas(), HOJE).encerradas).toEqual([]);
  });

  it("começa com o mural vazio", async () => {
    expect(organizarMural(await listarCampanhas(), HOJE)).toEqual({ abertas: [], encerradas: [] });
  });
});
