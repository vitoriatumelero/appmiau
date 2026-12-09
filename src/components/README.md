Componentes de UI reutilizáveis. Toda tela nova deve usar estes componentes e as variáveis de `src/app/globals.css`, sem estilos inline.

- `ui/Button` (`Button`, `LinkButton`): variantes `primary`, `secondary`, `ghost`; `loading`, `fullWidth`.
- `ui/TextField`: rótulo, `hint` e `error` com acessibilidade (`aria-invalid`, `aria-describedby`).
- `ui/Card`: cartão branco arredondado com sombra.
- `ui/Alert`: mensagens de erro (`tone="error"`) e sucesso (`tone="success"`).
- `layout/AuthLayout`: moldura com logo para cadastro, login e recuperação de senha.
