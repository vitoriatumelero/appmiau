/** Paleta oficial do MiAu (única fonte de verdade das cores). */
export const colors = {
  primary: "#df87bb",
  /** Rosa mais escuro para botões e links: texto branco com contraste acessível. */
  primaryStrong: "#b4558e",
  secondary: "#e0e0e0",
  background: "#eecde2",
  text: "#424242",
  white: "#ffffff",
  error: "#b3261e",
  success: "#2e7d4f",
} as const;

export type ColorName = keyof typeof colors;
