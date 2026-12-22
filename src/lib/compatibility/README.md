# Compatibilidade adotante x animal

Módulo isolado e sem rede: recebe dados já carregados e devolve o resultado do match. A tela de adoção (Dia 19) só consome `calcularCompatibilidade` e `ranquearAnimais`.

## Arquivos

- `matching.ts`: `calcularCompatibilidade(animal, perfil)` junta as duas etapas abaixo.
- `ranking.ts`: `ranquearAnimais(animais, perfil, ocultos)` monta o feed.
- `criterios.ts`: avalia cada preferência marcada (saúde, energia, porte, pelagem, fase de vida).
- `restricoes.ts`: restrições obrigatórias.
- `pontuacao.ts`, `ajustes.ts`, `selo.ts`: nota ponderada, ajustes da rotina e selo de afinidade.
- `pesos.ts`: todos os pesos e limites num só lugar.

## Etapa 1: restrições obrigatórias

O animal sai do feed quando:

- já foi adotado;
- o proprietário do imóvel não permite animais ou faltam condições financeiras (responsabilidade);
- o adotante desmarcou "apenas preferência" e algum critério marcado **não atende**.

Critérios sem resposta (ficha de saúde pendente) nunca bloqueiam: viram um alerta.
