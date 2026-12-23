import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", async () => await import("./testes/dbMemoria"));

import { conjuntoDeOcultos } from "@/lib/adocao/ocultos";
import { ranquearAnimais } from "@/lib/compatibility";
import { perfilParaMatch } from "@/lib/adocao/perfilMatch";
import { criarPreferenciasIniciais } from "@/lib/preferencias/opcoes";
import type { AnimalDoc, RespostasResponsabilidade } from "@/models";
import { lerAdotante, ocultarAnimal, restaurarAnimais, salvarPerfilAdotante, salvarPreferenciasPet, salvarResponsabilidade } from "./adotantes";
import { listarAnimaisDisponiveis } from "./animais";
import { limparDbFalso, salvarDocumento } from "./testes/dbMemoria";

const perfil = { nome: "Maria Souza", whatsapp: "(11) 98765-4321", bio: "Moro numa casa com quintal e quero um companheiro." };
const responsabilidade: RespostasResponsabilidade = {
  moraDeAluguel: false,
  levariaNaMudanca: true,
  temCondicoesFinanceiras: true,
  casaSegura: true,
  apartamentoTelado: true,
  temPaciencia: true,
  criancasOuIdosos: false,
  motivoDevolucao: "Nenhum.",
};

function animal(id: string, nome: string, extra: Partial<AnimalDoc> = {}): AnimalDoc {
  return {
    id,
    ongUid: "o1",
    nome,
    especie: "gato",
    porte: "P",
    faixaEtaria: "adulto",
    nivelEnergia: "calmo",
    pelagem: "curta",
    descricao: "Dócil.",
    status: "disponivel",
    ...extra,
  };
}

describe("fluxo da tela de adoção", () => {
  beforeEach(limparDbFalso);

  it("lista só os animais disponíveis", async () => {
    await salvarDocumento("Animais", "a1", { ...animal("a1", "Luna") });
    await salvarDocumento("Animais", "a2", { ...animal("a2", "Bella", { status: "adotado" }) });
    const lista = await listarAnimaisDisponiveis();
    expect(lista.map((a) => a.nome)).toEqual(["Luna"]);
  });

  it("some do feed ao marcar não interessado e volta ao desfazer", async () => {
    await salvarPerfilAdotante("u1", perfil);
    await salvarPreferenciasPet("u1", criarPreferenciasIniciais());
    await salvarResponsabilidade("u1", responsabilidade);
    await salvarDocumento("Animais", "a1", { ...animal("a1", "Luna") });
    await salvarDocumento("Animais", "a2", { ...animal("a2", "Branquinha") });

    const feed = async () => {
      const adotante = (await lerAdotante("u1"))!;
      return ranquearAnimais(await listarAnimaisDisponiveis(), perfilParaMatch(adotante), conjuntoDeOcultos(adotante.naoInteressados));
    };

    expect((await feed()).map((i) => i.animal.nome)).toEqual(["Branquinha", "Luna"]);
    await ocultarAnimal("u1", "a1");
    expect((await feed()).map((i) => i.animal.nome)).toEqual(["Branquinha"]);
    await restaurarAnimais("u1", "a1");
    expect(await feed()).toHaveLength(2);
  });

  it("a lista de ocultos persiste mesmo editando o perfil", async () => {
    await salvarPerfilAdotante("u1", perfil);
    await ocultarAnimal("u1", "a1");
    await salvarPerfilAdotante("u1", { ...perfil, nome: "Maria S. Lima" });
    expect((await lerAdotante("u1"))?.naoInteressados).toEqual(["a1"]);
    await restaurarAnimais("u1");
    expect((await lerAdotante("u1"))?.naoInteressados).toEqual([]);
  });

  it("não deixa ocultar sem perfil", async () => {
    await expect(ocultarAnimal("u9", "a1")).rejects.toThrow();
  });
});
