export const TIPOS_LOGO = ["image/png", "image/jpeg", "image/webp"] as const;
export const TAMANHO_MAXIMO_LOGO = 2 * 1024 * 1024;

/** Confere tipo e tamanho da imagem escolhida; devolve a mensagem de erro, se houver. */
export function validarArquivoLogo(arquivo: { type: string; size: number }): string | undefined {
  if (!(TIPOS_LOGO as readonly string[]).includes(arquivo.type))
    return "Escolha uma imagem PNG, JPG ou WebP.";
  if (arquivo.size > TAMANHO_MAXIMO_LOGO) return "A imagem pode ter no máximo 2 MB.";
  return undefined;
}
