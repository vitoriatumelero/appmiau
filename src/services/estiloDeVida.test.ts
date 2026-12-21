import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", async () => await import("./testes/dbMemoria"));

import type { RespostasResponsabilidade } from "@/models";
import { limparDbFalso } from "./testes/dbMemoria";
import { lerAdotante, lerResponsabilidade, salvarPerfilAdotante, salvarPreferenciasPet, salvarResponsabilidade } from "./adotantes";
import { criarPreferenciasIniciais } from "@/lib/preferencias/opcoes";

const perfil = { nome: "Maria Souza", whatsapp: "(11) 98765-4321", bio: "Moro numa casa com quintal e quero um companheiro." };
const respostas: RespostasResponsabilidade = {
  moraDeAluguel: true,
  proprietarioPermite: true,
  levariaNaMudanca: true,
  temCondicoesFinanceiras: true,
  casaSegura: true,
  apartamentoTelado: false,
  temPaciencia: true,
  criancasOuIdosos: true,
  motivoDevolucao: "  Só   em caso de alergia grave. ",
};

describe("serviço do estilo de vida", () => {
  beforeEach(limparDbFalso);

  it("devolve null enquanto a pessoa não respondeu", async () => {
    await salvarPerfilAdotante("a1", perfil);
    expect(await lerResponsabilidade("a1")).toBeNull();
    expect(await lerResponsabilidade("ninguem")).toBeNull();
  });

  it("salva e lê as respostas, limpando o texto", async () => {
    await salvarPerfilAdotante("a1", perfil);
    await salvarResponsabilidade("a1", respostas);
    expect(await lerResponsabilidade("a1")).toMatchObject({ moraDeAluguel: true, proprietarioPermite: true, motivoDevolucao: "Só em caso de alergia grave." });
  });

  it("descarta o proprietário de quem não mora de aluguel", async () => {
    await salvarPerfilAdotante("a1", perfil);
    const salvo = await salvarResponsabilidade("a1", { ...respostas, moraDeAluguel: false });
    expect("proprietarioPermite" in salvo).toBe(false);
  });

  it("não apaga perfil nem preferências e falha sem perfil", async () => {
    await salvarPerfilAdotante("a1", perfil);
    await salvarPreferenciasPet("a1", { ...criarPreferenciasIniciais(), semAlergia: true });
    await salvarResponsabilidade("a1", respostas);
    expect(await lerAdotante("a1")).toMatchObject({ nome: "Maria Souza", preferencias: { semAlergia: true } });
    await expect(salvarResponsabilidade("a2", respostas)).rejects.toThrow();
  });
});
