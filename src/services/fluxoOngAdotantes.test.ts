import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", async () => await import("./testes/dbMemoria"));

import { COLLECTIONS, limparDbFalso, salvarDocumento } from "./testes/dbMemoria";
import { listarInteressados } from "./adotantes";
import { resumirResponsabilidade, contarAtencoes } from "@/lib/adotantes/responsabilidade";
import { linkWhatsapp, mensagemParaAdotante } from "@/lib/adotantes/whatsapp";
import type { AdotanteDoc, InteresseDoc, RespostasResponsabilidade } from "@/models";

const respostasBoas: RespostasResponsabilidade = {
  moraDeAluguel: false,
  levariaNaMudanca: true,
  temCondicoesFinanceiras: true,
  casaSegura: true,
  apartamentoTelado: true,
  temPaciencia: true,
  criancasOuIdosos: false,
  motivoDevolucao: "",
};

const adotante = (uid: string, nome: string, extra: Partial<AdotanteDoc> = {}): AdotanteDoc => ({
  uid,
  nome,
  whatsapp: "11987654321",
  bio: "Adoro bichinhos.",
  ...extra,
});

const interesse = (id: string, ongUid: string, adotanteUid: string, animalNome: string, criadoEm: number): InteresseDoc => ({
  id,
  ongUid,
  animalId: `pet-${animalNome}`,
  animalNome,
  adotanteUid,
  criadoEm,
});

async function gravar(perfis: AdotanteDoc[], interesses: InteresseDoc[]) {
  for (const p of perfis) await salvarDocumento(COLLECTIONS.adotantes, p.uid, p as unknown as Record<string, unknown>);
  for (const i of interesses) await salvarDocumento(COLLECTIONS.interesses, i.id, i as unknown as Record<string, unknown>);
}

describe("triagem de adotantes da ONG", () => {
  beforeEach(limparDbFalso);

  it("mostra só quem se interessou pelos animais da própria ONG", async () => {
    await gravar(
      [adotante("a1", "Ana Lima"), adotante("a2", "Bruno Reis")],
      [interesse("i1", "ong1", "a1", "Bella", 10), interesse("i2", "ong2", "a2", "Thor", 20)],
    );
    const lista = await listarInteressados("ong1");
    expect(lista.map((i) => i.adotante.nome)).toEqual(["Ana Lima"]);
  });

  it("junta vários interesses da mesma pessoa e põe a mais recente primeiro", async () => {
    await gravar(
      [adotante("a1", "Ana Lima"), adotante("a2", "Bruno Reis")],
      [
        interesse("i1", "ong1", "a1", "Bella", 10),
        interesse("i2", "ong1", "a2", "Luna", 30),
        interesse("i3", "ong1", "a1", "Branquinha", 20),
      ],
    );
    const lista = await listarInteressados("ong1");
    expect(lista.map((i) => i.adotante.uid)).toEqual(["a2", "a1"]);
    expect(lista[1].animais.map((a) => a.nome)).toEqual(["Branquinha", "Bella"]);
  });

  it("ignora interesses de quem ainda não tem perfil de adotante", async () => {
    await gravar([adotante("a1", "Ana Lima")], [interesse("i1", "ong1", "a1", "Bella", 10), interesse("i2", "ong1", "fantasma", "Bella", 11)]);
    expect(await listarInteressados("ong1")).toHaveLength(1);
  });

  it("devolve lista vazia quando ninguém se interessou", async () => {
    expect(await listarInteressados("ong1")).toEqual([]);
  });

  it("monta o resumo de responsabilidade e o link do WhatsApp de cada interessado", async () => {
    await gravar(
      [adotante("a1", "Ana Lima", { responsabilidade: { ...respostasBoas, moraDeAluguel: true, proprietarioPermite: false } })],
      [interesse("i1", "ong1", "a1", "Bella", 10)],
    );
    const [pessoa] = await listarInteressados("ong1");
    const itens = resumirResponsabilidade(pessoa.adotante.responsabilidade!);
    expect(contarAtencoes(itens)).toBe(1);
    const link = linkWhatsapp(pessoa.adotante.whatsapp, mensagemParaAdotante(pessoa.adotante.nome, pessoa.animais.map((a) => a.nome)));
    expect(link).toMatch(/^https:\/\/wa\.me\/5511987654321\?text=/);
    expect(decodeURIComponent(link!)).toContain("Olá, Ana!");
  });
});
