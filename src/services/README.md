Serviços de banco (Firestore/Storage) e autenticação (Firebase Auth).

- `firebase/`: inicialização lazy (`getAuthClient`, `getDb`, `getStorageClient`) e erros amigáveis (`AppError`, `friendlyMessage`, `safely`).
- `auth.ts`: registrar, entrar, sair, recuperar senha e observar sessão.
- `db.ts`: helpers de leitura/escrita no Firestore.
