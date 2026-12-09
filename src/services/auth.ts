import {
  createUserWithEmailAndPassword,
  browserLocalPersistence,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { getAuthClient, safely } from "./firebase";
import { COLLECTIONS, salvarDocumento } from "./db";

export const registrar = (nome: string, email: string, senha: string) =>
  safely(async () => {
    const cred = await createUserWithEmailAndPassword(getAuthClient(), email, senha);
    await updateProfile(cred.user, { displayName: nome });
    return cred.user;
  });

/** Faz login mantendo a sessão no navegador, mesmo depois de fechar o app. */
export const entrar = (email: string, senha: string) =>
  safely(async () => {
    const auth = getAuthClient();
    await setPersistence(auth, browserLocalPersistence);
    const cred = await signInWithEmailAndPassword(auth, email.trim().toLowerCase(), senha);
    return cred.user;
  });

export const sair = () => safely(() => signOut(getAuthClient()));

export const recuperarSenha = (email: string) =>
  safely(() => sendPasswordResetEmail(getAuthClient(), email.trim().toLowerCase()));

export const observarSessao = (cb: (user: User | null) => void) =>
  onAuthStateChanged(getAuthClient(), cb);

/** Cria a conta no Auth e o registro correspondente na coleção Users. */
export const cadastrarUsuario = (nome: string, email: string, senha: string) =>
  safely(async () => {
    const nomeLimpo = nome.trim().replace(/\s+/g, " ");
    const emailLimpo = email.trim().toLowerCase();
    const user = await registrar(nomeLimpo, emailLimpo, senha);
    await salvarDocumento(COLLECTIONS.users, user.uid, {
      uid: user.uid,
      nome: nomeLimpo,
      email: emailLimpo,
      criadoEm: Date.now(),
    });
    return user;
  });
