# MiAu: progresso (30 dias)

App de ajuda às ONGs animais: conecta ONGs e adotantes por um algoritmo de compatibilidade, para reduzir devoluções pós-adoção.

**Stack definida (Dia 01):** Next.js (React) + Firebase (Auth, Firestore, Storage).
**Referência:** `RELATÓRIO DO PROJETO_ Ajuda ás ONGs animais.pdf` (Python/Kivy era o plano original; trocado por web).

## Estado atual

### Auditoria do repositório (Dia 01)
- O repo continha um **protótipo web estático** (HTML/CSS/JS puro), sem banco nem autenticação real, misturado com um **portfólio pessoal**.
- O código Python/Kivy/Firebase do relatório **não estava no repo**: só aparece como imagem no PDF.
- Não havia caminhos locais hardcoded (`C:/...`) nem chaves no repo.

| Arquivo (agora em `legacy/`) | O que é | Situação |
|---|---|---|
| `miau.html` + `script.js` | Tela de login | Login fixo `vitoria/vitoria` em JS; link "Cadastre-se" não leva a lugar nenhum |
| `home.html` | Boas-vindas, 5 passos e escolha Adotar/ONG | Funciona (só navegação) |
| `form_perfil.html` | Perfil do adotante | Não salva dados |
| `form_adocao.html` | Formulário de preferências do adotante | Redireciona para `pagina_adocao.html`, que estava vazia |
| `form_ong.html` | Perfil da ONG | Não salva dados; faltam Pix, endereço e redes sociais |
| `form_animais.html` | Cadastro de animal | Redireciona para `inicial_ong.html`, que não existe |

Assets do app ficaram em `public/assets/img/`: `logomiau.png`, `logomiau2.png`, `bemvindo.png`, `perfil.jpg`.

**Removidos:** páginas e imagens do portfólio (`index`, `project`, `contact`, fotos pessoais, banners de jogos, ícones sociais), `argv.json` (config pessoal do VS Code), `svg` (rascunho de ícone) e `inicialong.html`/`pagina_adocao.html` (vazios).

## Checklist

### Semana 1: auditoria, arquitetura e autenticação
- [x] **Dia 01:** Auditoria, limpeza do repo, `.gitignore`, `.env.example`, `public/assets/`, `PROGRESS.md`
- [ ] **Dia 02:** Scaffold Next.js, arquitetura de pastas (UI / serviços / modelos / matching), tema centralizado
- [ ] **Dia 03:** Camada Firebase (Auth + Firestore) com erros amigáveis
- [ ] **Dia 04:** Tela de Cadastro com validação + registro em `users`
- [ ] **Dia 05:** Tela de Login + Recuperação de senha + persistência de sessão
- [ ] **Dia 06:** Tela `Miau Início` (5 passos) + roteamento condicional Adotar/ONG
- [ ] **Dia 07:** Revisão da semana 1

### Semana 2: fluxo da ONG
- [ ] **Dia 08:** Perfil da ONG (nome, WhatsApp, redes, endereço, Pix, logo)
- [ ] **Dia 09:** Painel da ONG (lista de animais + atalhos)
- [ ] **Dia 10:** Cadastro do animal (dados principais + foto)
- [ ] **Dia 11:** `FORM.PET` (saúde, castração, alergias, remédios, especiais)
- [ ] **Dia 12:** Edição do animal + marcar como "Adotado"
- [ ] **Dia 13:** Tela de Adotantes (triagem pela ONG)
- [ ] **Dia 14:** Revisão da semana 2

### Semana 3: fluxo do adotante e compatibilidade
- [ ] **Dia 15:** Perfil do adotante
- [ ] **Dia 16:** Formulário 1: preferências sobre o pet
- [ ] **Dia 17:** Formulário 2: estilo de vida e adoção responsável
- [ ] **Dia 18:** Algoritmo de compatibilidade (`matching.ts`) + testes unitários
- [ ] **Dia 19:** Feed de adoção com score, "Quero Adotar" / "Não Interessado"
- [ ] **Dia 20:** Perfil detalhado do animal + botão WhatsApp (`wa.me`) + registro de interesse
- [ ] **Dia 21:** Revisão da semana 3

### Semana 4: módulos comunitários, polimento e entrega
- [ ] **Dia 22:** Filtro especiais / doenças crônicas / idosos
- [ ] **Dia 23:** Doações (Pix com copiar + endereço)
- [ ] **Dia 24:** Campanhas e eventos
- [ ] **Dia 25:** Animais perdidos / encontrados
- [ ] **Dia 26:** Editar perfil + refazer preferências (feed recalculado)
- [ ] **Dia 27:** Polimento de UI/UX (loading, empty states, validação)
- [ ] **Dia 28:** Segurança: regras do Firestore, sanitização, falhas de rede
- [ ] **Dia 29:** Dados de demonstração (Branquinha, Bella, Luna) + testes ponta a ponta
- [ ] **Dia 30:** README final + encerramento

## Diário

### Dia 01 (08/12/2026)
- **Feito:** auditoria completa; protótipo movido para `legacy/` (referência visual e de campos para a migração); assets em `public/assets/img/`; portfólio removido (continua no histórico do git); `.gitignore` e `.env.example` (variáveis `NEXT_PUBLIC_FIREBASE_*`) criados.
- **Teste:** abrir `legacy/miau.html` no navegador; logo e navegação até os formulários funcionam como antes.
- **Atenção:** o portfólio (`curriculovitoria.vercel.app`) parece ser servido a partir deste repo. Antes de fazer merge na `main`, mover o portfólio para um repo próprio ou desconectar o deploy.
- **Pendente para o Dia 02:** scaffold Next.js (App Router + TypeScript) na raiz, estrutura `src/{app,components,services,models,lib/matching,theme}` e tema com `#df87bb`, `#e0e0e0`, `#eecde2`, `#424242` + Merriweather.
