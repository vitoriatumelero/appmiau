import { colors } from "@/theme";

export default function Home() {
  return (
    <main style={{ padding: 32, textAlign: "center" }}>
      <h1 style={{ color: colors.primary }}>
        MI<span style={{ color: colors.white }}>AU</span>
      </h1>
      <p>App de ajuda às ONGs animais.</p>
    </main>
  );
}
