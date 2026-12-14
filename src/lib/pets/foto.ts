export const TIPOS_FOTO = ["image/png", "image/jpeg", "image/webp"] as const;
export const TAMANHO_MAXIMO_FOTO = 5 * 1024 * 1024;

/** Confere tipo e tamanho da foto do animal; devolve a mensagem de erro, se houver. */
export function validarFotoAnimal(arquivo: { type: string; size: number }): string | undefined {
  if (!(TIPOS_FOTO as readonly string[]).includes(arquivo.type)) return "Escolha uma foto PNG, JPG ou WebP.";
  if (arquivo.size > TAMANHO_MAXIMO_FOTO) return "A foto pode ter no máximo 5 MB.";
  return undefined;
}
