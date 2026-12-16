"use client";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimalFormFields } from "@/components/pets/AnimalFormFields";
import { Alert, Badge, Button, Card, LinkButton, Skeleton } from "@/components/ui";
import { ROTAS } from "@/lib/inicio/rotas";
import { animalParaInput, houveMudanca } from "@/lib/pets/edicao";
import { validarFotoAnimal } from "@/lib/pets/foto";
import { EMOJI_ESPECIE, ROTULO_STATUS } from "@/lib/pets/rotulos";
import { proximoStatus, textosDoStatus } from "@/lib/pets/status";
import { validarAnimal, type AnimalErrors, type AnimalInput } from "@/lib/validation/animal";
import type { AnimalDoc } from "@/models";
import { alterarStatusAnimal, atualizarAnimal, lerAnimal } from "@/services/animais";
import { observarSessao } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import { enviarFotoAnimal } from "@/services/storage";
import styles from "./page.module.css";

type Estado = "carregando" | "pronto" | "naoEncontrado";

export default function EditarAnimalPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const animalId = params.id;
  const [estado, setEstado] = useState<Estado>("carregando");
  const [uid, setUid] = useState("");
  const [animal, setAnimal] = useState<AnimalDoc | null>(null);
  const [erro, setErro] = useState("");
  const [valores, setValores] = useState<AnimalInput | null>(null);
  const [erros, setErros] = useState<AnimalErrors>({});
  const [fotoUrl, setFotoUrl] = useState("");
  const [fotoArquivo, setFotoArquivo] = useState<File | null>(null);
  const [erroFoto, setErroFoto] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [trocandoStatus, setTrocandoStatus] = useState(false);
  const [aviso, setAviso] = useState("");
  const [confirmando, setConfirmando] = useState(false);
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
        lerAnimal(animalId)
          .then((encontrado) => {
            if (cancelado) return;
            // Só a ONG dona do animal pode editá-lo.
            if (!encontrado || encontrado.ongUid !== user.uid) {
              setEstado("naoEncontrado");
              return;
            }
            setAnimal(encontrado);
            setValores(animalParaInput(encontrado));
            setFotoUrl(encontrado.fotoUrl ?? "");
            setEstado("pronto");
          })
          .catch((err) => {
            if (cancelado) return;
            setErro(friendlyMessage(err));
            setEstado("naoEncontrado");
          });
      });
    } catch (err) {
      queueMicrotask(() => {
        if (cancelado) return;
        setErro(friendlyMessage(err));
        setEstado("naoEncontrado");
      });
    }
    return () => {
      cancelado = true;
      cancelar();
    };
  }, [router, animalId]);

  function alterar<K extends keyof AnimalInput>(campo: K, valor: AnimalInput[K]) {
    setValores((v) => (v ? { ...v, [campo]: valor } : v));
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

  // "Remover" só aparece com uma foto nova escolhida: descartá-la volta para a foto já salva.
  function descartarFotoNova() {
    if (previaLocal.current) URL.revokeObjectURL(previaLocal.current);
    previaLocal.current = "";
    setFotoArquivo(null);
    setFotoUrl(animal?.fotoUrl ?? "");
    setErroFoto("");
  }

  async function trocarStatus() {
    if (!animal) return;
    setErro("");
    setAviso("");
    setConfirmando(false);
    setTrocandoStatus(true);
    try {
      const novo = proximoStatus(animal.status);
      await alterarStatusAnimal(animal.id, novo);
      setAnimal({ ...animal, status: novo });
      setAviso(textosDoStatus(novo, animal.nome).sucesso);
    } catch (err) {
      setErro(friendlyMessage(err));
    } finally {
      setTrocandoStatus(false);
    }
  }

  async function enviar(e: FormEvent) {
    e.preventDefault();
    if (!animal || !valores) return;
    setErro("");
    const novosErros = validarAnimal(valores);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) {
      // Leva o foco ao primeiro campo com problema para quem usa teclado ou leitor de tela.
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    if (!houveMudanca(animal, valores, !!fotoArquivo)) {
      router.push(ROTAS.ong.painel);
      return;
    }
    setSalvando(true);
    try {
      const url = fotoArquivo ? await enviarFotoAnimal(uid, animal.id, fotoArquivo) : undefined;
      await atualizarAnimal(animal.id, valores, url);
      router.push(ROTAS.ong.painel);
    } catch (err) {
      setErro(friendlyMessage(err));
      setSalvando(false);
    }
  }

  if (estado === "carregando") {
    return (
      <main className={styles.page} aria-busy="true">
        <p className={styles.srOnly} role="status">
          Carregando os dados do animal...
        </p>
        <div className={styles.content}>
          <Skeleton size="title" />
          <Skeleton size="image" />
          <Skeleton size="line" />
        </div>
      </main>
    );
  }

  if (estado === "naoEncontrado" || !animal || !valores) {
    return (
      <main className={styles.page}>
        <div className={styles.content}>
          <Alert>{erro || "Não encontramos este animal. Ele pode ter sido removido ou pertencer a outra ONG."}</Alert>
          <LinkButton href={ROTAS.ong.painel} fullWidth>
            Voltar para o painel
          </LinkButton>
        </div>
      </main>
    );
  }

  const textos = textosDoStatus(animal.status, animal.nome);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Image src="/assets/img/logomiau.png" alt="MiAu" width={80} height={78} priority className={styles.logo} />
        <h1 className={styles.title}>Editar animal</h1>
        <p className={styles.pet}>
          <span aria-hidden="true">{EMOJI_ESPECIE[animal.especie]}</span>
          {animal.nome}
          {animal.status === "adotado" && <span className={styles.adotado}>· adotado</span>}
        </p>
        <p className={styles.subtitle}>Mantenha as informações sempre atualizadas para os adotantes. 💗</p>
      </header>
      <div className={styles.content}>
        <Card className={styles.status}>
          <div className={styles.statusHead}>
            <h2 className={styles.sectionTitle}>Situação</h2>
            <Badge tone={animal.status === "adotado" ? "success" : "primary"}>{ROTULO_STATUS[animal.status]}</Badge>
          </div>
          <p className={styles.statusText}>
            <strong>{textos.titulo}.</strong> {textos.descricao}
          </p>
          {aviso && <Alert tone="success">{aviso}</Alert>}
          {confirmando ? (
            <div className={styles.confirm} role="group" aria-label="Confirmar mudança de situação">
              <p className={styles.confirmText}>{textos.confirmacao}</p>
              <div className={styles.confirmActions}>
                <Button fullWidth loading={trocandoStatus} onClick={trocarStatus}>
                  Sim, confirmar
                </Button>
                <Button variant="ghost" fullWidth disabled={trocandoStatus} onClick={() => setConfirmando(false)}>
                  Cancelar
                </Button>
              </div>
            </div>
          ) : (
            <Button
              variant="secondary"
              fullWidth
              onClick={() => {
                setAviso("");
                setConfirmando(true);
              }}
            >
              {textos.acao}
            </Button>
          )}
        </Card>

        <form onSubmit={enviar} noValidate className={styles.form}>
          <AnimalFormFields
            valores={valores}
            erros={erros}
            onChange={alterar}
            fotoUrl={fotoUrl}
            erroFoto={erroFoto}
            onSelectFoto={escolherFoto}
            onRemoveFoto={fotoArquivo ? descartarFotoNova : undefined}
          />

          <Card className={styles.status}>
            <h2 className={styles.sectionTitle}>Ficha técnica</h2>
            <p className={styles.statusText}>
              {animal.ficha
                ? "Saúde, castração e cuidados já foram informados. Atualize sempre que algo mudar."
                : "Ainda falta preencher a ficha de saúde. Ela ajuda a encontrar a família preparada."}
            </p>
            <LinkButton href={ROTAS.ong.fichaAnimal(animal.id)} variant="secondary" fullWidth>
              {animal.ficha ? "Atualizar a ficha técnica" : "Preencher a ficha técnica"}
            </LinkButton>
          </Card>

          {erro && <Alert>{erro}</Alert>}
          <div className={styles.actions}>
            <Button type="submit" fullWidth loading={salvando}>
              {salvando ? "Salvando..." : "Salvar alterações"}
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
