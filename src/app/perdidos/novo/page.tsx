"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { PerdidoFormFields } from "@/components/perdidos/PerdidoFormFields";
import { Alert, Button, LinkButton } from "@/components/ui";
import { hojeIso } from "@/lib/campanhas/datas";
import { ROTAS } from "@/lib/inicio/rotas";
import { validarFotoAnimal } from "@/lib/pets/foto";
import { validarPerdido, type PerdidoErrors, type PerdidoInput } from "@/lib/validation/perdido";
import { observarSessao } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import { gerarIdPerdido, publicarPerdido } from "@/services/perdidos";
import { enviarFotoPerdido } from "@/services/storage";
import styles from "./page.module.css";

type Estado = "carregando" | "pronto";

const VAZIO: PerdidoInput = { situacao: "", especie: "", nome: "", descricao: "", bairro: "", data: "", contato: "" };

export default function NovoPerdidoPage() {
  const router = useRouter();
  const [estado, setEstado] = useState<Estado>("carregando");
  const [autor, setAutor] = useState<{ uid: string; nome: string } | null>(null);
  const [erro, setErro] = useState("");
  const [valores, setValores] = useState<PerdidoInput>(VAZIO);
  const [erros, setErros] = useState<PerdidoErrors>({});
  const [fotoUrl, setFotoUrl] = useState("");
  const [fotoArquivo, setFotoArquivo] = useState<File | null>(null);
  const [erroFoto, setErroFoto] = useState("");
  const [enviando, setEnviando] = useState(false);
  const previaLocal = useRef("");
  const [hoje] = useState(() => hojeIso());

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
        setAutor({ uid: user.uid, nome: user.displayName?.trim() || "Alguém do MiAu" });
        setEstado("pronto");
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

  function alterar<K extends keyof PerdidoInput>(campo: K, valor: PerdidoInput[K]) {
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
    const novosErros = validarPerdido(valores, hoje);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) {
      // Leva o foco ao primeiro campo com problema para quem usa teclado ou leitor de tela.
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    if (!autor) return;
    setEnviando(true);
    try {
      const id = await gerarIdPerdido();
      const url = fotoArquivo ? await enviarFotoPerdido(autor.uid, id, fotoArquivo) : undefined;
      await publicarPerdido(autor, id, valores, url);
      router.push(`${ROTAS.perdidos}?publicado=1`);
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
          <p>Preparando o formulário...</p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Image src="/assets/img/logomiau.png" alt="MiAu" width={80} height={78} priority className={styles.logo} />
        <h1 className={styles.title}>Publicar um aviso</h1>
        <p className={styles.subtitle}>Perdeu ou encontrou um bichinho? Conte para a vizinhança. 🐾</p>
      </header>
      <div className={styles.content}>
        <form onSubmit={enviar} noValidate className={styles.form}>
          <PerdidoFormFields
            valores={valores}
            erros={erros}
            onChange={alterar}
            fotoUrl={fotoUrl}
            erroFoto={erroFoto}
            onSelectFoto={escolherFoto}
            onRemoveFoto={removerFoto}
            hoje={hoje}
          />
          {erro && <Alert>{erro}</Alert>}
          <div className={styles.actions}>
            <Button type="submit" fullWidth loading={enviando}>
              {enviando ? "Publicando..." : "Publicar no mural"}
            </Button>
            <LinkButton href={ROTAS.perdidos} variant="ghost" fullWidth>
              Cancelar e voltar ao mural
            </LinkButton>
          </div>
        </form>
      </div>
    </main>
  );
}
