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
