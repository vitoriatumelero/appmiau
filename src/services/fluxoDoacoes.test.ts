import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", async () => await import("./testes/dbMemoria"));

import { limparDbFalso } from "./testes/dbMemoria";
import { listarOngs, salvarPerfilOng } from "./ongs";
import { buscarOngs } from "@/lib/doacoes/busca";
import { ongsParaDoacao } from "@/lib/doacoes/ongsDoacao";

const base = { whatsapp: "(11) 98765-4321", instagram: "", facebook: "", site: "", enderecoDoacoes: "", chavePix: "" };

describe("fluxo da tela de doações", () => {
  beforeEach(limparDbFalso);

  it("lista as ONGs cadastradas, ordenadas, sem as que não têm Pix nem endereço", async () => {
    await salvarPerfilOng("o1", { ...base, nome: "Patinhas", chavePix: "contato@patinhas.org" });
    await salvarPerfilOng("o2", { ...base, nome: "Amigos do Gato", enderecoDoacoes: "Rua das Flores, 10 - Centro" });
    await salvarPerfilOng("o3", { ...base, nome: "Sem dados" });

    const lista = ongsParaDoacao(await listarOngs());
    expect(lista.map((o) => o.nome)).toEqual(["Amigos do Gato", "Patinhas"]);
  });

  it("devolve lista vazia quando nenhuma ONG se cadastrou", async () => {
    expect(ongsParaDoacao(await listarOngs())).toEqual([]);
  });

  it("encontra a ONG pelo bairro do endereço de entrega", async () => {
    await salvarPerfilOng("o1", { ...base, nome: "Patinhas", chavePix: "p@p.org", enderecoDoacoes: "Av. Brasil, 200 - Pinheiros" });
    await salvarPerfilOng("o2", { ...base, nome: "Amigos do Gato", chavePix: "g@g.org", enderecoDoacoes: "Rua 1 - Centro" });
    const lista = ongsParaDoacao(await listarOngs());
    expect(buscarOngs(lista, "pinheiros").map((o) => o.uid)).toEqual(["o1"]);
  });
});
