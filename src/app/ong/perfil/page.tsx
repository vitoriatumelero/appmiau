"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Alert, Button, Card, ImageUpload, LinkButton, TextArea, TextField } from "@/components/ui";
import { formatarTelefone } from "@/lib/ong/contato";
import { validarArquivoLogo } from "@/lib/ong/logo";
import { validarPerfilOng, type PerfilOngErrors, type PerfilOngInput } from "@/lib/validation/perfilOng";
import { enviarLogoOng } from "@/services/storage";
import { lerPerfilOng, salvarPerfilOng } from "@/services/ongs";
import { ROTAS } from "@/lib/inicio/rotas";
import { observarSessao } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import styles from "./page.module.css";

type Estado = "carregando" | "pronto";

const VAZIO: PerfilOngInput = {
  nome: "",
  whatsapp: "",
  instagram: "",
  facebook: "",
  site: "",
  enderecoDoacoes: "",
  chavePix: "",
};

export default function PerfilOngPage() {
  const router = useRouter();
  const [estado, setEstado] = useState<Estado>("carregando");
  const [uid, setUid] = useState("");
  const [erro, setErro] = useState("");
  const [valores, setValores] = useState<PerfilOngInput>(VAZIO);
  const [erros, setErros] = useState<PerfilOngErrors>({});
  const [logoUrl, setLogoUrl] = useState("");
  const [logoArquivo, setLogoArquivo] = useState<File | null>(null);
  const [erroLogo, setErroLogo] = useState("");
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
        lerPerfilOng(user.uid)
          .then((perfil) => {
            if (cancelado || !perfil) return;
            setValores({
              nome: perfil.nome,
              whatsapp: formatarTelefone(perfil.whatsapp),
              instagram: perfil.instagram ?? "",
              facebook: perfil.facebook ?? "",
              site: perfil.site ?? "",
              enderecoDoacoes: perfil.enderecoDoacoes,
              chavePix: perfil.chavePix,
            });
            setLogoUrl(perfil.logoUrl ?? "");
          })
          .catch((err) => {
            if (!cancelado) setErro(friendlyMessage(err));
          })
          .finally(() => {
            if (!cancelado) setEstado("pronto");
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

  const campo = (k: keyof PerfilOngInput) => ({
    value: valores[k],
    error: erros[k],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const valor = k === "whatsapp" ? formatarTelefone(e.target.value) : e.target.value;
      setValores((v) => ({ ...v, [k]: valor }));
      setSalvo(false);
      if (erros[k]) setErros((atual) => ({ ...atual, [k]: undefined }));
    },
  });

  function escolherLogo(arquivo: File) {
    const problema = validarArquivoLogo(arquivo);
    setErroLogo(problema ?? "");
    if (problema) return;
    if (previaLocal.current) URL.revokeObjectURL(previaLocal.current);
    previaLocal.current = URL.createObjectURL(arquivo);
    setLogoArquivo(arquivo);
    setLogoUrl(previaLocal.current);
    setSalvo(false);
  }

  function removerLogo() {
    setLogoArquivo(null);
    setLogoUrl("");
    setErroLogo("");
    setSalvo(false);
  }

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setErro("");
    setSalvo(false);
    const novosErros = validarPerfilOng(valores);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) {
      // Leva o foco ao primeiro campo com problema para quem usa teclado ou leitor de tela.
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    setEnviando(true);
    try {
      const urlFinal = logoArquivo ? await enviarLogoOng(uid, logoArquivo) : logoUrl;
      const perfil = await salvarPerfilOng(uid, valores, urlFinal);
      setLogoUrl(perfil.logoUrl ?? "");
      setLogoArquivo(null);
      setSalvo(true);
    } catch (err) {
      setErro(friendlyMessage(err));
    } finally {
      setEnviando(false);
    }
  }

  if (estado === "carregando") {
    return (
      <main className={styles.page}>
        <div className={styles.loading} role="status">
          <span className={styles.spinner} aria-hidden="true" />
          <p>Carregando o perfil da ONG...</p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Image src="/assets/img/logomiau.png" alt="MiAu" width={80} height={78} priority className={styles.logo} />
        <h1 className={styles.title}>Perfil da ONG</h1>
        <p className={styles.subtitle}>Conte quem vocês são para que adotantes e doadores confiem e encontrem vocês.</p>
      </header>
      <div className={styles.content}>
        <form onSubmit={enviar} noValidate className={styles.form}>
          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Identidade</h2>
            <ImageUpload
              label="Logo da ONG"
              previewUrl={logoUrl}
              placeholder="🏠"
              hint="PNG, JPG ou WebP com até 2 MB."
              error={erroLogo}
              onSelect={escolherLogo}
              onRemove={removerLogo}
            />
            <TextField label="Nome da ONG" autoComplete="organization" placeholder="Ex.: ONG Patinhas Felizes" maxLength={80} {...campo("nome")} />
          </Card>

          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Contato</h2>
            <p className={styles.sectionText}>Os adotantes vão falar com vocês por este WhatsApp.</p>
            <TextField
              label="WhatsApp"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="(11) 98765-4321"
              {...campo("whatsapp")}
            />
            <div className={styles.row}>
              <TextField label="Instagram (opcional)" placeholder="@suaong" autoCapitalize="none" {...campo("instagram")} />
              <TextField label="Facebook (opcional)" placeholder="suaong" autoCapitalize="none" {...campo("facebook")} />
            </div>
            <TextField
              label="Site (opcional)"
              type="url"
              inputMode="url"
              placeholder="suaong.org.br"
              autoCapitalize="none"
              {...campo("site")}
            />
          </Card>

          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Doações</h2>
            <p className={styles.sectionText}>Aparecem na tela de doações para quem quiser ajudar.</p>
            <TextField
              label="Chave Pix"
              placeholder="E-mail, telefone, CPF/CNPJ ou chave aleatória" maxLength={80}
              autoCapitalize="none"
              {...campo("chavePix")}
            />
            <TextArea
              label="Endereço para entrega de doações"
              placeholder="Rua, número, bairro, cidade e horários de atendimento"
              hint="Ração, remédios, cobertores e outros itens físicos."
              maxLength={300}
              {...campo("enderecoDoacoes")}
            />
          </Card>

          {erro && <Alert>{erro}</Alert>}
          {salvo && <Alert tone="success">Perfil da ONG salvo com sucesso! 🐾</Alert>}
          <div className={styles.actions}>
            <Button type="submit" fullWidth loading={enviando}>
              {enviando ? "Salvando..." : "Salvar perfil"}
            </Button>
            <LinkButton href={ROTAS.ong.painel} variant="ghost" fullWidth>
              Voltar para o painel
            </LinkButton>
          </div>
        </form>
      </div>
    </main>
  );
}
