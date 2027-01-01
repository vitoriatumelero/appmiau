import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", async () => await import("./testes/dbMemoria"));

import { limparDbFalso } from "./testes/dbMemoria";
import { gerarIdPerdido, listarPerdidos, listarPerdidosDoAutor, marcarPerdidoResolvido, publicarPerdido, removerPerdido } from "./perdidos";
import type { PerdidoInput } from "@/lib/validation/perdido";

const ana = { uid: "u1", nome: "Ana" };
const aviso: PerdidoInput = {
  situacao: "perdido",
  especie: "cachorro",
  nome: "  Thor  ",
  descricao: " Caramelo com coleira azul. ",
  bairro: "  Vila   Nova ",
  data: "2027-03-13",
  contato: "(11) 98765-4321",
};

describe("serviço de perdidos e encontrados", () => {
  beforeEach(limparDbFalso);

  it("publica o aviso limpando os textos e normalizando o WhatsApp", async () => {
    const id = await gerarIdPerdido();
    const salvo = await publicarPerdido(ana, id, aviso);
    expect(salvo).toMatchObject({ id, autorUid: "u1", autorNome: "Ana", nome: "Thor", bairro: "Vila Nova", contato: "5511987654321" });
    expect(await listarPerdidos()).toHaveLength(1);
  });

  it("não grava campos vazios", async () => {
    const salvo = await publicarPerdido(ana, await gerarIdPerdido(), { ...aviso, nome: "", data: "" });
    expect("nome" in salvo).toBe(false);
    expect("data" in salvo).toBe(false);
    expect("fotoUrl" in salvo).toBe(false);
  });

  it("guarda a foto quando ela foi enviada", async () => {
    const salvo = await publicarPerdido(ana, await gerarIdPerdido(), aviso, "https://exemplo.test/thor.jpg");
    expect(salvo.fotoUrl).toBe("https://exemplo.test/thor.jpg");
  });

  it("marca como resolvido sem perder os outros dados", async () => {
    const id = await gerarIdPerdido();
    await publicarPerdido(ana, id, aviso);
    await marcarPerdidoResolvido(id);
    const [lido] = await listarPerdidos();
    expect(lido).toMatchObject({ resolvido: true, nome: "Thor", bairro: "Vila Nova" });
  });

  it("lista os avisos de cada pessoa e permite remover", async () => {
    const a = await gerarIdPerdido();
    const b = await gerarIdPerdido();
    await publicarPerdido(ana, a, aviso);
    await publicarPerdido({ uid: "u2", nome: "Bia" }, b, aviso);
    expect((await listarPerdidosDoAutor("u2")).map((p) => p.id)).toEqual([b]);
    await removerPerdido(a);
    expect((await listarPerdidos()).map((p) => p.id)).toEqual([b]);
  });
});
