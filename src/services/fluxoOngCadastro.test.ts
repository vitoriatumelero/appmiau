import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", async () => await import("./testes/dbMemoria"));

import { limparDbFalso } from "./testes/dbMemoria";
import { criarAnimal, gerarIdAnimal, lerAnimal, listarAnimaisDaOng, salvarFichaPet } from "./animais";
import { resumirAnimais } from "@/lib/pets/resumoPainel";
import { FICHA_VAZIA } from "@/lib/validation/fichaPet";
import type { AnimalInput } from "@/lib/validation/animal";

const dados = (nome: string, extra: Partial<AnimalInput> = {}): AnimalInput => ({
  nome,
  especie: "gato",
  porte: "P",
  faixaEtaria: "adulto",
  nivelEnergia: "calmo",
  pelagem: "curta",
  descricao: "Gatinha dócil, branquinha e muito carinhosa com todo mundo.",
  ...extra,
});

async function cadastrar(ongUid: string, nome: string, extra: Partial<AnimalInput> = {}) {
  const id = await gerarIdAnimal();
  return criarAnimal(ongUid, id, dados(nome, extra));
}

describe("cadastro de vários animais da ONG", () => {
  beforeEach(limparDbFalso);

  it("gera um identificador diferente para cada animal", async () => {
    const ids = await Promise.all([gerarIdAnimal(), gerarIdAnimal(), gerarIdAnimal()]);
    expect(new Set(ids).size).toBe(3);
  });

  it("guarda todos os animais cadastrados e já disponíveis para adoção", async () => {
    await cadastrar("ong1", "Branquinha");
    await cadastrar("ong1", "  Bella   Maria ", { especie: "cachorro", porte: "M" });
    await cadastrar("ong1", "Luna", { faixaEtaria: "filhote" });

    const lista = await listarAnimaisDaOng("ong1");
    expect(lista).toHaveLength(3);
    expect(lista.every((a) => a.status === "disponivel")).toBe(true);
    expect(lista.map((a) => a.nome)).toContain("Bella Maria");
    expect(resumirAnimais(lista)).toEqual({ total: 3, disponiveis: 3, adotados: 0 });
  });

  it("não mistura os animais de ONGs diferentes", async () => {
    await cadastrar("ong1", "Branquinha");
    await cadastrar("ong2", "Thor", { especie: "cachorro" });
    expect((await listarAnimaisDaOng("ong1")).map((a) => a.nome)).toEqual(["Branquinha"]);
    expect((await listarAnimaisDaOng("ong2")).map((a) => a.nome)).toEqual(["Thor"]);
    expect(await listarAnimaisDaOng("ong3")).toEqual([]);
  });

  it("guarda a foto só quando ela existe", async () => {
    const id = await gerarIdAnimal();
    await criarAnimal("ong1", id, dados("Luna"), "https://exemplo.test/luna.jpg");
    expect((await lerAnimal(id))?.fotoUrl).toBe("https://exemplo.test/luna.jpg");
    const outro = await cadastrar("ong1", "Bella");
    expect((await lerAnimal(outro.id))?.fotoUrl).toBeUndefined();
  });

  it("a ficha técnica fica no animal certo sem apagar os dados principais", async () => {
    const a = await cadastrar("ong1", "Branquinha");
    const b = await cadastrar("ong1", "Bella");
    await salvarFichaPet(a.id, { ...FICHA_VAZIA, castradoVacinado: true, saudavel: true, observacoes: "  Sem cuidados.  " });

    const comFicha = await lerAnimal(a.id);
    expect(comFicha?.nome).toBe("Branquinha");
    expect(comFicha?.ficha?.castradoVacinado).toBe(true);
    expect(comFicha?.ficha?.observacoes).toBe("Sem cuidados.");
    expect((await lerAnimal(b.id))?.ficha).toBeUndefined();
  });

  it("devolve null para um animal que não existe", async () => {
    expect(await lerAnimal("nao-existe")).toBeNull();
  });
});
