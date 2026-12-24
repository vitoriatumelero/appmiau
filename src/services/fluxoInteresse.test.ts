import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", async () => await import("./testes/dbMemoria"));

import { linkAdocao } from "@/lib/adocao/whatsappOng";
import { salvarPerfilAdotante, listarInteressados } from "./adotantes";
import { lerInteresse, registrarInteresse } from "./interesses";
import { limparDbFalso } from "./testes/dbMemoria";

const luna = { id: "a1", nome: "Luna", ongUid: "o1" };
const perfil = { nome: "Maria Souza", whatsapp: "(11) 98765-4321", bio: "Quero um companheiro." };

describe("fluxo do interesse no animal", () => {
  beforeEach(limparDbFalso);

  it("registra o interesse e a ONG enxerga a pessoa na triagem", async () => {
    await salvarPerfilAdotante("u1", perfil);
    expect(await lerInteresse("u1", "a1")).toBeNull();

    await registrarInteresse("u1", luna);

    expect(await lerInteresse("u1", "a1")).toMatchObject({ ongUid: "o1", animalNome: "Luna" });
    const triagem = await listarInteressados("o1");
    expect(triagem).toHaveLength(1);
    expect(triagem[0].adotante.nome).toBe("Maria Souza");
    expect(triagem[0].animais).toEqual([{ id: "a1", nome: "Luna" }]);
  });

  it("não duplica nem muda a data ao tocar de novo", async () => {
    await salvarPerfilAdotante("u1", perfil);
    const primeiro = await registrarInteresse("u1", luna);
    const segundo = await registrarInteresse("u1", luna);
    expect(segundo.criadoEm).toBe(primeiro.criadoEm);
    expect((await listarInteressados("o1"))[0].animais).toHaveLength(1);
  });

  it("agrupa vários animais da mesma ONG na mesma pessoa", async () => {
    await salvarPerfilAdotante("u1", perfil);
    await registrarInteresse("u1", luna);
    await registrarInteresse("u1", { id: "a2", nome: "Bella", ongUid: "o1" });
    const triagem = await listarInteressados("o1");
    expect(triagem).toHaveLength(1);
    expect(triagem[0].animais.map((a) => a.nome).sort()).toEqual(["Bella", "Luna"]);
  });

  it("gera o link do WhatsApp com a mensagem do animal", () => {
    expect(linkAdocao("5511999998888", "Maria", "Luna")).toContain("https://wa.me/5511999998888?text=");
  });
});
