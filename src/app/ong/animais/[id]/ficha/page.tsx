"use client";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Alert, Button, Card, Checkbox, LinkButton, Skeleton, TextArea } from "@/components/ui";
import { ROTAS } from "@/lib/inicio/rotas";
import { EMOJI_ESPECIE } from "@/lib/pets/rotulos";
import { FICHA_VAZIA, LIMITE_OBSERVACOES, exigeObservacoes, validarFicha, type FichaErrors, type FichaInput } from "@/lib/validation/fichaPet";
import type { AnimalDoc } from "@/models";
import { lerAnimal, salvarFichaPet } from "@/services/animais";
import { observarSessao } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import styles from "./page.module.css";

type Estado = "carregando" | "pronto" | "naoEncontrado";

export default function FichaAnimalPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const animalId = params.id;
  const [estado, setEstado] = useState<Estado>("carregando");
  const [animal, setAnimal] = useState<AnimalDoc | null>(null);
  const [erro, setErro] = useState("");
  const [valores, setValores] = useState<FichaInput>(FICHA_VAZIA);
  const [erros, setErros] = useState<FichaErrors>({});
  const [salvando, setSalvando] = useState(false);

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
        lerAnimal(animalId)
          .then((encontrado) => {
            if (cancelado) return;
            // Só a ONG dona do animal pode preencher a ficha.
            if (!encontrado || encontrado.ongUid !== user.uid) {
              setEstado("naoEncontrado");
              return;
            }
            setAnimal(encontrado);
            if (encontrado.ficha) {
              const { atualizadoEm, ...ficha } = encontrado.ficha;
              void atualizadoEm;
              setValores(ficha);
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
  }, [router, animalId]);

  function marcar(campo: keyof FichaInput, marcado: boolean) {
    setValores((v) => ({ ...v, [campo]: marcado }));
    setErros({});
  }

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setErro("");
    const novosErros = validarFicha(valores);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) {
      // Leva o foco ao primeiro campo com problema para quem usa teclado ou leitor de tela.
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    setSalvando(true);
    try {
      await salvarFichaPet(animalId, valores);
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
          Carregando a ficha do animal...
        </p>
        <div className={styles.content}>
          <Skeleton size="title" />
          <Skeleton size="line" />
          <Skeleton size="line" />
        </div>
      </main>
    );
  }

  if (estado === "naoEncontrado" || !animal) {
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

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Image src="/assets/img/logomiau.png" alt="MiAu" width={80} height={78} priority className={styles.logo} />
        <h1 className={styles.title}>{animal.ficha ? "Atualizar ficha técnica" : "Ficha técnica"}</h1>
        <p className={styles.pet}>
          <span aria-hidden="true">{EMOJI_ESPECIE[animal.especie]}</span>
          {animal.nome}
        </p>
        <p className={styles.subtitle}>Informações de saúde ajudam a encontrar a família preparada para cuidar dele. 💗</p>
      </header>
      <div className={styles.content}>
        <form onSubmit={enviar} noValidate className={styles.form}>
          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Castração e vacinas</h2>
            <div className={styles.checks}>
              <Checkbox
                label="Castrado e vacinado"
                checked={valores.castradoVacinado}
                invalid={!!erros.castracao}
                onChange={(e) => marcar("castradoVacinado", e.target.checked)}
              />
              <Checkbox
                label="Não castrado"
                checked={valores.naoCastrado}
                invalid={!!erros.castracao}
                onChange={(e) => marcar("naoCastrado", e.target.checked)}
              />
            </div>
            {erros.castracao && (
              <p className={styles.error} role="alert">
                {erros.castracao}
              </p>
            )}
          </Card>

          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Saúde geral</h2>
            <div className={styles.checks}>
              <Checkbox
                label="Saudável"
                description="Sem doenças conhecidas."
                checked={valores.saudavel}
                invalid={!!erros.saude}
                onChange={(e) => marcar("saudavel", e.target.checked)}
              />
              <Checkbox
                label="Possui alguma doença"
                description="Ex.: FIV, FeLV, cinomose."
                checked={valores.possuiDoenca}
                invalid={!!erros.saude}
                onChange={(e) => marcar("possuiDoenca", e.target.checked)}
              />
            </div>
            {erros.saude && (
              <p className={styles.error} role="alert">
                {erros.saude}
              </p>
            )}
          </Card>

          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Cuidados e características</h2>
            <div className={styles.checks}>
              <Checkbox
                label="Possui alergia"
                checked={valores.possuiAlergia}
                onChange={(e) => marcar("possuiAlergia", e.target.checked)}
              />
              <Checkbox
                label="Toma remédio ou vai ao veterinário com frequência"
                checked={valores.tomaRemedio}
                onChange={(e) => marcar("tomaRemedio", e.target.checked)}
              />
              <Checkbox
                label="Animal especial"
                description="Deficiência física ou sensorial (cego, amputado, paraplégico)."
                checked={valores.animalEspecial}
                onChange={(e) => marcar("animalEspecial", e.target.checked)}
              />
              <Checkbox
                label="SRD (sem raça definida)"
                checked={valores.srd}
                onChange={(e) => marcar("srd", e.target.checked)}
              />
            </div>
          </Card>

          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Detalhes de saúde</h2>
            <TextArea
              label="Doenças, alergias e cuidados"
              rows={4}
              maxLength={LIMITE_OBSERVACOES}
              placeholder="Ex.: FIV positivo, assintomático. Precisa de ração hipoalergênica e consulta a cada 6 meses."
              hint={
                exigeObservacoes(valores)
                  ? "Como você marcou cuidados especiais, conte os detalhes aqui."
                  : `Opcional. ${valores.observacoes.trim().length}/${LIMITE_OBSERVACOES} letras.`
              }
              value={valores.observacoes}
              error={erros.observacoes}
              onChange={(e) => {
                setValores((v) => ({ ...v, observacoes: e.target.value }));
                setErros((atual) => ({ ...atual, observacoes: undefined }));
              }}
            />
          </Card>

          {erro && <Alert>{erro}</Alert>}
          <div className={styles.actions}>
            <Button type="submit" fullWidth loading={salvando}>
              {salvando ? "Salvando..." : "Salvar ficha técnica"}
            </Button>
            <LinkButton href={ROTAS.ong.painel} variant="ghost" fullWidth>
              Preencher depois
            </LinkButton>
          </div>
        </form>
      </div>
    </main>
  );
}
