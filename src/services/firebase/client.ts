import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getStorage, type FirebaseStorage } from "firebase/storage";
import { getFirebaseConfig } from "./config";
import { AppError } from "./errors";

/** Inicialização lazy: nada é criado até o primeiro uso, então o build não exige variáveis. */
export function getFirebaseApp(): FirebaseApp {
  if (getApps().length) return getApp();
  const config = getFirebaseConfig();
  if (!config) {
    throw new AppError("app/not-configured", "O app ainda não está configurado. Tente novamente mais tarde.");
  }
  return initializeApp(config);
}

export const getAuthClient = (): Auth => getAuth(getFirebaseApp());
export const getDb = (): Firestore => getFirestore(getFirebaseApp());
export const getStorageClient = (): FirebaseStorage => getStorage(getFirebaseApp());
