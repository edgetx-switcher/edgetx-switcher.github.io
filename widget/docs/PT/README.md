# EdgeTX Switcher — Português

> Este guia rápido foi traduzido com ajuda de IA e não foi revisto por um falante nativo. Os manuais completos existem também em português ([utilização](MANUAL.md), [editor](EDITOR.md)); em caso de dúvida, o inglês e o francês são a referência.

Várias páginas de funções para os seis botões iluminados SW1 a SW6 do seu rádio colorido EdgeTX, e um editor visual (EdgeTX Switcher Config) para configurá-las a partir de um computador, telemóvel ou tablet. Livre e de código aberto (GPL-3.0). Testado a sério num RadioMaster TX15 MAX (EdgeTX 2.12.5).

🔒 **Os seus ficheiros e as suas definições nunca saem do seu dispositivo.** Nada é enviado pela Internet. O endereço do editor é usado uma só vez para o obter; depois funciona sem ligação: https://edgetx-switcher.github.io/

## 1. Instalar o editor (uma só vez)

Abra **https://edgetx-switcher.github.io/** e siga os passos do seu dispositivo:

- **Computador (Chrome ou Edge)**: ícone de instalação à direita da barra de endereços, ou menu do navegador → «Instalar página como aplicação».
- **Android (Chrome)**: menu ⋮ → «Instalar aplicação».
- **iPhone e iPad (Safari)**: Partilhar → «Adicionar ao ecrã principal». Limite da Apple: o Safari não pode escrever no cartão SD. O editor descarrega então os ficheiros; copie-os para o cartão com a app Ficheiros ou com um computador.
- **Mac (Safari 17 ou mais recente)**: menu Ficheiro → «Adicionar ao Dock».
- O Firefox não instala páginas web: use a versão offline (`EdgeTX-Switcher-Config-App_v<versão>.zip`) da [página de transferência](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest).

> ⚠️ **Abriu a página a partir do Facebook, do Messenger ou de outra aplicação?** Daí não é possível instalar o editor. Toque em **⋮** e depois em **Abrir num navegador externo**, ou copie o endereço para o Chrome (Safari no iPhone).

## 2. Instalar no rádio

O editor faz toda a instalação: não há nada a definir no rádio. ([Instalação no rádio](MANUAL.md#instalação-no-rádio))

1. Ligue o rádio por USB (modo **USB Storage (SD)**), toque em **Novo projeto** e escolha o rádio: o editor copia os ficheiros dele para o seu dispositivo.
2. Abra o seu projeto no EdgeTX Switcher Config, prepare os botões e escolha **Guardar · Exportar > Guardar**.
3. Da primeira vez, escolha onde pôr o EdgeTX Switcher **no rádio** (ver a imagem) e confirme.
4. Ligue o rádio por USB (modo **USB Storage (SD)**), depois **Guardar · Exportar > Exportar uma cópia para…** e escolha o rádio. O editor lê primeiro as suas definições: se algo impedir a instalação, diz o que mudar e não escreve nada.
5. No fim da cópia, o editor diz em que ecrã do rádio estão os seus botões. Ejete o rádio, desligue-o do cabo, deslize até esse ecrã e continue em [Verificar](MANUAL.md#-verificar).

Não quer usar o editor? Ver [Anexo: instalação à mão](MANUAL.md#anexo-instalação-à-mão).

## Antes de voar

⚠️ Teste sempre em terra, sem hélices. Mantenha o armamento num interruptor físico do rádio. O modo com seletor de 6 posições é experimental.

## Ajuda

- Manuais completos: [Manual de utilização](MANUAL.md) · [Manual do editor](EDITOR.md)
- Referência: [English — User manual](../EN/MANUAL.md) · [English — Editor manual](../EN/EDITOR.md) · [Français — Manuel d’utilisation](../FR/MANUAL.md) · [Français — Manuel de l’éditeur](../FR/EDITOR.md)
- Problemas, ideias e relatórios sobre outros rádios: página [Issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues/new/choose) (escreva em inglês ou em francês).
