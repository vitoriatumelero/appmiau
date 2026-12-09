import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { getAuthClient, safely } from "./firebase";

export const registrar = (nome: string, email: string, senha: string) =>
  safely(async () => {
    const cred = await createUserWithEmailAndPassword(getAuthClient(), email, senha);
    await updateProfile(cred.user, { displayName: nome });
    return cred.user;
  });

export const entrar = (email: string, senha: string) =>
  safely(async () => (await signInWithEmailAndPassword(getAuthClient(), email, senha)).user);

export const sair = () => safely(() => signOut(getAuthClient()));

export const recuperarSenha = (email: string) =>
  safely(() => sendPasswordResetEmail(getAuthClient(), email));

export const observarSessao = (cb: (user: User | null) => void) =>
  onAuthStateChanged(getAuthClient(), cb);
