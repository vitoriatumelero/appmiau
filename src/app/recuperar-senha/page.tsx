"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { Alert, Button, LinkButton, TextField } from "@/components/ui";
import { validarEmailRecuperacao } from "@/lib/validation/login";
import { recuperarSenha } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import styles from "./page.module.css";

export default function RecuperarSenhaPage() {
  const [email, setEmail] = useState("");
  const [erro, setErro] = useState<string | undefined>();
  const [erroGeral, setErroGeral] = useState("");
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setErroGeral("");
    const problema = validarEmailRecuperacao(email);
    setErro(problema);
    if (problema) return;
    setEnviando(true);
    try {
      await recuperarSenha(email);
      setEnviado(true);
    } catch (err) {
      setErroGeral(friendlyMessage(err));
    } finally {
      setEnviando(false);
    }
  }

  if (enviado)
    return (
      <AuthLayout title="Confira seu e-mail" subtitle="Enviamos as instruções para você.">
        <div className={styles.success}>
          <span className={styles.icon} aria-hidden="true">
            💌
          </span>
          <p>
            Se existir uma conta para <strong>{email.trim()}</strong>, você receberá um link para
            criar uma nova senha em instantes. Não esqueça de olhar o spam.
          </p>
          <LinkButton href="/login" fullWidth>
            Voltar para o login
          </LinkButton>
        </div>
      </AuthLayout>
    );

  return (
    <AuthLayout
      title="Esqueceu a senha?"
      subtitle="Sem problema! Informe seu e-mail e enviaremos um link para você criar uma nova."
      footer={
        <p>
          Lembrou? <Link href="/login">Voltar para o login</Link>
        </p>
      }
    >
      <form onSubmit={enviar} noValidate className={styles.form}>
        <TextField
          label="E-mail"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="voce@email.com"
          value={email}
          error={erro}
          onChange={(e) => {
            setEmail(e.target.value);
            if (erro) setErro(undefined);
          }}
        />
        {erroGeral && <Alert>{erroGeral}</Alert>}
        <div className={styles.actions}>
          <Button type="submit" fullWidth loading={enviando}>
            {enviando ? "Enviando..." : "Enviar link de recuperação"}
          </Button>
        </div>
      </form>
    </AuthLayout>
  );
}
