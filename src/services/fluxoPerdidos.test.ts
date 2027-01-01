import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", async () => await import("./testes/dbMemoria"));

import { limparDbFalso } from "./testes/dbMemoria";
import { gerarIdPerdido, listarPerdidos, marcarPerdidoResolvido, publicarPerdido, removerPerdido } from "./perdidos";
import { linkWhatsapp } from "@/lib/adotantes/whatsapp";
import { buscarPerdidos, contarPerdidos, filtrarPerdidos, organizarPerdidos } from "@/lib/perdidos/mural";
import { mensagemDeContato } from "@/lib/perdidos/textos";
import { validarPerdido, type PerdidoInput } from "@/lib/validation/perdido";

const HOJE = "2027-03-14";
const ana = { uid: "u1", nome: "Ana" };
const base: PerdidoInput = {
  situacao: "perdido",
  especie: "gato",
  nome: "Mia",
  descricao: "Gata cinza de olhos verdes, sem coleira.",
  bairro: "Centro",
  data: "2027-03-13",
  contato: "(11) 98765-4321",
};

async function publicar(dados: Partial<PerdidoInput>, autor = ana) {
  const completo = { ...base, ...dados };
  expect(validarPerdido(completo, HOJE)).toEqual({});
  return publicarPerdido(autor, await gerarIdPerdido(), completo);
}

describe("fluxo do mural de perdidos e encontrados", () => {
  beforeEach(limparDbFalso);

  it("começa com o mural vazio", async () => {
    expect(organizarPerdidos(await listarPerdidos())).toEqual({ abertos: [], resolvidos: [] });
  });

  it("filtra perdidos e encontrados e acha um aviso pelo bairro", async () => {
    await publicar({});
    await publicar({ situacao: "encontrado", especie: "cachorro", nome: "", bairro: "Vila Nova" }, { uid: "u2", nome: "Bia" });
    const todos = await listarPerdidos();
    expect(contarPerdidos(todos)).toEqual({ todos: 2, perdido: 1, encontrado: 1 });
    expect(filtrarPerdidos(todos, "encontrado")).toHaveLength(1);
    expect(buscarPerdidos(todos, "vila")[0].autorNome).toBe("Bia");
  });

  it("gera o link do WhatsApp de quem publicou com a mensagem pronta", async () => {
    const salvo = await publicar({});
    const link = linkWhatsapp(salvo.contato, mensagemDeContato(salvo));
    expect(link).toMatch(/^https:\/\/wa\.me\/5511987654321\?text=/);
    expect(decodeURIComponent(link ?? "")).toContain("bairro Centro");
  });

  it("move para os finais felizes o aviso resolvido e tira o que foi removido", async () => {
    const a = await publicar({});
    const b = await publicar({ nome: "Luna" });
    await marcarPerdidoResolvido(a.id);
    expect(organizarPerdidos(await listarPerdidos()).resolvidos.map((p) => p.id)).toEqual([a.id]);
    await removerPerdido(b.id);
    expect(organizarPerdidos(await listarPerdidos()).abertos).toEqual([]);
  });
});
