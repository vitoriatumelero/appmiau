"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Alert, Button, Card, Checkbox, CheckboxGroup, LinkButton, OptionGroup, Skeleton, TextArea } from "@/components/ui";
import { textoContadorLetras } from "@/lib/adotantes/textos";
import { DETALHE_PORTE_MAXIMO, validarPreferenciasPet, type PreferenciasPetErrors } from "@/lib/validation/preferenciasPet";
import { textoResumoCriterios } from "@/lib/preferencias/resumo";
import { ROTAS } from "@/lib/inicio/rotas";
import { criarPreferenciasIniciais, OPCOES_FASE_DE_VIDA, OPCOES_PORTE } from "@/lib/preferencias/opcoes";
import type { PreferenciasPet } from "@/models";
import { lerAdotante, salvarPreferenciasPet } from "@/services/adotantes";
import { observarSessao } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import styles from "./page.module.css";

type Marcavel =
  | "precisaCastradoVacinado"
  | "semDoenca"
  | "semAlergia"
  | "precisaAtivo"
  | "semPeludo"
  | "aceitaEspeciais"
  | "apenasPreferencia";

export default function PreferenciasPetPage() {
  const router = useRouter();
  const [carregando, setCarregando] = useState(true);
  const [uid, setUid] = useState("");
  const [erro, setErro] = useState("");
  const [valores, setValores] = useState<PreferenciasPet>(criarPreferenciasIniciais);
  const [erros, setErros] = useState<PreferenciasPetErrors>({});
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
            if (perfil.preferencias) setValores(perfil.preferencias);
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

  const alterar = <K extends keyof PreferenciasPet>(campo: K, valor: PreferenciasPet[K]) => {
    setValores((v) => ({ ...v, [campo]: valor }));
    setSalvo(false);
    setErros((atual) => ({ ...atual, [campo]: undefined }));
  };

  const marcavel = (campo: Marcavel) => ({
    checked: valores[campo],
    onChange: () => alterar(campo, !valores[campo]),
  });

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setErro("");
    setSalvo(false);
    const novosErros = validarPreferenciasPet(valores);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) {
      // Leva o foco ao primeiro campo com problema para quem usa teclado ou leitor de tela.
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    setEnviando(true);
    try {
      setValores(await salvarPreferenciasPet(uid, valores));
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
          Carregando as suas preferências...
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
        <p className={styles.eyebrow}>Passo 2 de 5 · Preferências</p>
        <h1 className={styles.title}>Como é o seu companheiro ideal?</h1>
        <p className={styles.subtitle}>Marque só o que importa para você. Usamos as respostas para mostrar os animais mais compatíveis.</p>
      </header>
      <div className={styles.content}>
        <form onSubmit={enviar} noValidate className={styles.form}>
          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Saúde do bichinho</h2>
            <p className={styles.sectionText}>Cuidados de saúde mudam muito a rotina e o orçamento.</p>
            <Checkbox label="Precisa já estar castrado e vacinado" {...marcavel("precisaCastradoVacinado")} />
            <Checkbox label="Não pode ter nenhuma doença" {...marcavel("semDoenca")} />
            <Checkbox label="Não pode ter alergia" {...marcavel("semAlergia")} />
          </Card>
          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Energia e pelagem</h2>
            <p className={styles.sectionText}>Pense no tempo que você tem para passear, brincar e escovar.</p>
            <Checkbox
              label="Precisa ser ativo e brincalhão"
              description="Tenho disponibilidade para passear todos os dias."
              {...marcavel("precisaAtivo")}
            />
            <Checkbox
              label="Não pode ser peludo"
              description="Prefiro um animal que não solte muito pelo."
              {...marcavel("semPeludo")}
            />
          </Card>
          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Porte</h2>
            <p className={styles.sectionText}>Sem nenhum marcado, mostramos animais de qualquer tamanho.</p>
            <CheckboxGroup
              legend="Quais portes combinam com a sua casa?"
              options={OPCOES_PORTE}
              value={valores.portes}
              error={erros.portes}
              onChange={(portes) => alterar("portes", portes)}
            />
            <TextArea
              label="Quer detalhar? (opcional)"
              placeholder="Ex.: moro em apartamento pequeno, prefiro um cão que caiba no colo."
              hint={textoContadorLetras(valores.portesDetalhe.length, DETALHE_PORTE_MAXIMO)}
              maxLength={DETALHE_PORTE_MAXIMO}
              value={valores.portesDetalhe}
              error={erros.portesDetalhe}
              onChange={(e) => alterar("portesDetalhe", e.target.value)}
            />
          </Card>
          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Fase de vida</h2>
            <p className={styles.sectionText}>Filhotes pedem energia e paciência; adultos e idosos costumam ser mais tranquilos.</p>
            <OptionGroup
              legend="Qual fase combina com a sua rotina?"
              options={OPCOES_FASE_DE_VIDA}
              value={valores.faseDeVida}
              error={erros.faseDeVida}
              onChange={(fase) => alterar("faseDeVida", fase)}
            />
            <Checkbox
              label="Aceito animais especiais ou idosos"
              description="Cegos, amputados, paraplégicos ou com cuidados contínuos."
              {...marcavel("aceitaEspeciais")}
            />
          </Card>
          <Card className={styles.section}>
            <h2 className={styles.sectionTitle}>Quão importante é isso?</h2>
            <p className={styles.sectionText}>
              Itens de necessidade escondem os animais que não combinam. Itens de preferência só mudam a ordem da lista.
            </p>
            <Checkbox
              label="Tenho apenas preferência nos itens assinalados"
              description="Não é extrema necessidade: ainda quero ver animais que atendam só parte do que marquei."
              {...marcavel("apenasPreferencia")}
            />
            <p className={styles.resumo} aria-live="polite">
              {textoResumoCriterios(valores)}
            </p>
          </Card>
          <Card className={styles.note}>
            <span className={styles.noteIcon} aria-hidden="true">
              💡
            </span>
            <p className={styles.noteText}>Você pode mudar estas respostas quando quiser, e a sua lista de animais se ajusta.</p>
          </Card>
          {erro && <Alert>{erro}</Alert>}
          {salvo && <Alert tone="success">Preferências salvas! Já podemos buscar o seu match. 🐾</Alert>}
          <div className={styles.actions}>
            <Button type="submit" fullWidth loading={enviando}>
              {enviando ? "Salvando..." : "Salvar preferências"}
            </Button>
            {salvo && (
              <LinkButton href={ROTAS.adotante.estiloDeVida} fullWidth>
                Continuar: o seu estilo de vida
              </LinkButton>
            )}
            <LinkButton href={ROTAS.adotante.perfil} variant="ghost" fullWidth>
              Voltar para o meu perfil
            </LinkButton>
          </div>
        </form>
      </div>
    </main>
  );
}
