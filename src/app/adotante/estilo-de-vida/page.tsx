"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Alert, Button, Card, LinkButton, SimNaoGroup, Skeleton, TextArea } from "@/components/ui";
import { textoContadorLetras } from "@/lib/adotantes/textos";
import { textoProgresso } from "@/lib/estiloDeVida/resumo";
import { criarRespostasIniciais, respostasParaEdicao, type CampoSimNao, type RespostasEmEdicao } from "@/lib/estiloDeVida/opcoes";
import { ROTAS } from "@/lib/inicio/rotas";
import { MOTIVO_MAXIMO, montarRespostas, validarEstiloDeVida, type EstiloDeVidaErrors } from "@/lib/validation/estiloDeVida";
import { lerAdotante, salvarResponsabilidade } from "@/services/adotantes";
import { observarSessao } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import styles from "./page.module.css";

export default function EstiloDeVidaPage() {
  const router = useRouter();
  const [carregando, setCarregando] = useState(true);
  const [uid, setUid] = useState("");
  const [erro, setErro] = useState("");
  const [valores, setValores] = useState<RespostasEmEdicao>(criarRespostasIniciais);
  const [erros, setErros] = useState<EstiloDeVidaErrors>({});
  const [enviando, setEnviando] = useState(false);
  const [salvo, setSalvo] = useState(false);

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
            if (cancelado) return;
            if (!perfil) {
              router.replace(ROTAS.adotante.perfil);
              return;
            }
            if (perfil.responsabilidade) setValores(respostasParaEdicao(perfil.responsabilidade));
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

  const alterar = <K extends keyof RespostasEmEdicao>(campo: K, valor: RespostasEmEdicao[K]) => {
    setValores((v) => ({ ...v, [campo]: valor }));
    setSalvo(false);
    setErros((atual) => ({ ...atual, [campo]: undefined }));
  };

  const simNao = (campo: CampoSimNao) => ({
    value: valores[campo],
    error: erros[campo],
    onChange: (valor: boolean) => alterar(campo, valor),
  });

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setErro("");
    setSalvo(false);
    const novosErros = validarEstiloDeVida(valores);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    setEnviando(true);
    try {
      await salvarResponsabilidade(uid, montarRespostas(valores));
      setSalvo(true);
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
          Carregando as suas respostas...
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
        <p className={styles.eyebrow}>Passo 3 de 5 · Estilo de vida</p>
        <h1 className={styles.title}>Vamos falar sobre a sua rotina</h1>
        <p className={styles.subtitle}>Adoção responsável começa com sinceridade. Não há resposta certa: queremos o melhor lar para cada bichinho.</p>
      </header>
      <div className={styles.content}>
        <form onSubmit={enviar} noValidate className={styles.form}>
          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Moradia</h2>
            <p className={styles.sectionText}>Onde o seu novo amigo vai viver.</p>
            <SimNaoGroup legend="Você mora de aluguel?" {...simNao("moraDeAluguel")} />
            {valores.moraDeAluguel === true && (
              <SimNaoGroup legend="O proprietário permite animais?" {...simNao("proprietarioPermite")} />
            )}
            <SimNaoGroup legend="Se você se mudar, levaria o animal junto?" {...simNao("levariaNaMudanca")} />
          </Card>
          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Segurança do lar</h2>
            <p className={styles.sectionText}>Fugas e acidentes são a causa mais comum de bichinhos perdidos.</p>
            <SimNaoGroup
              legend="Sua casa tem portão seguro, sem acesso à rua?"
              hint="Se você mora em apartamento, responda “Não” e conte sobre a tela na próxima pergunta."
              {...simNao("casaSegura")}
            />
            <SimNaoGroup
              legend="Seu apartamento é telado ou você pretende telar antes de adotar?"
              hint="Gatos precisam de telas nas janelas e na sacada."
              {...simNao("apartamentoTelado")}
            />
          </Card>
          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Rotina e cuidados</h2>
            <p className={styles.sectionText}>Ração, vacinas e consultas fazem parte da vida de um bichinho.</p>
            <SimNaoGroup
              legend="Você tem condições financeiras para ração, vacinas e emergências veterinárias?"
              {...simNao("temCondicoesFinanceiras")}
            />
            <SimNaoGroup
              legend="Você tem paciência para o período de adaptação comportamental?"
              hint="Nas primeiras semanas é normal o animal estranhar a casa, chorar ou fazer bagunça."
              {...simNao("temPaciencia")}
            />
            <SimNaoGroup legend="Há crianças pequenas ou pessoas idosas na casa?" {...simNao("criancasOuIdosos")} />
          </Card>
          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Compromisso com a adoção</h2>
            <p className={styles.sectionText}>Um animal adotado é para a vida toda. Responda com calma.</p>
            <TextArea
              label="Tem algum motivo que te faria devolver o animal? Tem certeza que deseja adotar neste momento?"
              placeholder="Ex.: Tenho certeza. Só pensaria em devolver se... "
              hint={textoContadorLetras(valores.motivoDevolucao.length, MOTIVO_MAXIMO)}
              maxLength={MOTIVO_MAXIMO}
              value={valores.motivoDevolucao}
              error={erros.motivoDevolucao}
              onChange={(e) => alterar("motivoDevolucao", e.target.value)}
            />
          </Card>
          <Card className={styles.note}>
            <span className={styles.noteIcon} aria-hidden="true">
              🔒
            </span>
            <p className={styles.noteText}>
              Estas respostas são vistas só pelas ONGs dos animais em que você demonstrar interesse. Seja sincera: a ONG quer acertar o lar, não julgar.
            </p>
          </Card>
          <p className={styles.progresso} aria-live="polite">
            {textoProgresso(valores)}
          </p>
          {erro && <Alert>{erro}</Alert>}
          {salvo && <Alert tone="success">Respostas salvas! Obrigada por adotar com responsabilidade. 🐾</Alert>}
          <div className={styles.actions}>
            <Button type="submit" fullWidth loading={enviando}>
              {enviando ? "Salvando..." : "Salvar respostas"}
            </Button>
            <LinkButton href={ROTAS.adotante.preferencias} variant="ghost" fullWidth>
              Voltar para as preferências
            </LinkButton>
          </div>
        </form>
      </div>
    </main>
  );
}
