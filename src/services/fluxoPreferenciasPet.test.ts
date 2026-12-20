import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", async () => await import("./testes/dbMemoria"));

import { criarPreferenciasIniciais } from "@/lib/preferencias/opcoes";
import { validarPreferenciasPet } from "@/lib/validation/preferenciasPet";
import { limparDbFalso } from "./testes/dbMemoria";
import { lerPreferenciasPet, salvarPerfilAdotante, salvarPreferenciasPet } from "./adotantes";
import { verificarPerfil } from "./perfil";

const perfil = { nome: "Maria Souza", whatsapp: "(11) 98765-4321", bio: "Moro numa casa com quintal e quero um companheiro." };

describe("fluxo do Formulário 1 (preferências sobre o pet)", () => {
  beforeEach(limparDbFalso);

  it("responde, edita as respostas e mantém a diferença entre preferência e necessidade", async () => {
    await salvarPerfilAdotante("a1", perfil);
    const respostas = {
      ...criarPreferenciasIniciais(),
      precisaCastradoVacinado: true,
      portes: ["P" as const, "M" as const],
      faseDeVida: "adulto_idoso" as const,
    };
    expect(validarPreferenciasPet(respostas)).toEqual({});
    await salvarPreferenciasPet("a1", respostas);
    expect(await lerPreferenciasPet("a1")).toMatchObject({ apenasPreferencia: true, faseDeVida: "adulto_idoso" });

    await salvarPreferenciasPet("a1", { ...respostas, apenasPreferencia: false, aceitaEspeciais: false });
    expect(await lerPreferenciasPet("a1")).toMatchObject({ apenasPreferencia: false, aceitaEspeciais: false, portes: ["P", "M"] });
  });

  it("editar o perfil depois não apaga as preferências", async () => {
    await salvarPerfilAdotante("a1", perfil);
    await salvarPreferenciasPet("a1", { ...criarPreferenciasIniciais(), semAlergia: true });
    await salvarPerfilAdotante("a1", { ...perfil, nome: "Maria Souza Lima" });
    expect(await lerPreferenciasPet("a1")).toMatchObject({ semAlergia: true });
  });

  it("falha sem criar um perfil fantasma quando a pessoa ainda não tem perfil", async () => {
    await expect(salvarPreferenciasPet("a2", criarPreferenciasIniciais())).rejects.toThrow();
    expect(await verificarPerfil("a2")).toEqual({ role: null, temPerfil: false });
  });
});
