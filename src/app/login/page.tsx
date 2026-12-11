"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { Alert, Button, TextField } from "@/components/ui";
import { useRedirecionarSeLogado } from "@/lib/sessao/useRedirecionarSeLogado";
import { validarLogin, type LoginErrors } from "@/lib/validation/login";
import { entrar } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";
import styles from "./page.module.css";

export default function LoginPage() {
  const router = useRouter();
  useRedirecionarSeLogado();
  const [valores, setValores] = useState({ email: "", senha: "" });
  const [erros, setErros] = useState<LoginErrors>({});
  const [erroGeral, setErroGeral] = useState("");
  const [enviando, setEnviando] = useState(false);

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
    const novosErros = validarLogin(valores);
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;
    setEnviando(true);
    try {
      await entrar(valores.email, valores.senha);
      router.push("/inicio");
    } catch (err) {
      setErroGeral(friendlyMessage(err));
      setEnviando(false);
    }
  }

  return (
    <AuthLayout
      title="Bem-vindo de volta"
      subtitle="Entre para continuar sua jornada de adoção."
      footer={
        <p>
          Ainda não tem conta? <Link href="/cadastro">Criar conta</Link>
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
          {...campo("email")}
        />
        <TextField label="Senha" type="password" autoComplete="current-password" {...campo("senha")} />
        <Link href="/recuperar-senha" className={styles.forgot}>
          Esqueceu a senha?
        </Link>
        {erroGeral && <Alert>{erroGeral}</Alert>}
        <div className={styles.actions}>
          <Button type="submit" fullWidth loading={enviando}>
            {enviando ? "Entrando..." : "Entrar"}
          </Button>
        </div>
      </form>
    </AuthLayout>
  );
}
