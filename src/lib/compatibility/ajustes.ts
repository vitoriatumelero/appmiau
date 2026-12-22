import type { AnimalDoc, RespostasResponsabilidade } from "@/models";
import {
  AJUSTE_CALMO_COM_CRIANCAS,
  AJUSTE_SEM_PACIENCIA,
  AJUSTE_SEM_SEGURANCA_CAO,
  AJUSTE_SEM_SEGURANCA_GATO,
} from "./pesos";

export interface AjusteResponsabilidade {
  pontos: number;
  motivos: string[];
  alertas: string[];
}

/**
 * Pequenos ajustes na nota a partir da rotina e da casa do adotante.
 * Não bloqueiam ninguém: viram pontos de atenção (alertas) ou um motivo a mais.
 */
export function calcularAjustes(animal: AnimalDoc, respostas?: RespostasResponsabilidade): AjusteResponsabilidade {
  const ajuste: AjusteResponsabilidade = { pontos: 0, motivos: [], alertas: [] };
  if (!respostas) return ajuste;

  if (!respostas.casaSegura && !respostas.apartamentoTelado) {
    const gato = animal.especie === "gato";
    ajuste.pontos += gato ? AJUSTE_SEM_SEGURANCA_GATO : AJUSTE_SEM_SEGURANCA_CAO;
    ajuste.alertas.push(
      gato
        ? "Gatos precisam de janelas teladas: lembre de telar o apartamento antes de adotar"
        : "Cães precisam de portão seguro: garanta que ele não tenha acesso à rua",
    );
  }

  const exigeCuidado = animal.nivelEnergia === "ativo" || !!animal.ficha?.animalEspecial || !!animal.ficha?.possuiDoenca;
  if (!respostas.temPaciencia && exigeCuidado) {
    ajuste.pontos += AJUSTE_SEM_PACIENCIA;
    ajuste.alertas.push("Este animal pede paciência na adaptação e nos cuidados do dia a dia");
  }

  if (respostas.criancasOuIdosos && animal.nivelEnergia === "calmo") {
    ajuste.pontos += AJUSTE_CALMO_COM_CRIANCAS;
    ajuste.motivos.push("Perfil calmo, combina com crianças e pessoas idosas em casa");
  }

  return ajuste;
}
