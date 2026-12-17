import { somenteDigitos } from "@/lib/ong/contato";

/** Link de conversa no WhatsApp; devolve null se o número não tiver dígitos suficientes. */
export function linkWhatsapp(numero: string, mensagem?: string): string | null {
  const digitos = somenteDigitos(numero);
  if (digitos.length < 10) return null;
  const texto = mensagem ? `?text=${encodeURIComponent(mensagem)}` : "";
  return `https://wa.me/${digitos}${texto}`;
}

/** Mensagem de apresentação da ONG para o adotante interessado. */
export function mensagemParaAdotante(nomeAdotante: string, nomesAnimais: string[]): string {
  const primeiroNome = nomeAdotante.trim().split(/\s+/)[0] || "tudo bem";
  const pets = nomesAnimais.length ? ` sobre ${nomesAnimais.join(", ")}` : "";
  return `Olá, ${primeiroNome}! Vimos seu interesse${pets} no MiAu e gostaríamos de conversar com você. 🐾`;
}
