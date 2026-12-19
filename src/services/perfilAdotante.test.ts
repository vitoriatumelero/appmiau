import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", async () => await import("./testes/dbMemoria"));

import { limparDbFalso, salvarDocumento } from "./testes/dbMemoria";
import { lerAdotante, salvarPerfilAdotante } from "./adotantes";

const dados = {
  nome: "  Maria   Souza ",
  whatsapp: "(11) 98765-4321",
  bio: "  Moro numa casa com quintal e quero um companheiro para a família.  ",
};

describe("salvarPerfilAdotante", () => {
  beforeEach(limparDbFalso);

  it("limpa e normaliza os dados antes de salvar", async () => {
    const perfil = await salvarPerfilAdotante("u1", dados);
    expect(perfil).toMatchObject({
      uid: "u1",
      nome: "Maria Souza",
      whatsapp: "5511987654321",
      bio: "Moro numa casa com quintal e quero um companheiro para a família.",
    });
    expect(perfil.fotoUrl).toBeUndefined();
    expect(await lerAdotante("u1")).toMatchObject({ nome: "Maria Souza" });
  });

  it("guarda a foto quando ela existe e mantém a foto antiga quando não há nova", async () => {
    await salvarPerfilAdotante("u1", dados, "https://img/foto.jpg");
    await salvarPerfilAdotante("u1", { ...dados, nome: "Maria Souza Lima" });
    expect(await lerAdotante("u1")).toMatchObject({ nome: "Maria Souza Lima", fotoUrl: "https://img/foto.jpg" });
  });

  it("não apaga as respostas de responsabilidade já guardadas", async () => {
    await salvarDocumento("Adotantes", "u1", { uid: "u1", responsabilidade: { temPaciencia: true } });
    await salvarPerfilAdotante("u1", dados);
    expect(await lerAdotante("u1")).toMatchObject({ responsabilidade: { temPaciencia: true } });
  });
});
