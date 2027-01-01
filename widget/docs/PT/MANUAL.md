# EdgeTX Switcher — Manual de utilização

Versão 0.7.5

> Este manual foi traduzido com ajuda de IA e não foi revisto por um falante nativo. Em caso de dúvida, os manuais em [inglês](../EN/MANUAL.md) e em [francês](../FR/MANUAL.md) são a referência. Os nomes dos menus do EdgeTX ficam em inglês; no capítulo da instalação estão na língua do rádio (português do Brasil), com o inglês entre parênteses.

![Os seis botões do rádio e a sua página no ecrã](../img/radio.png)

**O EdgeTX Switcher dá várias vidas aos seis botões luminosos SW1 a SW6 do seu rádio.** Cada página do ecrã atribui-lhes um novo conjunto de funções: modos de voo, limitador de acelerador, LED do drone, bipes… Os LED dos botões tomam as cores da página mostrada e uma tabela no fundo do ecrã resume o estado do modelo.

**Índice**

1. [Em resumo](#em-resumo)
2. [Instalação no rádio](#instalação-no-rádio)
3. [O ecrã](#o-ecrã)
4. [Os botões](#os-botões)
5. [Mudar de página](#mudar-de-página)
6. [O menu Footer](#o-menu-footer)
7. [Bloqueio em voo](#bloqueio-em-voo)
8. [Confirmação por telemetria](#confirmação-por-telemetria)
9. [Modo tátil](#modo-tátil)
10. [Rádios com seletor de 6 posições](#rádios-com-seletor-de-6-posições)
11. [Configuração](#configuração)
12. [Referência do ficheiro de definições](#referência-do-ficheiro-de-definições)
13. [Mensagens e resolução de problemas](#mensagens-e-resolução-de-problemas)
14. [Segurança](#segurança)
15. [Rádios compatíveis](#rádios-compatíveis)
16. [Glossário](#glossário)
17. [Comunicar um problema](#comunicar-um-problema)
18. [Histórico das versões](#histórico-das-versões)
19. [Anexo: instalação à mão](#anexo-instalação-à-mão)

## Em resumo

| | |
| --- | --- |
| 📄 **Até 15 páginas** | Cada página dá um novo papel aos seis botões SW1 a SW6. |
| 💡 **LED que falam** | Cada botão acende com a cor da sua função, página a página. |
| 🔊 **Anúncios de voz** | O rádio anuncia o ajuste escolhido e o número da página. |
| 📊 **Uma tabela de estado** | O fundo do ecrã mostra em palavras claras o estado dos canais importantes: armado, modo de voo, potência de vídeo… |
| ⬅️➡️ **O menu Footer** | Uma fila de botões adicional, sempre a mesma, que aparece ao segurar um interruptor. Serve, entre outras coisas, para mudar de página. |
| 🔒 **Bloqueio em voo** | Com o drone armado, os botões e o ecrã tátil podem ficar bloqueados. |
| 👆 **Modo tátil** | Opcionalmente, os botões também se tocam no ecrã; a barra superior e os trims são redesenhados. |
| 🎛️ **O seletor de 6 posições** | Nos TX16S MK II, T16 e T18, as suas seis posições substituem SW1 a SW6. |
| ✏️ **Um editor visual** | Tudo se configura num computador ou telemóvel, a ver o ecrã do rádio. O editor também pode instalar o script e completar o modelo EdgeTX no cartão SD. |

O EdgeTX Switcher é livre e de código aberto. Funciona nos rádios de ecrã a cores com EdgeTX 2.12 ou mais recente que tenham os botões de função SW1 a SW6 ou um seletor de 6 posições. Foi concebido nos RadioMaster TX15 e TX15 MAX.

> **O que não faz.** O EdgeTX Switcher não pilota o drone diretamente: comanda interruptores lógicos e variáveis globais do seu modelo. O modelo usa-os depois nas suas misturas, modos de voo ou funções especiais.

## Instalação no rádio

O editor faz toda a instalação: não há nada a definir no rádio. A instalação faz-se uma vez por modelo.

> ⚠️ **Antes de começar**: faça uma cópia de segurança do modelo, retire as hélices em todos os testes e confirme que o rádio tem o EdgeTX 2.12 ou mais recente.

1. Abra **https://edgetx-switcher.github.io/** no Chrome ou no Edge, num computador ou num telemóvel Android, e [instale o editor](EDITOR.md#instalar-o-editor).
2. Ligue o rádio por USB (modo **USB Storage (SD)**), toque em **Novo projeto** e escolha o rádio: o editor copia os ficheiros dele para o seu dispositivo.
3. Abra o seu projeto no EdgeTX Switcher Config, prepare os botões e escolha **Guardar · Exportar > Guardar**.
4. Da primeira vez, escolha onde pôr o EdgeTX Switcher **no rádio** (ver a imagem) e confirme.
5. Ligue o rádio por USB (modo **USB Storage (SD)**), depois **Guardar · Exportar > Exportar uma cópia para…** e escolha o rádio. O editor lê primeiro as suas definições: se algo impedir a instalação, diz o que mudar e não escreve nada.
6. No fim da cópia, o editor diz em que ecrã do rádio estão os seus botões. Ejete o rádio, desligue-o do cabo, deslize até esse ecrã e continue em [Verificar](#-verificar).

O editor copia os ficheiros, define os botões SW1 a SW6 e os interruptores lógicos, inicia o motor, adiciona o ecrã dos botões e os indicadores, e liberta os trims usados.

![A parte «No rádio» da janela: o ecrã dos botões e a barra superior](img/install_editor.png)

- **Ecrã dos botões**: toque no número que quiser. É adicionado depois dos seus ecrãs, a não ser que escolha outro. Os seus ecrãs mantêm o conteúdo; os seguintes avançam um número.
- **Barra superior**: o indicador de página e o indicador AUDIO ON / OFF ocupam um lugar cada um. Se faltar espaço, a janela diz quantos lugares são precisos e quantos estão livres: toque num elemento da barra para o retirar, ou desmarque um indicador.

Não quer usar o editor? Ver [Anexo: instalação à mão](#anexo-instalação-à-mão).

### ✅ Verificar

1. Reinicie o rádio: aparece a tabela e a barra superior mostra «1/5» com o exemplo fornecido.
2. Segure SF e prima SW6: a página muda, com os seus textos e LED.
3. Prima cada botão: a sua casa e o seu LED mudam, e as saídas acompanham.
4. Desligue e volte a ligar o rádio: os botões retomam o seu estado.

### Se aparecer uma mensagem no lugar dos botões

Nada está avariado: a mensagem diz o que falta fazer. Aparece quando falta um passo numa instalação à mão, quando depois se mudou uma definição no rádio, ou quando a cópia foi interrompida. Com o editor, exporte de novo para o rádio: ele repõe o que falta. Sem o editor, siga esta tabela.

![Duas mensagens: o ecrã por ajustar e o motor não iniciado](img/install_check.png)

| Vê | Porquê | Faça |
| --- | --- | --- |
| «É preciso ajustar esta tela» | O modo de voo, os sliders ou os trims ainda estão visíveis, ou a disposição tem várias molduras. | Passo ⑤, pontos **5** e **6**. |
| «EdgeTX Switcher não está iniciado», «-/-» ou «AUDIO -» na barra | A função especial falta ou não está ativada. É normal antes do passo ④. | Passo ④. Se já estiver feito, reinicie o rádio. |
| «EdgeTX Switcher está parado» e «Arquivo ausente» | O modelo ainda não tem o seu ficheiro, ou o ficheiro não tem o nome do modelo. | Passo ①. |
| «EdgeTX Switcher está parado» e um número de linha, «ERR» na barra | Uma linha do ficheiro está errada. | Corrija essa linha, ou abra o ficheiro no editor: ele mostra-a. |
| Um aviso que refere SW1 a SW6 ao ligar | O rádio ainda verifica a posição dos botões. | Passo ②, **pré-Checks**. |
| Nenhum botão | Está noutro ecrã. | Deslize até ao ecrã dos botões (ou tecla PAGE). |

## O ecrã

O EdgeTX Switcher ocupa um ecrã inteiro do rádio. Em cima, os botões da página; em baixo, a tabela de estado.

![O ecrã do EdgeTX Switcher, com os elementos numerados](../img/screen.png)

| | Elemento | O que mostra |
| --- | --- | --- |
| ① | **Indicador de página** | A página mostrada e o número de páginas: «3/5». Fica visível na barra superior, em todos os ecrãs do rádio. |
| ② | **Indicador de grupo** | O número do botão ativo do grupo, num fundo da sua cor. |
| ③ | **Botão ativo** | A sua casa tem uma moldura ou um fundo da sua cor. |
| ④ | **Grupo em duas filas** | A borda pontilhada indica que o grupo continua na fila seguinte. |
| ⑤ | **Botão isolado** | Uma casa arredondada dos dois lados, separada das vizinhas. |
| ⑥ | **Tabela de estado** | O estado dos canais importantes, igual em todas as páginas. Uma moldura ou um fundo de cor assinala um estado a vigiar. Opcionalmente, um visto ou uma cruz diz se o drone [confirma esse estado](#confirmação-por-telemetria). |

No rádio, os seis botões estão numerados de 1 a 6: são os botões SW1 a SW6 do EdgeTX.

No ecrã, os botões ficam em duas filas: SW1 a SW3 em cima, SW4 a SW6 em baixo. Cada página pode escolher outra disposição, até seis botões numa só fila.

**Ler a forma das casas.** Os botões de um grupo estão unidos: o grupo começa com uma borda arredondada, os seus botões separam-se com linhas pontilhadas e termina com uma borda arredondada. Um botão isolado é arredondado dos dois lados.

## Os botões

### Três formas de reagir

Cada botão pertence a um grupo ou está isolado. Disso depende o que faz um toque.

| Tipo | Um toque | Outro toque no botão ativo |
| --- | --- | --- |
| 🔘 **Grupo RADIO** | O botão acende, o anterior apaga. Há sempre um botão aceso. | Nada muda; o anúncio é repetido. |
| 🔲 **Grupo EXCLUSIVE** | O botão acende, o anterior apaga. | O botão apaga: já nenhum botão do grupo está aceso. |
| ⏻ **Botão isolado** | O botão acende. | O botão apaga. |

Um grupo RADIO convém a um ajuste com várias posições, como um limitador de acelerador a 20, 60 ou 100 %. Um botão isolado convém a uma função ligado/desligado, como os bipes do drone.

![Três formas de repartir os seis botões em grupos](../EN/img/groups.png)

Um grupo junta 2 a 6 botões seguidos. As saídas e os LED reagem de imediato. Dois botões premidos ao mesmo tempo são ambos considerados.

### Os LED

Os LED mostram sempre a página atual.

| O botão está… | O seu LED |
| --- | --- |
| aceso | toma a sua cor «ON» |
| apagado | toma a sua cor «OFF» ou a cor de repouso do rádio |
| sem uso nesta página | fica apagado |

### Os anúncios

A cada toque, o rádio anuncia o ajuste escolhido após um breve atraso. Se passar depressa de um botão para outro dentro de um grupo, só o último é anunciado. Um interruptor do rádio pode silenciar todos os anúncios.

### Mudar de página não altera nada

Cada página guarda os seus ajustes, esteja ou não no ecrã. Se o limitador de acelerador está a 60 % na página 1, ir à página 4 ajustar o volume deixa-o a 60 %.

### Ao ligar

Os botões retomam o estado que tinham ao desligar. É mostrada a página 1. Um botão sem memória parte do seu estado inicial.

## Mudar de página

O mais simples é usar as setas do menu Footer:

1. **Segure o interruptor SF**. O menu Footer aparece no fundo do ecrã.
2. **Prima SW6** ➡️ para a página seguinte, ou **SW1** ⬅️ para a anterior.
3. **Solte SF.** Os botões voltam a comandar a página mostrada.

As páginas andam em círculo: depois da última vem a primeira. O indicador de página acompanha, os LED tomam logo as cores da nova página e o rádio anuncia o seu número.

> 💡 **Outros comandos podem mudar de página**, em vez das setas ou além delas: um trim, um interruptor momentâneo ou um interruptor lógico, até seis em cada sentido. Escolhem-se com os parâmetros `PAGE_PREV` e `PAGE_NEXT` (ver a referência). Pode mudar-se de página a partir de qualquer ecrã do rádio. Nenhum trim é usado se não for escolhido: um trim escolhido aqui deixa de ajustar o seu stick. Num avião, planador ou helicóptero, fique com as setas do menu Footer.

## O menu Footer

O menu Footer é uma fila de botões adicional, a mesma em todas as páginas. Funciona como a tecla Shift de um teclado: fica no ecrã **enquanto segurar o seu interruptor** e desaparece assim que o solta.

![O menu Footer no fundo do ecrã](../EN/img/footer.png)

Enquanto está no ecrã:

- ocupa o lugar da tabela de estado, no fundo do ecrã;
- os botões da página continuam visíveis em cima, sem mudança;
- SW1 a SW6 comandam os botões do menu, e os seus LED tomam as cores dele.

### O menu fornecido

| Botão | Pictograma | Função |
| --- | --- | --- |
| SW1 | ⬅️ | Página anterior. |
| SW4 | ⚙️ | Livre para os seus próprios ajustes. |
| SW5 | 🔒 | Cadeado do bloqueio em voo. |
| SW6 | ➡️ | Página seguinte. |

No ficheiro fornecido, o menu aparece com o interruptor **SF** seguro, ou com os trims verticais T2 e T3 empurrados em qualquer sentido. Pode escolher outros comandos, até seis: têm de voltar sozinhos ao repouso quando os solta (interruptor momentâneo, trim ou interruptor lógico).

### Dois tipos de botões

- **Botão MOMENTARY**: cada toque dá um impulso breve e o botão solta-se sozinho. Em repouso, a sua casa é pontilhada. As setas são botões MOMENTARY.
- **Botão isolado**: cada toque acende-o ou apaga-o, e o seu estado mantém-se quando o menu desaparece. O cadeado é um botão isolado.

### Os alarmes continuam visíveis

Uma casa de estado que pisca, como «ARMED», continua visível sobre o menu Footer, no lugar habitual. Nunca perde um alerta.

## Bloqueio em voo

Em voo, um toque acidental num botão pode alterar um ajuste. O bloqueio impede-o.

![O rádio bloqueado durante o voo](../EN/img/lock.png)

### Como funciona

O rádio bloqueia quando **o drone está armado** e **o cadeado está fechado** 🔒. O cadeado fecha a cada arranque.

Durante o bloqueio:

- SW1 a SW6 não têm efeito, nem nas páginas nem no menu Footer;
- o ecrã tátil está desativado; em modo tátil, o widget fica em ecrã inteiro mas não reage a toques nem a teclas;
- a palavra **BLOQUEADO** aparece a vermelho no meio do ecrã;
- os trims escolhidos em `PAGE_PREV`, `PAGE_NEXT` e para o menu Footer deixam de ter efeito; os outros trims, os que servem para voar, ficam com o EdgeTX;
- os outros comandos de `PAGE_PREV` e `PAGE_NEXT` (interruptor momentâneo, interruptor lógico) continuam a mudar de página, e o interruptor do menu Footer continua a mostrá-lo.

**Desarmar desbloqueia sempre tudo.** O cadeado fica fechado: voltará a bloquear no próximo armamento.

### Voar sem bloqueio

Antes de armar, segure SF e prima **SW5**: o cadeado abre 🔓. Não se pode abrir em voo, porque os botões estão bloqueados.

> ℹ️ O EdgeTX Switcher não pode bloquear as teclas SYS, MDL, TELE, PAGE e RTN nem a roda. O EdgeTX tem o seu próprio bloqueio: em **Radio Setup**, ative **Key lock (SYS+MDL hold)** e depois segure SYS e MDL ao mesmo tempo para bloquear ou desbloquear.

## Confirmação por telemetria

A tabela de estado mostra o que o rádio **pede**. Com a telemetria, também pode mostrar se o drone o **fez**: o controlador de voo pode, por exemplo, recusar armar embora o interruptor do rádio esteja na posição.

![Duas tabelas de estado: armamento confirmado, armamento não confirmado](../EN/img/telemetry.png)

| Sinal | Significado | Som |
| --- | --- | --- |
| Visto verde | O drone confirma o estado pedido. | Nenhum. |
| Cruz vermelha | O drone não o confirmou dentro do prazo (3 segundos por predefinição). | Um anúncio, uma só vez: «Telemetry failure» em inglês, ou o seu. |
| Sem sinal | Nada é verificado: à espera da resposta, drone desligado ou estado sobre o qual o drone nada diz. | Nenhum. |

Também se pode verificar um canal sem casa na tabela de estado: o anúncio é então o único sinal.

### O que o drone pode confirmar

A resposta vem de um **sensor de telemetria** do modelo. O sensor `FM` (modo de voo), enviado pelo Betaflight e pelo INAV através de um recetor ELRS ou Crossfire, chega para o essencial:

| Estado | Confirmado por `FM` |
| --- | --- |
| Armamento | Sim. |
| Modos de voo Angle, Horizon e Acro | Sim. |
| Airmode | Só em Acro: em Angle e Horizon, o drone nada diz. |
| Modo tartaruga, buzzer, potência, modo PIT | Não com o Betaflight. |

### O que é preciso

1. **No drone**: a telemetria ativada. No Betaflight, é a função **Telemetry** do separador Configuration.
2. **No rádio**: o sensor `FM` em **Modelo > Telemetry**. O editor acrescenta-o ao modelo; sem o editor, inicie a procura de sensores com o drone ligado.
3. **Com ELRS**: um valor de **Telem Ratio** suficiente, por exemplo 1:8 ou 1:16. Quanto mais baixo, mais tarde chega a resposta: aumente o prazo em conformidade. O valor **Race** para a telemetria depois de armar: o armamento nunca poderia ser confirmado.
4. **No ficheiro**: a secção [`[TELEMETRY]`](#telemetry-confirmação-por-telemetria), escrita pelo editor ou à mão.

O sensor tem pelo menos 10 segundos para dar o seu primeiro valor depois de a ligação se estabelecer: ligar o drone não provoca nenhum anúncio. A perda da ligação apaga os sinais sem anúncio: o EdgeTX já a comunica. Os anúncios de falha obedecem ao interruptor `MUTE`.

> ⚠️ Um visto verde diz que o controlador de voo comunica esse estado. Não substitui a verificação antes de voar.

## Modo tátil

Opcionalmente, os botões da página também se podem tocar no ecrã. O modo tátil define-se por modelo com `TOUCH = ON`. Precisa de um rádio com ecrã tátil: TX15, TX16S, T18…

![Modo tátil: o ecrã habitual e, depois, o toque ativado](../EN/img/touch_normal.png)

### Como funciona

O EdgeTX só passa os toques a um widget quando este ocupa o ecrã em modo de ecrã inteiro. Por isso o EdgeTX Switcher usa a disposição **App mode** do EdgeTX: o widget está sozinho na vista e desenha ele próprio a barra superior e, se quiser, os trims.

- **Sem nenhum gesto**, o ecrã parece-se com o habitual e os botões SW1 a SW6 funcionam normalmente. Na primeira apresentação, uma mensagem lembra que um toque longo ativa o modo.
- **Um toque longo no ecrã (cerca de 1 segundo)** ativa o toque. Aparece um canto dobrado amarelo na casa do número da página.
- **Segurar RTN** desativa o toque. SYS, MDL e TELE também o desativam: o rádio responde a partir do toque seguinte.

![Toque ativado: canto dobrado amarelo, casa tocada com moldura](../EN/img/touch_active.png)

| Gesto ou tecla | Efeito |
| --- | --- |
| Tocar numa casa | Toque nesse botão. A casa ganha moldura ao contacto; a ação acontece ao levantar o dedo, com uma vibração breve. |
| Deslizar o dedo para a esquerda / para a direita | Página seguinte / página anterior. |
| PAGE >, PAGE <, roda | Página seguinte ou anterior. |
| SYS, MDL, TELE, segurar RTN | Sai do modo tátil. |

O gesto tem de ser repetido após cada mudança de vista e cada reinício: o EdgeTX não memoriza o modo de ecrã inteiro.

**Durante o bloqueio em voo**, o widget fica em ecrã inteiro mas já não reage a nada: nem toques nem teclas. O canto amarelo desaparece.

### A barra superior

O EdgeTX Switcher desenha a barra superior nos mesmos lugares e tamanhos que o EdgeTX. O pequeno botão EdgeTX, em cima à esquerda, continua visível. As zonas escolhem-se na secção `[TOPBAR]` ou no editor, que pode retomar a barra superior real do modelo.

| Zona | O que mostra |
| --- | --- |
| `PAGE` | O número da página, e o canto dobrado quando o toque está ativado. |
| `TIME` | A hora e a data do rádio. |
| `RADIO` | As barras de receção e a bateria do rádio. |
| `VALUE` | Um valor do EdgeTX: tensão, telemetria (RSSI, LQ, RxBt…), canal. |
| `TIMER` | Um temporizador do modelo, de 1 a 3. |
| `TEXT` | Um texto fixo, na cor escolhida. |
| `SWITCH` | O estado de um interruptor: um texto e uma cor para ON, um texto e uma cor para OFF. |

A largura de uma zona conta-se em unidades da barra superior do EdgeTX: a barra tem 6 num ecrã de 480 px de largura, 5 em 320 px e 7 em 800 px.

### Os trims

Com `TRIMS = ON`, os quatro trims são desenhados no lugar habitual, segundo os valores do modelo. O conteúdo fica então um pouco mais pequeno.

### Instalar o modo tátil

Em vez do passo ⑤ da instalação:

1. Toque no logótipo EdgeTX, depois em **Editar Tela** (UI Setup), no separador **+** e em **Add Screen**.
2. **Layout**: escolha **App mode**.
3. Coloque o widget **SwPage** na única zona. Os widgets SwPgNum e SwAudio não são precisos: as zonas `PAGE` e `SWITCH` substituem-nos.
4. No ficheiro, ponha `TOUCH = ON`, e `TRIMS = ON` para ver os trims; depois reinicie o rádio.

## Rádios com seletor de 6 posições

> ⚠️ **Experimental**: este modo ainda não foi experimentado num rádio real. Faça um teste completo no chão, sem hélices, antes de voar, e comunique o que correr mal.

Os RadioMaster TX16S MK II e MK I e os Jumper T16 e T18 não têm botões SW1 a SW6, mas um seletor de 6 posições: seis teclas luminosas, só uma premida de cada vez. Com `SIXPOS = 6POS`, as suas seis posições passam a ser os botões.

- **Passar para outra posição equivale a premir esse botão.** A posição ao ligar não é um toque: cada página mantém o seu estado memorizado.
- **Um só grupo RADIO por página**, que junta todos os seus botões: só uma posição acende de cada vez. Sem botão isolado, sem grupo EXCLUSIVE, sem menu Footer, sem cadeado.
- **Os LED são geridos pelo rádio**: mostram a posição do seletor, não as cores das páginas.
- **As páginas mudam** com os comandos escolhidos em `PAGE_PREV` e `PAGE_NEXT`: um interruptor momentâneo (SH no TX16S) ou trims.

**Depois de mudar de página**, o seletor já está numa posição. Para escolher o botão dessa posição, passe primeiro por outra, ou use uma destas ajudas:

- uma **marca amarela**, no canto da casa, mostra a posição do seletor quando não é o botão ativo;
- o interruptor **`SIXPOS_APPLY`**, por exemplo `SH_` (momentâneo no TX16S), aplica a posição atual à página;
- em **modo tátil**, tocar na casa escolhe o botão diretamente.

> ⚠️ Antes de voar, experimente cada posição, página a página, com as hélices retiradas.

## Configuração

Todas as definições de um modelo cabem num ficheiro de texto, `/SCRIPTS/SWPAGE/<model name>.txt`. Há duas formas de o alterar:

| | |
| --- | --- |
| ✏️ **O editor EdgeTX Switcher Config** | A forma recomendada. Vê o ecrã do rádio enquanto configura, e o ficheiro é verificado exatamente como no rádio. Funciona em computadores e telemóveis. Também pode instalar o script, completar o modelo EdgeTX e copiar tudo para o rádio. Tem o seu próprio manual: [EdgeTX Switcher Config — Manual do editor](EDITOR.md). |
| 📝 **Um editor de texto** | O ficheiro é texto simples. A parte seguinte descreve cada linha. |

Após cada alteração, copie o ficheiro para o cartão SD (o editor pode fazê-lo) e **reinicie o rádio**: o ficheiro é lido ao ligar.

Guarde sempre uma cópia do seu ficheiro fora do rádio.

## Referência do ficheiro de definições

Esta parte descreve cada linha do ficheiro. Com o editor não precisa de a ler: serve de referência.

### Regras de escrita

- Uma instrução por linha: `PARAMETER = value`.
- Tudo o que vem depois de um `#` é um comentário.
- O ficheiro divide-se em secções, cada uma com um título entre parênteses retos.
- As palavras-chave escrevem-se em inglês, em maiúsculas ou minúsculas. Os decimais usam ponto: `0.3`.
- Texto simples, guardado em UTF-8 ou ANSI.

| Secção | Número | Conteúdo |
| --- | --- | --- |
| `[GENERAL]` | 1 | Definições comuns a todas as páginas. |
| `[PAGE]` | 1 a 15 | Uma secção por página, pela ordem de apresentação. |
| `[STATUS]` | 0 ou 1 | A tabela de estado. |
| `[FOOTER_MENU]` | 0 ou 1 | O menu Footer. |
| `[TELEMETRY]` | 0 ou 1 | O que a telemetria deve confirmar. |
| `[TOPBAR]` | 0 ou 1 | A barra superior do modo tátil. |

O ficheiro válido mais pequeno cria uma página com um grupo de três botões:

```
[GENERAL]
LANGUAGE = EN

[PAGE]
NAME  = MODES
GROUP = SW1 SW2 SW3 : RADIO
SW1 = angle,   ANGLE,   L10, GREEN, -
SW2 = horizon, HORIZON, L11, AMBER, -
SW3 = acro,    ACRO,    L12, RED,   -
```

### [GENERAL]

| Parâmetro | Valores | Predefinição | Função |
| --- | --- | --- | --- |
| `LANGUAGE` | `EN FR ES DE IT PT NL PL RU JA KO ZH AR ID` | `EN` | Língua das mensagens e textos da ferramenta. |
| `PAGE_PREV` | 1 a 6 interruptores, ou `AUTO` | vazio | Comandos que mostram a página anterior. `AUTO`: trim horizontal do stick direito, para a esquerda. Vazio: nenhum comando (as setas do menu Footer mudam de página). |
| `PAGE_NEXT` | 1 a 6 interruptores, ou `AUTO` | vazio | Comandos que mostram a página seguinte. `AUTO`: o mesmo trim, para a direita. Vazio: nenhum comando. |
| `SOUND_DIR` | pasta | pasta da língua | Pasta dos ficheiros de som, por exemplo `/SOUNDS/en/`. |
| `MUTE` | interruptor | vazio | Posição de interruptor que silencia os anúncios. |
| `ANNOUNCE_PAGE` | `YES`, `NO` | `YES` | Anuncia o número da página. |
| `ANNOUNCE_DELAY` | 0 a 5 s | 0.6 | Espera antes do anúncio de um botão. |
| `ANNOUNCE_PAGE_DELAY` | 0 a 5 s | 0.3 | Espera antes do anúncio de uma página. |
| `POPUP_TIME` | 0.5 a 10 s | 3 | Tempo que as janelas de informação ficam no ecrã (opção `POPUP=`). |
| `STARTUP` | `MEMORY`, `DEFAULT` | `MEMORY` | Estado dos botões ao ligar: memorizado ou predefinido. |
| `LED_OFF` | cor | `RM_BLUE` | LED de um botão inativo sem cor OFF. |
| `HIGHLIGHT` | `FILL`, `FRAME`, `NONE` | `FILL` | Botão ativo: casa preenchida, casa com moldura ou sem destaque. |
| `INDICATOR_STYLE` | `FILL`, `FRAME` | `FILL` | Aspeto dos indicadores de grupo. |
| `GROUP_INDICATOR_MAIN` | `ON`, `OFF` | `ON` | Indicadores de grupo das páginas definidas como `MAIN`. |
| `SHADOW` | `YES`, `NO` | `YES` | Sombra sob os textos, para os ler sobre uma imagem de fundo. |
| `EMPTY_TEXT` | 8 caracteres | `EMPTY` em inglês | Texto dos botões sem uso. Vazio: casa em branco. |
| `LOCK_ARMED` | canal, `>` ou `<`, limiar em % | ausente | Condição «drone armado», por exemplo `CH5 > 50`. |
| `LOCK_TOUCH` | `L1` a `L64` | ausente | Interruptor lógico que desativa o ecrã tátil durante o bloqueio. |
| `LOCK_TEXT` | 16 caracteres, sem acentos | `LOCKED` em inglês | Texto mostrado durante o bloqueio. |
| `BUTTONS` | `SW1` a `SW6`, `-` | os seis por ordem | Ordem dos botões, `-` para um botão em falta (rádios com quatro botões). |
| `PAGE_COUNTER_GV` | 1 a 15 | ausente | O firmware conta as mudanças de página nesta variável global (com duas funções especiais «Adjust»). |
| `TOUCH` | `ON`, `OFF` | `OFF` | Modo tátil: vista na disposição App mode, barra superior desenhada pelo widget. |
| `TRIMS` | `ON`, `OFF` | `OFF` | Modo tátil: desenha os quatro trims. |
| `SIXPOS` | fonte, por exemplo `6POS` | ausente | Rádios com seletor de 6 posições: as seis posições são os botões. |
| `SIXPOS_APPLY` | interruptor | ausente | Com `SIXPOS`: o interruptor que aplica a posição atual à página. |

**Nomes dos interruptores.** Escreva-os como o rádio os mostra.

| Interruptor | Escrita | Exemplo |
| --- | --- | --- |
| Interruptor físico: cima, meio, baixo | `^`, `-`, `_` | `SA^`, `SC-`, `SF_` |
| Todas as posições menos uma | `!` à frente | `!SA_` |
| Trim, pelo lugar: T1 horizontal direito, T2 vertical direito, T3 vertical esquerdo, T4 horizontal esquerdo | T, número, `-` ou `+` | `T3-`, `T2+` |
| Trim, pelo stick | stick, `-` ou `+` | `Ail-`, `Ail+` |
| Interruptor lógico | `L` e o seu número | `L25` |

### [PAGE]

| Linha | Predefinição | Função |
| --- | --- | --- |
| `NAME = text` | vazio | Nome da página, no máximo 50 caracteres. |
| `TITLE = YES` | `NO` | Mostra o nome entre os botões e a tabela de estado. |
| `MAX_COLUMNS = n` | 3 | Botões por fila, 1 a 6, em duas filas no máximo. |
| `GROUP_INDICATOR = ON`, `OFF` ou `MAIN` | `MAIN` | Indicadores de grupo da página. |
| `SOUND = file` | nenhum | Som tocado quando a página aparece, em vez do seu número. |
| `GROUP = SW1 SW2 SW3 : RADIO` | nenhum | Cria um grupo `RADIO` ou `EXCLUSIVE` de botões seguidos. |
| `SWn = ...` | — | Descreve o botão n. Sem linha, ou com `SWn = NONE`, o botão não é usado. |

Quando os indicadores são mostrados, só um grupo pode começar em cada fila de botões. Caso contrário, aparece um **E** vermelho no indicador: mude a repartição dos grupos ou o número de colunas, ou ponha `GROUP_INDICATOR = OFF`.

### A linha de um botão

```
SWn = announcement, text, outputs, ON colour, OFF colour, options
```

| Campo | Conteúdo | Se vazio |
| --- | --- | --- |
| anúncio | Nome do ficheiro de som, sem `.wav`. | Obrigatório. |
| texto | Texto da casa, no máximo 8 caracteres, ou um pictograma. | O nome do anúncio. |
| saídas | O que o botão comanda, separado por espaços (16 no máximo). | Nenhuma saída. |
| cor ON | Cor do botão ativo. | `GREEN` |
| cor OFF | Cor do botão inativo. | LED em `LED_OFF`, casa sem cor. |
| opções | Palavras-chave separadas por vírgulas. | Nenhuma. |

Um traço `-` significa «nada».

| Saída | Efeito | Para |
| --- | --- | --- |
| `L22` | O interruptor lógico 22 segue o botão. | Qualquer botão. |
| `GV3=100` | A variável global 3 vale 100 quando o botão está aceso. | Grupo RADIO. |
| `GV3=100/0` | 100 quando o botão está aceso, 0 caso contrário. | Botão isolado, grupo EXCLUSIVE. |
| `PAGE_PREV`, `PAGE_NEXT` | Muda de página a cada toque. | Botão MOMENTARY do menu Footer. |

Uma saída pertence a um só botão. Os botões de um mesmo grupo podem partilhar uma variável global.

**Botões ligados.** Vários botões fora de qualquer grupo (em páginas diferentes, ou numa página e no menu Footer) podem ter exatamente as mesmas saídas, por exemplo `L30`. Partilham então um único estado: um toque num deles age em todos, e as suas casas e LED mostram o mesmo estado. Os botões ligados são todos MOMENTARY, ou nenhum; um botão de um grupo não pode partilhar as suas saídas.

| Opção | Efeito |
| --- | --- |
| `DEFAULT` | Botão aceso quando nada está memorizado. |
| `MUTE` | Sem anúncio para este botão. |
| `SOUND_OFF=file` | Som tocado quando o botão se apaga. |
| `TEXT_OFF=text` | Texto do botão inativo. Só para botões isolados. |
| `BLINK=ACTIVE`, `BLINK=INACTIVE` | A casa pisca com o botão aceso, ou apagado. Ritmo ajustável: `BLINK=ACTIVE 0.7/0.3`. |
| `LOCK` | Faz do botão o cadeado do bloqueio em voo. Um por ficheiro, botão isolado, sem saída. |
| `POPUP=text` | A cada toque, uma janela de informação mostra este texto por cima de tudo durante `POPUP_TIME` segundos, com o número da versão do EdgeTX Switcher. O botão age ao mesmo tempo. No máximo 60 caracteres, sem vírgulas. Para todos os botões, nas páginas e no menu Footer. |

No ficheiro fornecido, a roda dentada do menu Footer (SW4) tem uma janela de informação: um toque também mostra a versão instalada do EdgeTX Switcher.

### [FOOTER_MENU]

```
[FOOTER_MENU]
SWITCH         = SF_, T3-, T3+, T2-, T2+
MAX_COLUMNS    = 6
MOMENTARY_TIME = 0.3
GROUP = SW1 : MOMENTARY
GROUP = SW6 : MOMENTARY
SW1 = prev, £P£ARROW_L_ON£P£, PAGE_PREV, YELLOW, GREEN, TEXT_OFF=£P£ARROW_L_OFF£P£, MUTE
SW6 = next, £P£ARROW_R_ON£P£, PAGE_NEXT, YELLOW, GREEN, TEXT_OFF=£P£ARROW_R_OFF£P£, MUTE
```

| Parâmetro | Predefinição | Função |
| --- | --- | --- |
| `SWITCH` | `SF_` | 1 a 6 comandos que mostram o menu enquanto são segurados: interruptor momentâneo, trim ou interruptor lógico. Nem um botão SW1 a SW6, nem um comando que já mude de página. |
| `MAX_COLUMNS` | 3 | Botões por fila. O menu não deve tapar os botões das páginas. |
| `MOMENTARY_TIME` | 0.3 | Duração do impulso de um botão MOMENTARY, 0.1 a 5 s. |
| `GROUP = SWn : MOMENTARY` | — | Torna o botão MOMENTARY. Sem esta linha, é um botão isolado. |

O menu Footer não tem grupos de vários botões.

### Pictogramas

O texto de um botão pode ser um pictograma, escrito sozinho no campo: `£P£NAME£P£` para a forma cheia, `£P£NAME_OFF£P£` para o contorno.

![Os pictogramas disponíveis](../img/pictograms.png)

### [STATUS]: a tabela de estado

Cada casa vigia um canal e mostra um texto conforme o seu valor. Escolhe a linha cujo valor está mais próximo do valor do canal.

```
[STATUS]
CELLS       = 6
MAX_COLUMNS = 3
S1 = CH5
S1 = 0,   disarm, DISARMED, NONE
S1 = 100, armed,  ARMED,    FRAME, RED, BLINK=YES
```

| Linha | Função |
| --- | --- |
| `CELLS` | Número de casas, 1 a 12 (6 por predefinição). |
| `MAX_COLUMNS` | Casas por fila (3 por predefinição). |
| `Sn = CHn` | A casa n vigia o canal n (CH1 a CH32). |
| `Sn = value, name, text, display, colour, BLINK=` | Uma linha por valor: valor em % (-150 a 150), nome, texto de 8 caracteres no máximo, `NONE`, `FRAME` ou `FILL`, cor, intermitência `BLINK=YES` ou `BLINK=0.7/0.3`. |

Sem nenhuma linha `Sn` não há tabela: os botões ocupam toda a altura.

### [TELEMETRY]: confirmação por telemetria

A secção é opcional e precisa do EdgeTX Switcher 0.7.3 ou mais recente: um script mais antigo recusa um ficheiro que a contenha. Descreve até 12 canais; para cada um, um sensor e o que ele deve dizer para cada valor do canal.

```
[TELEMETRY]
FAIL_DELAY = 3
CH5 = FM
CH5 = 0,    DISARMED
CH5 = 100,  ARMED
CH6 = FM, mode_fail, 5
CH6 = -100, IS ANGL STAB
CH6 = 0,    IS HOR
CH6 = 100,  IS ACRO AIR
```

| Linha | Função |
| --- | --- |
| `FAIL_DELAY` | Prazo comum antes da cruz e do anúncio, de 0.5 a 20 segundos (3 por predefinição). |
| `FAIL_SOUND` | Anúncio de falha comum, em `SOUND_DIR`. Sem esta linha: «Telemetry failure» em inglês, fornecido em `/SCRIPTS/SWPAGE/LANG/`. |
| `CHn = sensor, announcement, delay` | Canal verificado e nome do sensor, como o rádio o mostra. O anúncio e o prazo deste canal são opcionais; `-` usa a definição comum. |
| `CHn = value, check` | Uma linha por valor do canal, como na tabela de estado: valor em %, depois o que o sensor deve dizer. |

| Verificação | Confirmado quando |
| --- | --- |
| `ARMED`, `DISARMED` | O drone está armado, desarmado (sensor `FM`). |
| `IS ANGL STAB` | O texto do sensor é uma destas palavras. |
| `NOT RTH` | O texto do sensor não é nenhuma destas palavras. |
| `> 50`, `< 50` | O número dado pelo sensor é superior, inferior. |
| `-` | Nunca verificado: sem sinal, sem anúncio. |

Escreva **todos** os valores do canal, com `-` para os que não são verificados: um valor em falta seria lido como o mais próximo. O sinal aparece em cada casa da tabela de estado que vigia o canal. Se nenhum ficheiro de som for encontrado, o rádio emite dois bipes.

### Cores

| Nome | Código | Nome | Código |
| --- | --- | --- | --- |
| `RED` | FF0000 | `CYAN` | 00FFFF |
| `GREEN` | 00FF00 | `PURPLE` | 8000FF |
| `BLUE` | 0000FF | `MAGENTA` | FF00FF |
| `ORANGE` | FF8800 | `PINK` | FF4080 |
| `AMBER` | FFAA00 | `WHITE` | FFFFFF |
| `YELLOW` | FFFF00 | `BLACK`, `OFF` | 000000 (LED apagado) |
| `RM_BLUE` | 105C98 | | |

Qualquer outra cor escreve-se com seis algarismos hexadecimais, sem `#`: `FF8800`.

> 🎨 **Conselhos de leitura.** Reserve o vermelho e a intermitência para os estados perigosos. Use uma só cor por significado em todas as páginas. Se tudo pisca, nada se destaca.

### [TOPBAR]: a barra superior do modo tátil

Uma linha `ZONE = …` por zona, da esquerda para a direita, 8 zonas no máximo. A largura vai de 1 a 7 unidades; o total não ultrapassa a largura da barra (6 unidades em 480 px). Sem secção `[TOPBAR]`, a barra mostra o estado do rádio, a página e a hora.

| Zona | Linha | Exemplo |
| --- | --- | --- |
| `PAGE` | `ZONE = PAGE, width` | `ZONE = PAGE, 1` |
| `TIME` | `ZONE = TIME, width` | `ZONE = TIME, 1` |
| `RADIO` | `ZONE = RADIO, width` | `ZONE = RADIO, 1` |
| `VALUE` | `ZONE = VALUE, width, source, label` | `ZONE = VALUE, 1, tx-voltage, BAT` |
| `TIMER` | `ZONE = TIMER, width, number` | `ZONE = TIMER, 1, 1` |
| `TEXT` | `ZONE = TEXT, width, text, colour` | `ZONE = TEXT, 2, TINYWHOOP, WHITE` |
| `SWITCH` | `ZONE = SWITCH, width, switch, text ON, colour ON, text OFF, colour OFF` | `ZONE = SWITCH, 2, !SC-, AUDIO ON, 64D264, AUDIO OFF, FF6464` |

A etiqueta de `VALUE`, o número de `TIMER` e a cor de `TEXT` são opcionais. Os textos têm no máximo 12 caracteres. Uma cor é um nome ou um valor `RRGGBB`; `-` mantém a cor predefinida.

### Línguas

`LANGUAGE` escolhe a língua das mensagens: inglês, francês, espanhol, alemão, italiano, português, neerlandês, polaco, russo, japonês, coreano, chinês, árabe, indonésio. O russo, o japonês, o coreano e o chinês precisam de um firmware EdgeTX na mesma língua. Como o EdgeTX não tem tipo de letra árabe, com `AR` as mensagens ficam em inglês. As palavras-chave e os textos dos botões nunca são traduzidos.

## Mensagens e resolução de problemas

O EdgeTX Switcher nunca fica em silêncio: cada problema produz uma mensagem.

### Onde ler as mensagens

| Lugar | O que se lê |
| --- | --- |
| Ecrã dos botões | A mensagem completa: um título e depois o que fazer. Um erro no ficheiro indica o número da linha em causa. |
| Barra superior | «-/-»: o motor não está a funcionar. «ERR»: o ficheiro contém um erro. «AUDIO -»: um ou outro. |
| Cartão SD | `/SCRIPTS/SWPAGE/error.log` contém a última mensagem de erro. |

### Mensagens mais frequentes

| Mensagem | O que fazer |
| --- | --- |
| «EdgeTX Switcher não está iniciado» | Crie ou volte a ativar a função especial **Script Lua > swpage** (passo ④) e reinicie o rádio. |
| «Arquivo ausente» | Dê ao ficheiro o nome exato do modelo, em `/SCRIPTS/SWPAGE/`. |
| «library missing or unreadable» (biblioteca em falta ou ilegível) | Copie de novo `swlib.lua` para o cartão SD. |
| «EdgeTX 2.12 or newer is required» (é preciso o EdgeTX 2.12 ou mais recente) | Atualize o rádio. |
| «É preciso ajustar esta tela» | Em Editar Tela, separador desse ecrã: Layout = Full screen, Barra superior ativada, Modo de Voo, Sliders e Trims desativados (passo ⑤). Em modo tátil: disposição App mode. |
| «Os botões mudaram» | Reinicie o rádio. |
| «o arquivo não é texto simples» | Guarde o ficheiro em UTF-8 ou ANSI. |
| «[TOPBAR]: no máximo n unidades neste ecrã» | Reduza a largura ou o número das zonas `[TOPBAR]`. |
| «SIXPOS: … unknown on this radio» (desconhecido neste rádio) | Escreva o nome da fonte do seletor como o rádio o mostra, ou retire `SIXPOS` num rádio com botões SW1 a SW6. |
| Mensagem com número de linha | Corrija a linha indicada. O editor mostra as mesmas mensagens e aponta a linha. |

### Sintomas sem mensagem

| Sintoma | Causa provável e solução |
| --- | --- |
| As páginas não mudam. | O interruptor de `PAGE_PREV` ou `PAGE_NEXT` está mal escrito: escreva-o como o rádio o mostra. |
| Mudar de página desloca um stick. | O trim usado ainda ajusta: desative-o nos modos de voo. |
| Um LED tem uma cor errada uma vez em cada duas. | Uma casa «Allow Lua override» não está marcada. |
| Um toque age em vários botões. | Os botões estão num grupo do EdgeTX: ponha «Group» em «---». |
| Um «!» vermelho marca uma casa. | O interruptor lógico não é Sticky, ou V1 e V2 não estão em «----». |
| Um «E» vermelho enche um indicador. | Dois grupos começam na mesma fila: reveja a disposição da página. |
| O estado não é retomado ao ligar. | O botão não tem saída, ou o interruptor lógico não é «Persistent». |
| Um botão não é anunciado. | Falta o ficheiro de som, ou o interruptor `MUTE` está em posição. |
| O indicador de página ou AUDIO não aparece. | Coloque o widget SwPgNum ou SwAudio na barra superior (passo ⑤, pontos **9** a **12**). |
| Uma alteração não tem efeito. | Reinicie o rádio. |
| Uma cruz vermelha embora o drone esteja armado. | A telemetria está desligada ou é demasiado lenta (definição ELRS Telem Ratio, nunca **Race**), ou o prazo é demasiado curto. |
| Nem visto nem cruz. | Falta o sensor `FM` no modelo, a telemetria está desligada no drone, ou este estado não tem verificação em `[TELEMETRY]`. |
| Falta um texto ou uma linha no ecrã, ou fica lá quando não devia. | Crie um ficheiro vazio `/WIDGETS/SwPage/classic.txt` no cartão SD e reinicie o rádio: o ecrã inteiro passa a ser redesenhado de cada vez, como antes da versão 0.7.4. Comunique-o também, com uma fotografia. |
| Tocar não faz nada. | Faça um toque longo no ecrã. Verifique `TOUCH = ON` e a disposição App mode. Durante o bloqueio em voo, o toque está desativado. |
| Seletor de 6 posições: uma posição não faz nada. | É a posição que já estava: passe por outra, ou use o interruptor `SIXPOS_APPLY`. |

> 🧭 **Método.** Olhe para a barra superior, leia a mensagem, corrija a linha indicada e reinicie o rádio. Em caso de dúvida, volte à última cópia do ficheiro que funcionava: o editor guarda um histórico das suas versões.

## Segurança

O EdgeTX Switcher foi concebido para nunca deixar uma saída num estado desconhecido.

- **O ficheiro é verificado antes de qualquer ação.** Ao menor erro, nenhuma saída muda.
- **Só os botões SW1 a SW6 acionam uma função** (ou as posições do seletor de 6 posições), além de tocar nas casas em modo tátil, se o ativar. Nunca um interruptor.
- **Durante o bloqueio em voo**, não agem nem os botões, nem o toque, nem as teclas do widget.
- **Um grupo RADIO tem sempre uma saída ativa.** A nova saída acende antes de a antiga se apagar.
- **O ecrã mostra o estado real.** Uma saída alterada noutro ponto do modelo é reposta de imediato.
- **O rádio nunca arranca bloqueado**, e desarmar desbloqueia sempre, mesmo que o script encontre um erro. Se o canal de armamento não puder ser lido por um instante em voo, o rádio continua bloqueado.
- **Se o rádio reiniciar sozinho em voo** (corte de corrente ou bloqueio), o EdgeTX arranca de novo sem executar os scripts Lua. Os interruptores lógicos Sticky mantêm o seu estado: as suas funções ficam como antes do corte, mas os botões SW1 a SW6 e a sua apresentação deixam de agir. Aterre, depois desligue e volte a ligar o rádio.

> ⚠️ **Precauções**
>
> - Retire as hélices antes de experimentar definições que afetem o acelerador.
> - Mantenha o armamento num interruptor físico do rádio.
> - Após cada alteração, verifique cada botão, página a página.
> - Guarde uma cópia do seu ficheiro fora do rádio.

### A carga no rádio

O EdgeTX Switcher é feito para ser leve, mesmo nos rádios menos potentes:

- O EdgeTX calcula e envia os canais numa tarefa prioritária; os scripts Lua vêm sempre depois. Por isso o EdgeTX Switcher não pode atrasar os comandos de voo.
- O ecrã só é redesenhado onde algo muda. Vinte vezes por segundo, o script usa cerca de 580 instruções Lua e a apresentação cerca de 300, para um limite de 20 000 fixado pelo EdgeTX. Premir um botão usa cerca de 5000, e mudar de página 14 000 no máximo. Com doze canais verificados por telemetria, o máximo, o script chega a 3000. Estes valores são medidos no banco de ensaio, com o código real do script.
- Com o firmware EdgeTX 2.12.5 compilado para computador, a apresentação do rádio exige cerca de metade do trabalho que exigia com a versão 0.7.3, para a mesma imagem.
- O ficheiro de definições é lido aos poucos ao arrancar e, depois, as partes que só servem para o ler são libertadas da memória.

Para ver a carga real no seu rádio, abra o ecrã **Statistics** do menu principal, página **DEBUG**: **Tmix max** é o cálculo mais longo dos canais e **Lua scripts** dá a duração mais longa dos scripts. Reponha os valores desta página a zero, use o rádio no chão durante alguns minutos mudando de página e leia-os de novo.

## Rádios compatíveis

O EdgeTX Switcher adapta-se sozinho ao tamanho do ecrã, aos tipos de letra e aos LED do rádio. O mesmo ficheiro dá o mesmo ecrã em cada rádio.

![As mesmas definições em quatro tamanhos de ecrã](../img/radios.png)

| Rádio | Ecrã | O que fazer | Estado |
| --- | --- | --- | --- |
| RadioMaster TX15 MAX | 480 × 320 | Nada | ✅ Experimentado no rádio |
| RadioMaster TX15, GX15 | 480 × 320 | Nada | Previsto, ainda não experimentado |
| RadioMaster TX16S MK3 | 800 × 480 | Nada | Previsto, ainda não experimentado |
| RadioMaster GX10 | 320 × 240 | Nada (EdgeTX mais recente que 2.12.5) | Previsto, ainda não experimentado |
| Jumper T15 Pro, T15-H7, T22 | 480 × 320 | Nada | Previsto, ainda não experimentado |
| Jumper T18H7 | 480 × 272 | Nada | Previsto, ainda não experimentado |
| HelloRadioSky V15 | 480 × 272 | Nada | Previsto, ainda não experimentado |
| HelloRadioSky V12 | 320 × 240 | Nada | Previsto, ainda não experimentado |
| FlySky ST16 | 480 × 320 | Nada | Previsto, ainda não experimentado |
| Jumper T15 | 480 × 320 | Botões em **Toggle**: os seus LED não podem ser comandados. | Previsto, ainda não experimentado |
| FlySky PA01 | 320 × 240 | Quatro botões: `BUTTONS = SW1 SW2 SW3 SW4 - -` | Previsto, ainda não experimentado |
| RadioMaster TX16S MK II e MK I, Jumper T16 e T18 | 480 × 272 | Seletor de 6 posições: `SIXPOS = 6POS` | ⚠️ Experimental: nunca experimentado num rádio real |

«Previsto, ainda não experimentado»: o rádio é tido em conta (tamanho do ecrã, tipos de letra, LED, botões) e verificado no banco de ensaio, mas ainda ninguém o experimentou de verdade. Faça um teste completo no chão, sem hélices, antes de voar.

| Não suportados | Motivo |
| --- | --- |
| Rádios com ecrã monocromático (Boxer, Zorro, TX12, Pocket, MT12…) | O widget precisa de um ecrã a cores. |
| Rádios a cores sem botões de função nem seletor de 6 posições (FlySky NV14, EL18…) | Não há botões para transformar em páginas de botões. |

O modo tátil precisa de um rádio com ecrã tátil (TX15, TX16S, T18…). Num ecrã de 320 px de largura, prefira três colunas no máximo e textos curtos.

## Glossário

| Termo | Definição |
| --- | --- |
| 2POS | Tipo de botão que muda de posição a cada toque. |
| Seletor de 6 posições | Seis teclas luminosas, só uma premida de cada vez (TX16S MK II, T16, T18). |
| App mode | Disposição de uma vista do EdgeTX: um único widget em todo o ecrã, sem a barra superior do EdgeTX nem os trims. |
| Ecrã inteiro | Estado de um widget que recebe os toques e as teclas do rádio. Obtém-se com um toque longo. |
| Barra superior | Faixa no topo do ecrã: estado do rádio, hora, widgets da barra. |
| Modo tátil | Opção do EdgeTX Switcher que permite tocar nas casas no ecrã. |
| Variável global | Número do modelo, GV1 a GV15, lido pelas misturas. |
| Grupo | Botões seguidos que formam um só ajuste: só um está aceso de cada vez. |
| Indicador de grupo | Casa quadrada à esquerda de uma fila: número do botão ativo do grupo. |
| Interruptor lógico | Interruptor virtual do modelo, L01 a L64. |
| Canal | Sinal enviado ao drone, CH1 a CH32. |
| Motor | O script `swpage.lua`. Lê os botões e comanda as saídas, os LED e os anúncios. |
| Menu Footer | Fila de botões comum a todas as páginas, mostrada enquanto se segura o seu interruptor. |
| Botão MOMENTARY | Botão do menu Footer que dá um impulso breve a cada toque. |
| Saída | O que um botão comanda: um interruptor lógico ou uma variável global. |
| Página | Um conjunto de funções para os seis botões. |
| Sensor | Valor recebido do drone por telemetria, listado em **Modelo > Telemetry**. `FM` é o modo de voo. |
| Botão isolado | Botão sem grupo: cada toque acende-o ou apaga-o. |
| Função especial | Linha do modelo que desencadeia uma ação. Uma delas arranca o motor. |
| Tabela de estado | As casas no fundo do ecrã, que mostram o estado dos canais. |
| Sticky | Tipo de interruptor lógico que mantém o seu estado. É o único que um script pode comandar. |
| SwPage, SwPgNum, SwAudio | Nomes técnicos dos widgets: a tabela de botões, o indicador de página e o indicador AUDIO ON / OFF. |
| Telemetria | Informação enviada pelo drone ao rádio. |
| Toggle | Tipo de botão que só está aceso enquanto é premido. |
| Widget | Pequeno programa de apresentação colocado numa zona do ecrã. |

## Comunicar um problema

Problemas, perguntas e ideias escrevem-se na página do projeto, no GitHub: [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). É precisa uma conta gratuita do GitHub. Escreva em **inglês ou francês**.

Indique o rádio, a sua versão do EdgeTX, a versão do EdgeTX Switcher (mostrada pela roda dentada do menu Footer no ficheiro fornecido), o que fez, o que esperava e o que aconteceu. A mensagem mostrada pelo rádio, o seu ficheiro de definições (`/SCRIPTS/SWPAGE/<model>.txt`) e uma fotografia do ecrã ajudam muito. No editor, ⚙️ > **Comunicar um problema** copia por si as informações úteis.

As comunicações são públicas: não inclua nada de pessoal.

## Histórico das versões

O histórico é mantido em inglês: [Version history](../EN/MANUAL.md#version-history).

## Anexo: instalação à mão

Este anexo só serve a quem não quer usar o editor: o editor faz sozinho tudo o que se segue.

As imagens vêm de um rádio de 480 x 320. As palavras entre parênteses são as de um rádio em inglês. Num rádio sem ecrã tátil, a roda e a tecla ENTER substituem o toque.

### ① Copiar os ficheiros para o cartão SD

Descarregue `EdgeTX-Switcher_v<version>.zip` da [página de transferências](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest). Descomprima o pacote e copie o seu conteúdo para a raiz do cartão SD: as pastas `SCRIPTS` e `WIDGETS` vão sozinhas para o seu lugar. No cartão, os ficheiros mantêm os seus nomes técnicos.

| Ficheiro | Pasta do cartão SD |
| --- | --- |
| `swpage.lua` (o motor) | `/SCRIPTS/FUNCTIONS/` |
| `swlib.lua` e a pasta `LANG` | `/SCRIPTS/SWPAGE/` |
| o seu ficheiro de definições | `/SCRIPTS/SWPAGE/` |
| widget **SwPage** (os botões e a tabela) | `/WIDGETS/SwPage/` |
| widget **SwPgNum** (o indicador de página) | `/WIDGETS/SwPgNum/` |
| widget **SwAudio** (o indicador AUDIO ON / OFF) | `/WIDGETS/SwAudio/` |

**O ficheiro de definições tem exatamente o nome do modelo.** Para o modelo «TinyWhoop», chama-se `TinyWhoop.txt`. É fornecido um exemplo comentado em cada língua: `LANG/EN/MODEL_EXAMPLE.txt`, `LANG/FR/MODEL_EXAMPLE.txt`…

Os ficheiros de som dos anúncios (`.wav`) vão para a pasta de sons da sua língua, por exemplo `/SOUNDS/en/`.

### ② Preparar os botões SW1 a SW6

Toque no logótipo EdgeTX, depois em **Model Settings**, e desça até **Chaves customizáveis** (Customizable Switches). Defina os seis botões assim:

| Definição | Valor |
| --- | --- |
| Tipo (Type) | **2POS** |
| Grupo (Group) | **---** (nenhum) |
| Allow Lua override, por baixo da cor DESL (OFF) | **ativado** |
| Allow Lua override, por baixo da cor LIG (ON) | **ativado** |

Em **pré-Checks** (Pre-start Checks), parte **Chaves** (Switches), toque em SW1 a SW6 até ficarem brancos. Senão, o rádio para num aviso em cada arranque: é o EdgeTX Switcher que repõe o estado dos botões.

Num rádio com seletor de 6 posições, este passo não se aplica.

### ③ Preparar os interruptores lógicos

Cada interruptor lógico comandado por um botão define-se assim: função **Stcky** (Sticky), V1 e V2 em **---**, **Persistente** (Persistent) **ativado**. As variáveis globais não precisam de nenhuma definição.

Para o bloqueio em voo, adicione:

- o interruptor lógico **L60**: Stcky, V1 e V2 em **---**, **Persistente desativado**;
- uma função especial: interruptor **L60**, ação **No Touch**, ativada.

### ④ Iniciar o motor

Em **Model Settings**, separador **Função especial** (Special Functions), toque em **+**, escolha uma linha livre e preencha-a:

| Disparo (Trigger) | Função (Function) | Value | Repeat | Enable |
| --- | --- | --- | --- | --- |
| **LIG** (ON) | **Script Lua** (Lua Script) | **swpage** | **On** | **ativado** |

![À esquerda, a função especial; à direita, os seis botões do passo ②](img/install_model.png)

### ⑤ Colocar os widgets

Reserve um ecrã para os botões: os seus outros ecrãs não mudam.

![O menu Editar Tela, depois o separador + e o botão Add Screen](img/install_screen1.png)

- **1** e **2**: toque no logótipo EdgeTX, em cima à esquerda, e depois em **Editar Tela** (UI Setup).
- **3** e **4**: toque no separador **+** e depois em **Add Screen**. Abrem-se as definições do novo ecrã.

![A disposição Full screen, depois as três definições a desligar](img/install_screen2.png)

- **5**: toque no desenho ao lado de **Layout** e escolha **Full screen**.
- **6**: desligue **Modo de Voo** (Flight mode), **Sliders** e **Trims**. Deixe **Barra superior** (Top bar) ativada.
- **7**: toque em **Setup widgets** e depois na moldura.

![O widget SwPage, depois o separador da barra superior](img/install_screen3.png)

- **8**: escolha **SwPage**. Toque no logótipo EdgeTX para voltar às definições.
- **9** e **10**: toque no primeiro separador, o da barra superior (Top Bar), e depois em **Setup widgets**.

![Uma casa livre da barra, depois o widget SwPgNum](img/install_bar.png)

- **11**: toque numa casa livre. Se o rádio propuser «Remove widget», a casa está ocupada, mesmo que pareça vazia: experimente a seguinte.
- **12**: escolha **SwPgNum**, o indicador de página. Faça o mesmo com **SwAudio** noutra casa se o seu ficheiro tiver uma linha `MUTE`: mostra quando os anúncios estão silenciados.

Volte ao ecrã principal e deslize até ao novo ecrã (ou tecla PAGE).

![Os botões, com os dois indicadores na barra superior](img/install_done.png)

### ⑥ Libertar os trims usados

Um trim que muda de página ou mostra o menu Footer já não deve deslocar o seu stick. Nos **modos de voo** do modelo, desative cada um desses trims. O EdgeTX Switcher continua a poder usá-los.

> ⚠️ O trim desativado deixa de ajustar o seu stick. Num drone FPV (Betaflight, iNav), os trims não se usam em voo: não faz diferença. Num avião, planador ou helicóptero, não use os trims dos sticks para o EdgeTX Switcher.
