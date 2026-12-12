/** Mantém só os dígitos de um telefone. */
export const somenteDigitos = (valor: string) => valor.replace(/\D/g, "");

/** Telefone brasileiro (DDD + número) tem 10 ou 11 dígitos. */
export function telefoneValido(valor: string): boolean {
  const d = somenteDigitos(valor);
  const semPais = d.startsWith("55") && d.length > 11 ? d.slice(2) : d;
  return semPais.length === 10 || semPais.length === 11;
}

/** Normaliza para o formato do WhatsApp: dígitos com DDI 55. */
export function normalizarWhatsapp(valor: string): string {
  const d = somenteDigitos(valor);
  return d.startsWith("55") && d.length > 11 ? d : `55${d}`;
}

/** Máscara de digitação: (11) 98765-4321. */
export function formatarTelefone(valor: string): string {
  let d = somenteDigitos(valor);
  if (d.startsWith("55") && d.length > 11) d = d.slice(2);
  d = d.slice(0, 11);
  if (d.length <= 2) return d ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  const corte = d.length === 11 ? 7 : 6;
  return `(${d.slice(0, 2)}) ${d.slice(2, corte)}-${d.slice(corte)}`;
}

/** Aceita "@conta" ou o link e devolve só o nome de usuário. */
export function normalizarUsuarioRede(valor: string): string {
  return valor
    .trim()
    .replace(/^https?:\/\/(www\.)?(instagram|facebook)\.com\//i, "")
    .replace(/^@/, "")
    .replace(/\/.*$/, "");
}

/** Garante o https:// no endereço do site. */
export function normalizarSite(valor: string): string {
  const v = valor.trim();
  if (!v) return "";
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
}
