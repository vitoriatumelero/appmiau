"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Alert, Button, Card, ImageUpload, LinkButton, Skeleton, TextArea, TextField } from "@/components/ui";
import { validarArquivoFoto } from "@/lib/adotantes/foto";
import { textoContadorLetras } from "@/lib/adotantes/textos";
import { ROTAS } from "@/lib/inicio/rotas";
import { formatarTelefone } from "@/lib/ong/contato";
import { BIO_MAXIMA, validarPerfilAdotante, type PerfilAdotanteErrors, type PerfilAdotanteInput } from "@/lib/validation/perfilAdotante";
import { lerAdotante, salvarPerfilAdotante } from "@/services/adotantes";
import { observarSessao } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import { enviarFotoAdotante } from "@/services/storage";
import styles from "./page.module.css";

const VAZIO: PerfilAdotanteInput = { nome: "", whatsapp: "", bio: "" };

export default function PerfilAdotantePage() {
  const router = useRouter();
  const [carregando, setCarregando] = useState(true);
  const [uid, setUid] = useState("");
  const [erro, setErro] = useState("");
  const [valores, setValores] = useState<PerfilAdotanteInput>(VAZIO);
  const [erros, setErros] = useState<PerfilAdotanteErrors>({});
  const [fotoUrl, setFotoUrl] = useState("");
  const [fotoArquivo, setFotoArquivo] = useState<File | null>(null);
  const [erroFoto, setErroFoto] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [salvo, setSalvo] = useState(false);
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
        lerAdotante(user.uid)
          .then((perfil) => {
            if (cancelado || !perfil) return;
            setValores({ nome: perfil.nome, whatsapp: formatarTelefone(perfil.whatsapp), bio: perfil.bio });
            setFotoUrl(perfil.fotoUrl ?? "");
          })
          .catch((err) => {
            if (!cancelado) setErro(friendlyMessage(err));
          })
          .finally(() => {
            if (!cancelado) setCarregando(false);
          });
      });
    } catch (err) {
      queueMicrotask(() => {
        if (cancelado) return;
        setErro(friendlyMessage(err));
        setCarregando(false);
      });
    }
    return () => {
      cancelado = true;
      cancelar();
    };
  }, [router]);

  const campo = (k: keyof PerfilAdotanteInput) => ({
    value: valores[k],
    error: erros[k],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const valor = k === "whatsapp" ? formatarTelefone(e.target.value) : e.target.value;
      setValores((v) => ({ ...v, [k]: valor }));
      setSalvo(false);
      if (erros[k]) setErros((atual) => ({ ...atual, [k]: undefined }));
    },
  });

  function escolherFoto(arquivo: File) {
    const problema = validarArquivoFoto(arquivo);
    setErroFoto(problema ?? "");
    if (problema) return;
    if (previaLocal.current) URL.revokeObjectURL(previaLocal.current);
    previaLocal.current = URL.createObjectURL(arquivo);
    setFotoArquivo(arquivo);
    setFotoUrl(previaLocal.current);
    setSalvo(false);
  }

  function removerFoto() {
    setFotoArquivo(null);
    setFotoUrl("");
    setErroFoto("");
    setSalvo(false);
  }

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setErro("");
    setSalvo(false);
    const novosErros = validarPerfilAdotante(valores);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) {
      // Leva o foco ao primeiro campo com problema para quem usa teclado ou leitor de tela.
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    setEnviando(true);
    try {
      const urlFinal = fotoArquivo ? await enviarFotoAdotante(uid, fotoArquivo) : fotoUrl;
      const perfil = await salvarPerfilAdotante(uid, valores, urlFinal);
      setFotoUrl(perfil.fotoUrl ?? "");
      setFotoArquivo(null);
      setSalvo(true);
      // Mostra o aviso de sucesso mesmo em telas pequenas, onde ele fica abaixo da dobra.
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[role='status']")?.scrollIntoView({ block: "center" }));
    } catch (err) {
      setErro(friendlyMessage(err));
    } finally {
      setEnviando(false);
    }
  }

  if (carregando) {
    return (
      <main className={styles.page} aria-busy="true">
        <p className={styles.srOnly} role="status">
          Carregando o seu perfil...
        </p>
        <div className={styles.content}>
          <Skeleton size="title" />
          <Skeleton size="image" />
          <Skeleton size="image" />
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Image src="/assets/img/logomiau.png" alt="MiAu" width={80} height={78} priority className={styles.logo} />
        <p className={styles.eyebrow}>Quero adotar</p>
        <h1 className={styles.title}>Seu perfil de adotante</h1>
        <p className={styles.subtitle}>É assim que as ONGs vão conhecer você antes de entregar um bichinho.</p>
      </header>
      <div className={styles.content}>
        <form onSubmit={enviar} noValidate className={styles.form}>
          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Quem é você</h2>
            <ImageUpload
              label="Sua foto"
              previewUrl={fotoUrl}
              placeholder="🙂"
              hint="PNG, JPG ou WebP com até 3 MB."
              error={erroFoto}
              onSelect={escolherFoto}
              onRemove={removerFoto}
            />
            <TextField label="Nome completo" autoComplete="name" placeholder="Ex.: Maria Souza" maxLength={80} {...campo("nome")} />
          </Card>
          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Contato</h2>
            <p className={styles.sectionText}>As ONGs falam com você por este WhatsApp.</p>
            <TextField
              label="WhatsApp"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="(11) 98765-4321"
              {...campo("whatsapp")}
            />
          </Card>
          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Sobre você</h2>
            <p className={styles.sectionText}>As ONGs leem este texto para avaliar o seu pedido de adoção.</p>
            <TextArea
              label="Apresentação"
              placeholder="Conte como é a sua casa, quem mora com você, a sua rotina e por que quer adotar."
              hint={textoContadorLetras(valores.bio.length, BIO_MAXIMA)}
              maxLength={BIO_MAXIMA}
              {...campo("bio")}
            />
          </Card>
          <Card className={styles.note}>
            <span className={styles.noteIcon} aria-hidden="true">
              🔒
            </span>
            <p className={styles.noteText}>
              Só as ONGs dos animais em que você se interessar veem a sua foto, o seu WhatsApp e a sua apresentação.
            </p>
          </Card>
          {erro && <Alert>{erro}</Alert>}
          {salvo && <Alert tone="success">Perfil salvo com sucesso! As ONGs já podem conhecer você. 🐾</Alert>}
          <div className={styles.actions}>
            <Button type="submit" fullWidth loading={enviando}>
              {enviando ? "Salvando..." : "Salvar perfil"}
            </Button>
            {salvo && (
              <LinkButton href={ROTAS.adotante.preferencias} fullWidth>
                Continuar: o que você procura
              </LinkButton>
            )}
            <LinkButton href={ROTAS.inicio} variant="ghost" fullWidth>
              Voltar para o início
            </LinkButton>
          </div>
        </form>
      </div>
    </main>
  );
}
