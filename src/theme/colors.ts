/** Paleta oficial do MiAu (única fonte de verdade das cores). */
export const colors = {
  primary: "#df87bb",
  secondary: "#e0e0e0",
  background: "#eecde2",
  text: "#424242",
  white: "#ffffff",
} as const;

export type ColorName = keyof typeof colors;
