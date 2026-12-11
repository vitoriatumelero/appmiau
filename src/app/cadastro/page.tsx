"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { Alert, Button, LinkButton, TextField } from "@/components/ui";
import { useRedirecionarSeLogado } from "@/lib/sessao/useRedirecionarSeLogado";
import { SENHA_MINIMA, validarCadastro, type CadastroErrors } from "@/lib/validation/cadastro";
import { cadastrarUsuario } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import styles from "./page.module.css";

export default function CadastroPage() {
  const [valores, setValores] = useState({ nome: "", email: "", senha: "", confirmarSenha: "" });
  const [erros, setErros] = useState<CadastroErrors>({});
  const [erroGeral, setErroGeral] = useState("");
  const [sucesso, setSucesso] = useState(false);
  const [enviando, setEnviando] = useState(false);
  useRedirecionarSeLogado(!enviando && !sucesso);

  const campo = (k: keyof typeof valores) => ({
    value: valores[k],
    error: erros[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      setValores((v) => ({ ...v, [k]: e.target.value }));
      if (erros[k]) setErros((atual) => ({ ...atual, [k]: undefined }));
    },
  });

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setErroGeral("");
    const novosErros = validarCadastro(valores);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;
    setEnviando(true);
    try {
      await cadastrarUsuario(valores.nome, valores.email, valores.senha);
      setSucesso(true);
    } catch (err) {
      setErroGeral(friendlyMessage(err));
    } finally {
      setEnviando(false);
    }
  }

  if (sucesso)
    return (
      <AuthLayout title="Conta criada!" subtitle="Que bom ter você no MiAu.">
        <div className={styles.success}>
          <p>Agora vamos encontrar o melhor match entre você e os animais das ONGs.</p>
          <LinkButton href="/inicio" fullWidth>
            Continuar
          </LinkButton>
        </div>
      </AuthLayout>
    );

  return (
    <AuthLayout
      title="Criar conta"
      subtitle="Aqui encontramos o animal mais compatível com você."
      footer={
        <p>
          Já tem uma conta? <Link href="/login">Entrar</Link>
        </p>
      }
    >
      <form onSubmit={enviar} noValidate className={styles.form}>
        <TextField
          label="Nome completo"
          type="text"
          autoComplete="name"
          placeholder="Ex.: Maria Souza"
          {...campo("nome")}
        />
        <TextField
          label="E-mail"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="voce@email.com"
          {...campo("email")}
        />
        <TextField
          label="Senha"
          type="password"
          autoComplete="new-password"
          hint={`Mínimo de ${SENHA_MINIMA} caracteres.`}
          {...campo("senha")}
        />
        <TextField
          label="Confirmar senha"
          type="password"
          autoComplete="new-password"
          {...campo("confirmarSenha")}
        />
        {erroGeral && <Alert>{erroGeral}</Alert>}
        <div className={styles.actions}>
          <Button type="submit" fullWidth loading={enviando}>
            {enviando ? "Criando conta..." : "Cadastrar"}
          </Button>
        </div>
      </form>
    </AuthLayout>
  );
}
