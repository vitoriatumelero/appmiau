import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", async () => await import("./testes/dbMemoria"));

import { limparDbFalso } from "./testes/dbMemoria";
import { alterarStatusAnimal, atualizarAnimal, criarAnimal, gerarIdAnimal, lerAnimal, listarAnimaisDaOng, salvarFichaPet } from "./animais";
import { animalParaInput, houveMudanca } from "@/lib/pets/edicao";
import { resumirAnimais } from "@/lib/pets/resumoPainel";
import { FICHA_VAZIA } from "@/lib/validation/fichaPet";
import type { AnimalInput } from "@/lib/validation/animal";

const base: AnimalInput = {
  nome: "Branquinha",
  especie: "gato",
  porte: "P",
  faixaEtaria: "adulto",
  nivelEnergia: "calmo",
  pelagem: "curta",
  descricao: "Gatinha dócil, branquinha e muito carinhosa com todo mundo.",
};

async function novoAnimal(nome = "Branquinha") {
  const id = await gerarIdAnimal();
  return criarAnimal("ong1", id, { ...base, nome }, "https://exemplo.test/foto.jpg");
}

describe("edição e situação dos animais", () => {
  beforeEach(limparDbFalso);

  it("atualiza os dados principais e mantém a foto, a ficha e a situação", async () => {
    const animal = await novoAnimal();
    await salvarFichaPet(animal.id, { ...FICHA_VAZIA, castradoVacinado: true, saudavel: true });
    await alterarStatusAnimal(animal.id, "adotado");

    await atualizarAnimal(animal.id, { ...base, nome: "  Branquinha  Nívea ", porte: "M" });

    const salvo = await lerAnimal(animal.id);
    expect(salvo?.nome).toBe("Branquinha Nívea");
    expect(salvo?.porte).toBe("M");
    expect(salvo?.fotoUrl).toBe("https://exemplo.test/foto.jpg");
    expect(salvo?.ficha?.saudavel).toBe(true);
    expect(salvo?.status).toBe("adotado");
  });

  it("troca a foto quando uma nova é enviada", async () => {
    const animal = await novoAnimal();
    await atualizarAnimal(animal.id, base, "https://exemplo.test/nova.jpg");
    expect((await lerAnimal(animal.id))?.fotoUrl).toBe("https://exemplo.test/nova.jpg");
  });

  it("editar um animal não altera os outros", async () => {
    const a = await novoAnimal("Branquinha");
    const b = await novoAnimal("Bella");
    await atualizarAnimal(a.id, { ...base, nome: "Neve" });
    expect((await lerAnimal(b.id))?.nome).toBe("Bella");
  });

  it("o formulário de edição começa sem mudanças e detecta a primeira alteração", async () => {
    const animal = (await lerAnimal((await novoAnimal()).id))!;
    const inicial = animalParaInput(animal);
    expect(houveMudanca(animal, inicial)).toBe(false);
    expect(houveMudanca(animal, { ...inicial, nome: "Neve" })).toBe(true);
    expect(houveMudanca(animal, inicial, true)).toBe(true);
  });

  it("marcar como adotado tira o animal dos disponíveis, e voltar para a vitrine recoloca", async () => {
    const a = await novoAnimal("Branquinha");
    await novoAnimal("Bella");

    await alterarStatusAnimal(a.id, "adotado");
    let lista = await listarAnimaisDaOng("ong1");
    expect(resumirAnimais(lista)).toEqual({ total: 2, disponiveis: 1, adotados: 1 });
    // Adotados vão para o fim da lista.
    expect(lista[lista.length - 1].id).toBe(a.id);

    await alterarStatusAnimal(a.id, "disponivel");
    lista = await listarAnimaisDaOng("ong1");
    expect(resumirAnimais(lista)).toEqual({ total: 2, disponiveis: 2, adotados: 0 });
  });
});
