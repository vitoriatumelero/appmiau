import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", async () => await import("./testes/dbMemoria"));

import { limparDbFalso, salvarDocumento } from "./testes/dbMemoria";
import { listarInteressados, salvarPerfilAdotante } from "./adotantes";
import { verificarPerfil } from "./perfil";

describe("fluxo do perfil do adotante", () => {
  beforeEach(limparDbFalso);

  it("depois de salvar o perfil, a pessoa vai direto para o feed", async () => {
    await salvarDocumento("Users", "a1", { role: "adotante" });
    expect(await verificarPerfil("a1")).toEqual({ role: "adotante", temPerfil: false });

    await salvarPerfilAdotante("a1", {
      nome: "Maria Souza",
      whatsapp: "(11) 98765-4321",
      bio: "Moro numa casa com quintal e quero um companheiro.",
    });
    expect(await verificarPerfil("a1")).toEqual({ role: "adotante", temPerfil: true });
  });

  it("a ONG vê nome, WhatsApp e apresentação de quem se interessou", async () => {
    await salvarPerfilAdotante("a1", {
      nome: "Maria Souza",
      whatsapp: "(11) 98765-4321",
      bio: "Moro numa casa com quintal e quero um companheiro.",
    });
    await salvarDocumento("Interesses", "i1", {
      id: "i1",
      ongUid: "o1",
      animalId: "p1",
      animalNome: "Bella",
      adotanteUid: "a1",
      criadoEm: 1,
    });
    const [interessado] = await listarInteressados("o1");
    expect(interessado.adotante).toMatchObject({ nome: "Maria Souza", whatsapp: "5511987654321" });
    expect(interessado.adotante.bio).toMatch(/quintal/);
  });
});
