import { doc, getDoc, setDoc, type DocumentData } from "firebase/firestore";
import { getDb, safely } from "./firebase";

/** Coleções do Firestore. */
export const COLLECTIONS = {
  users: "Users",
  adotantes: "Adotantes",
  ongs: "Ongs",
} as const;

export const lerDocumento = <T = DocumentData>(colecao: string, id: string) =>
  safely(async () => {
    const snap = await getDoc(doc(getDb(), colecao, id));
    return snap.exists() ? (snap.data() as T) : null;
  });

export const salvarDocumento = (colecao: string, id: string, dados: DocumentData) =>
  safely(() => setDoc(doc(getDb(), colecao, id), dados, { merge: true }));
