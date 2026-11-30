[English version](#english)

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

---

<a id="english"></a>

# Tests

## How the tests were run

- **Environment:** Node.js 22, Playwright 1.63, Chromium 158 without a window (headless). `index.html` was opened straight from the file, as a person would open it, with no server.
- **Screens:** desktop (1440 × 900) and mobile (iPhone 13 emulation, 390 px wide).
- **Real use of the interface:** the script (`testes.js`) does not call functions from outside to move the case forward. It clicks the **Do it for me** button, the same one a person uses, which moves the cursor and clicks the buttons on screen. Results are read from the site's own state and from what appears on screen.
- **Clean state:** before each family, the data stored in the browser was erased.
- **Short animations:** the site was opened with `?rapido`, which only shortens the animations. The rules and calculations are the same.
- **Result:** all tests passed, with no errors in the browser console. The whole run takes about 40 seconds.

## Results

### 1. Almeida family, from start to finish

John dies in Valdoria. His daughter Anna (60%) lives in the same country, and his son Theo (40%) lives in Nortania.

| Checked | Result |
|---|---|
| Final state of the case | Closed |
| Where the shares went | 1,000 of 1,000 to the heirs, nothing left over |
| Each person's choice | Anna kept 600 shares, Theo kept 400 |
| Audit trail | Intact, from the first record to the last |
| Case rebuilt from the audit trail alone | Reached exactly the same state |

### 2. Duarte family, from start to finish

Helen dies in Nortania, where every case goes through an analyst, the age of majority is 21 and half is reserved for the heirs. Her grandson Lucas (30%) is 19. Her friend Bruno (70%) is not an heir and lives in Costa Lume, where only redemption is allowed.

| Checked | Result |
|---|---|
| Final state of the case | Closed |
| Lucas, a minor | 600 shares went to legal assistance; nothing was done on his behalf |
| Bruno, who is not an heir | 400 shares were reserved for the heirs |
| Bruno, who can only redeem | Redeemed 1,000 shares: US$ 116,400 net, already minus the 3% fee |
| Total | 1,000 transferred + 1,000 in legal assistance = 2,000, the whole position |
| Audit trail | Intact |

### 3. Income tax statement

| Checked | Result |
|---|---|
| Opening | The statement opens on top of the redemption confirmation |
| Amounts | Gross US$ 120,000, fee US$ 3,600, net US$ 116,400 |
| Closing | Only the statement closes; the confirmation stays open |

### 4. Heir who does not answer

In the Almeida family, Theo receives the notice and disappears. The scenario clock was moved forward 7 days (reminder), 7 more (advisor) and to the end of the dispute period.

| Checked | Result |
|---|---|
| End of the period, no answer | The analyst granted the single extension allowed; Anna carried on normally |
| End of the extension, still no answer | The only option offered to the analyst was to refer his share to legal assistance |
| End of the case | Anna received 600; Theo's 400 were reserved |

### 5. Proving the rules and the intruder

On the **Audit trail** page, the **Prove the rules** button runs 200 random stories, with the wrong people trying to act, forged documents, actions at the wrong time and repeated attempts. The stories use a fixed seed, so the numbers are the same on any computer.

| Checked | Result |
|---|---|
| Actions tried | 11,795 |
| Actions refused by the system | 5,743 |
| Transfers made | 400 |
| Transfers outside the rules | 0 |
| An intruder changes an old record | The chain broke and pointed to the changed record |
| Change undone | The chain matched again |

### 6. Languages

While running in English, the site keeps track of every text on screen that it does not find in the dictionary (`traducao.js`). That list was read after going through both families entirely.

| Checked | Result |
|---|---|
| English, after both families | No text without a translation |
| Portuguese | No English text on screen |
| Switching languages | Instant, without reloading the page |

During development, a broader sweep also opened, at several points in each family, every person, window and page (full ruling, documents, plan history, rules, audit trail and message verification). That came to about 1,500 different texts on screen, and none was left untranslated.

### 7. Mobile

| Checked | Result |
|---|---|
| Page width: home, demo, rules, audit trail and verify a message | All at 390 px, no horizontal scrolling |
