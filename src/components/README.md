Componentes de UI reutilizáveis. Toda tela nova deve usar estes componentes e as variáveis de `src/app/globals.css`, sem estilos inline.

- `ui/Button` (`Button`, `LinkButton`): variantes `primary`, `secondary`, `ghost`; `loading`, `fullWidth`.
- `ui/TextField`: rótulo, `hint` e `error` com acessibilidade (`aria-invalid`, `aria-describedby`).
- `ui/Card`: cartão branco arredondado com sombra.
- `ui/Alert`: mensagens de erro (`tone="error"`) e sucesso (`tone="success"`).
- `layout/AuthLayout`: moldura com logo para cadastro, login e recuperação de senha.
- `ui/StepList`: lista numerada de passos (`steps`) com linha de conexão; usada no tutorial de boas-vindas.
- `ui/ChoiceCard`: cartão grande clicável com ícone, título e descrição para escolher entre opções; aceita `loading`.
- `ui/TextArea`: campo de texto longo com rótulo, `hint` e `error` (mesma acessibilidade do `TextField`).
- `ui/ImageUpload`: seletor de imagem com prévia circular (`previewUrl`), botão de trocar/remover e `error` e `shape` (`round` ou `wide`); devolve o arquivo em `onSelect`.
- `ui/Badge`: etiqueta pequena com `tone` `neutral`, `primary` ou `success` (status e características).
- `ui/EmptyState`: estado vazio com `icon`, `title`, `description` e `action` opcional.
- `ui/Skeleton`: bloco de carregamento animado; `size` `line`, `title` ou `image`. Respeita `prefers-reduced-motion`.
- `ui/PetCard`: cartão do animal (foto ou emoji, nome, resumo, status e etiquetas de ficha pendente/cuidados especiais); vira link quando recebe `href`.
- `ui/ActionTile`: atalho em cartão com ícone, título e descrição, usado nos painéis.
- `ui/OptionGroup`: escolha de uma opção entre poucas (`legend`, `options` com `value`, `label` e `icon`, `value`, `onChange`); usa botões de rádio reais, com `hint` e `error` acessíveis.
- `ui/Checkbox`: caixa de seleção em cartão clicável (`label`, `description` opcional, `invalid`); usa `input` de verdade, com foco visível e estado marcado em rosa.
- `pets/AnimalFormFields`: seções do formulário do animal (foto, nome, espécie, porte, faixa etária, energia, pelagem e descrição). Recebe `valores`, `erros` e `onChange`, além dos dados da foto; usado no cadastro e na edição.
- `ui/Avatar`: foto redonda de uma pessoa (`nome`, `fotoUrl`, `size` `sm`, `md` ou `lg`); sem foto, mostra as iniciais e a imagem leva o nome como texto alternativo.
