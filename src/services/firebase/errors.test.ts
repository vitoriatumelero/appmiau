import { describe, expect, it } from "vitest";
import { AppError, friendlyMessage, safely } from "./errors";
import { getFirebaseConfig } from "./config";

describe("friendlyMessage", () => {
  it("traduz códigos conhecidos", () => {
    expect(friendlyMessage({ code: "auth/email-already-in-use" })).toMatch(/já existe/i);
    expect(friendlyMessage({ code: "auth/network-request-failed" })).toMatch(/conexão/i);
  });
  it("traduz erros de login e recuperação", () => {
    expect(friendlyMessage({ code: "auth/invalid-credential" })).toBe("E-mail ou senha incorretos.");
    expect(friendlyMessage({ code: "auth/too-many-requests" })).toMatch(/muitas tentativas/i);
    expect(friendlyMessage({ code: "auth/missing-email" })).toMatch(/e-mail/i);
  });
  it("usa mensagem genérica para desconhecidos", () => {
    expect(friendlyMessage(new Error("x"))).toBe("Algo deu errado. Tente novamente.");
  });
});

describe("safely", () => {
  it("converte falhas em AppError", async () => {
    await expect(safely(() => Promise.reject({ code: "permission-denied" }))).rejects.toBeInstanceOf(AppError);
  });
});

describe("getFirebaseConfig", () => {
  it("retorna null sem variáveis", () => {
    expect(getFirebaseConfig({})).toBeNull();
  });
  it("retorna config quando preenchida", () => {
    const c = getFirebaseConfig({
      NEXT_PUBLIC_FIREBASE_API_KEY: "k",
      NEXT_PUBLIC_FIREBASE_PROJECT_ID: "p",
      NEXT_PUBLIC_FIREBASE_APP_ID: "a",
    });
    expect(c?.projectId).toBe("p");
  });
});
