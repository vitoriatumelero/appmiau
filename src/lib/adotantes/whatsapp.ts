import { somenteDigitos } from "@/lib/ong/contato";

/** Link de conversa no WhatsApp; devolve null se o número não tiver dígitos suficientes. */
export function linkWhatsapp(numero: string, mensagem?: string): string | null {
  const bruto = somenteDigitos(numero);
  if (bruto.length < 10) return null;
  // Número guardado sem o DDI (DDD + telefone) ganha o 55 do Brasil, senão o wa.me não abre a conversa.
  const digitos = bruto.length <= 11 ? `55${bruto}` : bruto;
  const texto = mensagem ? `?text=${encodeURIComponent(mensagem)}` : "";
  return `https://wa.me/${digitos}${texto}`;
}

/** Mensagem de apresentação da ONG para o adotante interessado. */
export function mensagemParaAdotante(nomeAdotante: string, nomesAnimais: string[]): string {
  const primeiroNome = nomeAdotante.trim().split(/\s+/)[0] || "tudo bem";
  const pets = nomesAnimais.length ? ` sobre ${nomesAnimais.join(", ")}` : "";
  return `Olá, ${primeiroNome}! Vimos seu interesse${pets} no MiAu e gostaríamos de conversar com você. 🐾`;
}
