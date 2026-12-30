"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CampanhaFormFields } from "@/components/campanhas/CampanhaFormFields";
import { Alert, Button, LinkButton } from "@/components/ui";
import { hojeIso } from "@/lib/campanhas/datas";
import { ROTAS } from "@/lib/inicio/rotas";
import { validarFotoAnimal } from "@/lib/pets/foto";
import { validarCampanha, type CampanhaErrors, type CampanhaInput } from "@/lib/validation/campanha";
import { observarSessao } from "@/services/auth";
import { gerarIdCampanha, publicarCampanha } from "@/services/campanhas";
import { friendlyMessage } from "@/services/firebase";
import { lerPerfilOng } from "@/services/ongs";
import { enviarFotoCampanha } from "@/services/storage";
import type { OngDoc } from "@/models";
import styles from "./page.module.css";

type Estado = "carregando" | "pronto";

const VAZIO: CampanhaInput = { tipo: "", titulo: "", descricao: "", data: "", horario: "", local: "" };

export default function NovaCampanhaPage() {
  const router = useRouter();
  const [estado, setEstado] = useState<Estado>("carregando");
  const [ong, setOng] = useState<OngDoc | null>(null);
  const [erro, setErro] = useState("");
  const [valores, setValores] = useState<CampanhaInput>(VAZIO);
  const [erros, setErros] = useState<CampanhaErrors>({});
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
        lerPerfilOng(user.uid)
          .then((perfil) => {
            if (cancelado) return;
            // Só ONGs com perfil preenchido publicam no mural.
            if (!perfil) {
              router.replace(ROTAS.ong.perfil);
              return;
            }
            setOng(perfil);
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

  function alterar<K extends keyof CampanhaInput>(campo: K, valor: CampanhaInput[K]) {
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
    const novosErros = validarCampanha(valores, hoje);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) {
      // Leva o foco ao primeiro campo com problema para quem usa teclado ou leitor de tela.
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    if (!ong) return;
    setEnviando(true);
    try {
      const id = await gerarIdCampanha();
      const url = fotoArquivo ? await enviarFotoCampanha(ong.uid, id, fotoArquivo) : undefined;
      await publicarCampanha(ong, id, valores, url);
      router.push(`${ROTAS.campanhas}?publicada=1`);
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
        <h1 className={styles.title}>Publicar campanha</h1>
        <p className={styles.subtitle}>Divulgue feiras de adoção, mutirões de castração e pedidos de ajuda. 📣</p>
      </header>
      <div className={styles.content}>
        <form onSubmit={enviar} noValidate className={styles.form}>
          <CampanhaFormFields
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
            <LinkButton href={ROTAS.campanhas} variant="ghost" fullWidth>
              Cancelar e voltar ao mural
            </LinkButton>
          </div>
        </form>
      </div>
    </main>
  );
}
