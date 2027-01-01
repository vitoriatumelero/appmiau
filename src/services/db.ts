import { collection, deleteDoc, doc, getDoc, getDocs, query, setDoc, where, type DocumentData } from "firebase/firestore";
import { getDb, safely } from "./firebase";

/** Coleções do Firestore. */
export const COLLECTIONS = {
  users: "Users",
  adotantes: "Adotantes",
  ongs: "Ongs",
  animais: "Animais",
  interesses: "Interesses",
  campanhas: "Campanhas",
  perdidos: "Perdidos",
} as const;

export const lerDocumento = <T = DocumentData>(colecao: string, id: string) =>
  safely(async () => {
    const snap = await getDoc(doc(getDb(), colecao, id));
    return snap.exists() ? (snap.data() as T) : null;
  });

export const salvarDocumento = (colecao: string, id: string, dados: DocumentData) =>
  safely(() => setDoc(doc(getDb(), colecao, id), dados, { merge: true }));

/** Lista os documentos de uma coleção cujo campo é igual ao valor informado. */
export const listarPorCampo = <T = DocumentData>(colecao: string, campo: string, valor: string) =>
  safely(async () => {
    const snap = await getDocs(query(collection(getDb(), colecao), where(campo, "==", valor)));
    return snap.docs.map((d) => d.data() as T);
  });

/** Gera um identificador novo para um documento da coleção, sem gravar nada. */
export const novoIdDocumento = (colecao: string) => safely(async () => doc(collection(getDb(), colecao)).id);

/** Lista todos os documentos de uma coleção. */
export const listarColecao = <T = DocumentData>(colecao: string) =>
  safely(async () => {
    const snap = await getDocs(collection(getDb(), colecao));
    return snap.docs.map((d) => d.data() as T);
  });

/** Apaga um documento da coleção. */
export const excluirDocumento = (colecao: string, id: string) =>
  safely(() => deleteDoc(doc(getDb(), colecao, id)));
