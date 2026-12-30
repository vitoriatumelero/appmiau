import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", async () => await import("./testes/dbMemoria"));

import { limparDbFalso } from "./testes/dbMemoria";
import { gerarIdCampanha, listarCampanhas, listarCampanhasDaOng, publicarCampanha, removerCampanha } from "./campanhas";
import type { CampanhaInput } from "@/lib/validation/campanha";

const ong = { uid: "o1", nome: "Patinhas" };
const feira: CampanhaInput = {
  tipo: "feira_adocao",
  titulo: "  Feira   de adoção ",
  descricao: " Venha conhecer os bichinhos. ",
  data: "2027-03-20",
  horario: "10:00",
  local: " Praça central ",
};

describe("serviço de campanhas", () => {
  beforeEach(limparDbFalso);

  it("publica a campanha limpando os textos e guardando o nome da ONG", async () => {
    const id = await gerarIdCampanha();
    const salva = await publicarCampanha(ong, id, feira);
    expect(salva).toMatchObject({ id, ongUid: "o1", ongNome: "Patinhas", titulo: "Feira de adoção", local: "Praça central", horario: "10:00" });
    expect(await listarCampanhas()).toHaveLength(1);
  });

  it("não grava campos vazios (o Firestore recusa valores indefinidos)", async () => {
    const id = await gerarIdCampanha();
    const salva = await publicarCampanha(ong, id, { ...feira, tipo: "campanha_emergencial", data: "", horario: "10:00" });
    expect("data" in salva).toBe(false);
    expect("horario" in salva).toBe(false);
    expect("fotoUrl" in salva).toBe(false);
  });

  it("guarda a foto quando ela foi enviada", async () => {
    const id = await gerarIdCampanha();
    const salva = await publicarCampanha(ong, id, feira, "https://exemplo.test/foto.jpg");
    expect(salva.fotoUrl).toBe("https://exemplo.test/foto.jpg");
  });

  it("lista as campanhas de cada ONG e permite remover", async () => {
    const a = await gerarIdCampanha();
    const b = await gerarIdCampanha();
    await publicarCampanha(ong, a, feira);
    await publicarCampanha({ uid: "o2", nome: "Amigos do Gato" }, b, feira);
    expect((await listarCampanhasDaOng("o2")).map((c) => c.id)).toEqual([b]);
    await removerCampanha(a);
    expect((await listarCampanhas()).map((c) => c.id)).toEqual([b]);
  });
});
