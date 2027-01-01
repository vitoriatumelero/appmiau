/** Modelos de dados do MiAu (coleções do Firestore). */
export type UserRole = "adotante" | "ong";

export interface UserDoc {
  uid: string;
  nome: string;
  email: string;
  role?: UserRole;
  criadoEm?: number;
}

/** Perfil público da ONG (coleção Ongs, um documento por usuário). */
export interface OngDoc {
  uid: string;
  nome: string;
  /** Somente dígitos, com DDI (ex.: 5511987654321). */
  whatsapp: string;
  instagram?: string;
  facebook?: string;
  site?: string;
  enderecoDoacoes: string;
  chavePix: string;
  logoUrl?: string;
  atualizadoEm?: number;
}

export type Especie = "cachorro" | "gato";
export type Porte = "P" | "M" | "G";
export type FaixaEtaria = "filhote" | "adulto" | "idoso";
export type StatusAnimal = "disponivel" | "adotado";
export type NivelEnergia = "calmo" | "moderado" | "ativo";
export type Pelagem = "curta" | "media" | "longa" | "sem_pelo";

/** Ficha técnica de saúde do animal (FORM.PET). */
export interface FichaPet {
  castradoVacinado: boolean;
  naoCastrado: boolean;
  possuiDoenca: boolean;
  saudavel: boolean;
  srd: boolean;
  possuiAlergia: boolean;
  tomaRemedio: boolean;
  animalEspecial: boolean;
  /** Doenças, alergias, remédios e cuidados necessários. */
  observacoes: string;
  atualizadoEm?: number;
}

/** Animal cadastrado por uma ONG (coleção Animais). */
export interface AnimalDoc {
  id: string;
  ongUid: string;
  nome: string;
  especie: Especie;
  porte: Porte;
  faixaEtaria: FaixaEtaria;
  nivelEnergia: NivelEnergia;
  pelagem: Pelagem;
  descricao: string;
  fotoUrl?: string;
  status: StatusAnimal;
  ficha?: FichaPet;
  criadoEm?: number;
}

/** Respostas do Formulário 2 (estilo de vida e adoção responsável). */
export interface RespostasResponsabilidade {
  moraDeAluguel: boolean;
  /** Só faz sentido quando mora de aluguel. */
  proprietarioPermite?: boolean;
  levariaNaMudanca: boolean;
  temCondicoesFinanceiras: boolean;
  casaSegura: boolean;
  apartamentoTelado: boolean;
  temPaciencia: boolean;
  criancasOuIdosos: boolean;
  /** Resposta aberta sobre motivos que levariam à devolução. */
  motivoDevolucao: string;
  atualizadoEm?: number;
}

/** Fase de vida que a pessoa procura: filhote cheio de energia ou adulto/idoso mais calmo. */
export type FaseDeVida = "filhote" | "adulto_idoso" | "indiferente";

/** Respostas do Formulário 1 (preferências sobre o pet). */
export interface PreferenciasPet {
  precisaCastradoVacinado: boolean;
  semDoenca: boolean;
  semAlergia: boolean;
  /** Quer um animal ativo e brincalhão, com disponibilidade para passear. */
  precisaAtivo: boolean;
  /** Portes aceitos; vazio significa qualquer porte. */
  portes: Porte[];
  /** Detalhes livres sobre o porte desejado. */
  portesDetalhe: string;
  /** Não quer animal de pelo longo, que solta muito pelo. */
  semPeludo: boolean;
  faseDeVida: FaseDeVida;
  aceitaEspeciais: boolean;
  /** Verdadeiro: os itens marcados são só preferência (pontuam); falso: são necessidade (filtram). */
  apenasPreferencia: boolean;
  atualizadoEm?: number;
}

/** Perfil do adotante (coleção Adotantes, um documento por usuário). */
export interface AdotanteDoc {
  uid: string;
  nome: string;
  /** Somente dígitos, com DDI (ex.: 5511987654321). */
  whatsapp: string;
  bio: string;
  fotoUrl?: string;
  preferencias?: PreferenciasPet;
  responsabilidade?: RespostasResponsabilidade;
  /** Ids dos animais marcados como "Não Interessado"; não voltam para o feed. */
  naoInteressados?: string[];
  atualizadoEm?: number;
}

/** Interesse de um adotante em um animal ("Me Interessei"), visível para a ONG dona do animal. */
export interface InteresseDoc {
  id: string;
  ongUid: string;
  animalId: string;
  animalNome: string;
  adotanteUid: string;
  criadoEm: number;
}

export type TipoCampanha = "feira_adocao" | "mutirao_castracao" | "campanha_emergencial";

/** Feira, mutirão ou campanha publicada por uma ONG no mural (coleção Campanhas). */
export interface CampanhaDoc {
  id: string;
  ongUid: string;
  ongNome: string;
  tipo: TipoCampanha;
  titulo: string;
  descricao: string;
  /** Dia do evento no formato AAAA-MM-DD; opcional nas campanhas emergenciais. */
  data?: string;
  /** Horário no formato HH:MM. */
  horario?: string;
  local: string;
  fotoUrl?: string;
  criadoEm?: number;
}

export type SituacaoPerdido = "perdido" | "encontrado";
export type EspeciePerdido = "cachorro" | "gato" | "outro";

/** Aviso do mural de animais perdidos e encontrados (coleção Perdidos). */
export interface PerdidoDoc {
  id: string;
  autorUid: string;
  autorNome: string;
  situacao: SituacaoPerdido;
  especie: EspeciePerdido;
  /** Nome do animal, quando a família sabe como ele se chama. */
  nome?: string;
  descricao: string;
  /** Bairro ou ponto de referência aproximado, nunca o endereço completo. */
  bairro: string;
  /** Dia em que foi visto pela última vez ou encontrado (AAAA-MM-DD). */
  data?: string;
  /** WhatsApp de contato, só dígitos com DDI 55. */
  contato: string;
  fotoUrl?: string;
  /** Vira verdadeiro quando o animal voltou para casa ou achou a família. */
  resolvido?: boolean;
  criadoEm?: number;
}
