# Testes

## Como os testes foram feitos

- **Ambiente:** Node.js 22, Playwright 1.63, Chromium 158 sem janela (headless). O `index.html` foi aberto direto do arquivo, como uma pessoa abriria, sem servidor.
- **Telas:** computador (1440 × 900) e celular (emulação de um iPhone 13, 390 px de largura).
- **Uso real da interface:** o roteiro (`testes.js`) não chama funções por fora para fazer o caso andar. Ele clica no botão **Fazer por mim**, o mesmo que a pessoa usa, que move o cursor e clica nos botões da tela. Os resultados são lidos do estado do próprio site e do que aparece na tela.
- **Estado limpo:** antes de cada família, os dados guardados no navegador foram apagados.
- **Animações curtas:** o site foi aberto com `?rapido`, que só encurta as animações. As regras e os cálculos são os mesmos.
- **Resultado:** todos os testes passaram, sem nenhum erro no console do navegador. A rodada inteira leva cerca de 40 segundos.

## Resultados

### 1. Família Almeida, do começo ao fim

João morre em Valdória. A filha Ana (60%) mora no mesmo país, e o filho Tiago (40%) mora em Nortânia.

| Conferido | Resultado |
|---|---|
| Estado final do caso | Encerrado |
| Destino das cotas | 1.000 de 1.000 para os herdeiros, sem sobra |
| Escolha de cada um | Ana manteve 600 cotas, Tiago manteve 400 |
| Trilha de auditoria | Íntegra, do primeiro ao último registro |
| Caso refeito só com a auditoria | Chegou exatamente ao mesmo estado |

### 2. Família Duarte, do começo ao fim

Helena morre em Nortânia, onde todo caso passa por uma analista, a maioridade é aos 21 e metade fica reservada aos herdeiros. O neto Lucas (30%) tem 19 anos. O amigo Bruno (70%) não é herdeiro e mora em Costa Lume, onde só se pode resgatar.

| Conferido | Resultado |
|---|---|
| Estado final do caso | Encerrado |
| Lucas, menor de idade | 600 cotas foram para atendimento jurídico; nada foi feito em nome dele |
| Bruno, que não é herdeiro | 400 cotas ficaram reservadas aos herdeiros |
| Bruno, que só pode resgatar | Resgatou 1.000 cotas: US$ 116.400 líquidos, já com a taxa de 3% |
| Soma | 1.000 transferidas + 1.000 em atendimento jurídico = 2.000, a posição inteira |
| Trilha de auditoria | Íntegra |

### 3. Informe para o imposto de renda

| Conferido | Resultado |
|---|---|
| Abertura | O informe abre por cima da confirmação do resgate |
| Valores | Bruto US$ 120.000, taxa US$ 3.600, líquido US$ 116.400 |
| Fechamento | Fecha só o informe; a confirmação continua aberta |

### 4. Herdeiro que não responde

Na família Almeida, Tiago recebe o aviso e some. O relógio do cenário foi avançado em 7 dias (lembrete), mais 7 (consultor) e até o fim do prazo de contestação.

| Conferido | Resultado |
|---|---|
| Fim do prazo, sem resposta | A analista deu a única prorrogação permitida; Ana seguiu normalmente |
| Fim da prorrogação, ainda sem resposta | A única opção oferecida à analista foi encaminhar a parte para atendimento jurídico |
| Fim do caso | Ana recebeu 600; as 400 de Tiago ficaram reservadas |

### 5. Prova das regras e invasor

Na tela **Auditoria**, o botão **Provar as regras** roda 200 histórias aleatórias, com pessoas erradas tentando agir, documentos falsos, ações fora de hora e tentativas repetidas. As histórias usam uma semente fixa, por isso os números são os mesmos em qualquer computador.

| Conferido | Resultado |
|---|---|
| Ações tentadas | 11.795 |
| Ações recusadas pelo sistema | 5.743 |
| Transferências feitas | 400 |
| Transferências fora da regra | 0 |
| Invasor muda um registro antigo | A corrente quebrou e apontou o registro alterado |
| Mudança desfeita | A corrente voltou a conferir |

### 6. Idiomas

O site guarda, enquanto roda em inglês, cada texto da tela que não encontra no dicionário (`traducao.js`). Essa lista foi lida depois de percorrer as duas famílias inteiras.

| Conferido | Resultado |
|---|---|
| Inglês, depois das duas famílias | Nenhum texto sem tradução |
| Português | Nenhum texto em inglês na tela |
| Troca de idioma | Na hora, sem recarregar a página |

Durante o desenvolvimento, uma varredura mais ampla também abriu, em vários pontos de cada família, todas as pessoas, janelas e páginas (parecer completo, documentos, histórico do plano, regras, auditoria e verificação de mensagem). Foram cerca de 1.500 textos diferentes na tela, e nenhum ficou sem tradução.

### 7. Celular

| Conferido | Resultado |
|---|---|
| Largura das páginas: início, demonstração, regras, auditoria e verificar mensagem | Todas com 390 px, sem rolagem lateral |
