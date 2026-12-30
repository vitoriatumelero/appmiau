import type { TipoCampanha } from "@/models";

export interface InfoTipoCampanha {
  value: TipoCampanha;
  /** Nome curto, usado nos filtros e nas etiquetas. */
  label: string;
  icon: string;
  /** Explicação curta mostrada no formulário. */
  descricao: string;
}

export const TIPOS_CAMPANHA: InfoTipoCampanha[] = [
  { value: "feira_adocao", label: "Feira de adoção", icon: "🐶", descricao: "Um dia para os bichinhos conhecerem suas futuras famílias." },
  { value: "mutirao_castracao", label: "Mutirão de castração", icon: "🩺", descricao: "Castração gratuita ou a preço social para cuidar da população de animais." },
  { value: "campanha_emergencial", label: "Campanha emergencial", icon: "🚨", descricao: "Um pedido urgente de ajuda: tratamento, resgate ou falta de insumos." },
];

export const infoDoTipo = (tipo: TipoCampanha): InfoTipoCampanha =>
  TIPOS_CAMPANHA.find((t) => t.value === tipo) ?? TIPOS_CAMPANHA[0];

export const ehTipoCampanha = (valor: string): valor is TipoCampanha => TIPOS_CAMPANHA.some((t) => t.value === valor);
