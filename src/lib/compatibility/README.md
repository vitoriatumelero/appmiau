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

## Etapa 2: pontuação por afinidade

A nota vai de 0 a 100: soma dos pesos dos critérios atendidos dividida pela soma dos pesos de todos os critérios marcados (parcial vale metade; desconhecido fica de fora). Sem critérios marcados, a nota base é 70.

| Critério | Peso |
| --- | --- |
| Castrado e vacinado | 15 |
| Sem doença | 15 |
| Porte aceito | 15 |
| Fase de vida | 15 |
| Sem alergia | 10 |
| Ativo e brincalhão | 10 |
| Sem pelo longo | 10 |
| Animais especiais | 10 |

Depois, a rotina e a casa ajustam a nota: sem portão seguro ou tela (-10 para cães, -15 para gatos), sem paciência para animal ativo ou com cuidados (-10) e animal calmo com crianças ou idosos em casa (+5).

## Selo de afinidade

- 85 ou mais: "Combina muito com você"
- 65 a 84: "Boa combinação"
- abaixo de 65: "Pode combinar"

O resultado traz `motivos` (por que combina) e `alertas` (pontos de atenção) para mostrar no cartão do animal.

## Cenários validados na revisão da Semana 3

Os arquivos `cenario*.test.ts` usam perfis (`perfisExemplo.ts`) e animais (`catalogoExemplo.ts`) de exemplo:

- sem formulários: todos os animais com a nota base 70, em ordem alfabética;
- família com crianças: animais calmos e saudáveis no topo, ativos e doentes mais abaixo;
- esportista com exigências rígidas: só os animais que atendem a tudo continuam no feed;
- apartamento sem tela: descontos para gatos e cães, sem nunca passar de 0 a 100;
- "Não Interessado": o animal sai do feed, o próximo sobe e o desfazer devolve o animal à sua posição.

## Testes

`npx vitest run src/lib/compatibility` cobre cada etapa e cenários completos de match, sem depender de rede.
