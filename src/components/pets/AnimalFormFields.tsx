import type { ChangeEvent } from "react";
import { Card, ImageUpload, OptionGroup, TextArea, TextField } from "@/components/ui";
import { LIMITE_DESCRICAO, type AnimalErrors, type AnimalInput } from "@/lib/validation/animal";
import styles from "./AnimalFormFields.module.css";

interface AnimalFormFieldsProps {
  valores: AnimalInput;
  erros: AnimalErrors;
  onChange: <K extends keyof AnimalInput>(campo: K, valor: AnimalInput[K]) => void;
  fotoUrl: string;
  erroFoto: string;
  onSelectFoto: (arquivo: File) => void;
  onRemoveFoto?: () => void;
}

/** Seções do formulário do animal, usadas no cadastro e na edição. */
export function AnimalFormFields({ valores, erros, onChange, fotoUrl, erroFoto, onSelectFoto, onRemoveFoto }: AnimalFormFieldsProps) {
  const texto = (k: "nome" | "descricao") => ({
    value: valores[k],
    error: erros[k],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(k, e.target.value),
  });

  return (
    <>
      <Card className={styles.section}>
        <h2 className={styles.sectionTitle}>Quem é ele?</h2>
        <ImageUpload
          label="Foto do animal"
          previewUrl={fotoUrl}
          placeholder="🐾"
          shape="wide"
          hint="PNG, JPG ou WebP com até 5 MB. Uma foto bonita ajuda muito!"
          error={erroFoto}
          onSelect={onSelectFoto}
          onRemove={onRemoveFoto}
        />
        <TextField label="Nome" placeholder="Ex.: Branquinha" maxLength={40} autoComplete="off" {...texto("nome")} />
      </Card>

      <Card className={styles.section}>
        <h2 className={styles.sectionTitle}>Espécie e porte</h2>
        <OptionGroup
          legend="Espécie"
          options={[
            { value: "cachorro", label: "Cachorro", icon: "🐶" },
            { value: "gato", label: "Gato", icon: "🐱" },
          ]}
          value={valores.especie}
          error={erros.especie}
          onChange={(v) => onChange("especie", v)}
        />
        <OptionGroup
          legend="Porte"
          options={[
            { value: "P", label: "Pequeno" },
            { value: "M", label: "Médio" },
            { value: "G", label: "Grande" },
          ]}
          value={valores.porte}
          error={erros.porte}
          onChange={(v) => onChange("porte", v)}
        />
        <OptionGroup
          legend="Faixa etária"
          options={[
            { value: "filhote", label: "Filhote" },
            { value: "adulto", label: "Adulto" },
            { value: "idoso", label: "Idoso" },
          ]}
          value={valores.faixaEtaria}
          error={erros.faixaEtaria}
          onChange={(v) => onChange("faixaEtaria", v)}
        />
      </Card>

      <Card className={styles.section}>
        <h2 className={styles.sectionTitle}>Jeitinho e pelagem</h2>
        <OptionGroup
          legend="Nível de energia"
          hint="Ajuda a combinar o animal com a rotina de quem vai adotar."
          options={[
            { value: "calmo", label: "Calmo", icon: "😴" },
            { value: "moderado", label: "Moderado", icon: "🙂" },
            { value: "ativo", label: "Muito ativo", icon: "⚡" },
          ]}
          value={valores.nivelEnergia}
          error={erros.nivelEnergia}
          onChange={(v) => onChange("nivelEnergia", v)}
        />
        <OptionGroup
          legend="Tipo de pelagem"
          hint="Importante para quem tem alergia ou não quer pelo pela casa."
          options={[
            { value: "curta", label: "Curto" },
            { value: "media", label: "Médio" },
            { value: "longa", label: "Longo" },
            { value: "sem_pelo", label: "Sem pelo" },
          ]}
          value={valores.pelagem}
          error={erros.pelagem}
          onChange={(v) => onChange("pelagem", v)}
        />
      </Card>

      <Card className={styles.section}>
        <h2 className={styles.sectionTitle}>Sobre o animal</h2>
        <TextArea
          label="Descrição"
          rows={5}
          placeholder="Conte como ele é: aparência, personalidade, como foi resgatado e o que gosta de fazer."
          hint={`${valores.descricao.trim().length}/${LIMITE_DESCRICAO} letras`}
          maxLength={LIMITE_DESCRICAO}
          {...texto("descricao")}
        />
      </Card>
    </>
  );
}
