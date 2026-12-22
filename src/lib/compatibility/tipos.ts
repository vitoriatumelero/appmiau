import type { AnimalDoc, PreferenciasPet, RespostasResponsabilidade } from "@/models";

export type CriterioId =
  | "castradoVacinado"
  | "semDoenca"
  | "semAlergia"
  | "ativo"
  | "porte"
  | "semPeludo"
  | "faseDeVida"
  | "especiais";

/** Como o animal se sai em um critério marcado pelo adotante. */
export type SituacaoCriterio = "atende" | "parcial" | "nao_atende" | "desconhecido";

export interface AvaliacaoCriterio {
  id: CriterioId;
  peso: number;
  situacao: SituacaoCriterio;
  /** Frase pronta para mostrar ao adotante. */
  texto: string;
}

export type SeloAfinidade = "alta" | "boa" | "possivel";

export interface Selo {
  nivel: SeloAfinidade;
  rotulo: string;
}

/** Dados do adotante usados no cálculo; tudo é opcional porque ele pode não ter respondido ainda. */
export interface PerfilParaMatch {
  preferencias?: PreferenciasPet;
  responsabilidade?: RespostasResponsabilidade;
}

export interface ResultadoMatch {
  animalId: string;
  /** Falso quando alguma restrição obrigatória impede a adoção. */
  compativel: boolean;
  /** Pontuação de 0 a 100 (0 quando incompatível). */
  score: number;
  selo: Selo | null;
  /** Por que combina. */
  motivos: string[];
  /** Pontos de atenção que não impedem o match. */
  alertas: string[];
  /** Por que não pode ser indicado (só quando incompatível). */
  bloqueios: string[];
}

export type { AnimalDoc };
