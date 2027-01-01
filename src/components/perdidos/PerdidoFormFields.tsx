import type { ChangeEvent } from "react";
import { Card, ImageUpload, OptionGroup, TextArea, TextField } from "@/components/ui";
import { formatarTelefone } from "@/lib/ong/contato";
import { ESPECIES_PERDIDO, SITUACOES } from "@/lib/perdidos/tipos";
import { LIMITE_DESCRICAO_PERDIDO, LIMITE_NOME_PERDIDO, type PerdidoErrors, type PerdidoInput } from "@/lib/validation/perdido";
import styles from "./PerdidoFormFields.module.css";

interface PerdidoFormFieldsProps {
  valores: PerdidoInput;
  erros: PerdidoErrors;
  onChange: <K extends keyof PerdidoInput>(campo: K, valor: PerdidoInput[K]) => void;
  fotoUrl: string;
  erroFoto: string;
  onSelectFoto: (arquivo: File) => void;
  onRemoveFoto?: () => void;
  /** Maior data aceita no campo de dia (AAAA-MM-DD). */
  hoje: string;
}

/** Seções do formulário para avisar sobre um animal perdido ou encontrado. */
export function PerdidoFormFields({ valores, erros, onChange, fotoUrl, erroFoto, onSelectFoto, onRemoveFoto, hoje }: PerdidoFormFieldsProps) {
  const perdido = valores.situacao === "perdido";
  const situacaoEscolhida = SITUACOES.find((s) => s.value === valores.situacao);
  const texto = (k: "nome" | "descricao" | "bairro") => ({
    value: valores[k],
    error: erros[k],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(k, e.target.value),
  });

  return (
    <>
      <Card className={styles.section}>
        <h2 className={styles.sectionTitle}>O que aconteceu?</h2>
        <OptionGroup
          legend="Situação"
          hint={situacaoEscolhida?.descricao}
          options={SITUACOES.map((s) => ({ value: s.value, label: s.label, icon: s.icon }))}
          value={valores.situacao}
          error={erros.situacao}
          onChange={(v) => onChange("situacao", v)}
        />
        <OptionGroup
          legend="Que animal é?"
          options={ESPECIES_PERDIDO.map((e) => ({ value: e.value, label: e.label, icon: e.icon }))}
          value={valores.especie}
          error={erros.especie}
          onChange={(v) => onChange("especie", v)}
        />
        <TextField
          label={perdido ? "Nome do animal (opcional)" : "Nome, se ele tiver coleira com nome (opcional)"}
          placeholder="Ex.: Thor"
          maxLength={LIMITE_NOME_PERDIDO}
          autoComplete="off"
          {...texto("nome")}
        />
        <TextArea
          label="Como ele é?"
          rows={4}
          placeholder="Cor, tamanho, coleira, marcas e jeito de ser. Quanto mais detalhes, mais fácil de reconhecer."
          hint={`${valores.descricao.trim().length}/${LIMITE_DESCRICAO_PERDIDO} letras`}
          maxLength={LIMITE_DESCRICAO_PERDIDO}
          {...texto("descricao")}
        />
      </Card>

      <Card className={styles.section}>
        <h2 className={styles.sectionTitle}>Onde e quando</h2>
        <div className={styles.row}>
          <TextField label={perdido ? "Bairro onde sumiu" : "Bairro onde foi encontrado"} placeholder="Ex.: Vila Nova, perto da praça" autoComplete="off" {...texto("bairro")} />
          <TextField
            label={perdido ? "Dia em que sumiu (opcional)" : "Dia em que achou (opcional)"}
            type="date"
            max={hoje}
            value={valores.data}
            error={erros.data}
            onChange={(e) => onChange("data", e.target.value)}
          />
        </div>
        <p className={styles.aviso}>Por segurança, informe só o bairro ou um ponto de referência, não o endereço da sua casa.</p>
      </Card>

      <Card className={styles.section}>
        <h2 className={styles.sectionTitle}>Contato e foto</h2>
        <TextField
          label="WhatsApp para contato"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="(11) 98765-4321"
          hint="Quem ver o aviso poderá falar direto com você."
          value={valores.contato}
          error={erros.contato}
          onChange={(e) => onChange("contato", formatarTelefone(e.target.value))}
        />
        <ImageUpload
          label="Foto do animal"
          previewUrl={fotoUrl}
          placeholder="🐾"
          shape="wide"
          hint="Opcional, mas ajuda muito! PNG, JPG ou WebP com até 5 MB."
          error={erroFoto}
          onSelect={onSelectFoto}
          onRemove={onRemoveFoto}
        />
      </Card>
    </>
  );
}
