import type { FaseDeVida, Porte, PreferenciasPet } from "@/models";

export const OPCOES_PORTE: { value: Porte; label: string; description: string }[] = [
  { value: "P", label: "Pequeno", description: "Até uns 10 kg" },
  { value: "M", label: "Médio", description: "De 10 a 25 kg" },
  { value: "G", label: "Grande", description: "Acima de 25 kg" },
];

export const OPCOES_FASE_DE_VIDA: { value: FaseDeVida; label: string; icon: string }[] = [
  { value: "filhote", label: "Filhote ativo", icon: "🐾" },
  { value: "adulto_idoso", label: "Adulto ou idoso mais calmo", icon: "🛋️" },
  { value: "indiferente", label: "Tanto faz", icon: "💗" },
];

/** Preferências de quem ainda não respondeu: nada marcado, qualquer porte e fase, e só por afinidade. */
export const criarPreferenciasIniciais = (): PreferenciasPet => ({
  precisaCastradoVacinado: false,
  semDoenca: false,
  semAlergia: false,
  precisaAtivo: false,
  portes: [],
  portesDetalhe: "",
  semPeludo: false,
  faseDeVida: "indiferente",
  aceitaEspeciais: true,
  apenasPreferencia: true,
});
