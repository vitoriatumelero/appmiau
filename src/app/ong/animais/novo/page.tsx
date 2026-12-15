"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Alert, Button, Card, ImageUpload, LinkButton, OptionGroup, TextArea, TextField } from "@/components/ui";
import { ROTAS } from "@/lib/inicio/rotas";
import { validarFotoAnimal } from "@/lib/pets/foto";
import { LIMITE_DESCRICAO, validarAnimal, type AnimalErrors, type AnimalInput } from "@/lib/validation/animal";
import { criarAnimal, gerarIdAnimal } from "@/services/animais";
import { observarSessao } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import { lerPerfilOng } from "@/services/ongs";
import { enviarFotoAnimal } from "@/services/storage";
import styles from "./page.module.css";

type Estado = "carregando" | "pronto";

const VAZIO: AnimalInput = {
  nome: "",
  especie: "",
  porte: "",
  faixaEtaria: "",
  nivelEnergia: "",
  pelagem: "",
  descricao: "",
};

export default function NovoAnimalPage() {
  const router = useRouter();
  const [estado, setEstado] = useState<Estado>("carregando");
  const [uid, setUid] = useState("");
  const [erro, setErro] = useState("");
  const [valores, setValores] = useState<AnimalInput>(VAZIO);
  const [erros, setErros] = useState<AnimalErrors>({});
  const [fotoUrl, setFotoUrl] = useState("");
  const [fotoArquivo, setFotoArquivo] = useState<File | null>(null);
  const [erroFoto, setErroFoto] = useState("");
  const [enviando, setEnviando] = useState(false);
  const previaLocal = useRef("");

  // Libera a memória da prévia local quando ela é trocada ou a tela fecha.
  useEffect(() => {
    return () => {
      if (previaLocal.current) URL.revokeObjectURL(previaLocal.current);
    };
  }, []);

  useEffect(() => {
    let cancelado = false;
    let cancelar = () => {};
    try {
      cancelar = observarSessao((user) => {
        if (cancelado) return;
        if (!user) {
          router.replace(ROTAS.login);
          return;
        }
        setUid(user.uid);
        lerPerfilOng(user.uid)
          .then((perfil) => {
            if (cancelado) return;
            // Sem o perfil da ONG preenchido, ainda não dá para cadastrar animais.
            if (!perfil) {
              router.replace(ROTAS.ong.perfil);
              return;
            }
            setEstado("pronto");
          })
          .catch((err) => {
            if (cancelado) return;
            setErro(friendlyMessage(err));
            setEstado("pronto");
          });
      });
    } catch (err) {
      queueMicrotask(() => {
        if (cancelado) return;
        setErro(friendlyMessage(err));
        setEstado("pronto");
      });
    }
    return () => {
      cancelado = true;
      cancelar();
    };
  }, [router]);

  function alterar<K extends keyof AnimalInput>(campo: K, valor: AnimalInput[K]) {
    setValores((v) => ({ ...v, [campo]: valor }));
    if (erros[campo]) setErros((atual) => ({ ...atual, [campo]: undefined }));
  }

  const texto = (k: "nome" | "descricao") => ({
    value: valores[k],
    error: erros[k],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => alterar(k, e.target.value),
  });

  function escolherFoto(arquivo: File) {
    const problema = validarFotoAnimal(arquivo);
    setErroFoto(problema ?? "");
    if (problema) return;
    if (previaLocal.current) URL.revokeObjectURL(previaLocal.current);
    previaLocal.current = URL.createObjectURL(arquivo);
    setFotoArquivo(arquivo);
    setFotoUrl(previaLocal.current);
  }

  function removerFoto() {
    setFotoArquivo(null);
    setFotoUrl("");
    setErroFoto("");
  }

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setErro("");
    const novosErros = validarAnimal(valores);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) {
      // Leva o foco ao primeiro campo com problema para quem usa teclado ou leitor de tela.
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    setEnviando(true);
    try {
      const id = await gerarIdAnimal();
      const url = fotoArquivo ? await enviarFotoAnimal(uid, id, fotoArquivo) : undefined;
      await criarAnimal(uid, id, valores, url);
      // Em seguida, a ONG preenche a ficha técnica (FORM.PET) do animal recém-criado.
      router.push(ROTAS.ong.fichaAnimal(id));
    } catch (err) {
      setErro(friendlyMessage(err));
      setEnviando(false);
    }
  }

  if (estado === "carregando") {
    return (
      <main className={styles.page}>
        <div className={styles.loading} role="status">
          <span className={styles.spinner} aria-hidden="true" />
          <p>Preparando o cadastro...</p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Image src="/assets/img/logomiau.png" alt="MiAu" width={80} height={78} priority className={styles.logo} />
        <h1 className={styles.title}>Cadastrar animal</h1>
        <p className={styles.subtitle}>Quanto mais detalhes, mais fácil encontrar o lar certo para ele. 🐾</p>
      </header>
      <div className={styles.content}>
        <form onSubmit={enviar} noValidate className={styles.form}>
          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Quem é ele?</h2>
            <ImageUpload
              label="Foto do animal"
              previewUrl={fotoUrl}
              placeholder="🐾"
              shape="wide"
              hint="PNG, JPG ou WebP com até 5 MB. Uma foto bonita ajuda muito!"
              error={erroFoto}
              onSelect={escolherFoto}
              onRemove={removerFoto}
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
              onChange={(v) => alterar("especie", v)}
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
              onChange={(v) => alterar("porte", v)}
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
              onChange={(v) => alterar("faixaEtaria", v)}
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
              onChange={(v) => alterar("nivelEnergia", v)}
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
              onChange={(v) => alterar("pelagem", v)}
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

          {erro && <Alert>{erro}</Alert>}
          <div className={styles.actions}>
            <Button type="submit" fullWidth loading={enviando}>
              {enviando ? "Salvando..." : "Cadastrar animal"}
            </Button>
            <LinkButton href={ROTAS.ong.painel} variant="ghost" fullWidth>
              Cancelar e voltar para o painel
            </LinkButton>
          </div>
        </form>
      </div>
    </main>
  );
}
