# EdgeTX Switcher Config — Manual do editor

Versão 0.26.2

> Este manual foi traduzido com ajuda de IA e não foi revisto por um falante nativo. Em caso de dúvida, os manuais em [inglês](../EN/EDITOR.md) e em [francês](../FR/EDITOR.md) são a referência. Os nomes dos menus do EdgeTX ficam em inglês. As imagens mostram o editor em inglês.

**Configure o EdgeTX Switcher vendo o ecrã do seu rádio.** O EdgeTX Switcher Config trabalha num projeto: uma cópia dos ficheiros do seu rádio, guardada no seu dispositivo. Altera a configuração, o modelo EdgeTX e as definições do rádio com um clique; o editor guarda tudo em conjunto e depois escreve-o no rádio. Também pode instalar o script e completar o modelo EdgeTX. Funciona no computador e no telemóvel, sem ligação à Internet.

**Os seus ficheiros e definições nunca saem do seu dispositivo. Nada é enviado pela Internet.** O editor funciona inteiramente sem ligação, mesmo em modo de avião. Antes de escrever, só lê o número da sua última versão, para se atualizar se for preciso.

**Índice**

1. [Em resumo](#em-resumo)
2. [Instalar o editor](#instalar-o-editor)
3. [Primeiros passos](#primeiros-passos)
4. [Modo TEST](#modo-test)
5. [Modo EDIT](#modo-edit)
6. [Anúncios](#anúncios)
7. [O modo tátil e a barra superior](#o-modo-tátil-e-a-barra-superior)
8. [Os rádios com seletor de 6 posições](#os-rádios-com-seletor-de-6-posições)
9. [Verificar](#verificar)
10. [O projeto](#o-projeto)
11. [O menu Projeto](#o-menu-projeto)
12. [Guardar ou exportar](#guardar-ou-exportar)
13. [O modelo EdgeTX](#o-modelo-edgetx)
14. [Ligar um comando a uma necessidade](#ligar-um-comando-a-uma-necessidade)
15. [Ligar os botões aos canais](#ligar-os-botões-aos-canais)
16. [A verificação no chão](#a-verificação-no-chão)
17. [Ler um modelo EdgeTX inteiro](#ler-um-modelo-edgetx-inteiro)
18. [Perfis prontos](#perfis-prontos)
19. [Históricos](#históricos)
20. [O registo](#o-registo)
21. [Sair](#sair)
22. [Definições da ferramenta](#definições-da-ferramenta)
23. [Atalhos de teclado](#atalhos-de-teclado)
24. [Atualizar, desinstalar](#atualizar-desinstalar)
25. [Perguntas frequentes](#perguntas-frequentes)
26. [Comunicar um problema](#comunicar-um-problema)
27. [Histórico das versões](#histórico-das-versões)

## Em resumo

| | |
| --- | --- |
| 👀 **Vê-se o resultado** | A pré-visualização copia o ecrã do rádio píxel a píxel, com os mesmos tipos de letra e a mesma disposição. |
| 🎮 **Experimenta-se antes de voar** | Em modo TEST, os botões, as páginas, o menu Footer, o bloqueio e o modo tátil reagem como no rádio, com os anúncios de voz. |
| ✅ **Guarda-se sem erros** | O ficheiro é verificado exatamente como no rádio, com as mesmas mensagens. O modelo EdgeTX também é verificado. |
| 💾 **Tudo anda junto** | O editor trabalha num projeto, uma cópia dos ficheiros do rádio: o EdgeTX Switcher, a sua configuração, o modelo EdgeTX, as definições do rádio e os ficheiros usados são lidos, guardados e copiados em conjunto, nunca a meias. |
| 🧩 **A instalação é feita por si** | Botões SW1 a SW6, interruptores lógicos, funções especiais, ecrã dos botões e barra superior são definidos pelo editor, sem tocar no que definiu à mão. |
| 🔌 **Um comando, uma necessidade** | Liga um interruptor a «Arm», «Modo de voo» ou «Flaps» com um cabo; o editor escreve os interruptores lógicos e os canais. |
| 🔗 **Os botões ligam-se aos canais** | O editor diz o que cada botão envia, escreve as misturas por si e dá os intervalos a introduzir no controlador de voo. |
| 🛬 **Verifica-se no chão com uma folha** | Tudo o que o modelo faz, linha a linha, com os valores esperados e casas para assinalar. |
| 🕒 **Não se perde nada** | Cada abertura e cada gravação guarda uma versão datada; um registo guarda todas as mensagens. |
| 📝 **O ficheiro continua seu** | Só mudam as linhas alteradas; os seus comentários são mantidos. |

O editor é opcional: o ficheiro de definições continua a ser texto simples, que qualquer editor de texto pode alterar. Tudo funciona localmente, no seu dispositivo.

## Instalar o editor

> 🔒 **Os seus ficheiros e definições nunca saem do seu dispositivo. Nada é enviado pela Internet.**
> O editor instala-se uma vez e depois funciona sem ligação, mesmo em modo de avião.

Quando o navegador o propõe, a página inicial mostra também o botão **Instalar a aplicação**.

Há duas formas de o instalar, à sua escolha:

| | |
| --- | --- |
| 🌐 **Pela página do editor** (o mais simples) | Um endereço de Internet é usado **uma só vez**, para obter o editor, como uma transferência. Depois abre-se pelo ícone, sem Internet. Os seus ficheiros nunca passam pela Internet. |
| 📦 **Pelo ficheiro zip** (100% sem ligação) | Para nunca usar um endereço de Internet: transfere `EdgeTX-Switcher-Config-App.zip` uma vez, e tudo o resto acontece no seu computador. |

**Endereço do editor:** [https://edgetx-switcher.github.io/](https://edgetx-switcher.github.io/)  
**Experimentar já, sem instalar nada:** [https://edgetx-switcher.github.io/#demo](https://edgetx-switcher.github.io/#demo) abre o exemplo em TEST.  
Totalmente sem ligação: `EdgeTX-Switcher-Config-App.zip` na [página de transferências](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest).

**Que dispositivo tem?** Siga a parte respetiva, logo abaixo.

| Dispositivo | Parte a seguir |
| --- | --- |
| 🤖 Telemóvel ou tablet **Android** | «Telemóvel ou tablet Android» |
| 📱 **iPhone** ou **iPad** | «iPhone ou iPad» |
| 🪟 Computador **Windows**, 🍎 **Mac** ou 🐧 **Linux** | «Computador: pela página do editor» ou «Computador: 100% sem ligação» |

Navegador recomendado: **Google Chrome** ou **Microsoft Edge**. São os únicos que escrevem diretamente no cartão SD do rádio. Os outros também funcionam, mas não dão acesso às pastas (ver [Sem acesso às pastas](#sem-acesso-às-pastas)).

Os nomes dos menus podem variar ligeiramente com a versão do navegador.

> ⚠️ **Abriu a página a partir do Facebook, do Messenger ou de outra aplicação?** Daí não é possível instalar o editor. Toque em **⋮** e depois em **Abrir num navegador externo**, ou copie o endereço para o Chrome (Safari no iPhone).

### Telemóvel ou tablet Android

1. Abra o **Chrome** e escreva o endereço do editor.
   ➜ Aparece o editor.
2. Toque no menu **⋮** (três pontos, em cima à direita).
3. Toque em **Install app** (ou **Add to Home screen**) e depois em **Install**.
   ➜ O ícone **Switcher Config** aparece no ecrã principal.

![Instalar o editor no Android](../EN/img/install_android.jpg)

É tudo. A partir de agora, abra o editor tocando no ícone: abre em ecrã inteiro e funciona sem Internet.

No telemóvel, as cópias de segurança completas e as fichas vão para a pasta **Transferências**.

**Sem endereço de Internet:** copie `index.html` para o telemóvel, por exemplo para Downloads, e abra-o com o Chrome a partir do gestor de ficheiros.

**Mais espaço para o ecrã do rádio:**
- o botão **⛶ Full screen**, na barra superior, esconde a barra de endereços do navegador e a barra do telemóvel; o mesmo botão (ou o gesto Voltar) sai desse modo;
- os separadores **Global · Footer · Estado** só aparecem com a página mesmo no topo: desaparecem assim que desce alguns píxeis e voltam quando sobe até ao topo; a barra superior fica sempre visível;
- a barra só mantém os botões de ação, que partilham a largura, mesmo com texto grande: o modelo, a sua pasta e o seu estado (guardado ou não) estão numa linha logo abaixo da barra, e a língua, a documentação, o registo e as definições da ferramenta estão atrás da roda dentada ⚙️; um ponto laranja em **Guardar · Exportar** indica alterações não guardadas;
- as ajudas longas são resumidas em poucas palavras seguidas de um **?**: toque nele para ler a ajuda completa.

**Acesso ao projeto no Android.** O Chrome no Android volta a pedir o acesso à pasta do projeto a cada abertura do editor: é uma regra de segurança do navegador, que o editor não pode retirar. Por isso, na página inicial, um toque em **Retomar** autoriza a pasta e reabre o seu trabalho: o modelo, a sua imagem de fundo e as alterações ainda não guardadas.

Um dedo sobre as teclas SW1 a SW6 faz deslizar a página, como em qualquer outro sítio. Um toque longo numa tecla continua a copiá-la.

![O editor num telemóvel](../EN/img/editor_phone.jpg)

### iPhone ou iPad

1. Abra o **Safari** e escreva o endereço do editor.
   ➜ Aparece o editor.
2. Toque no botão **Share** (um quadrado com uma seta para cima).
3. Toque em **Add to Home Screen** e depois em **Adicionar**.
   ➜ O ícone **Switcher Config** aparece no ecrã principal.

![Instalar o editor no iPhone ou iPad](../EN/img/install_iphone.jpg)

É tudo. A partir de agora, abra o editor tocando no ícone.

No iPhone e no iPad, o navegador não dá acesso às pastas: o editor mantém os seus projetos dentro da aplicação. Para escrever um projeto no rádio, faça uma **Cópia de segurança completa (.tar.gz)** e copie o seu conteúdo para o cartão SD com um computador (ver [Sem acesso às pastas](#sem-acesso-às-pastas)).

No iPhone e no iPad só funciona a página do editor: estes dispositivos não abrem o editor a partir de um ficheiro. Isto ainda não foi experimentado num iPhone ou iPad real; se algo não funcionar, comunique-o.

### Computador: pela página do editor

1. Abra o **Chrome** ou o **Edge** e escreva o endereço do editor.
   ➜ Aparece o editor.
2. Clique em **Instalar a aplicação**, no topo do editor, ou no pequeno ícone de instalação à direita da barra de endereços.
3. Confirme com **Install**.
   ➜ O editor abre na sua própria janela, e o ícone aparece no menu Iniciar, na Dock ou no ambiente de trabalho.

![Instalar o editor num computador](../EN/img/install_desktop.jpg)

É tudo. A partir de agora, abra o editor pelo ícone, com ou sem Internet. Ele lembra-se das suas definições, da pasta do cartão SD e dos seus destinos.

Num Mac, o Safari também o pode instalar (menu **Ficheiro** > **Add to Dock**), mas só o Chrome e o Edge escrevem diretamente no cartão SD.

### Computador: 100% sem ligação

1. **Extraia** `EdgeTX-Switcher-Config-App.zip`:
   - **Windows**: clique com o botão direito no ficheiro zip > **Extract All…** e abra a nova pasta;
   - **Mac**: clique duas vezes no ficheiro zip: aparece uma pasta ao lado.
2. **Inicie o editor:**
   - **Windows**: clique duas vezes em **Start EdgeTX Switcher Config (Windows).bat**.
     Se o Windows mostrar «Windows protected your PC» (O Windows protegeu o seu PC), clique em **More info** e depois em **Run anyway**. Esta mensagem aparece porque o ficheiro é gratuito e não está assinado por uma empresa; apenas inicia o editor neste computador.
   - **Mac**: clique com o botão direito em **Start EdgeTX Switcher Config (Mac).command** e depois em **Abrir** (só da primeira vez). Se o Mac continuar a recusar, abra **System Settings** > **Privacy & Security** e clique em **Open Anyway**. É preciso o Python 3: se faltar, a janela diz-o; use então a página do editor.
   - **Linux**: execute `start-linux.sh` (é preciso o Python 3).
   ➜ Abre-se uma pequena janela preta: deixe-a aberta. O editor abre então no Chrome ou no Edge.
3. Clique em **Instalar a aplicação**, no topo do editor, e depois em **Install**.
   ➜ O editor abre na sua própria janela, e o ícone aparece no menu Iniciar, na Dock ou no ambiente de trabalho.

![O aviso do Windows no primeiro arranque](../EN/img/install_smartscreen.jpg)

É tudo. A partir de agora, abra o editor pelo ícone: já não precisa da janela preta. O pequeno servidor do lançador só é acessível a partir deste computador.

### Verificar que nada passa pela Internet

Depois de instalar, desligue o Wi-Fi (ou ative o modo de avião) e abra o editor pelo ícone: funciona normalmente. O editor não usa nenhum serviço em linha: sem estatísticas, sem publicidade, sem conta. A única coisa que lê na Internet é o número da sua última versão, antes de cada escrita, para se manter atualizado. O site que aloja a página do editor só vê que a página foi aberta, como qualquer página; nunca vê os seus ficheiros. A página Anúncios transfere também o seu motor de voz, uma só vez e a seu pedido; os seus anúncios não são enviados.

### Sem instalar nada

Num computador, um clique duplo em `index.html` abre o editor no navegador. É prático para experimentar. Nesse caso, o navegador volta a pedir o acesso à pasta do projeto a cada abertura.

### Se a instalação não funcionar

- **Não vejo «Instalar a aplicação».** Use o Chrome ou o Edge (Safari no iPhone e iPad). No Android, veja no menu **⋮**. O editor pode já estar instalado: procure o ícone.
- **O ficheiro .bat diz para extrair o zip.** O zip não foi extraído: clique com o botão direito no ficheiro zip > **Extract All…** e inicie o ficheiro .bat a partir da nova pasta.
- **Fechei a janela preta.** A aplicação instalada funciona sem ela. Antes de instalar, basta voltar a iniciar o lançador.
- **O lançador diz que a porta já está ocupada.** Outro programa usa a porta 8765. Feche-o e volte a iniciar o lançador.

## Primeiros passos

**Um projeto é uma cópia de trabalho dos ficheiros do seu rádio, guardada no seu dispositivo.** Reúne três coisas que andam sempre juntas: a estrutura do cartão SD, o modelo EdgeTX e a configuração EdgeTX Switcher. Trabalha no projeto e depois escreve-o no rádio. O editor nunca trabalha diretamente no rádio.

Da primeira vez, toque em **Novo projeto**:

| Passo | |
| --- | --- |
| **1. Estrutura de partida** | O rádio ligado por USB, uma pasta do dispositivo (a estrutura do Companion, uma cópia do cartão SD) ou uma cópia de segurança completa. O editor verifica que se trata mesmo da estrutura de um rádio. Nada é alterado nela. |
| **2. Modelo e configuração** | O modelo EdgeTX: é proposto o escolhido no rádio; **Novo modelo…** cria um. A sua configuração: mantenha a da estrutura, ou substitua-a por um perfil (quad, tinywhoop, avião, planador, helicóptero, carro…) ou por definições vazias. |
| **3. Pasta do projeto** | Uma pasta vazia deste dispositivo: pode criar uma na janela que se abre. Uma pasta que já tem ficheiros, ou a raiz de um disco ou de um cartão, é recusada. |

Os passos fazem-se um após o outro; **Alterar** volta a um passo já feito. **Criar o projeto** copia depois os ficheiros, relê-os e compara-os. Os registos, as capturas de ecrã, os firmwares e as vozes das outras línguas ficam de fora.

Já tem a estrutura de um rádio numa pasta deste dispositivo, por exemplo a do Companion? **Abrir um projeto** abre-a tal como está.

![O ecrã inicial do editor](../EN/img/editor_home.jpg)

![Novo projeto](../EN/img/editor_steps.jpg)

**Das vezes seguintes.** Um grande botão **Retomar** mostra o modelo e a data: reabre tudo, incluindo as alterações ainda não guardadas. Por baixo, **Pasta do projeto** mostra onde está o projeto, e **Mudar** abre outro.

**O caminho da pasta.** Um navegador só dá ao editor o nome de uma pasta, nunca o seu caminho. Num computador, toque no lápis ao lado da pasta e cole uma vez o seu caminho completo: o editor verifica que leva a essa pasta, guarda-o neste dispositivo e mostra-o em todo o lado. Um símbolo distingue a raiz de um cartão ou de um disco de uma simples pasta.

![Retomar](../EN/img/editor_resume.jpg)

**Em que está a trabalhar.** O modelo, o projeto e a menção «guardado» ou «não guardado» estão sempre à vista, na página Botões e na página Modelo: ao lado do nome na barra superior, ou numa linha logo abaixo num telemóvel e numa janela estreita. Toque nessa linha para abrir o menu **Projeto**.

Mais tarde, tudo está nos dois menus da barra superior, **Projeto** e **Guardar · Exportar**, os mesmos na página Botões e na página Modelo. Uma cópia de segurança completa largada na página torna-se o ponto de partida de um novo projeto; um ficheiro sozinho não é aberto, porque anda com o seu modelo e a sua estrutura. No primeiro arranque, uma breve visita guiada apresenta o ecrã; pode ser revista nas definições da ferramenta.

Para chegar ao cartão SD, ligue o rádio por USB e escolha no rádio o modo **USB Storage**: o cartão aparece como uma pen USB.

**Um projeto nunca está na raiz de um cartão ou de um disco.** É uma pasta do seu dispositivo. Se escolher o próprio rádio, o editor propõe fazer dele um novo projeto. Verifica também que a pasta escolhida é mesmo a estrutura de um rádio (ficheiro `edgetx.sdcard.version`, pastas `MODELS`, `SCRIPTS`…); se não for, recusa-a e di-lo. Ver [O projeto](#o-projeto).

**O ecrã de trabalho** lê-se da esquerda para a direita:

- à esquerda, as **páginas** em miniatura;
- ao centro, as **teclas** do rádio e o **ecrã** do rádio;
- à direita, os separadores **Global**, **Footer**, **Estado** (e **Barra** em modo tátil), depois as **definições** do elemento escolhido.

Num telemóvel ou numa janela estreita, estes separadores (**Global**, **Footer**, **Estado**, **Barra**) ficam por cima das páginas.

O **rádio** é reconhecido sozinho quando abre um projeto. Para escolher outro, clique no seu nome, por baixo do nome do ficheiro (ou ⚙️ > 🔧 > **Rádio e tamanhos de ecrã**): cada rádio tem a sua linha, mesmo quando dois rádios têm o mesmo ecrã. A pré-visualização toma o tamanho do seu ecrã, e as teclas tomam a forma dos seus botões quando é conhecida ([pormenores](#definições-da-ferramenta)).

Cada definição tem uma ajuda de uma frase atrás de um pequeno **?**, com uma ligação à parte do manual. **Texto grande** (texto grande) e a ajuda sempre visível ativam-se nas definições da ferramenta.

## Modo TEST

O ficheiro abre em modo **TEST** (a verde). Na pré-visualização, um emblema verde **T** no canto superior esquerdo da barra superior, no lugar do logótipo EdgeTX do rádio, lembra o modo; em EDIT, pisca um **E** vermelho. O resto da barra continua visível. O ecrã reage como o do rádio: experimente as suas definições antes de as copiar.

![Modo TEST](../EN/img/editor_simulation.jpg)

| Para… | Faça… |
| --- | --- |
| Premir um botão | Clique na sua tecla ou na sua casa, ou prima 1 a 6 no teclado. |
| Mudar de página | Clique nas setas por baixo do ecrã, ou use ← e → no teclado. |
| Mostrar o menu Footer | Ligue o interruptor **Footer** (o nome de cada interruptor está escrito mesmo por cima). |
| Ouvir os anúncios | Ligue o interruptor **Audio**. Os anúncios são os dos botões e das páginas; os nomes da tabela de estado são textos, tanto no rádio como aqui, e não são ditos. Os das funções Play track e dos [scripts Lua do modelo](#os-scripts-lua-do-modelo) ouvem-se sempre: no rádio também, o interruptor `MUTE` não os corta. |
| Ouvir e ver os bipes | Olhe para o altifalante **Bipes**, à direita de **Armado**: acende a cada bipe do rádio (ver [abaixo](#os-bipes)). |
| Conduzir o teste com o rádio real | Ligue-o por USB, em modo Joystick (ver [abaixo](#o-rádio-real)). |
| Experimentar o bloqueio em voo | Ligue o interruptor **Armado**. Se o cadeado estiver fechado, aparece LOCKED e os botões ficam bloqueados; se só os trims mudarem de página, as setas deixam de o fazer. |
| Alterar a tabela de estado | Arraste os intervalos dos canais por baixo do ecrã (ou ← e → quando um intervalo está selecionado). |
| Mover um stick | Arraste o seu desenho por baixo do ecrã, quando o rádio tem LED à volta dos sticks (ver [abaixo](#os-sticks-e-os-seus-led)), ou use a parte **TEST** da página **Modelo**. |
| Simular a resposta do drone | Em **Telemetria simulada** (com a [confirmação por telemetria](#confirmação-por-telemetria) ativada), toque num canal para que o drone deixe de o confirmar. |
| Voltar ao estado inicial | Clique em **Repor**. |

Por baixo de cada tecla é mostrado o texto da sua casa, como no rádio.

**Testa-se um só rádio.** Quando o conjunto tem um modelo EdgeTX, este modo e a parte **TEST** da página **Modelo** mostram o mesmo rádio: armamento, canais, menu Footer, som, página atual, botões premidos e trims são iguais dos dois lados. Os canais são calculados a partir do modelo tal como ficará depois de guardado.

- **Armado** e os intervalos dos canais movem os comandos do modelo: para armar um modelo cujo armamento pede SE em baixo, SF premido e o acelerador a zero, o editor faz esses movimentos, e a página Modelo mostra SE em baixo.
- Quando um canal é comandado por um botão do EdgeTX Switcher, o seu intervalo prime esse botão.
- Quando nenhum comando pode dar o valor pedido, o canal é **forçado**: isso fica escrito por baixo do intervalo e na página Modelo, até que o modelo o altere ou até **Repor**.

Sem modelo EdgeTX, o interruptor **Armado** e os intervalos só agem sobre o ecrã.

Clique em **EDIT** para alterar as definições.

### Os sticks e os seus LED

Alguns rádios têm um anel de LED à volta de cada stick. O EdgeTX acende-os com scripts Lua guardados em `/SCRIPTS/RGBLED/`, iniciados pelas funções especiais **RGB leds** do modelo ou do rádio: cor fixa, arco-íris, ponto em movimento, luz que segue o stick…

![TEST: os sticks e os seus LED, de cada lado de Reset](../EN/img/editor_leds.jpg)

- **Página Botões**: quando o rádio tem estes LED e o modelo os usa, um stick é desenhado de cada lado de **Repor**.
- **Página Modelo**, parte **TEST**: os dois sticks são sempre desenhados, com os seus trims; o anel acende se o rádio tiver um.
- **São executados os scripts reais**, os do projeto, 20 vezes por segundo como no rádio. Quando um botão aciona outra função especial, a luz muda de imediato. Se o projeto não tiver essa pasta, o editor usa os scripts fornecidos com o EdgeTX.
- **Mover um stick**: arraste o seu desenho; na borda do anel, está no fim do curso. Clique duplo ou toque duplo: volta ao centro. Os cursores da página Modelo e os canais acompanham.
- Um script que não está no cartão SD, ou que para com um erro, é indicado por baixo dos sticks.

Rádios para os quais o EdgeTX dá a posição dos LED: RadioMaster TX15, TX15 MAX, GX15, GX10, TX16S MK3, FlySky ST16. Nos Jumper T15 Pro, T18-H7 e T22, o EdgeTX comanda uma só cor para o todo: o anel é uniforme. Os anéis são por vezes opcionais: o editor mostra o que o modelo pede, não o que está montado no seu rádio. As cores foram comparadas com as do firmware EdgeTX 2.12.5 compilado a partir das suas fontes, em mais de 6000 ciclos, com os 21 scripts do EdgeTX.

### Os bipes

O altifalante **Bipes**, à direita do interruptor **Armado** nas páginas Botões e Modelo, está cinzento em repouso. Acende uma vez por bipe: dois clarões rápidos para um bipe duplo, três para um triplo. O bipe ouve-se ao mesmo tempo, com o tom e a duração do rádio.

| O que dá bipes | Pormenores |
| --- | --- |
| **Mix warning** (Warning 1, 2 ou 3 de uma linha de mistura) | 1, 2 ou 3 bipes a cada 4 segundos enquanto a linha age |
| Funções **Play sound** | Os 16 sons do EdgeTX, com a sua repetição |
| **Trims** | A cada passo, no centro e no fim; um trim desativado não dá bipes |
| **Sticks e potenciómetros no centro** | Se estiverem escolhidos em **Center beep**, nas definições do modelo no rádio |
| **Temporizadores** | Contagem decrescente e fim; os temporizadores correm em TEST, e uma zona **Temporizador** da barra superior mostra o seu valor |

- **Porquê este bipe?** Passe o rato sobre o altifalante ou toque-lhe: o último bipe é explicado, por exemplo «mix warning, CH8 BUZZER (1 beep)».
- Quando o projeto tem um ficheiro de voz para um evento (`SYSTEM/midtrim.wav`, `mixwarn1.wav`, `timovr1.wav`…), o rádio toca-o em vez do bipe: o editor também.
- **Altifalante riscado**: a definição **Bipes** do rádio está em «nenhum» ou em «só alertas» (parte **Definições do rádio**).
- O som desliga-se nas definições da ferramenta; o altifalante continua a acender.
- Não são simulados: os alertas do rádio (bateria, perda de telemetria, verificações ao ligar), o bipe das teclas e do ecrã, nem as vibrações.

Os bipes e os temporizadores foram comparados com o firmware EdgeTX 2.12.5 compilado a partir das suas fontes: mais de 340 000 bipes idênticos, no mesmo instante.

### O rádio real

> ⚠️ **Experimental**: este modo é recente. Foi experimentado com um RadioMaster TX15 MAX.

Ligado por USB, o seu rádio pode conduzir o teste: move os seus sticks e interruptores, e as páginas Botões e Modelo acompanham. Não há nada a instalar.

1. Abra o seu modelo no editor e escolha **TEST**.
2. Ligue o rádio, aceso, por USB. No rádio, escolha **USB Joystick (HID)**. Um rádio só tem um modo por ligação: depois do modo Storage, desligue o cabo e volte a ligá-lo.
3. No rádio, escolha o mesmo modelo e mova um stick. O interruptor **Radio**, à direita de **Bipes**, liga-se sozinho e uma linha verde indica o rádio.

> ⚠️ **O rádio continua a emitir.** Deixe o drone ou o avião desligado, ou retire as hélices.

![TEST: conduz o rádio real; um botão que o rádio não comunica tem o número pontilhado](../EN/img/editor_usb.jpg)

Neste modo, um rádio EdgeTX só envia os seus canais. A partir do modelo, o editor encontra os comandos que os produzem:

| O rádio envia | O editor encontra |
| --- | --- |
| **CH1 a CH8**: o seu valor, de −100 a +100 % | A posição dos sticks e potenciómetros, os interruptores e os botões que dão esse valor |
| **CH9 a CH32**: só «acima de zero» ou não | O interruptor ou o botão que passa o canal de um lado para o outro |
| Mais nada: nem a página mostrada, nem o toque em SW1 a SW6, nem os trims | Um botão ou um interruptor é encontrado pelo canal que altera; quando não altera nenhum, clica-se nele no editor |

- **Número pontilhado** por baixo de uma tecla: o rádio não comunica este botão, porque nenhum valor recebido muda quando é premido. Clique nele no editor.
- **O que o rádio diz de cada comando**: está escrito por baixo dos potenciómetros e interruptores da página **Modelo**, e resumido atrás de **Detalhes**. Exemplos: «reported only when it passes −90 % (CH12)» para um potenciómetro usado só como limiar, cuja posição o rádio não envia; «reported only with SF» para uma combinação; «não comunicado pelo rádio» para um comando de que nenhum canal depende.
- **Menu Footer**: também se abre no editor se o seu interruptor alterar um canal sozinho. Caso contrário, use o interruptor **Footer** do editor. Os seus botões ◀ ▶ não alteram nenhum canal: o rádio não os comunica.
- **Último gesto recebido**: a linha verde diz o que o editor acabou de encontrar, por exemplo «SE↓ + SF (CH5)». Quando vários comandos dão o mesmo valor, escolhe o gesto mais simples.
- **Ainda não recebido**: em alguns dispositivos, um canal só chega depois de se ter movido. Mova uma vez cada stick e cada interruptor.
- **Valor forçado**: nenhum comando do modelo dá o valor recebido. Verifique se o rádio está no mesmo modelo, com as mesmas definições.
- **Sons**: o rádio toca os seus anúncios e bipes, e o editor os seus. Com o rádio ligado, nada é tocado para os comandos já movidos nele. Para silenciar o editor, desative **Reproduzir também os anúncios e os bipes no editor** em **Detalhes**; o altifalante **Bipes** continua a acender.
- **Páginas**: um trim ou uma tecla que muda de página no rádio não muda as do editor, porque o rádio não o envia. Mude-as no editor, com as setas ou os trims da página Modelo. Quando o editor reconhece um botão premido no rádio, mostra a página desse botão.
- **Retomar o comando**: desligue o interruptor **Radio**. Enquanto está ligado, um comando que o rádio segura não pode ser movido no editor.

É preciso o Chrome ou o Edge num computador, ou o Chrome 156 (ou mais recente) no Android. No iPhone e no iPad, um navegador não recebe o rádio. O joystick USB do modelo tem de estar em modo **Classic**, a definição inicial do EdgeTX.

Verificado com os relatórios USB calculados pelo firmware EdgeTX 2.12.5 compilado a partir das suas fontes, lidos como o fazem o Chrome no Windows e o Chrome no Android: 216 gestos num quad, num tiny whoop, numa asa voadora, num planador e num helicóptero, todos encontrados.

## Modo EDIT

Em modo **EDIT** (a vermelho), clique no que quer alterar: as suas definições abrem-se à direita. A pré-visualização acompanha cada alteração. Sobre o ecrã e as teclas, o ponteiro do rato é um lápis em EDIT e uma mão em TEST. Este botão está na barra superior, no mesmo lugar que Escrita / Leitura na página Modelo; num telemóvel é **E** / **T**.

![Modo EDIT: definições do botão SW2](../EN/img/editor_edit.jpg)

### Páginas

Clique numa página na coluna da esquerda. À direita definem-se o nome, o título, o número de botões por fila, os indicadores de grupo e o som. Os botões **Antes**, **Depois**, **Duplicar** e **Eliminar** movem, copiam ou eliminam a página.

Quando acrescenta uma segunda página e ainda nada muda de página, o editor acrescenta as duas setas ao menu Footer (segurar SF e depois SW1 ou SW6) e di-lo. Nenhum trim é usado sem que o escolha.

**Com o rato ou um dedo**, arraste uma miniatura (com o dedo: toque longo e depois arrastar):

- para outra página: as duas páginas ficam com moldura vermelha, unidas por uma seta ⇄; ao soltar, o editor propõe **trocá-las**, **só mover** a página ou **duplicá-la** a seguir à página de destino;
- para **Adicionar uma página**: aparece um **+** com «Duplicar no fim»; ao soltar, a página é copiada para o fim, sem perguntas;
- com **Ctrl** (Option num Mac), aparece um **+**: ao soltar, o editor propõe logo **duplicar** a página a seguir à página de destino.

Quando o dedo ou o rato se aproxima de uma ponta da lista de páginas, a lista desliza sozinha, mais depressa perto da borda; para assim que se afasta. A lista fica onde está quando altera algo ou outra página se abre.

Uma cópia de página não leva as saídas dos botões (interruptores lógicos, variáveis globais), que agiriam duas vezes: defina-as na cópia.

**Usar páginas de…**, por baixo da lista, copia páginas de outra configuração (um ficheiro do projeto ou outro ficheiro). Assinale as páginas: ficam a seguir às suas. Uma opção leva também as definições gerais, o menu Footer e a tabela de estado. As saídas tomam números livres aqui e no modelo EdgeTX; os números alterados são mostrados.

### Botões

Clique numa tecla ou numa casa do ecrã. Definem-se:

- o **texto mostrado** ou um **pictograma**;
- o **anúncio**, a ouvir com ▶ (ver [Anúncios](#anúncios));
- **o que o botão comanda**: um interruptor lógico ou uma variável global. O número proposto está livre nas definições e no modelo EdgeTX. Mesmo por baixo, a linha **Canal** diz que canal do modelo comanda e o valor enviado, com um botão para o escolher ou alterar (ver [Ligar os botões aos canais](#ligar-os-botões-aos-canais));
- as **cores** quando está aceso e quando está apagado;
- a **intermitência**, o texto quando está apagado e o estado ao ligar;
- uma **janela de informação**: um texto mostrado por cima de tudo a cada toque, enquanto o botão age, com o número da versão do EdgeTX Switcher em pequeno. A sua duração está nas definições gerais (3 s por predefinição). Em TEST aparece como no rádio. No ficheiro fornecido, a roda dentada do menu Footer tem uma: é a forma simples de ver no rádio a versão instalada.

Para comandar a mesma função a partir de dois sítios (duas páginas, ou uma página e o menu Footer), dê a dois botões fora de qualquer grupo exatamente as mesmas saídas: tornam-se **botões ligados** e partilham um único estado, em TEST como no rádio.

### Grupos

Por cima do ecrã, as teclas de um mesmo grupo estão reunidas numa **bolha**. Há duas formas de fazer um grupo:

- **as pegas**: quando o ponteiro está sobre a fila, ou quando a bolha está escolhida (toque numa das suas teclas), aparece uma pega fina em cada ponta, incluindo a borda da fila. Estique-a para fora para acrescentar um botão vizinho, para dentro para retirar um (por exemplo, a pega direita de um grupo SW4–SW6 levada até SW5 deixa SW6 sozinho). Num telemóvel, as pegas ficam por baixo da fila, unidas à borda da bolha por uma fina linha pontilhada;
- **um toque longo** numa tecla: um anel enche-se à sua volta. Uma vez fechado, toque nas teclas vizinhas para as acrescentar ao grupo ou retirar. Um **visto verde** marca a tecla de partida: toque-lhe, ou prima Enter, para confirmar. Esc cancela todo o agrupamento em curso.

O tipo do grupo, RADIO ou EXCLUSIVE, escolhe-se nas suas definições.

**A definição pertence ao grupo, o valor ao botão.** Com o modelo aberto, o que o grupo comanda está escrito na sua bolha, e o valor de cada botão por baixo dele (60 %, 80 %, PIDMIN…). Toque num valor para o alterar com um cursor; o mesmo cursor está na parte das ligações do modelo. Quando o grupo é uma escolha (um perfil de afinação, por exemplo), não há cursor: a janela propõe os nomes, e o botão que tinha o nome escolhido recebe o outro; o nome altera-se no mesmo sítio e o valor exato está nas definições avançadas. Bastam os gestos na bolha:

- um botão **acrescentado** a um grupo toma a sua definição, com um valor proposto entre os que já existem;
- um botão **retirado** de um grupo já não comanda nada: a sua bolha fica pontilhada, pronto a ser ligado. De volta ao grupo recupera o seu valor, mesmo depois de fechar o editor: fica guardado neste dispositivo, não no ficheiro;
- um botão **passado** de um grupo para outro deixa a definição antiga e toma a nova;
- botões isolados **reunidos** guardam o que comandavam; só um está ativo de cada vez.

Uma mensagem diz o que mudou; **Anular** desfaz o gesto de uma só vez, botões e modelo juntos. Uma definição feita à mão de forma demasiado particular não é alterada: o botão acrescentado fica livre, e isso é indicado.

### Menu Footer, tabela de estado e definições gerais

Os separadores no topo da coluna da direita abrem:

- **Footer** (menu Footer): os seus botões, os comandos que o mostram e a duração dos impulsos;
- **Estado** (tabela de estado): as suas casas, os canais vigiados, o texto de cada valor e a confirmação por telemetria;
- **Global** (definições gerais): a língua, os comandos que mudam de página, os anúncios, as cores, o bloqueio em voo, o modo tátil e o seletor de 6 posições.

Nas definições gerais e na tabela de estado, as teclas da página atual continuam visíveis com as suas bolhas, como no menu Footer. Toque numa para a editar: abre-se a sua página, com essa tecla escolhida. Só o interruptor **Footer**, por cima das teclas (ou o comando que o mostra), mostra ou oculta este menu na pré-visualização: mudar de separador ou de página não o altera.

Uma ligação **Valor predefinido** repõe uma definição no seu valor original.

### Confirmação por telemetria

O drone pode confirmar que o estado pedido é mesmo o seu: aparece um pequeno visto verde na casa da tabela de estado, ou uma pequena cruz vermelha com um anúncio se não o confirmar. O princípio, o que o drone pode confirmar e o que é preciso do lado do drone e do ELRS estão descritos no manual do script, parte [Confirmação por telemetria](MANUAL.md#confirmação-por-telemetria).

![Separador Status: confirmação por telemetria](../EN/img/editor_telemetry.jpg)

No separador **Estado**, ative **Verificar o estado real do drone**. O editor reconhece o armamento e o modo de voo pelas suas casas e pelo bloqueio, e prepara a sua verificação. Depois define, se for preciso:

- o **anúncio de falha comum**: «Telemetry failure» em inglês, fornecido, ou um seu;
- o **prazo comum**: o tempo dado ao drone para responder, de 0.5 a 20 segundos (5 segundos no início);
- para **cada canal verificado**: a resposta esperada para cada valor (Armed, Disarmed, modo Angle…), um anúncio e um prazo próprios, e o sensor a ler. `FM` dá o modo de voo; outro sensor do drone dá um número. Os sensores da **ligação de rádio** (`RQly`, `TPWR`, `1RSS`…) estão à parte na lista: nada dizem do drone;
- **Adicionar um canal…**: também se pode verificar um canal sem casa; o anúncio é então o único sinal.

As mesmas definições estão também em cada casa, por baixo dos seus valores. Quando muda um valor ou o canal da casa, a verificação acompanha. Se nada puder ser verificado (modo tartaruga, buzzer, potência de vídeo ou modo PIT com Betaflight), o editor di-lo.

Para que o modo de voo chegue mais vezes com o Betaflight, desligue as medidas que não usa. Na sua CLI: `set telemetry_disabled_pitch = ON`, `set telemetry_disabled_roll = ON`, `set telemetry_disabled_heading = ON`, `set telemetry_disabled_altitude = ON` e depois `save`.

Quando falta o sensor `FM` no modelo EdgeTX, é acrescentado ao guardar, como as outras definições de que o EdgeTX Switcher precisa.

**Em TEST**, um drone é simulado por baixo do ecrã e na parte TEST da página Modelo: ligado ou desligado e, para cada canal verificado, confirma ou não confirma. O prazo, a cruz e o anúncio são os do rádio.

### Copiar um botão ou uma casa

Um botão pode ser copiado para outra tecla, na mesma página, noutra página ou no menu Footer. Uma casa da tabela de estado pode ser copiada para outra casa.

1. **Toque longo** na tecla, ou no botão ou na casa do ecrã: um anel vermelho enche-se.
2. **Arraste** sem levantar o dedo: a origem fica com moldura vermelha e uma seta vermelha segue o gesto. O destino fica com moldura de traços vermelhos, com o seu nome.
3. Para outra página, fique um momento sobre a sua miniatura: ela abre-se (perto de uma ponta, a lista de páginas desliza sozinha). Para o menu Footer, fique um momento sobre o seu botão no topo da coluna.
4. **Solte** sobre o destino: a cópia é mostrada com os seus valores (texto, anúncio, cores), que pode alterar. O destino pode estar vazio ou já preenchido: aplicam-se os novos valores.
5. **Enter** ou **Copiar** confirma; **Esc** ou **Cancelar** desiste.

Na janela de cópia, nada se escreve em código:
- **o texto** escreve-se, ou substitui-se por um pictograma com **Pictograma…**;
- **as cores** escolhem-se na paleta;
- **o que o botão comanda** começa vazio. Acrescente saídas com **+ Interruptor lógico** ou **+ Variável global** (é proposto um número livre), ou clique em **Usar as do botão copiado**. Sem saída, o botão não comanda nada.

A cópia mantém o tipo do botão copiado tanto quanto possível:
- no menu Footer, a tecla de destino **toma o tipo do botão copiado**: momentâneo (MOMENTARY) ou não;
- uma página não tem botões momentâneos: um botão momentâneo copiado para uma página passa aí a ser um botão normal;
- uma opção que aí não se possa aplicar é deixada de fora, e a janela di-lo (por exemplo TEXT_OFF numa tecla de um grupo);
- o **cadeado** (opção LOCK) passa para a tecla de destino quando ela o pode ter (botão isolado): é retirado do botão original, porque só há um cadeado. Caso contrário, fica no botão original.

**Copiar** só fica a cinzento para uma cópia que realmente não pode funcionar, por exemplo dois botões do mesmo grupo com as mesmas saídas. O problema é mostrado a vermelho.

Numa tecla de uma página, soltar sem arrastar depois do anel inicia o agrupamento (ver «Grupos»).

### Anular uma alteração

Os botões **Anular** e **Refazer**, no topo, recuam ou avançam, alteração a alteração. São os mesmos na página Botões e na página Modelo, pela ordem em que trabalhou: cada passo abre a página e a parte onde a alteração foi feita, e indica-a. Também funcionam depois de guardar: o conjunto fica então por guardar de novo. Abrir outro projeto ou outro modelo esvazia esta lista; as versões anteriores ficam em **Histórico**.

## Anúncios

Por baixo do campo **Anúncio** de um botão, o editor mostra o estado do ficheiro de som no projeto:

- ✓ e o seu formato, quando o rádio o lê;
- ⚠ quando falta no projeto;
- ⚠ quando o rádio não lê o seu formato, com uma ligação **Converter…**.

O rádio lê ficheiros WAV em mono, PCM 16 bits a 8, 16 ou 32 kHz, ou A-law ou µ-law a 8 kHz.

**Escolher um som…** abre um ficheiro do computador: WAV, MP3, M4A ou qualquer formato que o navegador saiba ler.

1. Se o rádio não ler este formato, o som é convertido para WAV mono 16 bits a 32 kHz. Ouça o resultado antes de o copiar.
2. O nome proposto é limpo: letras sem acentos, algarismos, `_` e `-`. O caminho completo tem no máximo 42 caracteres.
3. **Copiar para /SOUNDS/…** escreve o ficheiro na pasta de anúncios da estrutura e volta a lê-lo. Um ficheiro existente nunca é substituído sem o seu acordo.

Se o navegador não puder escrever no projeto, o som é transferido: copie-o você mesmo.

### Criar anúncios

A página **Anúncios** (página Modelo, grupo Definições) cria um anúncio a partir de um texto, com a voz de uma pasta de anúncios.

1. **Escolher a pasta…**: uma pasta do seu dispositivo com os anúncios de uma só voz, uma dezena se possível. Tem de estar fora do projeto e do rádio. Sem voz sua, use **A voz livre fornecida**.
2. **Analisar a voz**: na primeira vez, o motor de voz do idioma é transferido (86 a 200 MB) e fica no seu dispositivo. Carregue de novo quando o conteúdo da pasta mudar.
3. Escreva **Nome do anúncio** (8 caracteres no máximo) e, em **Pronuncia-se**, o que deve dizer. Carregue em **Criar 3 versões**. Ouça-as; **Criar 3 novas versões** dá outras. Ajuste, se necessário, as pausas, o tom, a velocidade e o volume.
4. **Guardar a versão** grava o ficheiro na pasta. As versões não guardadas não são escritas em lado nenhum.

- «/» ou uma vírgula marca uma pausa; uma palavra em MAIÚSCULAS é dita com insistência;
- o que escreve em **Pronuncia-se** é dito tal como está: escreva os números e as siglas como se ouvem. **Automático** propõe um texto a partir do nome;
- **Copiar parte de um anúncio** mantém uma parte de um anúncio existente, para que «OSD 2» e «OSD 3» comecem exatamente como «OSD 1». Escolha o anúncio na pasta: na primeira vez, o editor pergunta o que diz. Escreva todas as palavras que ouvir, é assim que corta no sítio certo. O texto aparece em **Pronuncia-se**, todo selecionado: reduza a seleção com as duas pegas e mude o resto. A parte selecionada é retomada tal como está. Se a junção se ouvir, ajuste **Início da parte mantida** e **Fim da parte mantida**, com o passo que preferir.

Para dar o anúncio a um botão: **Os meus anúncios…**. Só o anúncio escolhido é copiado para o projeto.

> ⚠️ Use apenas a sua voz, uma voz livre ou a de uma pessoa que deu o seu acordo, e não divulgue anúncios sem este direito.

Disponível em alemão, espanhol, francês, inglês, italiano e português. Requer a aplicação instalada ou a página oficial. No iPhone, no iPad e no Firefox, os anúncios ficam na aplicação: **Adicionar anúncios…** e **Exportar (zip)** substituem a pasta.

## O modo tátil e a barra superior

Em **Definições gerais > Modo tátil**, ative o toque nas casas (`TOUCH = ON`) e, se quiser, os trims desenhados pelo widget (`TRIMS = ON`). O modo tátil é proposto para os rádios com ecrã tátil.

O separador **Barra** (barra superior) está sempre presente. O seu interruptor **Modo tátil (TOUCH)**, no topo, liga ou desliga o modo tátil; com ele desligado, o separador explica que a barra virtual não é usada. Com o modo tátil ligado, permite definir:

- um indicador mostra o espaço usado na largura da barra;
- cada zona tem a sua largura (− e +), o seu lugar (← e →) e as suas definições;
- **Adicionar uma zona** coloca uma nova: página, hora, estado do rádio, valor, temporizador, texto, estado de um interruptor;
- **Importar do modelo (.yml)** retoma a barra superior real de um modelo EdgeTX (`.yml`). Os widgets que a barra não pode reproduzir passam a zonas de texto, assinaladas.

Em TEST, a pré-visualização mostra a vista do modo tátil; um clique numa zona «state of a switch» muda o seu estado, um clique na zona da página muda de página.

## Os rádios com seletor de 6 posições

> ⚠️ **Experimental**: este modo ainda não foi experimentado num rádio real.

Para os TX16S MK II e MK I, T16 e T18, escolha o seu rádio na lista. Em **Definições gerais > Seletor de 6 posições**, ative **As 6 posições são os botões**:

- a fonte do seletor é geralmente `6POS`;
- o interruptor «aplicar a posição» é opcional, por exemplo `SH_`;
- cada página tem um só grupo RADIO, sem menu Footer nem cadeado; o editor assinala qualquer diferença.

Em TEST, as teclas representam as seis posições. Escolher a posição que já está não faz nada, como no rádio. O LED da posição acende a branco, uma marca amarela mostra a posição quando não é o botão ativo, e o botão **Aplicar a posição** simula o interruptor `SIXPOS_APPLY`.

Os perfis têm em conta este seletor: um grupo de escolhas por página, nenhum botão isolado.

## Verificar

Em cima, o indicador ✅ confirma que o rádio vai aceitar o ficheiro. Caso contrário, mostra o número de erros: clique nele para os ver. As mensagens são as do rádio, no idioma do ficheiro. Os pontos «to check» não impedem guardar.

O número é o de todo o conjunto, o mesmo na página Botões e na página Modelo. O painel detalha a página mostrada; uma linha («Página Modelo: …» ou «Página Botões: …») leva aos pontos da outra.

Quando o conjunto tem um modelo EdgeTX, o painel mostra também o seu estado:

- pronto, ou o número de definições que serão completadas ao guardar;
- as definições feitas à mão que atrapalham, no botão em causa, por exemplo um interruptor lógico em AND;
- os recursos do modelo: interruptores lógicos usados em 64, variáveis globais usadas, com um aviso perto dos limites.

## O projeto

O editor trabalha sempre num **projeto**, com tudo o que anda junto para um modelo:

| Parte | Ficheiro no cartão |
| --- | --- |
| EdgeTX Switcher (script e widget) | `/SCRIPTS/SWPAGE/`, `/SCRIPTS/FUNCTIONS/swpage.lua`, `/WIDGETS/SwPage/`, `/WIDGETS/SwPgNum/`, `/WIDGETS/SwAudio/` |
| A configuração EdgeTX Switcher | `/SCRIPTS/SWPAGE/<modelo>.txt` |
| O modelo EdgeTX | `/MODELS/<file>.yml`, o que tem o nome do modelo |
| As definições do rádio | `/RADIO/radio.yml` |
| Os ficheiros usados | a imagem do modelo (`/IMAGES/`), os anúncios dos botões e das funções especiais (`/SOUNDS/`), os scripts das funções especiais, dos LED e das misturas com os sons que nomeiam e os ficheiros que abrem, os widgets Lua dos ecrãs |

O projeto é lembrado no topo dos dois menus, com o estado «tudo está guardado» ou «alterações não guardadas».

Três regras simples:

- **Guardar** escreve tudo no projeto;
- **Exportar uma cópia para…** escreve tudo noutro lugar, por exemplo no rádio: o projeto não muda;
- **Atualizar a partir do rádio** toma o conjunto do rádio e escreve-o logo no projeto: depois não fica nada por guardar.

Assim, nada é copiado a meias: depois de uma cópia, o rádio tem exatamente o que o editor mostra.

**Se faltar uma parte.** Um projeto nunca se abre a meio. Se o modelo ainda não tiver configuração, ou se a estrutura não tiver nenhum modelo EdgeTX, o editor propõe criar o que falta (ver [Novo modelo](#novo-modelo)), ou sair.

**Vários modelos.** Abre-se o modelo escolhido no rádio. No menu **Projeto**, **Mudar de modelo** abre outro do mesmo projeto e **Novo modelo** adiciona um.

**Durante a leitura ou a escrita**, uma janela fica à frente:
- na leitura, diz que nada é escrito;
- na escrita, uma faixa vermelha lembra **«Não desligue o rádio nem feche esta página.»** (não desligue o rádio nem feche esta página); são mostrados o ficheiro em curso e o seu número, com uma barra de progresso; o resto da ferramenta fica bloqueado;
- no fim, o resultado fica até **OK** (ou Enter): número de ficheiros escritos e relidos, pasta das cópias de segurança e o lembrete para ejetar o rádio antes de o desligar. Em caso de falha, a mesma janela diz exatamente em que ponto estão os ficheiros: nada foi escrito, tudo foi reposto como estava ou, se o rádio foi desligado, quais faltam repor (ver [Se uma escrita for interrompida](#se-uma-escrita-for-interrompida)).

![A janela de escrita no rádio](../EN/img/editor_busy.jpg)

### Sem acesso às pastas

O Safari e o Firefox não dão acesso às pastas do dispositivo. O editor lê então os ficheiros que lhe mostrar, uma pasta ou uma cópia de segurança completa, e mantém o projeto dentro da aplicação. **Guardar** escreve nesse projeto. Para tirar de lá os ficheiros, faça uma **Cópia de segurança completa (.tar.gz)**.

> ⚠️ Apagar os dados do navegador apaga também estes projetos: faça cópias de segurança completas. Esta forma de trabalhar nunca foi experimentada num iPhone ou iPad verdadeiro; se algo não funcionar, comunique-o.

## O menu Projeto

O botão **Projeto** da barra superior:

![O menu Projeto](../EN/img/editor_open.jpg)

| Opção | Efeito |
| --- | --- |
| **Mudar de modelo** | Abre outro modelo do projeto. Esta opção só aparece se o projeto tiver vários modelos EdgeTX. |
| **Novo modelo** | Adiciona um modelo ao projeto, com a sua configuração (ver [abaixo](#novo-modelo)). |
| **Mudar de projeto** | Abre um projeto que o editor já conhece, ou outra pasta. |
| **Novo projeto** | Cria um projeto a partir do rádio, de uma pasta ou de uma cópia de segurança (ver [Primeiros passos](#primeiros-passos)). |
| **Atualizar a partir do rádio** | Volta a tomar o conjunto tal como está no rádio ligado por USB. |
| **Histórico** | Volta a uma versão anterior da configuração, do modelo ou dos ficheiros do projeto (ver [Os históricos](#históricos)). |

Se houver alterações não guardadas, o editor pergunta primeiro o que fazer com elas.

**Antes de uma atualização a partir do rádio**, o editor mostra o que muda, linha a linha: configuração, modelo (com as partes que mudam), definições do rádio (cada definição que muda, por extenso: valor atual → novo valor), ficheiros usados. Uma parte que falte no rádio é mantida. O conjunto é depois escrito logo no projeto, como com **Guardar**: cópia do que é substituído, releitura, e a versão anterior fica no histórico. Se o rádio não tiver um modelo com esse nome, nada é misturado: o editor propõe criar um novo projeto.

### Novo modelo

Dê um nome ao modelo e escolha o ponto de partida:

| Ponto de partida | Resultado |
| --- | --- |
| **Copiar um modelo** | O mesmo modelo EdgeTX e a mesma configuração com outro nome: um segundo drone com as mesmas definições, por exemplo. O original não muda. |
| Um perfil | Páginas de botões prontas a ligar aos canais. As misturas de uma asa, de um avião ou de um VTOL ficam por fazer. |
| **Vazio** | Quatro manípulos em quatro canais, botões por definir. |

O módulo RF de um modelo do projeto é retomado. O número do recetor define-se no rádio: com o «Model Match» do ELRS, dê um diferente a cada aparelho.

**Mudar o nome de um modelo.** Toque no lápis ao lado do nome. O modelo EdgeTX e a sua configuração mudam de nome em conjunto; as suas alterações são guardadas primeiro.

## Guardar ou exportar

O botão **Guardar · Exportar** oferece três opções. Um ponto laranja neste botão indica alterações ainda não guardadas, nos botões ou no modelo.

![O menu Guardar · Exportar](../EN/img/editor_export.jpg)

| Escolha | Efeito |
| --- | --- |
| **Guardar** (Ctrl+S) | Escreve todo o conjunto no projeto. |
| **Exportar uma cópia para…** (Ctrl+Shift+S) | Escreve todo o conjunto no rádio ligado por USB, ou noutra pasta. Os lugares recentes são propostos; o lápis muda-lhes o nome, a cruz esquece-os. O projeto não muda. |
| **Cópia de segurança completa (.tar.gz)** | Cria um único ficheiro com toda a estrutura do projeto: todos os modelos, sons, imagens e scripts. Para a repor: **Projeto > Novo projeto > Cópia de segurança completa…**. Uma cópia de uma versão mais antiga, ou uma cópia `.etx` do Companion, não contém toda a estrutura: o editor pede então o rádio ou a pasta que a completa. |

**Antes de escrever**, o editor:

1. **verifica na Internet se está atualizado.** Se existir uma versão mais recente, propõe atualizar-se primeiro: a página recarrega e o seu trabalho volta como estava, alterações incluídas. Sem ligação, escreve na mesma e di-lo («version not checked»);
2. **compara cada parte** com o destino e mostra uma linha por parte: EdgeTX Switcher (já atualizado, instalado ou atualizado de uma versão para outra), configuração, modelo (com as partes que mudam e o que o EdgeTX Switcher lá completa), definições do rádio, ficheiros usados (novos, substituídos, iguais). Se já estiver tudo igual, nada é escrito, e isso é dito.
3. **lê as definições do rádio** escolhido e verifica que o EdgeTX Switcher poderá funcionar nele (ver [Instalar o EdgeTX Switcher no rádio](#instalar-o-edgetx-switcher-no-rádio)).

**Regras de escrita:**

- o modelo do destino é o que tem o mesmo nome. Se não estiver lá, o editor pergunta se deve **adicioná-lo** (os modelos que já lá estão não mudam) ou **substituir** um modelo à sua escolha: o modelo anterior e a sua configuração ficam na cópia automática;
- as definições do rádio nunca são copiadas para um rádio de outro tipo (por exemplo as de um TX15 para um TX16S): isso é dito, e as do destino ficam;
- **o que pertence a um rádio fica sempre nele**: calibração dos sticks, tensão da bateria, módulo interno e modelo selecionado nunca são substituídos pelos de outro rádio. Se o destino ainda não tiver `radio.yml`, a calibração escrita é a do editor: isso é dito, e tem de ser verificada no rádio;
- **as definições de que o voo depende são assinaladas** quando mudam: armar (e tudo o que o comanda), acelerador, sticks, trims, módulo de rádio, funções especiais que atuam nos canais, avisos de arranque. Verifique-as no chão, sem hélices;
- o EdgeTX Switcher precisa do EdgeTX 2.12 ou mais recente: num rádio mais antigo nada é escrito, e isso é dito;
- um ficheiro usado mas não encontrado (som, imagem, script, tema) é nomeado antes de escrever;
- as definições do rádio são comparadas uma a uma. Quando são iguais e só o ficheiro está escrito de outra forma (por exemplo pelo Companion), nada é escrito. Quando o destino tem definições que o editor não conhece (um fundo, um anúncio de arranque mudado no rádio), cada uma é mostrada por palavras, e o utilizador escolhe: **Substituir pelas definições do editor** ou **Manter as definições de “…”**. Nada é escolhido de antemão: a escrita espera pela sua escolha. As alterações feitas no próprio editor (parte Definições do rádio) são escritas sem pergunta;
- antes de escrever, os ficheiros substituídos são postos num arquivo `.zip` de `/SCRIPTS/SWPAGE/BACKUP/` no destino (os últimos 5 são conservados);
- um ficheiro que mudou desde que a lista foi mostrada (pelo rádio ou pelo Companion) nunca é substituído: nada é escrito, e é preciso recomeçar a gravação;
- cada ficheiro é relido depois de escrito; em caso de falha, todos os ficheiros são repostos como estavam;
- uma pasta não reconhecida como cartão EdgeTX pode ser usada na mesma: é tomada como raiz.

![A confirmação de uma cópia para o rádio](../EN/img/editor_copy.jpg)

Depois ejete o cartão e **reinicie o rádio** ou volte a selecionar o modelo.

### Instalar o EdgeTX Switcher no rádio

O editor faz toda a instalação: não há nada a definir no rádio. Da primeira vez, a janela de confirmação tem uma parte **No rádio**:

![A parte «No rádio»: o ecrã dos botões e a barra superior](img/install_editor.png)

- **Ecrã dos botões**: é adicionado um ecrã para os botões, depois dos seus. Toque noutro número para o pôr noutro lugar: os seus ecrãs mantêm o conteúdo e os seguintes avançam um número.
- **Barra superior**: o indicador de página e o indicador AUDIO ON / OFF, já assinalados, ocupam um lugar cada um. Se faltar espaço, a janela diz quantos lugares são precisos e quantos estão livres: toque num elemento da barra para o retirar, ou desmarque um indicador. O elemento retirado fica anotado por baixo da barra; toque nele para o voltar a pôr.

**O que o editor corrige sozinho**, dizendo-o: um ecrã dos botões mal definido, uma função especial desativada, funções especiais desligadas no rádio, os avisos de arranque de SW1 a SW6.

**O que impede a instalação** aparece em **A corrigir antes da instalação**, e nada é escrito no rádio:

- o rádio é anterior ao EdgeTX 2.12, ou desconhecido do EdgeTX Switcher;
- o modelo já tem 10 ecrãs, ou nenhuma função especial livre;
- um interruptor lógico de que um botão precisa está definido à mão de outra forma.

Nestes casos, pode sempre guardar no projeto.

**No fim da cópia**, o editor diz que modelo escolher no rádio e em que ecrã estão os seus botões.

### Se uma escrita for interrompida

Cabo desligado, bateria vazia, aplicação fechada: se uma escrita parar a meio, o editor vê-o na próxima abertura deste projeto, ou quando este rádio for escolhido de novo. Nomeia os ficheiros em causa e propõe **Repor como antes**, a partir da cópia automática. Não voe com este rádio até isso estar feito.

**Sem acesso às pastas** (iPhone, iPad, Firefox): o editor não pode escrever no rádio. Use **Cópia de segurança completa (.tar.gz)** e copie o seu conteúdo para o cartão SD.

> ⚠️ Depois de cada alteração, experimente todos os botões no rádio, sem hélices.

## O modelo EdgeTX

O ficheiro do modelo (`/MODELS/*.yml`) contém definições de que o EdgeTX Switcher precisa. O editor completa-as, nos modelos que têm o nome do ficheiro:

| Definição | O que é escrito |
| --- | --- |
| Botões SW1 a SW6 | 2POS, sem grupo, cores comandadas pelo script (Allow Lua override). |
| Interruptores lógicos das saídas | Criados se faltarem: Sticky, Persistent. |
| Interruptor lógico do bloqueio (`LOCK_TOUCH`) | Criado se faltar: Sticky, não persistente. |
| Funções especiais | «Run the script swpage» e «No Touch» durante o bloqueio, se faltarem; ativadas de novo se estiverem desativadas. |
| Sensor `FM` (modo de voo) | Acrescentado se faltar, quando a confirmação por telemetria o lê e o módulo é ELRS ou Crossfire. |
| Trims nomeados no ficheiro (`PAGE_PREV`, `PAGE_NEXT`, `SWITCH` do menu Footer) | Desativados nos modos de voo, para já não deslocarem o stick a cada pressão. A confirmação assinala-o a laranja, com o nome do trim. Num avião, planador ou helicóptero, escolha antes as setas do menu Footer. **Um trim que nenhuma linha nomeia nunca é tocado**: fica para voar. |
| Ecrã dos botões | Adicionado se faltar e depois definido: Full screen só com a barra superior, ou App mode em modo tátil. |
| Barra superior | Os indicadores que assinalou na instalação. |
| Avisos de arranque | Já não se espera nenhuma posição de SW1 a SW6: é o EdgeTX Switcher que repõe o estado dos botões. |

**Regras:**

- só estas definições mudam; o resto do ficheiro fica exatamente como está;
- uma definição feita à mão nunca é mudada: um interruptor lógico usado de outra forma, por exemplo, é assinalado e fica como está;
- o ficheiro é relido depois da alteração; à mínima dúvida, não é escrito;
- só são escritos os modelos das versões 2.10 a 2.12 do EdgeTX; os outros ficam como estão, com uma mensagem.

Estas definições são feitas em cada gravação e em cada cópia, no modelo do conjunto.

Os ficheiros escritos pelo Companion (textos sem aspas, definições de outro rádio) são lidos, alterados e escritos normalmente: o rádio lê-os sem problema.

> ⚠️ **Com o EdgeTX Companion**: escrever uma cópia antiga do modelo no rádio apaga estas definições. Leia primeiro o rádio no Companion, ou importe-o para o editor.

## Ligar um comando a uma necessidade

A parte **Ligar** da página Modelo mostra o rádio, o que faz cada comando e os cabos entre os dois. Evita-lhe fazer os interruptores lógicos: escolhe um comando e depois o que ele deve fazer; o editor escreve os interruptores lógicos, misturas, entradas, funções especiais ou temporizador necessários. São definições normais do EdgeTX, legíveis no rádio e no Companion.

![Ligar: o rádio, as definições do modelo e os cabos entre eles](../EN/img/editor_wire.jpg)

### O que é mostrado

**As páginas.** A página **0** contém os comandos do rádio: interruptores, botões momentâneos, potenciómetros, cursores, seletor de 6 posições, trims e LED dos sticks. As páginas seguintes são as dos seus botões: a imagem aproxima-se das teclas e do ecrã, e só se veem as definições dessa página. O rádio desenhado é o escolhido no editor; os comandos estão no seu lugar e mexem-se com o teste. Quando o rádio tem comandos atrás (TX16S MK3, GX15, GX10, T22, V12, PA01, ST16), uma **vista traseira** mais pequena mostra-os por baixo do rádio: aí a esquerda e a direita estão trocadas, como quando se vira o rádio.

**Os cabos.** Cada definição do modelo tem uma cor. O cabo do seu comando principal é grosso; os dos outros comandos de que precisa, dos bipes e dos LED são mais finos, cada um com o seu tracejado. Toque numa definição ou num comando: só ficam os cabos em causa. **Todas as ligações** mostra-os todos.

**As posições.** Por baixo de cada nome, sinais dizem em que posição devem estar os comandos: `SB↓ + SF↓` para o modo tartaruga, `S1 < −90 %` para um potenciómetro. **OFF:** antes das posições marca um comando que desliga em vez de ligar: `OFF: SB− + SF↓` desliga um airmode que está ligado no resto do tempo. Quando uma definição é escolhida, estas posições aparecem também no rádio, ao lado do nome de cada comando.

**Os valores.** Quando uma definição é escolhida, **O que dá cada posição** mostra o valor enviado em µs, o texto da célula da tabela de estado e os anúncios, com um botão para os ouvir. Quando um comando é escolhido, **Papel de cada posição** diz o que faz cada uma das suas posições, para todas as definições que o usam. Os valores são calculados pelo misturador do modelo, com os limites e o sentido da saída: nenhum é adivinhado a partir de um nome.

**Silenciar os anúncios.** O interruptor `MUTE` da configuração tem uma ficha própria. As palavras «exceto SC−», depois de um anúncio ou de um bipe, dizem em que posição não se ouve. Um cabo fino liga-o a cada definição que silencia, e **Experimentar** propõe-no com os outros comandos: o resultado diz se os anúncios estão permitidos ou silenciados.

**Este canal serve para.** O nome de um canal pode servir a várias funções: um canal chamado `OSD` pode escolher um perfil de OSD ou esconder o OSD. Se enviar três valores, escolhe um perfil. Se só enviar dois, o editor mostra os valores e pergunta-lhe o que faz; **Este canal serve para** muda a resposta. Esta resposta fica guardada neste dispositivo, para este modelo.

**Leitura** mostra tudo e não muda nada. **Escrita** permite ligar e definir.

### Ligar

**Antes de começar**, indique qual é o aparelho (drone, avião, planador, helicóptero, carro, barco) e o controlador de voo (Betaflight, INAV, ArduPilot, Rotorflight ou nenhum): o botão à direita de **Folhas para imprimir…** muda-o. A lista de necessidades e os textos acompanham. Esta escolha fica guardada neste dispositivo, para cada modelo. O ficheiro `RADIO/radio.yml` é necessário: dá o tipo de cada interruptor.

Três formas de ligar:

- toque num comando, depois em **Ligar … a…**, e escolha o que ele deve fazer;
- ou **Outra necessidade…**, depois toque num dos comandos destacados, os que servem; **Escolher numa lista…** dá os mesmos, página a página;
- ou arraste o cabo de um comando até uma definição.

Uma necessidade acrescentada com **Outra necessidade…** fica à vista no modo Escrita até o editor ser fechado. Só é escrita no modelo quando está ligada; caso contrário volta à lista. As últimas da lista, em **Próprias**, têm o nome que lhes der.

Um comando largado sobre uma definição que já tem um nunca é aceite sem pergunta: **Os dois juntos** (são precisos os dois), ou um **em vez** do outro.

**Botões das páginas.** Na sua página, um grupo de botões liga-se como um interruptor. Também se pode escolher uma tecla livre: o editor cria o botão, ou o grupo de botões para uma escolha com várias posições, e liga-o. Os botões que ainda não comandam nada têm o contorno tracejado. **Anular** retira de uma vez o botão e a sua ligação.

**Trims.** Cada lado de um trim é um botão momentâneo. Um trim que ainda regula o neutro do seu stick di-lo: **Desligar a sua regulação do neutro** torna-o disponível.

### Definir

Por baixo do rádio, uma frase diz o que faz a ligação. **Este comando dá:** diz se liga ou desliga, e inverte-o. O editor reconhece-o pelos textos e anúncios da tabela de estado, pelo nome do botão ou das linhas («OFF», «CUT»…), depois pelo valor enviado. Conforme o comando, escolhe-se a posição que atua, a opção de cada posição ou a forma de premir (manter, uma pressão, manter um segundo, pressão longa). Para um potenciómetro, escolha o lado que atua, **Ao rodar para cima** ou **Ao rodar para baixo**, depois o limite; a zona ativa é desenhada.

**Seguranças.** Uma ligação pode atuar só com condições: acelerador em baixo ou no neutro, enquanto se mantém um botão momentâneo, aparelho armado ou desarmado, ligação estabelecida, outro interruptor numa posição, ou um valor de telemetria acima ou abaixo de um número. As condições mais úteis para cada necessidade são propostas primeiro.

**Sons, vibração e LED.** Para cada estado da definição: 1, 2 ou 3 bipes repetidos, um anúncio do cartão SD, um som do rádio, uma vibração ou uma cor dos LED. Acompanham a definição: quando o comando muda, mudam com ele; quando a ligação é retirada, são retirados.

**Experimentar.** O quadro **Experimentar** contém os comandos de que a definição precisa. Mostra o resultado e, quando nada acontece, o motivo («Recusado: o acelerador não está em baixo»). Para um limite do acelerador ou um corte do motor, mostra o acelerador realmente enviado ao lado da posição do stick: stick a 100 %, 80 % enviado. É o mesmo teste que em TEST e na página Botões.

**No controlador de voo.** Uma linha dá o que falta definir: o modo e o intervalo do Betaflight, INAV ou Rotorflight («ARM on AUX 1, from 1500 to 2100»), ou os parâmetros do ArduPilot (`RC7_OPTION`, `FLTMODE1`…).

**Mudar o comando** mantém o canal, as opções, as condições e os sons. **Desligar** retira o que a ligação tinha escrito. **Anular** recua uma alteração de cada vez. Nada é escrito no rádio antes de **Guardar**.

### Armar

A ligação **Armar** (ou **Permitir o motor** para um aparelho sem controlador de voo) segue quatro regras:

- arma quando o interruptor é movido, se todas as condições estiverem cumpridas nesse momento;
- nunca arma sozinha quando o acelerador desce;
- não arma se o rádio for ligado com o interruptor já na posição de armar;
- repor o interruptor desarma sempre, de imediato, sem nenhuma condição.

Estas regras foram verificadas com o firmware EdgeTX 2.12.5. O controlador de voo mantém as suas próprias seguranças.

### As definições já presentes no modelo

Um canal definido à mão, no rádio ou no Companion, define-se aqui como os outros: comando, posição, limite, condições, valor enviado, nome, bipes, sons e LED. **Só é modificado o que mudar**, no sítio onde está escrito; todo o resto do modelo fica como está. Um interruptor lógico usado também noutro lado não é tocado: o editor faz uma cópia dele.

Para um armar feito à mão, o editor experimenta-o e assinala os casos em que armaria sem o gesto esperado. **Corrigir estes pontos…** escreve-o segundo as quatro regras acima, com os mesmos valores, o mesmo nome, os mesmos bipes e os mesmos atrasos, depois de mostrar o antes e o depois. **Dar nome a cada posição…** faz o mesmo para um interruptor enviado diretamente para um canal, como os modos de voo.

Os botões que definem uma variável global, por exemplo um limite do acelerador, mostram o valor que cada um dá, a mudar ali mesmo. Misturas de asa, curvas e modos de voo ficam nas outras partes da página Modelo. **Ver o que o editor escreve**, ou **Ver as linhas desta definição**, leva a cada definição.

### Os scripts Lua do modelo

Um modelo pode executar outros scripts Lua além do EdgeTX Switcher, escritos por si ou por outra pessoa: a partir de uma função especial **Lua script** (`/SCRIPTS/FUNCTIONS/`), ou como script de mistura (`/SCRIPTS/MIXES/`). O editor lê os ficheiros deles no conjunto ou no projeto e experimenta-os em segundo plano: cada comando do rádio é movido, sozinho e depois com outro, e o editor anota o que o script diz ou faz.

- **Na ficha de uma definição**, uma linha dá os anúncios de cada posição: `annonc: ↑ osd1 · − osd2 · ↓ osd3, except SC−`. A tabela **O que dá cada posição** permite ouvi-los.
- **Num comando**, **Papel de cada posição** nomeia os scripts que o usam, o que dizem e o que este comando os impede de dizer.
- **Scripts Lua do modelo**, mais abaixo, enumera os scripts com a sua função especial e o que está mal: ficheiro em falta, erro e número da linha, script que nunca acaba, ou um script a mais (o rádio executa nove no máximo, incluindo os de mistura e de LED).
- O que um script faz com uma medida de telemetria, a hora ou um valor calculado não é detalhado: são dados os nomes do que ele lê.

Estes scripts fazem parte do conjunto: são guardados e copiados com o modelo, tal como os sons que nomeiam e os ficheiros que abrem. Na parte **TEST**, são executados e os seus anúncios ouvem-se.

Os widgets e as ferramentas (menu **SYS**) não comandam nada no modelo: não são mostrados aqui. Um script fornecido apenas na forma compilada (`.luac`) não pode ser lido.

### As folhas para imprimir

**Folhas para imprimir…** põe todas as ligações numa ou em várias folhas A4 na horizontal, sem o rádio: uma fila de comandos, o que fazem, os valores enviados, os bipes e os sons; depois cada página de botões com o texto das suas teclas. Cada ligação tem um número, nas duas pontas.

![Uma folha a cores: os comandos ao centro, o que fazem em cima e em baixo](../EN/img/editor_wire_print.jpg)

Escolha as páginas e depois **Cor** ou **Tons de cinzento**. Em cinzento, as ligações distinguem-se pelo tom, pela espessura, pelo tracejado e por uma linha oca. **Imprimir** abre a impressão do dispositivo; **Guardar em PDF** põe todas as folhas num só PDF vetorial: nítido em qualquer tamanho, com textos que se podem procurar e copiar.

### Definir a controladora de voo

A parte **Controladora de voo** da página Modelo dá as definições a introduzir em Betaflight, INAV, ArduPilot ou Rotorflight: o recetor e a ordem dos canais, cada modo com o seu canal (CH e AUX) e o seu intervalo, os perfis e, por fim, o que se define só no rádio. Tudo é lido no modelo.

![Controladora de voo: os modos do Betaflight, os seus canais e os seus intervalos](../EN/img/editor_fc.jpg)

Em cada barra, a zona colorida é o intervalo a introduzir e o traço preto é o valor enviado pelo rádio. **A verificar** assinala o que daria problemas: dois valores demasiado próximos, um modo comandado por dois canais, uma posição que não corresponde a nenhum modo conhecido.

Esta página só se lê: não altera nada. **Alterar** escolhe o aparelho e a controladora de voo; **Folhas para imprimir…** põe estas definições em folhas A4.

## Ligar os botões aos canais

Um botão comanda um interruptor lógico ou uma variável global; para atuar no drone, esta saída tem de ir para um **canal**. O editor mostra estas ligações e escreve-as, sem passar pelo Companion.

**No botão.** Em EDIT, por baixo de «O que o botão comanda», a linha **Canal** dá o canal comandado e o valor enviado (por exemplo «CH9: 1500 µs»), ou «Não atua em nada no modelo» a laranja. **Ligar…** escolhe o canal e o valor de cada estado; **Mudar…** muda-os ou retira-os (**Desfazer a ligação**).

**Tudo de uma vez.** **Ligar automaticamente…** propõe um canal livre para cada comando que ainda não atua em nada. Muda-se um canal ou escolhe-se «não ligar», e depois confirma-se. Este botão é proposto depois de criar um perfil, no painel de verificação da página Botões e na parte **Botões e canais** do modelo (em Escrita).

- Os canais propostos estão livres e são enviados pelo módulo, a partir do CH6. **O CH5 (AUX1) nunca é proposto**: é o canal de armar com ELRS e a maioria dos controladores de voo.
- Um grupo de escolhas ocupa um só canal, com um valor por botão: −100, 0 e 100 % para três botões.
- O trim do stick não atua nestes canais.
- Um canal definido à mão de outra forma (um limitador do acelerador, por exemplo) é descrito, nunca mudado: **Ver o canal** leva até ele.
- A ligação espera no editor; **Guardar** escreve-a com todo o conjunto.

A parte **Botões e canais** do modelo enumera cada comando, página a página, com os seus canais, os seus valores em µs e os seus outros efeitos (funções especiais, modos de voo). Os valores são calculados com o misturador do rádio, com os sticks em baixo, ao centro e em cima.

**Intervalos para o controlador de voo.** No fim desta parte, uma tabela dá, para cada canal a partir do AUX1, o intervalo a introduzir para cada estado no separador Modes do Betaflight ou INAV. Assinala dois estados demasiado próximos e os limites do ELRS: o CH5 envia 2 posições; do CH6 ao CH11 enviam 6 no modo Hybrid e 64 ou mais no modo Wide.

![Botões e canais: cada comando, o seu canal e os intervalos](../EN/img/editor_links.jpg)

## A verificação no chão

A parte **Verificação no chão** do modelo é uma folha para assinalar, feita a partir do próprio modelo: sticks e trims, armar (como armar, o que desarma, se é possível armar com o acelerador em cima), interruptores e potenciómetros, cada botão do EdgeTX Switcher, outros canais, perda de sinal. Cada linha dá o valor esperado em µs.

1. Retire as hélices e abra o monitor de canais do rádio, ou o separador **Receiver** do Betaflight.
2. Faça o que a linha diz e compare; assinale-a se coincidir.
3. **Imprimir** dá a folha em papel.

As marcas são guardadas para este modelo, neste dispositivo. **Quando uma definição muda, só é preciso refazer as linhas em causa**: perdem a marca e ficam laranja. O painel de verificação lembra em que ponto está. Se algumas alterações ainda não estiverem guardadas, a folha di-lo: o rádio ainda não tem essas definições.

> ⚠️ A folha ajuda a não esquecer nada; não substitui o teste real no rádio e no drone.

![A folha de verificação no chão](../EN/img/editor_ground.jpg)

## Ler um modelo EdgeTX inteiro

O botão **Modelo** da barra superior abre a página **Modelo**: todas as definições de um modelo EdgeTX, em palavras simples, e as definições do rádio. Nesta página, o mesmo botão chama-se **Botões**: traz de volta a configuração dos botões, como estava (Esc também); o modelo aberto e as suas alterações em espera ficam lá.

![Página Modelo: o canal CH5 e o que o comanda](../EN/img/editor_model.jpg)

**O modelo mostrado** é o do conjunto: o modelo EdgeTX com o nome da configuração, no projeto. O nome e o ficheiro estão na barra superior (num computador) e no painel de verificação. É mostrado **como a gravação o vai escrever**: o que o EdgeTX Switcher acrescenta para os seus botões (interruptores lógicos, script, ecrã do widget…) já lá está, com a marca «EdgeTX Switcher». O ficheiro `RADIO/radio.yml` do conjunto dá o tipo de cada interruptor (2 ou 3 posições, momentâneo) e o nome dos potenciómetros. Para abrir outro modelo, ou importar o do rádio, use **Projeto** da barra superior: é o mesmo menu da página Botões.

**Os botões da barra superior**, visíveis mesmo no fim da página:

- **Escrita / Leitura**, logo a seguir ao nome do modelo, um botão com dois lados; os outros botões estão na mesma ordem que na página Botões. O modo em vigor fica reduzido à inicial: **R** sobre verde em Leitura, **W** a piscar a vermelho em Escrita. O outro lado tem o nome completo do modo que um clique escolhe. Num telemóvel, só se veem as duas iniciais. Em **Leitura**, nada pode ser mudado; **Escrita** permite mudar os interruptores lógicos, misturas, entradas, saídas, curvas, modos de voo, variáveis globais, funções especiais, ecrãs, temporizadores, definições do modelo, módulos, sensores e as definições do rádio (ver abaixo);
- **Anular** e **Refazer**: os mesmos da página Botões (ver [Anular uma alteração](#anular-uma-alteração));
- **a verificação**: um visto verde quando está tudo em ordem, caso contrário o número de pontos a verificar. A dica resume; um clique abre os detalhes: pontos a verificar (cada um leva à sua parte), ficheiro e projeto, alterações em espera, **definições de que o voo depende** (modo dos sticks, acelerador, armar, módulo, failsafe, aviso do acelerador), espaço usado e resultado do controlo do formato.

**As partes**, à esquerda, estão ordenadas por tema, cada uma com o seu pictograma; a parte mostrada está sobre fundo laranja. Num telemóvel ou numa janela estreita, formam uma faixa de pictogramas para deslizar, em que só a parte mostrada tem o nome.

| Tema | Parte | Conteúdo |
| --- | --- | --- |
| Experimentar | TEST | O modelo calculado como o rádio faz, em direto (ver abaixo). |
| | Ground check | A folha para assinalar antes de voar (ver [acima](#a-verificação-no-chão)). |
| Comandos | Ligar | Um comando do rádio ligado a uma necessidade, sem interruptores lógicos para gerir (ver [acima](#ligar-um-comando-a-uma-necessidade)). |
| | Botões e canais | O que envia cada botão do EdgeTX Switcher e os intervalos para o controlador de voo (ver [acima](#ligar-os-botões-aos-canais)). |
| | Physical switches | Tipo e posição de arranque de cada interruptor; cada potenciómetro com o nome do rádio (S1 e S2 no TX15), o seu tipo e o que o usa; cada trim e a sua definição em cada modo de voo. |
| | Interruptores lógicos | Cada um numa frase, com as suas condições (AND, duração, atraso, persistente) e a lista do que o usa. |
| Mistura | Inputs | De onde vem cada entrada. |
| | Channels | Cada canal com as suas linhas de mistura pela ordem do rádio. Por baixo de cada linha, o que a comanda: interruptores lógicos, entradas, variáveis globais, até aos interruptores físicos. Exemplo: CH5 ARM ← L9 (Sticky) ← L8 (SE↓ AND SF↓) ← L16 (Thr < −95). |
| | Outputs | Limites, centro e inversão de cada canal. |
| Em voo | Flight modes | Interruptor de cada modo e definição de cada trim (desligado, próprio ou de outro modo, valor). |
| | Variables (GV) | Valor de cada variável global em cada modo de voo. |
| | Functions (SF) | O que faz cada função especial e o que a aciona. |
| Definições | Screens | As vistas principais do modelo: disposição, widgets e o que o EdgeTX mostra à volta (barra superior, modo de voo, cursores S1 / S2, trims). |
| | Definições do modelo | Temporizadores, curvas, módulos, sensores e definições do modelo. |
| | Definições do rádio | As definições comuns a todos os modelos, com o tema do ecrã. |
| Ficheiro | Whole file | O conteúdo completo do ficheiro, tal como está escrito, com um filtro. |
| | File check | O resultado das verificações. |

Os números são os do rádio e do Companion: L1 é o primeiro interruptor lógico, CH1 o primeiro canal, GV1 a primeira variável global, SF1 a primeira função especial, I1 a primeira entrada, FM0 o modo de voo predefinido. Uma referência a azul (por exemplo **L9**) leva ao elemento.

**Uma alteração de cada vez.** Um formulário aberto (uma mistura, um tema, um temporizador…) termina com **Confirmar** ou **Cancelar**. Até lá, as outras partes ficam esbatidas e nada mais se pode fazer: se clicar noutro sítio, uma mensagem no topo da página nomeia o que está a ser mudado e propõe **Confirmar** e **Cancelar**. Quando há um valor a corrigir, di-lo.

![Um formulário aberto: a mensagem que pede para confirmar ou cancelar](../EN/img/editor_model_wait.jpg)

### TEST

A parte **TEST** calcula o modelo como o rádio faz, a cada 10 ms: mova os sticks (pelo cursor ou arrastando o desenho: um segue o outro) e os potenciómetros S1 e S2 (duplo clique para centrar), os interruptores (SA a SF conforme o tipo, SF momentâneo) e os trims. Vê em direto cada canal (em % e µs), o ecrã do EdgeTX Switcher, o modo de voo, os interruptores lógicos ligados e as variáveis globais.

**O mesmo rádio que na página Botões.** Os interruptores **Footer**, **Audio**, **Armado** e **[Radio](#o-rádio-real)** e o altifalante **[Bipes](#os-bipes)** são os mesmos da página Botões, e tudo o que fizer numa página aparece na outra, anúncios incluídos. Uma definição mudada de um lado atua logo no outro, sem interromper o teste. **Tudo ao centro** põe os sticks ao centro; **Repor** recomeça como quando o modelo é ligado (interruptores lógicos persistentes no estado guardado, botões no estado de arranque), nas duas páginas.

**Interruptores momentâneos e trims.** SF e os dois botões de cada trim (− e +) atuam enquanto os prime. O **cadeado** ao lado mantém-nos premidos, para experimentar vários comandos juntos; **Soltar tudo** solta-os todos. Mostrar o menu Footer fecha o cadeado do interruptor que o chama. Os trims têm o nome do seu lugar no rádio (T1 horizontal direito, T2 vertical direito, T3 vertical esquerdo, T4 horizontal esquerdo) e do seu stick. Estão desenhados no seu lugar: T3 e T2 entre os dois sticks, T4 e T1 por baixo. O seu valor, ou «off», aparece entre os dois botões; um botão mantido repete-se como no rádio, e um trim escolhido em `PAGE_PREV` / `PAGE_NEXT` muda de página.

**Os botões SW1 a SW6** atuam através das páginas do EdgeTX Switcher, como no rádio. O quadro **EdgeTX Switcher** mostra a página atual (◀ ▶ para mudar de página) e os seus seis botões; uma pressão faz o que o script faz: grupos RADIO ou EXCLUSIVE, botões momentâneos, interruptores lógicos Sticky comutados, variáveis globais escritas (valor ativo ou inativo), página mudada pela variável contador, botões bloqueados enquanto o rádio está armado (bloqueio). Este comportamento foi verificado com o firmware compilado a partir das suas fontes (3360 estados com as chamadas do script). Sem a configuração deste modelo, SW1 a SW6 são movidos diretamente, e a ferramenta di-lo.

**Os scripts Lua** do modelo e do rádio correm 20 vezes por segundo, como no rádio: os dos [LED dos sticks](#os-sticks-e-os-seus-led), das funções especiais e das misturas. Os seus anúncios ouvem-se, e o que mudam (interruptores lógicos, variáveis globais, saídas de mistura) atua no teste. Um script em falta ou com defeito é nomeado por baixo dos comandos.

![TEST: modelo armado, canais, ecrã e interruptores lógicos em direto](../EN/img/editor_model_test.jpg)

Este cálculo é o do firmware EdgeTX 2.12: foi comparado, estado a estado, com o firmware compilado a partir das suas fontes, em modelos de teste que usam todas as funções (interruptores lógicos, modos de voo com transições, variáveis globais, entradas, curvas, linhas de mistura, atrasos e abrandamentos, saídas, funções Override e Adjust GV, temporizadores, bipes, grupos de botões, prato cíclico de helicóptero). O que um script Lua recebe do rádio foi comparado da mesma forma: todas as fontes, todas as posições, a descrição completa de dois modelos, 209 chamadas e 69 anúncios. A telemetria e o trainer não são simulados (valor 0, interruptor desligado), exceto o que pedir em **Telemetria simulada**; a ferramenta di-lo quando o modelo os usa. Antes de voar, verifique sempre no chão, sem hélices, no próprio rádio.

### Editar os interruptores lógicos

No modo **Escrita** (botão da barra superior), pode mudar, acrescentar ou eliminar os interruptores lógicos do modelo. Nada é escrito até confirmar a gravação.

![Modo Escrita: L16 mudado e em espera, L9 em edição](../EN/img/editor_model_edit.jpg)

- **Alterar** abre o interruptor lógico em palavras simples: o tipo (valor comparado com um limiar, dois valores comparados, duas condições combinadas, retenção Sticky, impulso Edge, intermitente Timer, mudança de um valor), depois as suas partes com as palavras do rádio (fonte, comparação, valor, interruptor, tempos), «e só se», o atraso, a duração e, para uma retenção, Persistent. A frase resultante aparece à medida que escreve. **Confirmar** só é possível quando está tudo completo e dentro dos intervalos do rádio (um limiar vai de −100 a 100 %, de −150 a 150 % para um canal; os tempos propostos são os que o rádio pode guardar: 0.1 s até 2 s, depois 0.5 s até 60 s, depois 1 s até 175 s).
- **Eliminar** retira o interruptor lógico; se for usado noutro lado (canal, outro interruptor lógico, função especial), esses usos são nomeados antes de confirmar.
- **+ Adicionar um interruptor lógico** cria um num número livre.
- Uma alteração confirmada fica **em espera**: o interruptor lógico é marcado «alterado», «new» ou «eliminado», e todas as partes (Channels, TEST…) já o usam, tal como a página Botões. **Voltar ao original** repõe um interruptor lógico como está no ficheiro; **Abandonar todas** retira todas as alterações em espera do modelo e do rádio (**Anular**, em cima, trá-las de volta).
- Os interruptores lógicos comandados pelo EdgeTX Switcher (retenção sem acionador) têm a marca **Lua**: mudá-los muda o funcionamento dos seus botões. Os que usam telemetria mudam-se por agora no Companion ou no rádio.

As alterações esperam no editor, com o lembrete «ainda não guardada(s». **Ver** mostra cada uma antes e depois, em frases, com o que a usa. **Guardar** (ou Ctrl+S, ou o menu **Guardar · Exportar**) escreve-as com todo o conjunto, como para os botões; **Exportar uma cópia para…** escreve-as com o conjunto no rádio ou noutra cópia. As versões do modelo, antes e depois de cada escrita, ficam neste dispositivo: menu **Projeto**, **Histórico**.

Antes de guardar seja o que for, o ficheiro alterado é verificado: formato EdgeTX do rádio respeitado, ficheiro relido idêntico, cada interruptor lógico mudado relido como pedido, nenhuma outra definição mudada. Esta escrita foi verificada com o firmware EdgeTX 2.12.5 compilado a partir das suas fontes: 2850 alterações (interruptores lógicos, misturas, entradas, saídas, curvas, modos de voo, variáveis globais, funções especiais) que cobrem todas as escolhas propostas, cada uma lida e reescrita pelo firmware idêntica byte a byte. Antes de voar, verifique no chão, no rádio, sem hélices.

### Editar as misturas, entradas, saídas e curvas

No modo **Escrita** (modelos EdgeTX 2.12):

![Edição de uma linha de mistura do CH1](../EN/img/editor_model_mix.jpg)

- **Canais**: cada linha de mistura tem **Alterar**, **Eliminar**, **↑** e **↓** (ordem no canal); cada canal tem **+ Adicionar uma mistura**, e **+ Adicionar uma mistura** em cima acrescenta uma linha no canal que escolher. O formulário retoma as definições do rádio: canal, operação (somar, multiplicar, substituir), fonte (com inversão), peso e desvio (valor ou variável global), curva (diferencial, expo, função ou curva), interruptor, modos ativos, trim, atrasos, abrandamento, aviso e nome;
- **Entradas**: os mesmos botões para as linhas de cada entrada, **+ Nova entrada**; o formulário acrescenta o nome da entrada, o lado (ambos, positivo ou negativo) e o trim (nenhum, o do stick ou outro);
- **Saídas**: **Alterar** em cada canal, ou **Definir outro canal…**: nome, mínimo, máximo, subtrim, centro PPM (µs), subtrim simétrico, invertido. Os limites seguem a definição «Limites alargados» do modelo (100 % ou 150 %);
- **Definições do modelo**: **Alterar** em cada curva, ou **+ Nova curva** (uma reta de 5 pontos para começar): nome, pontos equidistantes ou livres, número de pontos (2 a 17), suavizada, valor de cada ponto e, para os pontos livres, a sua posição. A curva é desenhada à medida que escreve. Todas as curvas partilham 512 pontos no máximo, como no rádio.

Só são aceites valores completos e dentro dos intervalos do rádio (caso contrário «A completar: …»). Um canal, uma entrada, uma saída ou uma curva mudados são marcados «alterado»; **Voltar ao original** repõe-nos como no ficheiro. As alterações esperam à parte, como para os interruptores lógicos: o TEST usa-as logo, e **Ver** mostra-as antes e depois.

As misturas, entradas, saídas e curvas de um modelo EdgeTX 2.10 ou 2.11 ficam só de leitura (isso é dito).

### Editar os modos de voo e as variáveis globais

No modo **Escrita** (modelos EdgeTX 2.12):

- **Modos de voo**: **Alterar** em cada modo, **Eliminar** (exceto FM0), ou **+ Adicionar um modo de voo**. O formulário segue as definições do rádio: nome, interruptor (o FM0, modo predefinido, não tem; sem interruptor, outro modo nunca está ativo), transição de entrada e de saída (0 a 25 s), e para cada trim: desligado, usado como interruptor de 3 posições, trim próprio do modo (com o seu valor), ou o trim de outro modo, com ou sem um desvio próprio. Eliminar um modo apaga também os seus valores das variáveis globais;
- **Variáveis globais**: **Alterar** em cada variável, ou **Definir outra variável…**: nome (3 caracteres), unidade (nenhuma ou %), precisão (1 ou 0.1), mínimo, máximo, valor mostrado no rádio quando muda, e o valor em cada modo de voo: um valor próprio, entre o mínimo e o máximo, ou «= FMn», o valor de outro modo.

Como nas outras partes, uma alteração espera à parte, o TEST usa-a logo, e **Ver** mostra-a antes e depois.

### Editar as funções especiais

No modo **Escrita** (modelos EdgeTX 2.12), a parte **Funções (SF)** oferece **Alterar** e **Eliminar** em cada função, e **+ Adicionar uma função especial** (no primeiro número livre). O formulário segue as definições do rádio:

- o **acionador** (interruptor, interruptor lógico, modo de voo, ON, One; com inversão). O rádio não conserva uma função sem acionador, por isso é obrigatório;
- a **função**: todas as que o rádio oferece num modelo (Override, Trainer, Instant trim, Reset, Set timer, Adjust GV, Volume, Set failsafe, Play sound, Play track, Play value, Lua script, BG music, Vario, Haptic, SD logs, Backlight, Screenshot, Racing mode, No touch, Set main screen, Audio amp off, RGB leds, Push CS), com uma frase que diz o que faz;
- os seus **parâmetros**, com os intervalos do rádio: canal e valor, temporizador e duração, variável global com o seu modo (valor fixo, valor de uma fonte, valor bruto, outra variável, aumentar / diminuir), fonte, som, ficheiro ou script (1 a 8 caracteres), módulo, interruptor de função e duração, ecrã, intervalo;
- a **repetição** para as funções que a têm (uma vez, uma vez exceto no arranque, a cada 1 a 60 s; continuamente ou uma vez para um script);
- **Enabled**: sem a marca, a função fica no modelo sem atuar.

As funções que o EdgeTX Switcher mantém sozinho (o seu script de páginas e o bloqueio do toque) não se mudam aqui: definem-se na página Botões. Uma função Adjust GV ou Override mudada atua logo no TEST. A escrita das funções especiais foi verificada com o firmware EdgeTX 2.12.5 compilado a partir das suas fontes: 400 alterações, todos os tipos e todos os parâmetros nos seus limites, lidas e reescritas idênticas pelo firmware.

### Interruptores e potenciómetros: arranque e nomes

Em **Escrita**, a parte **Interruptores físicos** permite escolher, para cada interruptor que não seja momentâneo, a **posição esperada no arranque**: o rádio avisa quando o interruptor não está lá ao ligar. Permite também dar um **nome** de 3 caracteres a cada interruptor e potenciómetro; o rádio mostra-o em todo o lado, para todos os modelos. O tipo de um interruptor (2 ou 3 posições, momentâneo) define-se no rádio, porque depende da peça montada.

### Ecrãs: o espaço do widget EdgeTX Switcher

O widget EdgeTX Switcher precisa do ecrã todo: a disposição **Full screen** (`1 x 1`) só com a barra superior, ou **App mode** (modo tátil). Se no seu ecrã aparecerem o modo de voo, os cursores S1 / S2 ou os trims, a zona é mais pequena e o rádio mostra «É preciso ajustar esta tela».

- Em cada gravação e em cada cópia, o editor corrige este ecrã: App mode se o modo tátil estiver ativo (`TOUCH = ON`), senão Full screen só com a barra superior; um ecrã já em App mode é mantido. Se o modelo não tiver um ecrã para os botões, é adicionado (ver [Instalar o EdgeTX Switcher no rádio](#instalar-o-edgetx-switcher-no-rádio)). O firmware volta a escrever este resultado de forma idêntica.
- Na parte **Ecrãs**, cada ecrã mostra as suas definições. O ecrã do widget aparece lá como a gravação o vai escrever; no modo **Escrita**, **Ligar o modo tátil (App mode)** e **Sair do modo tátil (1 x 1)** mudam ao mesmo tempo o ecrã do modelo e a definição `TOUCH` dos botões. Para os outros ecrãs, assinale ou retire a barra superior, o modo de voo, os cursores S1 / S2, os trims e o espelho: definem-se ecrã a ecrã, como no Companion.

### Editar os temporizadores, as definições do modelo, os módulos e os sensores

A parte **Definições do modelo** mostra, no modo **Escrita**, um botão **Alterar** em cada ficha:

| Ficha | O que se define |
| --- | --- |
| **Imagem do modelo** | uma imagem de `/IMAGES`, ou uma fotografia do dispositivo, recortada a 192 × 114 pontos e guardada com o conjunto. O rádio mostra-a na lista de modelos. |
| **Temporizadores 1–3** | modo (a contar, acelerador acima do ralenti, proporcional ao acelerador, arranca na primeira ativação…), interruptor, duração (`m:ss`; `0:00` = cronómetro), sentido mostrado, bipe a cada minuto, contagem decrescente (silenciosa, bipes, voz, com vibração) e o seu início (5 a 30 s), conservar, nome. **Eliminar** para um temporizador. |
| **Definições do modelo** | limites e trims alargados, indicação e passo dos trims, trim do acelerador só ao ralenti, acelerador invertido, aviso do acelerador (e a sua posição), aviso de telemetria, aviso dos potenciómetros, filtro de tremores. |
| **Treino (modelo)** | modo (mestre, aluno, tomada trainer, Bluetooth, módulo externo…), primeiro canal, número de canais. |
| **Alertas de sinal fraco** | níveis de alerta baixo e crítico (o crítico tem de ser mais baixo). |
| **Módulo interno / Módulo externo** | primeiro canal, número de canais (nunca além do CH32), armar pelo canal 5 (CH5) ou por um interruptor num módulo CRSF / ELRS. **Failsafe**: proposto só para os módulos cujo failsafe é enviado pelo rádio (FrSky, FlySky, módulo multiprotocolo), com uma linha por canal para as posições escolhidas. **Com ELRS ou Crossfire, o failsafe não se define no rádio**: define-se no recetor e no controlador de voo (Betaflight). O tipo de módulo escolhe-se no rádio. |
| **Sensores de telemetria** | nome (4 caracteres), decimais, gravado nos registos, valor mantido ao desligar, filtro, desvio automático, só valores positivos. **Eliminar** retira um sensor que já não existe; o rádio volta a encontrá-lo na próxima procura se ainda existir. |

Só são aceites os valores que o rádio pode guardar; um valor impossível é nomeado e **Confirmar** fica a cinzento. Como as outras alterações, esperam no editor, o TEST usa-as, **Ver** mostra-as antes e depois (só os valores que mudam) e **Guardar** escreve-as com o conjunto. No ficheiro só mudam as linhas dos valores alterados.

> ⚠️ Depois de mudar o armar ou o failsafe, faça uma verificação no chão, sem hélices.

### As definições do rádio

A parte **Definições do rádio** mostra as definições do próprio rádio (`RADIO/radio.yml`), comuns a todos os modelos, e o rádio (tipo, versão do EdgeTX, modo dos sticks, tema, modelo selecionado). No modo **Escrita**:

- **Tema do ecrã**: as cores e a imagem de fundo do rádio. Escolha um tema do projeto (pasta `THEMES`), ou **Criar um tema a partir de uma foto…**: um ficheiro do dispositivo ou uma imagem do projeto, para posicionar e ampliar à dimensão do ecrã, com um nome e as cores de um tema existente. O novo tema é escrito com o conjunto;
- **Definições gerais do rádio**: som (bipes, volume principal, volumes dos bipes, dos anúncios, do variómetro e da música, duração dos bipes), vibração (modo, força, duração), arranque e idioma (sem anúncio no arranque, sem vibração ao ligar e desligar, idioma dos anúncios), ecrã (retroiluminação, ecrã desligado após alguns segundos), alertas e bateria (nível da bateria, alerta de inatividade, «som desligado», alertas de sinal e de trainer ao desligar, pilha do relógio), outros (fuso horário, unidades imperiais, identificação do proprietário);
- **Treino (rádio)**: para cada stick do mestre, o canal do aluno que o comanda, a sua ação (desligado, soma, substitui) e o seu peso.

![Escolher ou criar o tema do ecrã](../EN/img/editor_theme.jpg)

O modo dos sticks e a calibração definem-se no rádio. A calibração de um rádio nunca é substituída. As definições mudadas são escritas com o conjunto, em `RADIO/radio.yml`, com a soma de verificação recalculada: o rádio aceita o ficheiro ao arrancar.

**Verificado com o firmware.** 2300 alterações destas definições, incluindo posições de arranque, nomes e imagem (temporizadores, definições do modelo, trainer, alertas, módulos, failsafe, sensores, definições e trainer do rádio, todos os valores nos seus limites), foram lidas e reescritas pelo EdgeTX 2.12.5 compilado a partir das suas fontes: os ficheiros são idênticos byte a byte.

**Verificações:**

- o ficheiro é comparado, definição a definição, com o formato EdgeTX do rádio (versões 2.10, 2.11 e 2.12, todos os rádios); o resultado aparece no painel do botão de verificação;
- o ficheiro é lido e reescrito com as regras do rádio: o resultado tem de ser idêntico byte a byte;
- a soma de verificação de `RADIO/radio.yml` é recalculada;
- são mostradas observações úteis: interruptor lógico usado mas em falta, interruptor lógico que usa um calculado depois dele (o seu efeito chega um ciclo mais tarde, alguns milissegundos).

Para outra versão do EdgeTX, o conteúdo é mostrado sem controlo do formato, e isso é dito.

## Perfis prontos

Os perfis são propostos em **Novo projeto**, em **Novo modelo** e quando um modelo ainda não tem configuração. São 15: quad Betaflight, tinywhoop, cinewhoop, longo alcance GPS, avião e asa voadora INAV, drone ArduPilot (6 modos de voo), avião RC clássico, planador, helicóptero, carro, barco, crawler, drone de filmagem e um perfil vazio.

![Os perfis](../EN/img/editor_profiles.jpg)

Segue-se uma pergunta: o canal de armar para o bloqueio, e o seu sentido. Depois são criadas as páginas e os botões:

- cada **grupo de escolhas** (por exemplo ANGLE, HORIZON, ACRO) comanda uma **variável global**, com um valor por botão;
- cada **botão isolado** (por exemplo BEEPER) comanda um **interruptor lógico**;
- os números evitam os que o modelo do cartão já usa.

Um resumo enumera as saídas a ligar. Se o modelo EdgeTX estiver no projeto, **Ligar automaticamente…** envia-as para os canais livres (ver [Ligar os botões aos canais](#ligar-os-botões-aos-canais)). Caso contrário, no EdgeTX: uma mistura com fonte MAX e peso GVn para uma variável global, uma mistura MAX acionada por Ln para um interruptor lógico. Depois defina os intervalos no Betaflight, INAV ou ArduPilot.

> Até à versão 0.12.0, esta página aconselhava uma mistura com *fonte* GVn a 100 %. Essa definição só envia cerca de 10 % do valor: se a usou, substitua-a por uma mistura com fonte MAX e peso GVn.

Nenhum perfil põe o armar ou o corte do motor num botão do ecrã: ficam em interruptores físicos.

## Históricos

O menu **Projeto** tem uma opção **Histórico**, com três formas de voltar atrás:

| | |
| --- | --- |
| **Configuração EdgeTX Switcher** | Uma versão datada da configuração a cada abertura, cada gravação e cada atualização a partir do rádio. |
| **Modelo EdgeTX** | O modelo antes e depois de cada escrita. **Recuperar** volta a pô-lo no editor (nada é escrito antes de **Guardar**); **Transferir** obtém-no como ficheiro. |
| **Cópias automáticas** | Os ficheiros substituídos pelas últimas 5 escritas no projeto, incluindo o modelo e as definições do rádio. Escolha uma data: é mostrada a lista de ficheiros, e depois **Repor estes ficheiros** escreve-os. A calibração atual do rádio é mantida. |

Para a configuração:

![O histórico de um ficheiro](../EN/img/editor_history.jpg)

- São guardadas até **100 versões** por ficheiro, e nenhuma é eliminada antes de um ano.
- **Carregar** reabre uma versão; **Transferir** obtém-na como ficheiro.
- O trabalho não guardado fica como rascunho, incluindo o modelo e as definições do rádio, mesmo que o telemóvel feche a aplicação: é proposto na abertura seguinte.

O histórico fica no dispositivo, no navegador ou na aplicação que usa.

### Mudar de dispositivo

Cada dispositivo, e cada forma de abrir o editor, guarda as suas próprias definições e o seu histórico. Para os mudar:

1. no dispositivo antigo: **Projeto > Histórico > Configuração EdgeTX Switcher > Exportar o histórico**, e **Definições da ferramenta > Exportar**;
2. no novo: importe estes dois ficheiros.

Os seus projetos transportam-se com uma **Cópia de segurança completa (.tar.gz)**: no novo dispositivo, é o ponto de partida de um novo projeto.

## O registo

A roda dentada ⚙️, no extremo direito da barra superior, abre um painel sobre toda a página; torna-se então uma cruz, que o fecha. Em cima: a **língua** do editor, o livro 📖 (os manuais em linha, nessa língua) e a chave 🔧 (as definições da ferramenta). Em baixo à esquerda: a versão do editor.

No meio, o **registo**: todas as mensagens do editor, todas as perguntas com a resposta escolhida, e os ficheiros abertos, com data e só de leitura, os mais recentes em baixo. As falhas estão a cores. As últimas 1.000 linhas ficam no dispositivo; **Copiar** põe-nas na área de transferência, **Limpar o diário** apaga-as após confirmação.

![O registo](../EN/img/editor_journal.jpg)

## Sair

A **✕** da barra superior, na página Botões e na página Modelo, fecha o conjunto aberto e volta ao ecrã inicial.

Num computador, o pequeno pictograma de saída, na extremidade direita da barra superior, fecha o editor. Não existe num telemóvel ou tablet: o Android e o iOS mantêm a aplicação em memória, e o gesto próprio deles para fechar é melhor.

O editor pergunta sempre antes de fechar um conjunto ou de sair, mesmo quando está tudo guardado. A tecla Voltar de um telemóvel e a cruz da janela também perguntam. Se algo não estiver guardado, a pergunta é **Abandonar as alterações?**: **Ficar** (a escolha proposta) mantém-no na página para guardar; **Sair sem guardar** fecha o editor, e estas alterações perdem-se. Se o navegador não deixar a página fechar-se sozinha (um separador normal), uma mensagem di-lo: feche o separador. Ao fechar a janela pela sua própria cruz, a pergunta é a do navegador, cujo texto não pode ser alterado.

## Definições da ferramenta

A roda dentada ⚙️, no extremo direito da barra superior, e depois a chave 🔧 abrem as definições do editor. Não mudam nada no ficheiro do rádio. A ajuda de cada parte está atrás do **?** ao lado do título. Em baixo, mostram a versão do editor e a versão do EdgeTX Switcher que ele instala; o mesmo texto aparece ao passar sobre o nome da ferramenta, em cima à esquerda, e no registo. Por baixo: o endereço da página oficial e **Comunicar um problema** (ver [Comunicar um problema](#comunicar-um-problema)).

As definições estão recolhidas por tema. Toque numa linha para a abrir; o que está escolhido vem escrito no fim. A cruz em cima à direita fecha a janela das definições, como todas as outras janelas.

- **Visualização**: idioma, definições mostradas, texto grande, ajuda, fundo da pré-visualização;
- **Rádio e tamanhos de ecrã**: o rádio da pré-visualização, a forma das suas teclas, a pré-visualização em todos os tamanhos de ecrã;
- **Anúncios de voz**;
- **Projeto e ficheiros**: pasta do projeto, texto do ficheiro, cópia destas definições;
- **Ajuda e documentação**: manuais, visita guiada, atalhos de teclado, registo, comunicar um problema;
- **Versão da ferramenta**.

| Definição | Função |
| --- | --- |
| 🌐 **Idioma da ferramenta** | Idioma do editor: 14 idiomas, os mesmos do script do rádio e dos manuais (também na lista em cima à direita). No primeiro arranque é o do dispositivo. O árabe escreve-se da direita para a esquerda. O idioma das mensagens do rádio define-se nas definições gerais do ficheiro. |
| 🧩 **Definições mostradas** | **Completo**: todas as definições. **Simplificado**: ver [abaixo](#vista-simplificada). |
| 👓 **Texto grande**, **Ajuda sempre visível** | Dois interruptores, para todo o editor. A visita guiada e a lista de atalhos de teclado estão em **Ajuda e documentação**. |
| 🔘 **Forma das teclas por baixo do ecrã** | Cada forma é mostrada pelo seu desenho: redonda, quadrada, retângulos, retângulos verticais, setas ou forquilhas. A opção **Espaço ao centro** deixa um pequeno espaço entre as duas metades da fila (3 e 3 botões, ou 2 e 2 num rádio com 4 botões), para todas as formas. O exemplo mostra o resultado. Escolher um rádio define a forma e o espaço como nos seus botões, quando são conhecidos; pode mudá-los depois. |
| 💾 **Pasta do projeto** | Onde está o projeto aberto, e **Mudar** para abrir outro. Serve também para os anúncios e as imagens de fundo. |
| 🔊 **Anúncios de voz** | Liga os anúncios em TEST e regula o seu volume. |
| 🖼️ **Fundo da pré-visualização** | No início, o fundo do tema escolhido no rádio (`RADIO/radio.yml`), lido na pasta `THEMES` do projeto; se esse tema não estiver lá, a imagem do EdgeTX, como no rádio. Uma linha diz qual está a ser mostrada. Pode escolher outra imagem, ou nenhuma, para avaliar a legibilidade dos textos. As imagens do cartão SD são lidas depois de as definições abrirem, e depois conservadas: num telemóvel, a lista pode levar alguns segundos a encher da primeira vez. |
| 📐 **Rádio e tamanhos de ecrã** | O rádio da pré-visualização: 20 rádios, um por linha, ordenados por marca. Quando um projeto é aberto, é reconhecido pelas suas definições (`radio.yml`); um TX15 e um TX15 MAX são iguais aí, e a sua escolha é mantida. Pode escolher um rádio diferente do dos ficheiros abertos, para ver como fica a página nele: é desenhado logo, também na página Modelo, continua escolhido da próxima vez, e uma linha dá o caminho de volta. Os interruptores que os ficheiros abertos não têm são desenhados e nomeados a cinzento. **Ver a pré-visualização em todos os tamanhos de ecrã** mostra a página nos quatro tamanhos de ecrã do EdgeTX (só desenhados quando a abre). |
| 📤 **Cópia destas definições** | Exporta ou importa as definições da ferramenta, para outro dispositivo. |
| 🔄 **Versão da ferramenta** | **Procurar uma atualização**: só quando prime este botão, o editor pede à sua página oficial o número da última versão; nada mais é enviado. Se existir uma versão mais recente, **Atualizar agora** instala-a e reinicia o editor (o trabalho em curso é mantido). Uma cópia offline (zip) remete para a página de transferência. |

### Vista simplificada

A vista **Simplificado** mostra as definições habituais e recolhe as outras. Escolhe-se nas definições da ferramenta, e fica escolhida neste dispositivo.

- **Página Botões**: em cada quadro, as definições menos habituais estão sob uma só linha, **Opções avançadas**. A linha nomeia as que o seu ficheiro usa; um clique abre-as.
- **Página Modelo**: são mostradas dez partes. **Mais partes** abre as outras (interruptores lógicos, entradas, misturas, saídas, modos de voo, variáveis, funções especiais, ficheiro completo). Uma parte com uma alteração em espera continua visível.

Nada é retirado ou mudado nos seus ficheiros, e um ponto a verificar numa definição recolhida abre-a.

## Atalhos de teclado

| Tecla | Ação |
| --- | --- |
| Ctrl+S | Guardar |
| Ctrl+Shift+S | Exportar uma cópia para… |
| Ctrl+O | Menu Projeto |
| Ctrl+Z / Ctrl+Y | Anular / refazer (páginas Botões e Modelo) |
| Ctrl+, | Definições da ferramenta |
| E / T | Modo EDIT / TEST |
| PageUp / PageDown | Página anterior / seguinte |
| 1 … 6 | EDIT: escolher SW1 a SW6; TEST: premir |
| ← → | TEST: página anterior / seguinte; num intervalo selecionado: valor anterior / seguinte |
| F | TEST: mostrar o menu Footer |
| V | Abrir a verificação |
| H | Histórico |
| Enter | Confirmar o agrupamento em curso |
| Esc | Fechar, desselecionar, cancelar o agrupamento em curso |
| ? | Lista de atalhos |

Num Mac, Ctrl é a tecla ⌘.

## Atualizar, desinstalar

**Atualizar a aplicação.** Instalada a partir da página do editor, atualiza-se sozinha quando é aberta com Internet. Antes de cada escrita (Guardar, Exportar, Cópia de segurança completa), verifica também se é a última versão, e propõe a atualização se for preciso, sem perder o seu trabalho. Para verificar logo, use **Procurar uma atualização** nas definições da ferramenta. As novas versões estão na [página de transferência](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest). Instalada a partir do ficheiro zip: substitua `index.html` na pasta da aplicação pela nova versão, inicie o lançador uma vez e depois abra a aplicação. As suas definições e o seu histórico são mantidos.

**Desinstalar.** Na aplicação, abra o menu ⋮ e depois **Uninstall** (num telemóvel: pressão longa no ícone, depois **Uninstall** ou **Retirar**). Se usou o ficheiro zip, elimine também a sua pasta. Os seus ficheiros de modelo no rádio não são tocados.

## Perguntas frequentes

**É precisa uma ligação à Internet?** Não para trabalhar: o editor funciona inteiramente no seu dispositivo, e o script EdgeTX Switcher que instala é o que traz consigo. Antes de escrever, só lê na Internet o número da sua última versão, para se atualizar se for preciso; nada é enviado. Sem ligação, escreve na mesma e di-lo. A página Anúncios transfere também o seu motor de voz, uma só vez e a seu pedido; os seus anúncios não são enviados.


**O meu ficheiro não aparece no rádio.** Verifique que está em `/SCRIPTS/SWPAGE/`, que tem exatamente o nome do modelo, e depois reinicie o rádio.

**«Guardar» está a cinzento.** Nenhum projeto está aberto: crie um, ou abra um.

**O modelo do rádio não é o do editor.** Use **Projeto > Atualizar a partir do rádio**: o conjunto do rádio é escrito logo no projeto, que fica igual ao rádio.

**A cópia para o rádio mostra uma diferença em `radio.yml`.** O editor mostra cada definição diferente. Quando o rádio tem definições mais recentes (fundo, anúncio de arranque…), escolha **Keep the settings of the destination**, ou importe primeiro do rádio. Quando só muda a forma como o ficheiro está escrito, isso é dito e nada é escrito.

**A minha pasta não é reconhecida.** Escolha a raiz do cartão, a que contém `MODELS` e `SCRIPTS`. No rádio ligado por USB, é a própria unidade. Um projeto precisa de uma estrutura de rádio reconhecida; para uma cópia, pode usar-se outra pasta mesmo assim.

**Onde estão as versões antigas substituídas no rádio?** Em `/SCRIPTS/SWPAGE/BACKUP/` no cartão, como arquivos `.zip` (os últimos 5). Para as repor: **Projeto > Histórico > Cópias automáticas**.

**O editor diz que uma escrita não terminou.** O rádio foi desligado ou a aplicação fechada durante uma escrita. Escolha **Repor como antes** e guarde de novo.

**Os meus trims são para voar: o editor pode desativá-los?** Não, exceto os que o seu ficheiro nomeia para mudar de página ou mostrar o menu Footer, e a confirmação di-lo. Até à versão 0.12.0, um ficheiro sem linha `PAGE_PREV` / `PAGE_NEXT` desativava também o trim dos ailerons ao guardar. Para o repor: parte **Modos de voo** do modelo, em Escrita, **Alterar** no modo, e escolha «own» para este trim.

**O histórico desapareceu.** Pertence a cada navegador e a cada forma de abrir o editor. Abra o editor como de costume, ou importe um histórico exportado.

**Posso continuar a mudar o ficheiro à mão?** Sim. O editor mantém os seus comentários e só reescreve as linhas mudadas. O [manual do utilizador](MANUAL.md) descreve cada linha do ficheiro.

## Comunicar um problema

Os problemas, perguntas e ideias escrevem-se na página do projeto, no GitHub: [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). É precisa uma conta gratuita do GitHub. Escreva em **inglês ou francês**.

1. No editor, abra a roda dentada ⚙️ > 🔧 e depois **Comunicar um problema**.
2. Prima **Copiar as informações**: são copiados os números de versão, o navegador e o registo. Contêm os nomes dos seus ficheiros e modelos, nada mais.
3. Prima **Abrir o GitHub**, escolha o tipo de relatório, descreva o que fez, o que esperava e o que aconteceu, e cole a informação.

O próprio editor nunca envia nada: é o utilizador que escolhe o que publica. Os relatórios são públicos, por isso não inclua nada pessoal. Acrescentar o seu ficheiro de definições (`/SCRIPTS/SWPAGE/<model>.txt`) ou uma fotografia do ecrã ajuda muitas vezes.

## Histórico das versões

O histórico é mantido em inglês: [Version history](../EN/EDITOR.md#version-history).
