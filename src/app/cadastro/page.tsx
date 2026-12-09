"use client";

import { useState, type FormEvent } from "react";
import { validarCadastro, type CadastroErrors } from "@/lib/validation/cadastro";
import { cadastrarUsuario } from "@/services/auth";
import { friendlyMessage } from "@/services/firebase";

export default function CadastroPage() {
  const [valores, setValores] = useState({ nome: "", email: "", senha: "", confirmarSenha: "" });
  const [erros, setErros] = useState<CadastroErrors>({});
  const [erroGeral, setErroGeral] = useState("");
  const [sucesso, setSucesso] = useState(false);
  const [enviando, setEnviando] = useState(false);

  const campo = (k: keyof typeof valores) => ({
    value: valores[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
      setValores((v) => ({ ...v, [k]: e.target.value })),
  });

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setErroGeral("");
    const e2 = validarCadastro(valores);
    setErros(e2);
    if (Object.keys(e2).length > 0) return;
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
      <main style={{ maxWidth: 400, margin: "0 auto", padding: 32 }}>
        <h1>Conta criada!</h1>
        <p>Bem-vinda(o) ao MiAu.</p>
      </main>
    );

  return (
    <main style={{ maxWidth: 400, margin: "0 auto", padding: 32 }}>
      <h1>Criar conta</h1>
      <form onSubmit={enviar} noValidate style={{ display: "grid", gap: 12 }}>
        <label>
          Nome completo
          <input type="text" autoComplete="name" {...campo("nome")} />
          {erros.nome && <small role="alert">{erros.nome}</small>}
        </label>
        <label>
          E-mail
          <input type="email" autoComplete="email" {...campo("email")} />
          {erros.email && <small role="alert">{erros.email}</small>}
        </label>
        <label>
          Senha
          <input type="password" autoComplete="new-password" {...campo("senha")} />
          {erros.senha && <small role="alert">{erros.senha}</small>}
        </label>
        <label>
          Confirmar senha
          <input type="password" autoComplete="new-password" {...campo("confirmarSenha")} />
          {erros.confirmarSenha && <small role="alert">{erros.confirmarSenha}</small>}
        </label>
        {erroGeral && <p role="alert">{erroGeral}</p>}
        <button type="submit" disabled={enviando}>
          {enviando ? "Criando..." : "Cadastrar"}
        </button>
      </form>
    </main>
  );
}
