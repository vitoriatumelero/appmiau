Serviços de banco (Firestore/Storage) e autenticação (Firebase Auth).

- `firebase/`: inicialização lazy (`getAuthClient`, `getDb`, `getStorageClient`) e erros amigáveis (`AppError`, `friendlyMessage`, `safely`).
- `animais.ts`: lista os animais de uma ONG (disponíveis primeiro).
- `adotantes.ts`: lê e salva o perfil, as preferências (Formulário 1) e o estilo de vida (Formulário 2) do adotante e lista quem se interessou pelos animais da ONG (interesses agrupados por pessoa).
- `interesses.ts`: registra o "Me Interessei" do adotante em um animal (um registro por pessoa e animal, sem duplicar) e consulta se ele já existe; a ONG vê esses registros na triagem de adotantes.
- `campanhas.ts`: publica, lista e remove as campanhas, feiras e mutirões do mural (coleção `Campanhas`); guarda o nome da ONG junto para o mural não precisar de outra consulta.
- `perdidos.ts`: publica, lista, marca como resolvido e remove os avisos de animais perdidos e encontrados (coleção `Perdidos`); normaliza o WhatsApp de contato e guarda o nome de quem publicou.
- `auth.ts`: registrar, entrar, sair, recuperar senha e observar sessão.
- `db.ts`: helpers de leitura/escrita no Firestore.
- `testes/dbMemoria.ts`: banco falso em memória usado só nos testes de fluxo (`fluxoOng*.test.ts`), para testar cadastro, edição e triagem sem rede nem Firebase.
