import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { getStorageClient, safely } from "./firebase";

/** Envia a logo da ONG para o Storage e devolve o endereço público da imagem. */
export const enviarLogoOng = (uid: string, arquivo: File) =>
  safely(async () => {
    const extensao = arquivo.type === "image/png" ? "png" : arquivo.type === "image/webp" ? "webp" : "jpg";
    const destino = ref(getStorageClient(), `ongs/${uid}/logo.${extensao}`);
    await uploadBytes(destino, arquivo, { contentType: arquivo.type });
    return getDownloadURL(destino);
  });

/** Envia a foto de um animal para o Storage e devolve o endereço público da imagem. */
export const enviarFotoAnimal = (ongUid: string, animalId: string, arquivo: File) =>
  safely(async () => {
    const extensao = arquivo.type === "image/png" ? "png" : arquivo.type === "image/webp" ? "webp" : "jpg";
    const destino = ref(getStorageClient(), `animais/${ongUid}/${animalId}.${extensao}`);
    await uploadBytes(destino, arquivo, { contentType: arquivo.type });
    return getDownloadURL(destino);
  });

/** Envia a foto de perfil do adotante para o Storage e devolve o endereço público da imagem. */
export const enviarFotoAdotante = (uid: string, arquivo: File) =>
  safely(async () => {
    const extensao = arquivo.type === "image/png" ? "png" : arquivo.type === "image/webp" ? "webp" : "jpg";
    const destino = ref(getStorageClient(), `adotantes/${uid}/foto.${extensao}`);
    await uploadBytes(destino, arquivo, { contentType: arquivo.type });
    return getDownloadURL(destino);
  });

/** Envia a foto de divulgação de uma campanha para o Storage e devolve o endereço público da imagem. */
export const enviarFotoCampanha = (ongUid: string, campanhaId: string, arquivo: File) =>
  safely(async () => {
    const extensao = arquivo.type === "image/png" ? "png" : arquivo.type === "image/webp" ? "webp" : "jpg";
    const destino = ref(getStorageClient(), `campanhas/${ongUid}/${campanhaId}.${extensao}`);
    await uploadBytes(destino, arquivo, { contentType: arquivo.type });
    return getDownloadURL(destino);
  });

/** Envia a foto de um aviso de animal perdido ou encontrado e devolve o endereço público da imagem. */
export const enviarFotoPerdido = (autorUid: string, avisoId: string, arquivo: File) =>
  safely(async () => {
    const extensao = arquivo.type === "image/png" ? "png" : arquivo.type === "image/webp" ? "webp" : "jpg";
    const destino = ref(getStorageClient(), `perdidos/${autorUid}/${avisoId}.${extensao}`);
    await uploadBytes(destino, arquivo, { contentType: arquivo.type });
    return getDownloadURL(destino);
  });
