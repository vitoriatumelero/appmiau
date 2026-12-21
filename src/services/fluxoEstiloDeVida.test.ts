import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./db", async () => await import("./testes/dbMemoria"));

import { resumirResponsabilidade } from "@/lib/adotantes/responsabilidade";
import { criarRespostasIniciais, respostasParaEdicao } from "@/lib/estiloDeVida/opcoes";
import { montarRespostas, validarEstiloDeVida } from "@/lib/validation/estiloDeVida";
import { limparDbFalso } from "./testes/dbMemoria";
import { lerResponsabilidade, salvarPerfilAdotante, salvarResponsabilidade } from "./adotantes";

const perfil = { nome: "Maria Souza", whatsapp: "(11) 98765-4321", bio: "Moro numa casa com quintal e quero um companheiro." };

describe("fluxo do Formulário 2 (estilo de vida)", () => {
  beforeEach(limparDbFalso);

  it("responde, salva, reabre para editar e a ONG enxerga o resumo", async () => {
    await salvarPerfilAdotante("a1", perfil);
    const formulario = {
      ...criarRespostasIniciais(),
      moraDeAluguel: true,
      proprietarioPermite: false,
      levariaNaMudanca: true,
      temCondicoesFinanceiras: true,
      casaSegura: true,
      apartamentoTelado: true,
      temPaciencia: true,
      criancasOuIdosos: false,
      motivoDevolucao: "Tenho certeza, é um sonho antigo.",
    };
    expect(validarEstiloDeVida(formulario)).toEqual({});
    await salvarResponsabilidade("a1", montarRespostas(formulario));

    const salvo = await lerResponsabilidade("a1");
    expect(salvo).not.toBeNull();
    const reaberto = respostasParaEdicao(salvo!);
    expect(reaberto).toMatchObject({ moraDeAluguel: true, proprietarioPermite: false });

    const itens = resumirResponsabilidade(salvo!);
    expect(itens.find((i) => i.id === "proprietario")).toMatchObject({ resposta: "Não", atencao: true });
  });

  it("mudar para casa própria remove a resposta do proprietário", async () => {
    await salvarPerfilAdotante("a1", perfil);
    const base = {
      ...criarRespostasIniciais(),
      moraDeAluguel: true,
      proprietarioPermite: true,
      levariaNaMudanca: true,
      temCondicoesFinanceiras: true,
      casaSegura: true,
      apartamentoTelado: true,
      temPaciencia: true,
      criancasOuIdosos: false,
      motivoDevolucao: "Tenho certeza da minha decisão.",
    };
    await salvarResponsabilidade("a1", montarRespostas(base));
    await salvarResponsabilidade("a1", montarRespostas({ ...base, moraDeAluguel: false }));
    const salvo = await lerResponsabilidade("a1");
    expect(salvo?.moraDeAluguel).toBe(false);
    expect(salvo && "proprietarioPermite" in salvo).toBe(false);
  });
});
