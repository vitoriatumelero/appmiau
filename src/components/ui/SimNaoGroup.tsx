"use client";

import { OptionGroup, type Option } from "./OptionGroup";

type SimNao = "sim" | "nao";

const OPCOES: Option<SimNao>[] = [
  { value: "sim", label: "Sim" },
  { value: "nao", label: "Não" },
];

interface SimNaoGroupProps {
  legend: string;
  /** `null` quando a pessoa ainda não respondeu. */
  value: boolean | null;
  onChange: (value: boolean) => void;
  hint?: string;
  error?: string;
}

/** Pergunta de sim ou não, com as duas opções lado a lado em cartões grandes e fáceis de tocar. */
export function SimNaoGroup({ legend, value, onChange, hint, error }: SimNaoGroupProps) {
  return (
    <OptionGroup
      legend={legend}
      options={OPCOES}
      value={value === null ? "" : value ? "sim" : "nao"}
      onChange={(opcao) => onChange(opcao === "sim")}
      hint={hint}
      error={error}
    />
  );
}
