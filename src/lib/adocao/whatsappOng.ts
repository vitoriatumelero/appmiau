import { linkWhatsapp } from "@/lib/adotantes/whatsapp";

/** Mensagem pré-preenchida que o adotante envia para a ONG. */
export function mensagemParaOng(nomeAdotante: string, nomeAnimal: string): string {
  const primeiroNome = nomeAdotante.trim().split(/\s+/)[0];
  const animal = nomeAnimal.trim().replace(/\s+/g, " ") || "animal";
  const abertura = primeiroNome ? `Olá! Me chamo ${primeiroNome} e vi` : "Olá! Eu vi";
  return `${abertura} o(a) ${animal} no MiAu. Tenho interesse em adotar e gostaria de saber mais. 🐾`;
}

/** Link do WhatsApp da ONG com a mensagem pronta; null se a ONG não tem um número válido. */
export function linkAdocao(whatsappOng: string | undefined, nomeAdotante: string, nomeAnimal: string): string | null {
  if (!whatsappOng) return null;
  return linkWhatsapp(whatsappOng, mensagemParaOng(nomeAdotante, nomeAnimal));
}
