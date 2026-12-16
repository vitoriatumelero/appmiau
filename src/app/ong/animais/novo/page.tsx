"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimalFormFields } from "@/components/pets/AnimalFormFields";
import { Alert, Button, LinkButton } from "@/components/ui";
import { ROTAS } from "@/lib/inicio/rotas";
import { validarFotoAnimal } from "@/lib/pets/foto";
import { validarAnimal, type AnimalErrors, type AnimalInput } from "@/lib/validation/animal";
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
          <AnimalFormFields
            valores={valores}
            erros={erros}
            onChange={alterar}
            fotoUrl={fotoUrl}
            erroFoto={erroFoto}
            onSelectFoto={escolherFoto}
            onRemoveFoto={removerFoto}
          />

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
