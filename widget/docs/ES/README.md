# EdgeTX Switcher — Español

> Esta guía rápida se tradujo con ayuda de IA y no la ha revisado un hablante nativo. Los manuales completos existen también en español ([uso](MANUAL.md), [editor](EDITOR.md)); en caso de duda, el inglés y el francés son la referencia.

Varias páginas de funciones para los seis botones iluminados SW1 a SW6 de su radio color EdgeTX, y un editor visual (EdgeTX Switcher Config) para configurarlas desde un ordenador, un móvil o una tableta. Libre y de código abierto (GPL-3.0). Probado de verdad en una RadioMaster TX15 MAX (EdgeTX 2.12.5).

🔒 **Sus archivos y sus ajustes nunca salen de su dispositivo.** No se envía nada por Internet. La dirección del editor se usa una sola vez para obtenerlo; después funciona sin conexión: https://edgetx-switcher.github.io/

## 1. Instalar el editor (una sola vez)

Abra **https://edgetx-switcher.github.io/** y siga los pasos de su dispositivo:

- **Ordenador (Chrome o Edge)**: icono de instalación a la derecha de la barra de direcciones, o menú del navegador → «Instalar página como aplicación».
- **Android (Chrome)**: menú ⋮ → «Instalar aplicación».
- **iPhone e iPad (Safari)**: Compartir → «Añadir a pantalla de inicio». Límite de Apple: Safari no puede escribir en la tarjeta SD. El editor descarga entonces los archivos; cópielos en la tarjeta con la app Archivos o con un ordenador.
- **Mac (Safari 17 o posterior)**: menú Archivo → «Añadir al Dock».
- Firefox no instala páginas web: use la versión sin conexión (`EdgeTX-Switcher-Config-App_v<versión>.zip`) de la [página de descarga](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest).

> ⚠️ **¿Ha abierto la página desde Facebook, Messenger u otra aplicación?** Desde ahí no se puede instalar el editor. Toque **⋮** y luego **Abrir en un navegador externo**, o copie la dirección en Chrome (Safari en un iPhone).

## 2. Instalar en la radio

El editor hace toda la instalación: no hay nada que ajustar en la radio. ([Instalación en la radio](MANUAL.md#instalación-en-la-radio))

1. Conecte la radio por USB (modo **Almaz. USB (SD)**), toque **Nuevo proyecto** y elija la radio: el editor copia sus archivos en su dispositivo.
2. Abra su proyecto en EdgeTX Switcher Config, prepare sus botones y elija **Guardar · Exportar > Guardar**.
3. La primera vez, elija dónde poner EdgeTX Switcher **en la radio** (vea la imagen) y confirme.
4. Conecte la radio por USB (modo **Almaz. USB (SD)**), luego **Guardar · Exportar > Exportar una copia a…** y elija la radio. El editor lee primero sus ajustes: si algo impide la instalación, dice qué hay que cambiar y no escribe nada.
5. Al final de la copia, el editor dice en qué pantalla de la radio están sus botones. Expulse la radio, desconéctela, deslice hasta esa pantalla y siga con [Comprobar](MANUAL.md#-comprobar).

¿No quiere usar el editor? Vea [Anexo: instalación a mano](MANUAL.md#anexo-instalación-a-mano).

## Antes de volar

⚠️ Pruebe siempre en tierra, con las hélices retiradas. Mantenga el armado en un interruptor físico de la radio. El modo de selector de 6 posiciones es experimental.

## Ayuda

- Manuales completos: [Manual de uso](MANUAL.md) · [Manual del editor](EDITOR.md)
- Referencia: [English — User manual](../EN/MANUAL.md) · [English — Editor manual](../EN/EDITOR.md) · [Français — Manuel d’utilisation](../FR/MANUAL.md) · [Français — Manuel de l’éditeur](../FR/EDITOR.md)
- Problemas, ideas e informes sobre otras radios: página [Issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues/new/choose) (escriba en inglés o en francés).
