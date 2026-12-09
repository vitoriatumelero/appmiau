/** Tradução de erros do Firebase para mensagens amigáveis em português. */
export class AppError extends Error {
  code: string;
  constructor(code: string, message: string) {
    super(message);
    this.name = "AppError";
    this.code = code;
  }
}

const MESSAGES: Record<string, string> = {
  "app/not-configured": "O app ainda não está configurado. Tente novamente mais tarde.",
  "auth/invalid-email": "O e-mail informado não é válido.",
  "auth/user-not-found": "E-mail ou senha incorretos.",
  "auth/wrong-password": "E-mail ou senha incorretos.",
  "auth/invalid-credential": "E-mail ou senha incorretos.",
  "auth/email-already-in-use": "Já existe uma conta com este e-mail.",
  "auth/weak-password": "A senha é muito fraca. Use pelo menos 6 caracteres.",
  "auth/too-many-requests": "Muitas tentativas. Aguarde um pouco e tente de novo.",
  "auth/missing-email": "Informe o e-mail da sua conta.",
  "auth/missing-password": "Informe sua senha.",
  "auth/user-disabled": "Esta conta foi desativada.",
  "auth/network-request-failed": "Sem conexão com a internet. Verifique sua rede.",
  "permission-denied": "Você não tem permissão para realizar esta ação.",
  "unavailable": "Serviço indisponível no momento. Verifique sua conexão.",
  "not-found": "Não encontramos o que você procurava.",
  "storage/unauthorized": "Você não tem permissão para enviar este arquivo.",
  "storage/canceled": "O envio foi cancelado.",
};

const FALLBACK = "Algo deu errado. Tente novamente.";

export function friendlyMessage(error: unknown): string {
  if (error instanceof AppError) return error.message;
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code: unknown }).code)
      : "";
  return MESSAGES[code] ?? MESSAGES[code.replace(/^firestore\//, "")] ?? FALLBACK;
}

export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error;
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code: unknown }).code)
      : "unknown";
  return new AppError(code, friendlyMessage(error));
}

/** Executa uma operação convertendo qualquer falha em AppError amigável. */
export async function safely<T>(op: () => Promise<T>): Promise<T> {
  try {
    return await op();
  } catch (e) {
    throw toAppError(e);
  }
}
