Serviços de banco (Firestore/Storage) e autenticação (Firebase Auth).

- `firebase/`: inicialização lazy (`getAuthClient`, `getDb`, `getStorageClient`) e erros amigáveis (`AppError`, `friendlyMessage`, `safely`).
- `animais.ts`: lista os animais de uma ONG (disponíveis primeiro).
- `adotantes.ts`: lê e salva o perfil, as preferências (Formulário 1) e o estilo de vida (Formulário 2) do adotante e lista quem se interessou pelos animais da ONG (interesses agrupados por pessoa).
- `auth.ts`: registrar, entrar, sair, recuperar senha e observar sessão.
- `db.ts`: helpers de leitura/escrita no Firestore.
- `testes/dbMemoria.ts`: banco falso em memória usado só nos testes de fluxo (`fluxoOng*.test.ts`), para testar cadastro, edição e triagem sem rede nem Firebase.
