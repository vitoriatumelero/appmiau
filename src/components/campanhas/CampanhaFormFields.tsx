import type { ChangeEvent } from "react";
import { Card, ImageUpload, OptionGroup, TextArea, TextField } from "@/components/ui";
import { TIPOS_CAMPANHA } from "@/lib/campanhas/tipos";
import { LIMITE_DESCRICAO_CAMPANHA, LIMITE_TITULO, type CampanhaErrors, type CampanhaInput } from "@/lib/validation/campanha";
import styles from "./CampanhaFormFields.module.css";

interface CampanhaFormFieldsProps {
  valores: CampanhaInput;
  erros: CampanhaErrors;
  onChange: <K extends keyof CampanhaInput>(campo: K, valor: CampanhaInput[K]) => void;
  fotoUrl: string;
  erroFoto: string;
  onSelectFoto: (arquivo: File) => void;
  onRemoveFoto?: () => void;
  /** Menor data aceita no campo de dia (AAAA-MM-DD). */
  hoje: string;
}

/** Seções do formulário para publicar uma campanha, feira ou mutirão. */
export function CampanhaFormFields({ valores, erros, onChange, fotoUrl, erroFoto, onSelectFoto, onRemoveFoto, hoje }: CampanhaFormFieldsProps) {
  const texto = (k: "titulo" | "descricao" | "local") => ({
    value: valores[k],
    error: erros[k],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(k, e.target.value),
  });
  const emergencia = valores.tipo === "campanha_emergencial";
  const tipoEscolhido = TIPOS_CAMPANHA.find((t) => t.value === valores.tipo);

  return (
    <>
      <Card className={styles.section}>
        <h2 className={styles.sectionTitle}>O que vai acontecer?</h2>
        <OptionGroup
          legend="Tipo de campanha"
          hint={tipoEscolhido?.descricao}
          options={TIPOS_CAMPANHA.map((t) => ({ value: t.value, label: t.label, icon: t.icon }))}
          value={valores.tipo}
          error={erros.tipo}
          onChange={(v) => onChange("tipo", v)}
        />
        <TextField label="Título" placeholder="Ex.: Feira de adoção na Praça Central" maxLength={LIMITE_TITULO} autoComplete="off" {...texto("titulo")} />
        <TextArea
          label="Descrição"
          rows={5}
          placeholder="Conte o que vai acontecer, quais animais estarão lá e como as pessoas podem ajudar."
          hint={`${valores.descricao.trim().length}/${LIMITE_DESCRICAO_CAMPANHA} letras`}
          maxLength={LIMITE_DESCRICAO_CAMPANHA}
          {...texto("descricao")}
        />
      </Card>

      <Card className={styles.section}>
        <h2 className={styles.sectionTitle}>Quando e onde</h2>
        <div className={styles.row}>
          <TextField
            label={emergencia ? "Dia (opcional)" : "Dia"}
            type="date"
            min={hoje}
            hint={emergencia ? "Deixe em branco se a campanha não tem data para acabar." : undefined}
            value={valores.data}
            error={erros.data}
            onChange={(e) => onChange("data", e.target.value)}
          />
          <TextField label="Horário (opcional)" type="time" value={valores.horario} error={erros.horario} onChange={(e) => onChange("horario", e.target.value)} />
        </div>
        <TextField
          label={emergencia ? "Onde entregar a ajuda" : "Local"}
          placeholder="Ex.: Praça Central, s/n - Centro"
          autoComplete="street-address"
          {...texto("local")}
        />
      </Card>

      <Card className={styles.section}>
        <h2 className={styles.sectionTitle}>Imagem de divulgação</h2>
        <ImageUpload
          label="Foto ou cartaz"
          previewUrl={fotoUrl}
          placeholder="📣"
          shape="wide"
          hint="Opcional. PNG, JPG ou WebP com até 5 MB."
          error={erroFoto}
          onSelect={onSelectFoto}
          onRemove={onRemoveFoto}
        />
      </Card>
    </>
  );
}
