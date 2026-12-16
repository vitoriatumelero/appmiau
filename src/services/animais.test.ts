import { describe, expect, it, vi } from "vitest";

const listarPorCampo = vi.fn();
const lerDocumento = vi.fn();
const salvarDocumento = vi.fn().mockResolvedValue(undefined);
vi.mock("./db", () => ({
  COLLECTIONS: { animais: "Animais" },
  lerDocumento: (...args: unknown[]) => lerDocumento(...args),
  listarPorCampo: (...args: unknown[]) => listarPorCampo(...args),
  novoIdDocumento: vi.fn().mockResolvedValue("novo-id"),
  salvarDocumento: (...args: unknown[]) => salvarDocumento(...args),
}));

import { alterarStatusAnimal, atualizarAnimal, criarAnimal, gerarIdAnimal, lerAnimal, salvarFichaPet, listarAnimaisDaOng, ordenarAnimais } from "./animais";
import type { AnimalDoc } from "@/models";

const animal = (id: string, status: AnimalDoc["status"], criadoEm: number): AnimalDoc => ({
  id,
  ongUid: "o1",
  nome: id,
  especie: "gato",
  porte: "P",
  faixaEtaria: "adulto",
  nivelEnergia: "moderado",
  pelagem: "curta",
  descricao: "",
  status,
  criadoEm,
});

describe("animais da ONG", () => {
  it("coloca os disponíveis antes dos adotados e os mais novos primeiro", () => {
    const ordem = ordenarAnimais([
      animal("a", "adotado", 5),
      animal("b", "disponivel", 1),
      animal("c", "disponivel", 3),
    ]);
    expect(ordem.map((x) => x.id)).toEqual(["c", "b", "a"]);
  });

  it("consulta pela ONG dona dos animais", async () => {
    listarPorCampo.mockResolvedValue([animal("x", "disponivel", 1)]);
    const lista = await listarAnimaisDaOng("o1");
    expect(listarPorCampo).toHaveBeenCalledWith("Animais", "ongUid", "o1");
    expect(lista).toHaveLength(1);
  });
});

describe("criarAnimal", () => {
  const dados = {
    nome: "  Bella   Luna ",
    especie: "cachorro" as const,
    porte: "M" as const,
    faixaEtaria: "filhote" as const,
    nivelEnergia: "ativo" as const,
    pelagem: "longa" as const,
    descricao: "  Brincalhona e carinhosa.  ",
  };

  it("salva o animal limpo e disponível", async () => {
    const criado = await criarAnimal("o1", "a1", dados);
    expect(salvarDocumento).toHaveBeenCalledWith("Animais", "a1", criado);
    expect(criado).toMatchObject({ id: "a1", ongUid: "o1", nome: "Bella Luna", status: "disponivel", descricao: "Brincalhona e carinhosa." });
    expect(criado.fotoUrl).toBeUndefined();
  });

  it("guarda a foto quando ela existe", async () => {
    const criado = await criarAnimal("o1", "a1", dados, "https://img/a1.jpg");
    expect(criado.fotoUrl).toBe("https://img/a1.jpg");
  });

  it("gera o identificador na coleção de animais", async () => {
    await expect(gerarIdAnimal()).resolves.toBe("novo-id");
  });
});

describe("ficha técnica", () => {
  it("lê o animal na coleção de animais", async () => {
    lerDocumento.mockResolvedValue(animal("a1", "disponivel", 1));
    await expect(lerAnimal("a1")).resolves.toMatchObject({ id: "a1" });
    expect(lerDocumento).toHaveBeenCalledWith("Animais", "a1");
  });

  it("salva a ficha dentro do animal, com as observações limpas", async () => {
    const ficha = await salvarFichaPet("a1", {
      castradoVacinado: true,
      naoCastrado: false,
      possuiDoenca: true,
      saudavel: false,
      srd: true,
      possuiAlergia: false,
      tomaRemedio: true,
      animalEspecial: false,
      observacoes: "  FIV positivo, toma suplemento.  ",
    });
    expect(ficha.observacoes).toBe("FIV positivo, toma suplemento.");
    expect(ficha.atualizadoEm).toBeTypeOf("number");
    expect(salvarDocumento).toHaveBeenLastCalledWith("Animais", "a1", { ficha });
  });
});

describe("atualizarAnimal", () => {
  const dados = {
    nome: "  Luna  ",
    especie: "gato" as const,
    porte: "P" as const,
    faixaEtaria: "idoso" as const,
    nivelEnergia: "calmo" as const,
    pelagem: "media" as const,
    descricao: "  Tranquila e muito carinhosa.  ",
  };

  it("salva só os campos editados, sem mexer em status e ficha", async () => {
    const alterado = await atualizarAnimal("a1", dados);
    expect(alterado).toMatchObject({ nome: "Luna", descricao: "Tranquila e muito carinhosa.", faixaEtaria: "idoso" });
    expect(alterado).not.toHaveProperty("status");
    expect(alterado).not.toHaveProperty("ficha");
    expect(alterado).not.toHaveProperty("fotoUrl");
    expect(salvarDocumento).toHaveBeenLastCalledWith("Animais", "a1", alterado);
  });

  it("troca a foto quando há uma nova", async () => {
    const alterado = await atualizarAnimal("a1", dados, "https://img/nova.jpg");
    expect(alterado.fotoUrl).toBe("https://img/nova.jpg");
  });
});

describe("alterarStatusAnimal", () => {
  it("grava apenas o novo status", async () => {
    await expect(alterarStatusAnimal("a1", "adotado")).resolves.toBe("adotado");
    expect(salvarDocumento).toHaveBeenLastCalledWith("Animais", "a1", { status: "adotado" });
  });
});
