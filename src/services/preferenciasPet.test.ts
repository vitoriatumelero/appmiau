import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", async () => await import("./testes/dbMemoria"));

import { criarPreferenciasIniciais } from "@/lib/preferencias/opcoes";
import { limparDbFalso } from "./testes/dbMemoria";
import { lerAdotante, lerPreferenciasPet, salvarPerfilAdotante, salvarPreferenciasPet } from "./adotantes";

const perfil = { nome: "Maria Souza", whatsapp: "(11) 98765-4321", bio: "Moro numa casa com quintal e quero um companheiro." };

describe("preferências sobre o pet", () => {
  beforeEach(limparDbFalso);

  it("devolve null enquanto a pessoa não respondeu o formulário", async () => {
    await salvarPerfilAdotante("u1", perfil);
    expect(await lerPreferenciasPet("u1")).toBeNull();
  });

  it("não deixa salvar sem perfil e não cria um perfil vazio", async () => {
    await expect(salvarPreferenciasPet("u1", criarPreferenciasIniciais())).rejects.toThrow(/perfil/);
    expect(await lerAdotante("u1")).toBeNull();
  });

  it("limpa os detalhes, tira portes repetidos e guarda a data", async () => {
    await salvarPerfilAdotante("u1", perfil);
    const salvo = await salvarPreferenciasPet("u1", {
      ...criarPreferenciasIniciais(),
      portes: ["P", "P", "M"],
      portesDetalhe: "  Vivo em   apartamento  ",
    });
    expect(salvo.portes).toEqual(["P", "M"]);
    expect(salvo.portesDetalhe).toBe("Vivo em apartamento");
    expect(salvo.atualizadoEm).toBeGreaterThan(0);
    expect(await lerPreferenciasPet("u1")).toEqual(salvo);
  });

  it("mantém os dados do perfil ao salvar as preferências", async () => {
    await salvarPerfilAdotante("u1", perfil, "https://img/foto.jpg");
    await salvarPreferenciasPet("u1", { ...criarPreferenciasIniciais(), semAlergia: true });
    expect(await lerAdotante("u1")).toMatchObject({ nome: "Maria Souza", fotoUrl: "https://img/foto.jpg" });
  });
});
