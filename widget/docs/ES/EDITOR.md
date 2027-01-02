# EdgeTX Switcher Config — Manual del editor

Versión 0.26.3

> Este manual se tradujo con ayuda de IA y no lo ha revisado un hablante nativo. En caso de duda, los manuales en [inglés](../EN/EDITOR.md) y en [francés](../FR/EDITOR.md) son la referencia. Los nombres de los menús de EdgeTX se dejan en inglés. Las imágenes muestran el editor en inglés.

**Ajuste EdgeTX Switcher viendo la pantalla de su radio.** EdgeTX Switcher Config trabaja sobre un proyecto: una copia de los archivos de su radio, guardada en su dispositivo. Usted cambia la configuración, el modelo EdgeTX y los ajustes de la radio con un clic; él lo guarda todo junto y luego lo escribe en la radio. También puede instalar el script y completar el modelo EdgeTX. Funciona en ordenador y en móvil, sin conexión a Internet.

**Sus archivos y sus ajustes nunca salen de su dispositivo. No se envía nada por Internet.** El editor funciona por completo sin conexión, incluso en modo avión. Antes de escribir, solo lee el número de su última versión, para actualizarse si hace falta.

**Contenido**

1. [En pocas palabras](#en-pocas-palabras)
2. [Instalar el editor](#instalar-el-editor)
3. [Primeros pasos](#primeros-pasos)
4. [Modo TEST](#modo-test)
5. [Modo EDIT](#modo-edit)
6. [Anuncios](#anuncios)
7. [El modo táctil y la barra superior](#el-modo-táctil-y-la-barra-superior)
8. [Radios con selector de 6 posiciones](#radios-con-selector-de-6-posiciones)
9. [Comprobar](#comprobar)
10. [El proyecto](#el-proyecto)
11. [El menú Proyecto](#el-menú-proyecto)
12. [Guardar o exportar](#guardar-o-exportar)
13. [El modelo EdgeTX](#el-modelo-edgetx)
14. [Unir un mando a una necesidad](#unir-un-mando-a-una-necesidad)
15. [Unir los botones a los canales](#unir-los-botones-a-los-canales)
16. [El control en tierra](#el-control-en-tierra)
17. [Leer un modelo EdgeTX completo](#leer-un-modelo-edgetx-completo)
18. [Perfiles preparados](#perfiles-preparados)
19. [Historiales](#historiales)
20. [El registro](#el-registro)
21. [Salir](#salir)
22. [Ajustes de la herramienta](#ajustes-de-la-herramienta)
23. [Atajos de teclado](#atajos-de-teclado)
24. [Actualizar, desinstalar](#actualizar-desinstalar)
25. [Preguntas frecuentes](#preguntas-frecuentes)
26. [Comunicar un problema](#comunicar-un-problema)
27. [Historial de versiones](#historial-de-versiones)

## En pocas palabras

| | |
| --- | --- |
| 👀 **Se ve el resultado** | La vista previa copia la pantalla de la radio píxel a píxel, con las mismas fuentes y la misma disposición. |
| 🎮 **Se prueba antes de volar** | En modo TEST, los botones, las páginas, el menú Footer, el bloqueo y el modo táctil reaccionan como en la radio, anuncios de voz incluidos. |
| ✅ **Se guarda sin errores** | El archivo se comprueba exactamente como en la radio, con los mismos mensajes. El modelo EdgeTX también se comprueba. |
| 💾 **Todo va junto** | El editor trabaja sobre un proyecto, una copia de los archivos de la radio: EdgeTX Switcher, su configuración, el modelo EdgeTX, los ajustes de la radio y los archivos usados se leen, se guardan y se copian juntos, nunca a medias. |
| 🧩 **La instalación se hace por usted** | Botones SW1 a SW6, interruptores lógicos, funciones especiales, pantalla de los botones y barra superior los ajusta el editor, sin tocar lo que usted ha ajustado a mano. |
| 🔌 **Un mando, una necesidad** | Usted une un interruptor a «Arm», «Modo de vuelo» o «Flaps» con un cable; el editor escribe los interruptores lógicos y los canales. |
| 🔗 **Los botones se vinculan a los canales** | El editor dice qué envía cada botón, escribe las mezclas por usted y da los rangos que hay que introducir en el controlador de vuelo. |
| 🛬 **Se comprueba en tierra con una hoja** | Todo lo que hace el modelo, línea por línea, con los valores esperados y casillas para marcar. |
| 🕒 **No se pierde nada** | Cada apertura y cada guardado conservan una versión con fecha; un registro guarda todos los mensajes. |
| 📝 **Su archivo sigue siendo suyo** | Solo cambian las líneas modificadas; sus comentarios se conservan. |

El editor es opcional: el archivo de configuración sigue siendo texto sin formato, que cualquier editor de texto puede cambiar. Todo funciona localmente, en su dispositivo.

## Instalar el editor

> 🔒 **Sus archivos y sus ajustes nunca salen de su dispositivo. No se envía nada por Internet.**
> El editor se instala una vez y después funciona sin conexión, incluso en modo avión.

Cuando el navegador lo ofrece, la página de inicio también muestra el botón **Instalar la aplicación**.

Hay dos formas de instalarlo, a su elección:

| | |
| --- | --- |
| 🌐 **Desde la página del editor** (lo más sencillo) | La dirección de Internet se usa **una sola vez**, para obtener el editor, como una descarga. Después se abre desde su icono, sin Internet. Sus archivos nunca pasan por Internet. |
| 📦 **Desde el archivo zip** (100% sin conexión) | Para no usar nunca una dirección de Internet: descarga `EdgeTX-Switcher-Config-App.zip` una vez y todo lo demás ocurre en su ordenador. |

**Dirección del editor:** [https://edgetx-switcher.github.io/](https://edgetx-switcher.github.io/)  
**Probar enseguida, sin instalar nada:** [https://edgetx-switcher.github.io/#demo](https://edgetx-switcher.github.io/#demo) abre el ejemplo en TEST.  
Totalmente sin conexión: `EdgeTX-Switcher-Config-App.zip` en la [página de descargas](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest).

**¿Qué dispositivo tiene?** Siga su parte, justo debajo.

| Dispositivo | Parte que debe seguir |
| --- | --- |
| 🤖 Móvil o tableta **Android** | «Móvil o tableta Android» |
| 📱 **iPhone** o **iPad** | «iPhone o iPad» |
| 🪟 Ordenador **Windows**, 🍎 **Mac** o 🐧 **Linux** | «Ordenador: desde la página del editor» u «Ordenador: 100% sin conexión» |

Navegador recomendado: **Google Chrome** o **Microsoft Edge**. Son los únicos que escriben directamente en la tarjeta SD de la radio. Los demás también funcionan, pero no dan acceso a las carpetas (véase [Sin acceso a las carpetas](#sin-acceso-a-las-carpetas)).

Los nombres de los menús pueden variar un poco según la versión del navegador.

> ⚠️ **¿Ha abierto la página desde Facebook, Messenger u otra aplicación?** Desde ahí no se puede instalar el editor. Toque **⋮** y luego **Abrir en un navegador externo**, o copie la dirección en Chrome (Safari en un iPhone).

### Móvil o tableta Android

1. Abra **Chrome** y escriba la dirección del editor.
   ➜ Aparece el editor.
2. Toque el menú **⋮** (tres puntos, arriba a la derecha).
3. Toque **Install app** (o **Add to Home screen**) y luego **Install**.
   ➜ El icono **Switcher Config** aparece en la pantalla de inicio.

![Instalar el editor en Android](../EN/img/install_android.jpg)

Eso es todo. A partir de ahora, abra el editor tocando su icono: se abre a pantalla completa y funciona sin Internet.

En el móvil, las copias de seguridad completas y las fichas llegan a la carpeta **Descargas**.

**Sin dirección de Internet:** copie `index.html` en el móvil, por ejemplo en Downloads, y ábralo con Chrome desde el administrador de archivos.

**Más espacio para la pantalla de la radio:**
- el botón **⛶ Full screen**, en la barra superior, oculta la barra de direcciones del navegador y la barra del móvil; el mismo botón (o el gesto Atrás) sale de ese modo;
- las pestañas **Global · Footer · Estado** solo se muestran cuando la página está arriba del todo: desaparecen en cuanto baja unos píxeles y vuelven al subir al principio; la barra superior queda siempre visible;
- la barra solo conserva los botones de acción, que se reparten su ancho, incluso con texto grande: el modelo, su carpeta y su estado (guardado o no) están en una línea justo debajo de la barra, y el idioma, la documentación, el registro y los ajustes de la herramienta están detrás del engranaje ⚙️; un punto naranja en **Guardar · Exportar** indica cambios sin guardar;
- las ayudas largas se resumen en unas palabras seguidas de un **?**: tóquelo para leer la ayuda completa.

**Acceso al proyecto en Android.** Chrome en Android vuelve a pedir el acceso a la carpeta del proyecto cada vez que se abre el editor: es una regla de seguridad del navegador que el editor no puede quitar. Por eso, en la página de inicio, un toque en **Reanudar** autoriza la carpeta y reabre su trabajo: el modelo, su imagen de fondo y los cambios aún sin guardar.

Un dedo sobre las teclas SW1 a SW6 desplaza la página, como en cualquier otra parte. Una pulsación larga sobre una tecla la copia.

![El editor en un móvil](../EN/img/editor_phone.jpg)

### iPhone o iPad

1. Abra **Safari** y escriba la dirección del editor.
   ➜ Aparece el editor.
2. Toque el botón **Share** (un cuadrado con una flecha hacia arriba).
3. Toque **Add to Home Screen** y luego **Añadir**.
   ➜ El icono **Switcher Config** aparece en la pantalla de inicio.

![Instalar el editor en iPhone o iPad](../EN/img/install_iphone.jpg)

Eso es todo. A partir de ahora, abra el editor tocando su icono.

En iPhone y iPad, el navegador no da acceso a las carpetas: el editor conserva sus proyectos dentro de la aplicación. Para escribir un proyecto en la radio, haga una **Copia de seguridad completa (.tar.gz)** y copie su contenido en la tarjeta SD con un ordenador (véase [Sin acceso a las carpetas](#sin-acceso-a-las-carpetas)).

En iPhone y iPad solo funciona la página del editor: estos dispositivos no abren el editor desde un archivo. Todavía no se ha probado en un iPhone o iPad real; si algo no funciona, comuníquelo.

### Ordenador: desde la página del editor

1. Abra **Chrome** o **Edge** y escriba la dirección del editor.
   ➜ Aparece el editor.
2. Haga clic en **Instalar la aplicación**, en la parte superior del editor, o en el pequeño icono de instalación a la derecha de la barra de direcciones.
3. Confirme con **Install**.
   ➜ El editor se abre en su propia ventana y su icono aparece en el menú Inicio, en el Dock o en el escritorio.

![Instalar el editor en un ordenador](../EN/img/install_desktop.jpg)

Eso es todo. A partir de ahora, abra el editor desde su icono, con o sin Internet. Recuerda sus ajustes, la carpeta de su tarjeta SD y sus destinos.

En un Mac, Safari también puede instalarlo (menú **Archivo** > **Add to Dock**), pero solo Chrome y Edge escriben directamente en la tarjeta SD.

### Ordenador: 100% sin conexión

1. **Extraiga** `EdgeTX-Switcher-Config-App.zip`:
   - **Windows**: clic derecho en el archivo zip > **Extract All…** y abra la carpeta nueva;
   - **Mac**: doble clic en el archivo zip: aparece una carpeta al lado.
2. **Inicie el editor:**
   - **Windows**: doble clic en **Start EdgeTX Switcher Config (Windows).bat**.
     Si Windows muestra «Windows protected your PC» (Windows protegió su PC), haga clic en **More info** y luego en **Run anyway**. Este mensaje aparece porque el archivo es gratuito y no está firmado por una empresa; solo inicia el editor en este ordenador.
   - **Mac**: clic derecho en **Start EdgeTX Switcher Config (Mac).command** y luego **Abrir** (solo la primera vez). Si el Mac sigue negándose, abra **System Settings** > **Privacy & Security** y haga clic en **Open Anyway**. Se necesita Python 3: si falta, la ventana lo dice; use entonces la página del editor.
   - **Linux**: ejecute `start-linux.sh` (se necesita Python 3).
   ➜ Se abre una pequeña ventana negra: déjela abierta. El editor se abre entonces en Chrome o Edge.
3. Haga clic en **Instalar la aplicación**, en la parte superior del editor, y luego en **Install**.
   ➜ El editor se abre en su propia ventana y su icono aparece en el menú Inicio, en el Dock o en el escritorio.

![El aviso de Windows en el primer inicio](../EN/img/install_smartscreen.jpg)

Eso es todo. A partir de ahora, abra el editor desde su icono: ya no necesita la ventana negra. Al pequeño servidor del lanzador solo se puede acceder desde este ordenador.

### Comprobar que nada pasa por Internet

Tras la instalación, desactive el Wi-Fi (o active el modo avión) y abra el editor desde su icono: funciona con normalidad. El editor no usa ningún servicio en línea: ni estadísticas, ni publicidad, ni cuenta. Lo único que lee en Internet es el número de su última versión, antes de cada escritura, para mantenerse al día. El sitio que aloja la página del editor solo ve que la página se ha abierto, como cualquier página; nunca ve sus archivos. La página Anuncios descarga además su motor de voz, una sola vez y a petición suya; sus anuncios no se envían.

### Sin instalar nada

En un ordenador, un doble clic en `index.html` abre el editor en el navegador. Es práctico para probarlo. En ese caso, el navegador vuelve a pedir el acceso a la carpeta del proyecto cada vez.

### Si la instalación no funciona

- **No veo «Instalar la aplicación».** Use Chrome o Edge (Safari en iPhone y iPad). En Android, busque en el menú **⋮**. Quizá el editor ya esté instalado: busque su icono.
- **El archivo .bat dice que hay que extraer el zip.** El zip no se ha extraído: clic derecho en el archivo zip > **Extract All…** e inicie el archivo .bat desde la carpeta nueva.
- **He cerrado la ventana negra.** La aplicación instalada funciona sin ella. Antes de instalar, basta con volver a iniciar el lanzador.
- **El lanzador dice que el puerto ya está ocupado.** Otro programa usa el puerto 8765. Ciérrelo y vuelva a iniciar el lanzador.

## Primeros pasos

**Un proyecto es una copia de trabajo de los archivos de su radio, guardada en su dispositivo.** Reúne tres cosas que siempre van juntas: la estructura de la tarjeta SD, el modelo EdgeTX y la configuración EdgeTX Switcher. Usted trabaja en el proyecto y luego lo escribe en la radio. El editor nunca trabaja directamente en la radio.

La primera vez, toque **Nuevo proyecto**:

| Paso | |
| --- | --- |
| **1. Estructura de partida** | La radio conectada por USB, una carpeta del dispositivo (la estructura de Companion, una copia de la tarjeta SD) o una copia de seguridad completa. El editor comprueba que es realmente la estructura de una radio. No se cambia nada en ella. |
| **2. Modelo y configuración** | El modelo EdgeTX: se propone el elegido en la radio; **Modelo nuevo…** crea uno. Su configuración: conserve la de la estructura, o reemplácela por un perfil (quad, tinywhoop, avión, planeador, helicóptero, coche…) o por ajustes vacíos. |
| **3. Carpeta del proyecto** | Una carpeta vacía de este dispositivo: puede crear una en la ventana que se abre. Se rechaza una carpeta que ya contiene archivos, o la raíz de un disco o de una tarjeta. |

Los pasos se hacen uno tras otro; **Cambiar** vuelve a un paso ya hecho. **Crear el proyecto** copia después los archivos, los relee y los compara. Se dejan fuera los registros, las capturas de pantalla, los firmwares y las voces de los otros idiomas.

¿Ya tiene la estructura de una radio en una carpeta de este dispositivo, por ejemplo la de Companion? **Abrir un proyecto** la abre tal cual.

![La pantalla de inicio del editor](../EN/img/editor_home.jpg)

![Nuevo proyecto](../EN/img/editor_steps.jpg)

**Las veces siguientes.** Un botón grande **Reanudar** muestra el modelo y la fecha: lo reabre todo, incluidos los cambios aún sin guardar. Debajo, **Carpeta del proyecto** muestra dónde está el proyecto, y **Cambiar** abre otro.

**La ruta de la carpeta.** Un navegador solo da al editor el nombre de una carpeta, nunca su ruta. En un ordenador, toque el lápiz junto a la carpeta y pegue una vez su ruta completa: el editor comprueba que lleva a esa carpeta, la conserva en este dispositivo y la muestra en todas partes. Un símbolo distingue la raíz de una tarjeta o de un disco de una simple carpeta.

![Reanudar](../EN/img/editor_resume.jpg)

**En qué está trabajando.** El modelo, el proyecto y la mención «guardado» o «sin guardar» están siempre a la vista, en la página Botones y en la página Modelo: junto al nombre en la barra superior, o en una línea justo debajo en un móvil y en una ventana estrecha. Toque esa línea para abrir el menú **Proyecto**.

Más tarde, todo está en los dos menús de la barra superior, **Proyecto** y **Guardar · Exportar**, los mismos en la página Botones y en la página Modelo. Una copia de seguridad completa soltada sobre la página se convierte en el punto de partida de un nuevo proyecto; un archivo suelto no se abre, porque va con su modelo y su estructura. La primera vez, una breve visita guiada presenta la pantalla; se puede volver a ver desde los ajustes de la herramienta.

Para llegar a la tarjeta SD, conecte la radio por USB y elija el modo **USB Storage** en la radio: la tarjeta aparece como una memoria USB.

**Un proyecto nunca está en la raíz de una tarjeta o de un disco.** Es una carpeta de su dispositivo. Si elige la propia radio, el editor propone hacer de ella un nuevo proyecto. También comprueba que la carpeta elegida es realmente la estructura de una radio (archivo `edgetx.sdcard.version`, carpetas `MODELS`, `SCRIPTS`…); si no, la rechaza y lo dice. Véase [El proyecto](#el-proyecto).

**La pantalla de trabajo** se lee de izquierda a derecha:

- a la izquierda, las **páginas** en miniatura;
- en el centro, las **teclas** de la radio y la **pantalla** de la radio;
- a la derecha, las pestañas **Global**, **Footer**, **Estado** (y **Barra** en modo táctil) y, después, los **ajustes** del elemento elegido.

En un móvil o en una ventana estrecha, estas pestañas (**Global**, **Footer**, **Estado**, **Barra**) están encima de las páginas.

La **radio** se reconoce sola al abrir un proyecto. Para elegir otra, haga clic en su nombre, bajo el nombre del archivo (o ⚙️ > 🔧 > **Radio y tamaños de pantalla**): cada radio tiene su propia línea, incluso si dos radios tienen la misma pantalla. La vista previa toma el tamaño de su pantalla, y las teclas toman la forma de sus botones cuando se conoce ([detalles](#ajustes-de-la-herramienta)).

Cada ajuste tiene una ayuda de una frase tras un pequeño **?**, con un enlace a la parte del manual. El **Texto grande** (texto grande) y la ayuda siempre visible se activan en los ajustes de la herramienta.

## Modo TEST

El archivo se abre en modo **TEST** (en verde). En la vista previa, una insignia verde **T** arriba a la izquierda de la barra superior, en lugar del logotipo EdgeTX de la radio, recuerda el modo; en EDIT, parpadea una **E** roja. El resto de la barra sigue visible. La pantalla reacciona como la de la radio: pruebe sus ajustes antes de copiarlos.

![Modo TEST](../EN/img/editor_simulation.jpg)

| Para… | Haga… |
| --- | --- |
| Pulsar un botón | Haga clic en su tecla o en su casilla, o pulse de 1 a 6 en el teclado. |
| Cambiar de página | Haga clic en las flechas bajo la pantalla, o use ← y → en el teclado. |
| Mostrar el menú Footer | Active el interruptor **Footer** (el nombre de cada interruptor está escrito justo encima). |
| Oír los anuncios | Active el interruptor **Audio**. Los anuncios son los de los botones y las páginas; los nombres de la tabla de estado son textos, tanto en la radio como aquí, y no se dicen. Los de las funciones Play track y de los [scripts Lua del modelo](#los-scripts-lua-del-modelo) se oyen siempre: tampoco en la radio los corta el interruptor `MUTE`. |
| Oír y ver los pitidos | Mire el altavoz **Pitidos**, a la derecha de **Armado**: se enciende con cada pitido de la radio (véase [más abajo](#los-pitidos)). |
| Manejar la prueba con la radio real | Conéctela por USB, en modo Joystick (véase [más abajo](#la-radio-real)). |
| Probar el bloqueo en vuelo | Active el interruptor **Armado**. Si el candado está cerrado, se muestra LOCKED y los botones quedan bloqueados; si solo los trims cambian de página, las flechas dejan de hacerlo. |
| Cambiar la tabla de estado | Mueva los rangos de los canales bajo la pantalla (o ← y → cuando hay un rango seleccionado). |
| Mover un stick | Arrastre su dibujo bajo la pantalla, si la radio tiene LED alrededor de los sticks (véase [más abajo](#los-sticks-y-sus-led)), o use la parte **TEST** de la página **Modelo**. |
| Simular la respuesta del dron | En **Telemetría simulada** (con la [confirmación por telemetría](#confirmación-por-telemetría) activada), toque un canal para que el dron deje de confirmarlo. |
| Volver al estado inicial | Haga clic en **Restablecer**. |

Bajo cada tecla se muestra el texto de su casilla, como en la radio.

**Se prueba una sola radio.** Cuando el conjunto tiene un modelo EdgeTX, este modo y la parte **TEST** de la página **Modelo** muestran la misma radio: armado, canales, menú Footer, sonido, página actual, botones pulsados y trims son iguales en ambos lados. Los canales se calculan con el modelo tal como quedará tras guardar.

- **Armado** y los rangos de los canales mueven los mandos del modelo: para armar un modelo cuyo armado pide SE abajo, SF pulsado y el gas a cero, el editor hace esos movimientos, y la página Modelo muestra SE abajo.
- Cuando un canal lo controla un botón de EdgeTX Switcher, su rango pulsa ese botón.
- Cuando ningún mando puede dar el valor pedido, el canal se **fuerza**: así consta bajo el rango y en la página Modelo, hasta que el modelo lo cambie o hasta **Restablecer**.

Sin modelo EdgeTX, el interruptor **Armado** y los rangos actúan solo sobre la pantalla.

Haga clic en **EDIT** para cambiar los ajustes.

### Los sticks y sus LED

Algunas radios tienen un anillo de LED alrededor de cada stick. EdgeTX los enciende con scripts Lua guardados en `/SCRIPTS/RGBLED/`, iniciados por las funciones especiales **RGB leds** del modelo o de la radio: color fijo, arcoíris, punto móvil, luz que sigue al stick…

![TEST: los sticks y sus LED, a cada lado de Reset](../EN/img/editor_leds.jpg)

- **Página Botones**: si la radio tiene estos LED y el modelo los usa, se dibuja un stick a cada lado de **Restablecer**.
- **Página Modelo**, parte **TEST**: los dos sticks se dibujan siempre, con sus trims; el anillo se enciende si la radio lo tiene.
- **Se ejecutan los scripts reales**, los del proyecto, 20 veces por segundo, como en la radio. Cuando un botón activa otra función especial, la luz cambia al instante. Si el proyecto no tiene esa carpeta, el editor usa los scripts que vienen con EdgeTX.
- **Mover un stick**: arrastre su dibujo; en el borde del anillo está al final de su recorrido. Doble clic o doble toque: vuelve al centro. Los cursores de la página Modelo y los canales lo siguen.
- Un script que no está en la tarjeta SD, o que se detiene por un error, se nombra bajo los sticks.

Radios para las que EdgeTX da la posición de los LED: RadioMaster TX15, TX15 MAX, GX15, GX10, TX16S MK3, FlySky ST16. En las Jumper T15 Pro, T18-H7 y T22, EdgeTX controla un solo color para el conjunto: el anillo es liso. A veces los anillos son opcionales: el editor muestra lo que pide el modelo, no lo que lleva su radio. Los colores se compararon con los del firmware EdgeTX 2.12.5 compilado a partir de sus fuentes, en más de 6000 ciclos, con los 21 scripts de EdgeTX.

### Los pitidos

El altavoz **Pitidos**, a la derecha del interruptor **Armado** en las páginas Botones y Modelo, está gris en reposo. Se enciende una vez por pitido: dos destellos rápidos para un pitido doble, tres para uno triple. El pitido se oye al mismo tiempo, con el tono y la duración de la radio.

| Qué pita | Detalles |
| --- | --- |
| **Mix warning** (Warning 1, 2 o 3 de una línea de mezcla) | 1, 2 o 3 pitidos cada 4 segundos mientras la línea actúa |
| Funciones **Play sound** | Los 16 sonidos de EdgeTX, con su repetición |
| **Trims** | En cada paso, en el centro y al final; un trim desactivado no pita |
| **Sticks y potenciómetros en el centro** | Si están elegidos en **Center beep**, en los ajustes del modelo en la radio |
| **Temporizadores** | Cuenta atrás y final; los temporizadores corren en TEST, y una zona **Temporizador** de la barra superior muestra su valor |

- **¿Por qué este pitido?** Pase el ratón sobre el altavoz o tóquelo: se explica el último pitido, por ejemplo «mix warning, CH8 BUZZER (1 beep)».
- Cuando el proyecto tiene un archivo de voz para un evento (`SYSTEM/midtrim.wav`, `mixwarn1.wav`, `timovr1.wav`…), la radio lo reproduce en lugar del pitido: el editor también.
- **Altavoz tachado**: el ajuste **Pitidos** de la radio está en «ninguno» o en «solo alertas» (parte **Ajustes de la radio**).
- El sonido se apaga en los ajustes de la herramienta; el altavoz sigue encendiéndose.
- No se simulan: las alertas de la radio (batería, telemetría perdida, comprobaciones al encender), el pitido de las teclas y de la pantalla, ni las vibraciones.

Los pitidos y los temporizadores se compararon con el firmware EdgeTX 2.12.5 compilado a partir de sus fuentes: más de 340 000 pitidos idénticos, en el mismo instante.

### La radio real

> ⚠️ **Experimental**: este modo es reciente. Se ha probado con una RadioMaster TX15 MAX.

Conectada por USB, su radio puede manejar la prueba: usted mueve sus sticks e interruptores, y las páginas Botones y Modelo lo siguen. No hay nada que instalar.

1. Abra su modelo en el editor y elija **TEST**.
2. Conecte la radio, encendida, por USB. En la radio, elija **USB Joystick (HID)**. Una radio solo tiene un modo por conexión: tras el modo Storage, desconéctela y vuelva a conectarla.
3. En la radio, elija el mismo modelo y mueva un stick. El interruptor **Radio**, a la derecha de **Pitidos**, se activa solo y una línea verde nombra la radio.

> ⚠️ **La radio sigue emitiendo.** Deje apagado el dron o el avión, o quítele las hélices.

![TEST: la radio real maneja; un botón que la radio no comunica tiene el número punteado](../EN/img/editor_usb.jpg)

En este modo, una radio EdgeTX solo envía sus canales. A partir del modelo, el editor encuentra los mandos que los producen:

| La radio envía | El editor encuentra |
| --- | --- |
| **CH1 a CH8**: su valor, de −100 a +100 % | La posición de sticks y potenciómetros, los interruptores y los botones que dan ese valor |
| **CH9 a CH32**: solo «por encima de cero» o no | El interruptor o el botón que hace pasar el canal de un lado al otro |
| Nada más: ni la página mostrada, ni la pulsación de SW1 a SW6, ni los trims | Un botón o un interruptor se encuentra por el canal que cambia; si no cambia ninguno, se pulsa en el editor |

- **Número punteado** bajo una tecla: la radio no comunica este botón, porque ningún valor recibido cambia al pulsarlo. Haga clic en él en el editor.
- **Lo que la radio dice de cada mando**: está escrito bajo los potenciómetros y los interruptores de la página **Modelo**, y resumido tras **Detalles**. Ejemplos: «reported only when it passes −90 % (CH12)» para un potenciómetro usado solo como umbral, cuya posición la radio no envía; «reported only with SF» para una combinación; «no comunicado por la radio» para un mando del que no depende ningún canal.
- **Menú Footer**: también se abre en el editor si su interruptor cambia un canal por sí solo. Si no, use el interruptor **Footer** del editor. Sus botones ◀ ▶ no cambian ningún canal: la radio no los comunica.
- **Último gesto recibido**: la línea verde dice lo que el editor acaba de encontrar, por ejemplo «SE↓ + SF (CH5)». Cuando varios mandos dan el mismo valor, elige el gesto más sencillo.
- **Aún no recibido**: en algunos dispositivos, un canal solo llega cuando se ha movido. Mueva una vez cada stick y cada interruptor.
- **Valor forzado**: ningún mando del modelo da el valor recibido. Compruebe que la radio está en el mismo modelo, con los mismos ajustes.
- **Sonidos**: la radio reproduce sus anuncios y pitidos, y el editor los suyos. Con la radio conectada, no se reproduce nada para los mandos ya movidos en ella. Para silenciar el editor, desactive **Reproducir también los anuncios y los pitidos en el editor** en **Detalles**; el altavoz **Pitidos** sigue encendiéndose.
- **Páginas**: un trim o una tecla que cambia de página en la radio no cambia las del editor, porque la radio no lo envía. Cámbielas en el editor, con las flechas o los trims de la página Modelo. Cuando el editor reconoce un botón pulsado en la radio, muestra la página de ese botón.
- **Retomar el control**: desactive el interruptor **Radio**. Mientras está activado, un mando que la radio mantiene no se puede mover en el editor.

Hace falta Chrome o Edge en un ordenador, o Chrome 156 (o posterior) en Android. En iPhone y iPad, un navegador no recibe la radio. El joystick USB del modelo debe estar en modo **Classic**, el ajuste inicial de EdgeTX.

Comprobado con los informes USB calculados por el firmware EdgeTX 2.12.5 compilado a partir de sus fuentes, leídos como lo hacen Chrome en Windows y Chrome en Android: 216 gestos en un quad, un tiny whoop, un ala volante, un planeador y un helicóptero, todos encontrados.

## Modo EDIT

En modo **EDIT** (en rojo), haga clic en lo que quiera cambiar: sus ajustes se abren a la derecha. La vista previa sigue cada cambio. Sobre la pantalla y las teclas, el puntero del ratón es un lápiz en EDIT y una mano en TEST. Este interruptor está en la barra superior, en el mismo lugar que Escritura / Lectura en la página Modelo; en un teléfono es **E** / **T**.

![Modo EDIT: ajustes del botón SW2](../EN/img/editor_edit.jpg)

### Páginas

Haga clic en una página de la columna izquierda. A la derecha se ajustan su nombre, su título, el número de botones por fila, sus indicadores de grupo y su sonido. Los botones **Antes**, **Después**, **Duplicar** y **Eliminar** mueven, copian o eliminan la página.

Cuando añade una segunda página y aún nada cambia de página, el editor añade las dos flechas al menú Footer (mantener SF y pulsar SW1 o SW6) y lo dice. Nunca se usa un trim sin que usted lo elija.

**Con el ratón o un dedo**, arrastre una miniatura (con el dedo: pulsación larga y luego arrastrar):

- sobre otra página: ambas se enmarcan en rojo, unidas por una flecha ⇄; al soltar, el editor propone **intercambiarlas**, **solo mover** la página o **duplicarla** tras la página de destino;
- sobre **Añadir una página**: aparece un **+** con «Duplicar al final»; al soltar, la página se copia al final, sin preguntar;
- con **Ctrl** (Option en un Mac), aparece un **+**: al soltar, el editor propone directamente **duplicar** la página tras la página de destino.

Cuando el dedo o el ratón se acerca a un extremo de la lista de páginas, la lista se desplaza sola, más deprisa cerca del borde; se detiene en cuanto se aleja. La lista se queda donde está al cambiar algo o abrir otra página.

Una copia de página no toma las salidas de los botones (interruptores lógicos, variables globales), que actuarían dos veces: defínalas en la copia.

**Tomar páginas de…**, bajo la lista, copia páginas de otra configuración (un archivo del proyecto u otro archivo). Marque las páginas: se colocan tras las suyas. Una opción toma también sus ajustes generales, su menú Footer y su tabla de estado. Las salidas toman números libres aquí y en el modelo EdgeTX; se muestran los números cambiados.

### Botones

Haga clic en una tecla o en una casilla de la pantalla. Se ajustan:

- el **texto mostrado** o un **pictograma**;
- el **anuncio**, que se escucha con ▶ (véase [Anuncios](#anuncios));
- **lo que controla el botón**: un interruptor lógico o una variable global. El número propuesto está libre en los ajustes y en el modelo EdgeTX. Justo debajo, la línea **Canal** dice qué canal del modelo controla y el valor enviado, con un botón para elegirlo o cambiarlo (véase [Vincular los botones a los canales](#unir-los-botones-a-los-canales));
- los **colores** encendido y apagado;
- el **parpadeo**, el texto apagado y el estado al encender;
- una **ventana de información**: un texto mostrado por encima de todo en cada pulsación, mientras el botón actúa, con el número de versión de EdgeTX Switcher en pequeño. Su duración se ajusta en los ajustes generales (3 s por defecto). En TEST se muestra como en la radio. En el archivo suministrado, el engranaje del menú Footer tiene una: es la forma sencilla de ver en la radio la versión instalada.

Para controlar la misma función desde dos lugares (dos páginas, o una página y el menú Footer), dé exactamente las mismas salidas a dos botones fuera de todo grupo: se convierten en **botones vinculados** y comparten un único estado, en TEST como en la radio.

### Grupos

Encima de la pantalla, las teclas de un mismo grupo están reunidas en una **burbuja**. Hay dos formas de hacer un grupo:

- **los tiradores**: cuando el puntero está sobre la fila, o cuando la burbuja está elegida (toque una de sus teclas), aparece un tirador fino en cada extremo, incluido el borde de la fila. Estírelo hacia fuera para añadir un botón vecino, hacia dentro para quitar uno (por ejemplo, el tirador derecho de un grupo SW4–SW6 llevado a SW5 deja SW6 solo). En un móvil, los tiradores están bajo la fila, unidos al borde de la burbuja por una fina línea de puntos;
- **una pulsación larga** en una tecla: un anillo se llena a su alrededor. Una vez cerrado, toque las teclas vecinas para añadirlas al grupo o quitarlas. Una **marca verde** señala la tecla inicial: tóquela, o pulse Intro, para confirmar. Esc cancela todo el agrupamiento en curso.

El tipo del grupo, RADIO o EXCLUSIVE, se elige en sus ajustes.

**El ajuste pertenece al grupo; el valor, al botón.** Con el modelo abierto, lo que controla el grupo está escrito en su burbuja, y el valor de cada botón, debajo de él (60 %, 80 %, PIDMIN…). Toque un valor para cambiarlo con un cursor; el mismo cursor está en la parte de conexiones del modelo. Si el grupo es una elección (un perfil de ajustes, por ejemplo), no hay cursor: la ventana propone los nombres, y el botón que tenía el nombre elegido recibe el otro; el nombre se cambia ahí mismo y el valor exacto está en los ajustes avanzados. Bastan los gestos sobre la burbuja:

- un botón **añadido** a un grupo toma su ajuste, con un valor propuesto entre los que ya existen;
- un botón **sacado** de un grupo ya no controla nada: su burbuja aparece punteada y está listo para conectarse. De vuelta en el grupo recupera su valor, incluso después de cerrar el editor: se guarda en este dispositivo, no en el archivo;
- un botón **pasado** de un grupo a otro deja el ajuste anterior y toma el nuevo;
- los botones sueltos **reunidos** conservan lo que controlaban; solo uno está activo a la vez.

Un mensaje dice lo que ha cambiado; **Deshacer** anula el gesto de una vez, botones y modelo juntos. Un ajuste hecho a mano de forma demasiado particular no se modifica: el botón añadido queda libre, y se indica.

### Menú Footer, tabla de estado y ajustes generales

Las pestañas de la parte superior de la columna derecha abren:

- **Footer** (menú Footer): sus botones, los mandos que lo muestran y la duración de los impulsos;
- **Estado** (tabla de estado): sus casillas, los canales vigilados, el texto de cada valor y la confirmación por telemetría;
- **Global** (ajustes generales): el idioma, los mandos que cambian de página, los anuncios, los colores, el bloqueo en vuelo, el modo táctil y el selector de 6 posiciones.

En los ajustes generales y la tabla de estado, las teclas de la página actual siguen visibles con sus burbujas, como en el menú Footer. Toque una para editarla: se abre su página, con esa tecla elegida. Solo el interruptor **Footer**, encima de las teclas (o el mando que lo muestra), muestra u oculta este menú en la vista previa: cambiar de pestaña o de página no lo cambia.

Un enlace **Valor por defecto** devuelve un ajuste a su valor original.

### Confirmación por telemetría

El dron puede confirmar que el estado pedido es realmente el suyo: aparece una pequeña marca verde en la casilla de la tabla de estado, o una pequeña cruz roja con un anuncio si no lo confirma. El principio, lo que el dron puede confirmar y lo que hace falta en el dron y en ELRS se describen en el manual del script, parte [Confirmación por telemetría](MANUAL.md#confirmación-por-telemetría).

![Pestaña Status: confirmación por telemetría](../EN/img/editor_telemetry.jpg)

En la pestaña **Estado**, active **Comprobar el estado real del dron**. El editor reconoce el armado y el modo de vuelo por sus casillas y por el bloqueo, y prepara su comprobación. Después se ajusta, si hace falta:

- el **anuncio de fallo común**: «Fallo de telemetría», suministrado, o uno suyo;
- el **plazo común**: el tiempo que se da al dron para responder, de 0.5 a 20 segundos (5 segundos al principio);
- para **cada canal comprobado**: la respuesta esperada para cada valor (Armed, Disarmed, modo Angle…), un anuncio y un plazo propios, y el sensor que se lee. `FM` da el modo de vuelo; otro sensor del dron da un número. Los sensores del **enlace de radio** (`RQly`, `TPWR`, `1RSS`…) están aparte en la lista: no dicen nada del dron;
- **Añadir un canal…**: también se puede comprobar un canal sin casilla; el anuncio es entonces el único signo.

Los mismos ajustes están también en cada casilla, bajo sus valores. Cuando cambia un valor o el canal de la casilla, la comprobación lo sigue. Si no se puede comprobar nada (modo tortuga, zumbador, potencia de vídeo o modo PIT con Betaflight), el editor lo dice.

Para que el modo de vuelo llegue más a menudo con Betaflight, desactive las medidas que no use. En su CLI: `set telemetry_disabled_pitch = ON`, `set telemetry_disabled_roll = ON`, `set telemetry_disabled_heading = ON`, `set telemetry_disabled_altitude = ON` y, después, `save`.

Si falta el sensor `FM` en el modelo EdgeTX, se añade al guardar, como los demás ajustes que necesita EdgeTX Switcher.

**En TEST**, se simula un dron bajo la pantalla y en la parte TEST de la página Modelo: encendido o apagado y, para cada canal comprobado, confirma o no confirma. El plazo, la cruz y el anuncio son los de la radio.

### Copiar un botón o una casilla

Un botón se puede copiar a otra tecla, en la misma página, en otra página o en el menú Footer. Una casilla de la tabla de estado se puede copiar a otra casilla.

1. **Pulsación larga** en la tecla, o en el botón o la casilla de la pantalla: se llena un anillo rojo.
2. **Arrastre** sin levantar el dedo: el origen se enmarca en rojo y una flecha roja sigue el gesto. El destino se enmarca con guiones rojos, con su nombre.
3. Para otra página, quédese un momento sobre su miniatura: se abre (cerca de un extremo, la lista de páginas se desplaza sola). Para el menú Footer, quédese un momento sobre su botón en la parte superior de la columna.
4. **Suelte** sobre el destino: se muestra la copia con sus valores (texto, anuncio, colores), que puede cambiar. El destino puede estar vacío o ya ocupado: se aplican los nuevos valores.
5. **Enter** o **Copiar** confirma; **Esc** o **Cancelar** abandona.

En la ventana de copia no se escribe nada en código:
- **el texto** se escribe, o se sustituye por un pictograma con **Pictograma…**;
- **los colores** se eligen en la paleta;
- **lo que controla el botón** empieza vacío. Añada salidas con **+ Interruptor lógico** o **+ Variable global** (se propone un número libre), o haga clic en **Tomar las del botón copiado**. Sin salida, el botón no controla nada.

La copia conserva el tipo del botón copiado en lo posible:
- en el menú Footer, la tecla de destino **toma el tipo del botón copiado**: momentáneo (MOMENTARY) o no;
- una página no tiene botones momentáneos: un botón momentáneo copiado en una página se convierte allí en un botón normal;
- una opción que no puede aplicarse allí se omite, y la ventana lo dice (por ejemplo TEXT_OFF en una tecla de un grupo);
- el **candado** (opción LOCK) pasa a la tecla de destino si esta puede tenerlo (botón solo): se quita del botón original, porque solo hay un candado. Si no, se queda en el botón original.

**Copiar** solo aparece en gris para una copia que realmente no puede funcionar, por ejemplo dos botones del mismo grupo con las mismas salidas. El problema se muestra en rojo.

En una tecla de una página, soltar sin arrastrar tras el anillo inicia el agrupamiento (véase «Grupos»).

### Deshacer un cambio

Los botones **Deshacer** y **Rehacer**, en la parte superior, retroceden o avanzan cambio a cambio. Son los mismos en la página Botones y en la página Modelo, en el orden en que trabajó: cada paso abre la página y la parte donde se hizo el cambio, y lo nombra. También funcionan tras guardar: el conjunto queda entonces pendiente de guardar otra vez. Abrir otro proyecto u otro modelo vacía esta lista; las versiones anteriores quedan en **Historial**.

## Anuncios

Bajo el campo **Anuncio** de un botón, el editor muestra el estado del archivo de sonido en el proyecto:

- ✓ y su formato, cuando la radio lo lee;
- ⚠ cuando falta en el proyecto;
- ⚠ cuando la radio no lee su formato, con un enlace **Convertir…**.

La radio lee archivos WAV en mono, PCM de 16 bits a 8, 16 o 32 kHz, o A-law o µ-law a 8 kHz.

**Elegir un sonido…** abre un archivo del ordenador: WAV, MP3, M4A o cualquier formato que lea el navegador.

1. Si la radio no lee ese formato, el sonido se convierte a WAV mono de 16 bits a 32 kHz. Escuche el resultado antes de copiarlo.
2. El nombre propuesto se limpia: letras sin acentos, cifras, `_` y `-`. La ruta completa tiene 42 caracteres como máximo.
3. **Copiar en /SOUNDS/…** escribe el archivo en la carpeta de anuncios de la estructura y lo vuelve a leer. Un archivo existente nunca se reemplaza sin su acuerdo.

Si el navegador no puede escribir en el proyecto, el sonido se descarga: cópielo usted mismo.

### Crear anuncios

La página **Anuncios** (página Modelo, grupo Ajustes) crea un anuncio a partir de un texto, con la voz de una carpeta de anuncios.

1. **Elegir la carpeta…**: una carpeta de su dispositivo con los anuncios de una sola voz, unos diez si es posible. Debe estar fuera del proyecto y de la radio. Si no tiene voz propia, use **La voz libre incluida**.
2. **Analizar la voz**: la primera vez se descarga el motor de voz del idioma (de 86 a 200 MB) y queda en su dispositivo. Pulse de nuevo cuando cambie el contenido de la carpeta.
3. Escriba **Nombre del anuncio** (8 caracteres como máximo) y, en **Se pronuncia**, lo que debe decir. Pulse **Crear 3 tomas**. Escúchelas; **Crear 3 tomas nuevas** da otras. Ajuste si hace falta las pausas, el tono, la velocidad y el volumen.
4. **Guardar la toma** graba el archivo en la carpeta. Las tomas no guardadas no se escriben en ninguna parte.

- «/» o una coma marca una pausa; una palabra en MAYÚSCULAS se dice con insistencia;
- lo que escribe en **Se pronuncia** se dice tal cual: escriba los números y las siglas como suenan. **Automático** propone un texto a partir del nombre;
- **Copiar parte de un anuncio** conserva una parte de un anuncio existente, para que «OSD 2» y «OSD 3» empiecen exactamente como «OSD 1». Elija el anuncio en la carpeta: la primera vez, el editor pregunta qué dice. Escriba todas las palabras que oiga, así corta en el lugar correcto. Su texto aparece en **Se pronuncia**, todo seleccionado: reduzca la selección con los dos tiradores y cambie el resto. La parte seleccionada se toma tal cual. Si se nota la unión, ajuste **Inicio de la parte conservada** y **Fin de la parte conservada**, con el paso que prefiera.

Para dar el anuncio a un botón: **Mis anuncios…**. Solo el anuncio elegido se copia en el proyecto.

> ⚠️ Use solo su voz, una voz libre o la de una persona que haya dado su acuerdo, y no difunda anuncios sin este derecho.

Disponible en alemán, español, francés, inglés, italiano y portugués. Requiere la aplicación instalada o la página oficial. En iPhone, iPad y Firefox los anuncios quedan en la aplicación: **Añadir anuncios…** y **Exportar (zip)** sustituyen a la carpeta.

## El modo táctil y la barra superior

En **Ajustes generales > Modo táctil**, active tocar las casillas (`TOUCH = ON`) y, si lo desea, los trims dibujados por el widget (`TRIMS = ON`). El modo táctil se ofrece para las radios con pantalla táctil.

La pestaña **Barra** (barra superior) está siempre ahí. Su interruptor **Modo táctil (TOUCH)**, arriba, activa o desactiva el modo táctil; desactivado, la pestaña explica que la barra virtual no se usa. Con el modo táctil activado permite ajustar:

- un indicador muestra el espacio usado en el ancho de la barra;
- cada zona tiene su ancho (− y +), su lugar (← y →) y sus ajustes;
- **Añadir una zona** coloca una nueva: página, hora, estado de la radio, valor, temporizador, texto, estado de un interruptor;
- **Importar del modelo (.yml)** toma la barra superior real de un modelo EdgeTX (`.yml`). Los widgets que la barra no puede reproducir se convierten en zonas de texto, señaladas.

En TEST, la vista previa muestra la vista del modo táctil; un clic en una zona «state of a switch» cambia su estado, un clic en la zona de página cambia de página.

## Radios con selector de 6 posiciones

> ⚠️ **Experimental**: este modo aún no se ha probado en una radio real.

Para las TX16S MK II y MK I, T16 y T18, elija su radio en la lista. En **Ajustes generales > Selector de 6 posiciones**, active **Las 6 posiciones son los botones**:

- la fuente del selector suele ser `6POS`;
- el interruptor «aplicar la posición» es opcional, por ejemplo `SH_`;
- cada página tiene un solo grupo RADIO, sin menú Footer ni candado; el editor señala cualquier diferencia.

En TEST, las teclas representan las seis posiciones. Elegir la posición ya puesta no hace nada, como en la radio. El LED de la posición se ilumina en blanco, una marca amarilla muestra la posición cuando no es el botón activo, y el botón **Aplicar la posición** simula el interruptor `SIXPOS_APPLY`.

Los perfiles tienen en cuenta este selector: un grupo de opciones por página, sin botón solo.

## Comprobar

Arriba, el indicador ✅ confirma que la radio aceptará el archivo. Si no, muestra el número de errores: haga clic para verlos. Los mensajes son los de la radio, en el idioma del archivo. Los puntos «to check» no impiden guardar.

El número es el de todo el conjunto, el mismo en la página Botones y en la página Modelo. El panel detalla la página mostrada; una línea («Página Modelo: …» o «Página Botones: …») lleva a los puntos de la otra.

Cuando el conjunto tiene un modelo EdgeTX, el panel muestra también su estado:

- listo, o el número de ajustes que se completarán al guardar;
- los ajustes hechos a mano que estorban, en el botón afectado, por ejemplo un interruptor lógico puesto en AND;
- los recursos del modelo: interruptores lógicos usados de 64, variables globales usadas, con un aviso cerca de los límites.

## El proyecto

El editor trabaja siempre sobre **un proyecto**, con todo lo que va junto para un modelo:

| Parte | Archivo en la tarjeta |
| --- | --- |
| EdgeTX Switcher (script y widget) | `/SCRIPTS/SWPAGE/`, `/SCRIPTS/FUNCTIONS/swpage.lua`, `/WIDGETS/SwPage/`, `/WIDGETS/SwPgNum/`, `/WIDGETS/SwAudio/` |
| La configuración EdgeTX Switcher | `/SCRIPTS/SWPAGE/<modelo>.txt` |
| El modelo EdgeTX | `/MODELS/<file>.yml`, el que lleva el nombre del modelo |
| Los ajustes de la radio | `/RADIO/radio.yml` |
| Los archivos usados | la imagen del modelo (`/IMAGES/`), los anuncios de los botones y de las funciones especiales (`/SOUNDS/`), los scripts de las funciones especiales, de los LED y de las mezclas con los sonidos que nombran y los archivos que abren, los widgets Lua de las pantallas |

El proyecto se recuerda arriba en los dos menús, con el estado «todo está guardado» o «cambios sin guardar».

Tres reglas sencillas:

- **Guardar** lo escribe todo en el proyecto;
- **Exportar una copia a…** lo escribe todo en otro lugar, por ejemplo en la radio: el proyecto no cambia;
- **Actualizar desde la radio** toma el conjunto de la radio y lo escribe enseguida en el proyecto: después no queda nada por guardar.

Así, nunca se copia nada a medias: tras una copia, la radio tiene exactamente lo que muestra el editor.

**Si falta una parte.** Un proyecto nunca se abre a medias. Si el modelo aún no tiene configuración, o si la estructura no tiene ningún modelo EdgeTX, el editor propone crear lo que falta (véase [Modelo nuevo](#modelo-nuevo)), o salir.

**Varios modelos.** Se abre el modelo elegido en la radio. En el menú **Proyecto**, **Cambiar de modelo** abre otro del mismo proyecto, y **Modelo nuevo** añade uno.

**Durante la lectura o la escritura**, una ventana permanece delante:
- al leer, dice que no se escribe nada;
- al escribir, una banda roja recuerda **«No desconecte la radio ni cierre esta página.»** (no desconecte la radio ni cierre esta página); se muestran el archivo en curso y su número, con una barra de progreso; el resto de la herramienta queda bloqueado;
- al final, el resultado permanece hasta **OK** (o Intro): número de archivos escritos y releídos, carpeta de las copias de seguridad y el recordatorio de expulsar la radio antes de desconectarla. En caso de fallo, la misma ventana dice exactamente cómo están los archivos: no se escribió nada, todo se dejó como estaba o, si se desconectó la radio, cuáles quedan por restaurar (véase [Si se interrumpe una escritura](#si-se-interrumpe-una-escritura)).

![La ventana de escritura en la radio](../EN/img/editor_busy.jpg)

### Sin acceso a las carpetas

Safari y Firefox no dan acceso a las carpetas del dispositivo. El editor lee entonces los archivos que usted le muestra, una carpeta o una copia de seguridad completa, y conserva el proyecto dentro de la aplicación. **Guardar** escribe en ese proyecto. Para sacar sus archivos, haga una **Copia de seguridad completa (.tar.gz)**.

> ⚠️ Borrar los datos del navegador borra también estos proyectos: haga copias de seguridad completas. Esta forma de trabajar nunca se ha probado en un iPhone o iPad real; si algo no funciona, avísenos.

## El menú Proyecto

El botón **Proyecto** de la barra superior:

![El menú Proyecto](../EN/img/editor_open.jpg)

| Opción | Efecto |
| --- | --- |
| **Cambiar de modelo** | Abre otro modelo del proyecto. Esta opción solo aparece si el proyecto tiene varios modelos EdgeTX. |
| **Modelo nuevo** | Añade un modelo al proyecto, con su configuración (véase [más abajo](#modelo-nuevo)). |
| **Cambiar de proyecto** | Abre un proyecto que el editor ya conoce, u otra carpeta. |
| **Nuevo proyecto** | Crea un proyecto a partir de la radio, de una carpeta o de una copia de seguridad (véase [Primeros pasos](#primeros-pasos)). |
| **Actualizar desde la radio** | Vuelve a tomar el conjunto tal como está en la radio conectada por USB. |
| **Historial** | Vuelve a una versión anterior de la configuración, del modelo o de los archivos del proyecto (véase [Los historiales](#historiales)). |

Si hay cambios sin guardar, el editor pregunta primero qué hacer con ellos.

**Antes de actualizar desde la radio**, el editor muestra lo que cambia, línea por línea: configuración, modelo (con las partes que cambian), ajustes de la radio (cada ajuste que cambia, en claro: valor actual → nuevo valor), archivos usados. Una parte que falta en la radio se conserva. Después, el conjunto se escribe enseguida en el proyecto, como con **Guardar**: copia de lo que se reemplaza, relectura, y la versión anterior queda en el historial. Si la radio no tiene un modelo con ese nombre, no se mezcla nada: el editor propone crear un nuevo proyecto.

### Modelo nuevo

Dé un nombre al modelo y elija su punto de partida:

| Punto de partida | Resultado |
| --- | --- |
| **Copiar un modelo** | El mismo modelo EdgeTX y la misma configuración con otro nombre: un segundo dron con los mismos ajustes, por ejemplo. El original no cambia. |
| Un perfil | Páginas de botones listas para unirlas a los canales. Las mezclas de un ala, un avión o un VTOL quedan por hacer. |
| **Vacío** | Cuatro mandos en cuatro canales, botones por definir. |

Se retoma el módulo RF de un modelo del proyecto. El número de receptor se ajusta en la radio: con «Model Match» de ELRS, dé uno distinto a cada aparato.

**Cambiar el nombre de un modelo.** Toque el lápiz junto a su nombre. El modelo EdgeTX y su configuración cambian de nombre juntos; primero se guardan sus cambios.

## Guardar o exportar

El botón **Guardar · Exportar** ofrece tres opciones. Un punto naranja en este botón indica cambios aún no guardados, en los botones o en el modelo.

![El menú Guardar · Exportar](../EN/img/editor_export.jpg)

| Opción | Efecto |
| --- | --- |
| **Guardar** (Ctrl+S) | Escribe todo el conjunto en el proyecto. |
| **Exportar una copia a…** (Ctrl+Mayús+S) | Escribe todo el conjunto en la radio conectada por USB, o en otra carpeta. Se proponen los lugares recientes; el lápiz los renombra, la cruz los olvida. El proyecto no cambia. |
| **Copia de seguridad completa (.tar.gz)** | Crea un solo archivo con toda la estructura del proyecto: todos los modelos, sonidos, imágenes y scripts. Para restaurarla: **Proyecto > Nuevo proyecto > Copia de seguridad completa…**. Una copia de una versión más antigua, o una copia `.etx` de Companion, no contiene toda la estructura: el editor pide entonces la radio o la carpeta que la completa. |

**Antes de escribir**, el editor:

1. **comprueba en Internet que está al día.** Si existe una versión más reciente, propone actualizarse primero: la página se recarga y su trabajo vuelve tal como estaba, cambios incluidos. Sin conexión, escribe de todos modos y lo dice («version not checked»);
2. **compara cada parte** con el destino y muestra una línea por parte: EdgeTX Switcher (ya al día, instalado o actualizado de una versión a otra), configuración, modelo (con las partes que cambian y lo que EdgeTX Switcher completa en él), ajustes de la radio, archivos usados (nuevos, reemplazados, iguales). Si ya es todo igual, no se escribe nada, y se dice.
3. **lee los ajustes de la radio** elegida y comprueba que EdgeTX Switcher podrá funcionar en ella (véase [Instalar EdgeTX Switcher en la radio](#instalar-edgetx-switcher-en-la-radio)).

**Reglas de escritura:**

- el modelo del destino es el que tiene el mismo nombre. Si no está allí, el editor pregunta si hay que **añadirlo** (los modelos que ya están allí no cambian) o **reemplazar** un modelo que usted elija: el modelo anterior y su configuración quedan en la copia automática;
- los ajustes de la radio nunca se copian a una radio de otro tipo (por ejemplo los de una TX15 a una TX16S): se dice, y se conservan los del destino;
- **lo que pertenece a una radio se queda siempre en ella**: la calibración de los sticks, la tensión de la batería, el módulo interno y el modelo seleccionado nunca se sustituyen por los de otra radio. Si el destino aún no tiene `radio.yml`, la calibración escrita es la del editor: se dice, y hay que comprobarla en la radio;
- **los ajustes de los que depende el vuelo se señalan** cuando cambian: armado (y todo lo que lo controla), gas, sticks, trims, módulo de radio, funciones especiales que actúan sobre los canales, avisos de arranque. Compruébelos en tierra, sin hélices;
- EdgeTX Switcher necesita EdgeTX 2.12 o posterior: en una radio más antigua no se escribe nada, y se dice;
- un archivo usado pero no encontrado (sonido, imagen, script, tema) se nombra antes de escribir;
- los ajustes de la radio se comparan uno por uno. Cuando son iguales y solo el archivo está escrito de otra forma (por ejemplo por Companion), no se escribe nada. Cuando el destino tiene ajustes que el editor no conoce (un fondo, un anuncio de inicio cambiado en la radio), cada uno se muestra con palabras, y usted elige: **Sustituir por los ajustes del editor** o **Conservar los ajustes de «…»**. No hay nada elegido de antemano: la escritura espera su decisión. Los cambios hechos en el propio editor (parte Ajustes de la radio) se escriben sin preguntar;
- antes de escribir, los archivos reemplazados se guardan en un archivo `.zip` de `/SCRIPTS/SWPAGE/BACKUP/` en el destino (se conservan los 5 últimos);
- un archivo que ha cambiado desde que se mostró la lista (por la radio o Companion) nunca se sobrescribe: no se escribe nada, y hay que volver a empezar el guardado;
- cada archivo se relee tras escribirlo; en caso de fallo, todos los archivos se dejan como estaban;
- una carpeta no reconocida como tarjeta EdgeTX se puede usar de todos modos: se toma como raíz.

![La confirmación de una copia a la radio](../EN/img/editor_copy.jpg)

Después, expulse la tarjeta y **reinicie la radio** o vuelva a seleccionar el modelo.

### Instalar EdgeTX Switcher en la radio

El editor hace toda la instalación: no hay nada que ajustar en la radio. La primera vez, la ventana de confirmación tiene una parte **En la radio**:

![La parte «En la radio»: la pantalla de los botones y la barra superior](img/install_editor.png)

- **Pantalla de los botones**: se añade una pantalla para los botones, después de las suyas. Toque otro número para ponerla en otro sitio: sus pantallas conservan su contenido, y las siguientes avanzan un número.
- **Barra superior**: el indicador de página y el indicador AUDIO ON / OFF, marcados de antemano, ocupan un lugar cada uno. Si no hay bastante espacio, la ventana dice cuántos lugares hacen falta y cuántos hay libres: toque en la barra un elemento para quitarlo, o desmarque un indicador. El elemento quitado se anota bajo la barra; tóquelo para volver a ponerlo.

**Lo que el editor corrige solo**, y lo dice: una pantalla de los botones mal ajustada, una función especial desactivada, funciones especiales apagadas en la radio, los avisos de inicio de SW1 a SW6.

**Lo que impide la instalación** aparece en **Que corregir antes de la instalación**, y no se escribe nada en la radio:

- la radio es anterior a EdgeTX 2.12, o EdgeTX Switcher no la conoce;
- el modelo ya tiene 10 pantallas, o ninguna función especial libre;
- un interruptor lógico que necesita un botón está ajustado a mano de otra forma.

En esos casos, siempre puede guardar en el proyecto.

**Al final de la copia**, el editor dice qué modelo elegir en la radio y en qué pantalla están sus botones.

### Si se interrumpe una escritura

Cable desconectado, batería vacía, aplicación cerrada: si una escritura se detiene a medias, el editor lo ve la próxima vez que se abre este proyecto, o cuando se vuelve a elegir esta radio. Nombra los archivos afectados y ofrece **Dejar como antes**, a partir de la copia automática. No vuele con esta radio hasta hacerlo.

**Sin acceso a las carpetas** (iPhone, iPad, Firefox): el editor no puede escribir en la radio. Use **Copia de seguridad completa (.tar.gz)** y copie su contenido en la tarjeta SD.

> ⚠️ Tras cada cambio, pruebe todos los botones en la radio, sin hélices.

## El modelo EdgeTX

El archivo del modelo (`/MODELS/*.yml`) contiene ajustes que EdgeTX Switcher necesita. El editor los completa en los modelos que llevan el nombre del archivo:

| Ajuste | Lo que se escribe |
| --- | --- |
| Botones SW1 a SW6 | 2POS, sin grupo, colores controlados por el script (Allow Lua override). |
| Interruptores lógicos de las salidas | Creados si faltan: Sticky, Persistent. |
| Interruptor lógico del bloqueo (`LOCK_TOUCH`) | Creado si falta: Sticky, no persistente. |
| Funciones especiales | «Run the script swpage» y «No Touch» durante el bloqueo, si faltan; activadas de nuevo si están desactivadas. |
| Sensor `FM` (modo de vuelo) | Añadido si falta, cuando la confirmación por telemetría lo lee y el módulo es ELRS o Crossfire. |
| Trims nombrados en el archivo (`PAGE_PREV`, `PAGE_NEXT`, `SWITCH` del menú Footer) | Desactivados en los modos de vuelo, para que ya no desplacen el stick en cada pulsación. La confirmación lo señala en naranja, con el nombre del trim. En un avión, un planeador o un helicóptero, elija mejor las flechas del menú Footer. **Un trim que ninguna línea nombra no se toca nunca**: sigue sirviendo para volar. |
| Pantalla de los botones | Se añade si falta y se ajusta: Full screen solo con la barra superior, o App mode en modo táctil. |
| Barra superior | Los indicadores que marcó en la instalación. |
| Avisos de inicio | Ya no se espera ninguna posición de SW1 a SW6: es EdgeTX Switcher quien repone el estado de los botones. |

**Reglas:**

- solo cambian estos ajustes; el resto del archivo queda exactamente como está;
- un ajuste hecho a mano nunca se cambia: un interruptor lógico usado para otra cosa, por ejemplo, se señala y se deja como está;
- el archivo se relee tras el cambio; a la menor duda, no se escribe;
- solo se escriben los modelos de las versiones 2.10 a 2.12 de EdgeTX; los demás se dejan como están, con un mensaje.

Estos ajustes se hacen en cada guardado y en cada copia, en el modelo del conjunto.

Los archivos escritos por Companion (textos sin comillas, ajustes de otra radio) se leen, cambian y escriben con normalidad: la radio los lee sin problema.

> ⚠️ **Con EdgeTX Companion**: escribir una copia antigua del modelo en la radio borra estos ajustes. Lea antes la radio en Companion, o impórtela en el editor.

## Unir un mando a una necesidad

La parte **Unir** de la página Modelo muestra la radio, lo que hace cada mando y los cables entre ambos. Le evita crear usted mismo interruptores lógicos: elige un mando y, después, lo que debe hacer; el editor escribe los interruptores lógicos, mezclas, entradas, funciones especiales o temporizador necesarios. Son ajustes normales de EdgeTX, legibles en la radio y en Companion.

![Unir: la radio, los ajustes del modelo y los cables entre ellos](../EN/img/editor_wire.jpg)

### Lo que se muestra

**Las páginas.** La página **0** contiene los mandos de la radio: interruptores, botones momentáneos, potenciómetros, deslizadores, selector de 6 posiciones, trims y LED de los sticks. Las páginas siguientes son las de sus botones: la imagen se acerca a las teclas y a la pantalla, y solo se muestran los ajustes de esa página. La radio dibujada es la elegida en el editor; sus mandos están en su sitio y se mueven con la prueba. Si la radio tiene mandos detrás (TX16S MK3, GX15, GX10, T22, V12, PA01, ST16), una **vista trasera** más pequeña los muestra bajo la radio: en ella la izquierda y la derecha están invertidas, como al dar la vuelta a la radio.

**Los cables.** Cada ajuste del modelo tiene un color. El cable de su mando principal es grueso; los de los demás mandos que necesita, los de los pitidos y los de los LED son más finos, cada uno con su trazo. Toque un ajuste o un mando: solo quedan los cables afectados. **Todos los enlaces** los muestra todos.

**Las posiciones.** Bajo cada nombre, unos signos dicen en qué posición deben estar los mandos: `SB↓ + SF↓` para el modo tortuga, `S1 < −90 %` para un potenciómetro. **OFF:** delante de las posiciones marca un mando que apaga en lugar de encender: `OFF: SB− + SF↓` apaga un airmode que el resto del tiempo está encendido. Al elegir un ajuste, estas posiciones aparecen también en la radio, junto al nombre de cada mando.

**Los valores.** Al elegir un ajuste, **Lo que da cada posición** muestra el valor enviado en µs, el texto de la casilla de la tabla de estado y los anuncios, con un botón para oírlos. Al elegir un mando, **Papel de cada posición** dice qué hace cada una de sus posiciones, para todos los ajustes que lo usan. Los valores los calcula el mezclador del modelo, con los límites y el sentido de la salida: ninguno se adivina por un nombre.

**Silenciar los anuncios.** El interruptor `MUTE` de la configuración tiene su propia ficha. Las palabras «salvo SC−», tras un anuncio o un pitido, dicen en qué posición no se oye. Un cable fino lo une a cada ajuste que silencia, y **Probarlo** lo ofrece con los demás mandos: el resultado dice si los anuncios están permitidos o silenciados.

**Este canal sirve para.** El nombre de un canal puede convenir a varias funciones: un canal llamado `OSD` puede elegir un perfil de OSD u ocultar el OSD. Si envía tres valores, elige un perfil. Si solo envía dos, el editor muestra los valores y le pregunta qué hace; **Este canal sirve para** cambia la respuesta. Esta respuesta se guarda en este dispositivo, para este modelo.

**Lectura** muestra todo y no cambia nada. **Escritura** permite unir y ajustar.

### Unir

**Antes de empezar**, diga qué aparato es (dron, avión, planeador, helicóptero, coche, barco) y cuál es el controlador de vuelo (Betaflight, INAV, ArduPilot, Rotorflight o ninguno): el botón a la derecha de **Hojas para imprimir…** lo cambia. La lista de necesidades y los textos se adaptan. Esta elección se guarda en este dispositivo, para cada modelo. El archivo `RADIO/radio.yml` es necesario: da el tipo de cada interruptor.

Tres formas de unir:

- toque un mando, luego **Unir … a…**, y elija lo que debe hacer;
- o **Otra necesidad…**, y toque uno de los mandos resaltados, los que convienen; **Elegir en una lista…** da los mismos, página por página;
- o arrastre el cable desde un mando hasta un ajuste.

Una necesidad añadida con **Otra necesidad…** queda a la vista en modo Escritura hasta que se cierre el editor. Solo se escribe en el modelo cuando está unida; si no, vuelve a la lista. Las últimas de la lista, en **Propio**, llevan el nombre que usted les dé.

Un mando soltado sobre un ajuste que ya tiene uno nunca se toma sin preguntar: **Los dos juntos** (hacen falta los dos), o uno **en lugar** del otro.

**Botones de las páginas.** En su página, un grupo de botones se une como un interruptor. También se puede elegir una tecla libre: el editor crea el botón, o el grupo de botones para una elección con varias posiciones, y lo une. Los botones que aún no controlan nada tienen el contorno discontinuo. **Deshacer** quita de una vez el botón y su unión.

**Trims.** Cada lado de un trim es un botón momentáneo. Un trim que aún ajusta el neutro de su stick lo indica: **Desactivar su ajuste del neutro** lo deja disponible.

### Ajustar

Bajo la radio, una frase dice lo que hace la unión. **Este mando da:** indica si enciende o apaga, y lo invierte. El editor lo reconoce por los textos y anuncios de la tabla de estado, por el nombre del botón o de las líneas («OFF», «CUT»…) y, después, por el valor enviado. Según el mando, se elige la posición que actúa, la opción de cada posición o la forma de pulsar (mantener, una pulsación, mantener un segundo, pulsación larga). Para un potenciómetro, elija el lado que actúa, **Al girar hacia arriba** o **Al girar hacia abajo**, y luego el límite; la zona activa se dibuja.

**Seguridades.** Una unión puede actuar solo con condiciones: gas bajo o en neutro, mientras se mantiene un botón momentáneo, aparato armado o desarmado, enlace establecido, otro interruptor en una posición, o un valor de telemetría por encima o por debajo de una cifra. Las condiciones más útiles para cada necesidad se proponen primero.

**Sonidos, vibración y LED.** Para cada estado del ajuste: 1, 2 o 3 pitidos repetidos, un anuncio de la tarjeta SD, un sonido de la radio, una vibración o un color de los LED. Siguen al ajuste: cuando cambia su mando, cambian con él; cuando se quita la unión, se retiran.

**Probarlo.** El recuadro **Probarlo** contiene los mandos que necesita el ajuste. Muestra el resultado y, cuando no pasa nada, el motivo («Rechazado: el gas no está abajo»). Para un límite de gas o un corte de motor, muestra el gas realmente enviado junto a la posición del stick: stick al 100 %, 80 % enviado. Es la misma prueba que en TEST y en la página Botones.

**En el controlador de vuelo.** Una línea da lo que queda por ajustar: el modo y el rango de Betaflight, INAV o Rotorflight («ARM on AUX 1, from 1500 to 2100»), o los parámetros de ArduPilot (`RC7_OPTION`, `FLTMODE1`…).

**Cambiar el mando** conserva el canal, las opciones, las condiciones y los sonidos. **Desconectar** quita lo que la unión había escrito. **Deshacer** retrocede cambio a cambio. Nada se escribe en la radio antes de **Guardar**.

### El armado

La unión **Armar** (o **Permitir el motor** en un aparato sin controlador de vuelo) sigue cuatro reglas:

- arma cuando se mueve el interruptor, si en ese momento se cumplen todas las condiciones;
- nunca arma sola cuando baja el gas;
- no arma si la radio se enciende con el interruptor ya en la posición de armado;
- volver a poner el interruptor siempre desarma, de inmediato y sin ninguna condición.

Estas reglas se comprobaron con el firmware EdgeTX 2.12.5. El controlador de vuelo conserva sus propias seguridades.

### Los ajustes ya presentes en el modelo

Un canal ajustado a mano, en la radio o en Companion, se ajusta aquí como los demás: mando, posición, límite, condiciones, valor enviado, nombre, pitidos, sonidos y LED. **Solo se modifica lo que usted cambia**, allí donde está escrito; todo el resto del modelo se conserva como está. Un interruptor lógico que también se usa en otra parte no se toca: el editor hace una copia.

Para un armado hecho a mano, el editor lo prueba y señala los casos en que armaría sin el gesto esperado. **Corregir estos puntos…** lo escribe según las cuatro reglas anteriores, con los mismos valores, el mismo nombre, los mismos pitidos y los mismos retardos, tras mostrar el antes y el después. **Dar un nombre a cada posición…** hace lo mismo con un interruptor enviado directamente a un canal, como los modos de vuelo.

Los botones que ajustan una variable global, por ejemplo un límite de gas, muestran el valor que da cada uno, que se cambia allí mismo. Las mezclas de alas, las curvas y los modos de vuelo siguen en las demás partes de la página Modelo. **Ver lo que escribe el editor**, o **Ver las líneas de este ajuste**, lleva a cada ajuste.

### Los scripts Lua del modelo

Un modelo puede ejecutar otros scripts Lua además del de EdgeTX Switcher, escritos por usted o por otra persona: desde una función especial **Lua script** (`/SCRIPTS/FUNCTIONS/`) o como script de mezcla (`/SCRIPTS/MIXES/`). El editor lee sus archivos en el conjunto o en el proyecto y los prueba en segundo plano: mueve cada mando de la radio, solo y luego con otro, y anota lo que el script dice o hace.

- **En la ficha de un ajuste**, una línea da los anuncios de cada posición: `annonc: ↑ osd1 · − osd2 · ↓ osd3, except SC−`. La tabla **Lo que da cada posición** permite oírlos.
- **En un mando**, **Papel de cada posición** nombra los scripts que lo usan, lo que dicen y lo que este mando les impide decir.
- **Scripts Lua del modelo**, más abajo, enumera los scripts con su función especial y lo que falla: archivo ausente, error y número de línea, script que no termina nunca o un script de más (la radio ejecuta nueve como máximo, incluidos los de mezcla y LED).
- Lo que hace un script con una medida de telemetría, la hora o un valor calculado no se detalla: se dan los nombres de lo que lee.

Estos scripts forman parte del conjunto: se guardan y se copian con el modelo, igual que los sonidos que nombran y los archivos que abren. En la parte **TEST** se ejecutan y se oyen sus anuncios.

Los widgets y las herramientas (menú **SYS**) no controlan nada en el modelo: aquí no se muestran. Un script entregado solo en su forma compilada (`.luac`) no se puede leer.

### Las hojas para imprimir

**Hojas para imprimir…** pone todas las uniones en una o varias hojas A4 apaisadas, sin la radio: una fila de mandos, lo que hacen, los valores enviados, los pitidos y los sonidos; después, cada página de botones con el texto de sus teclas. Cada unión tiene un número, en los dos extremos.

![Una hoja en color: los mandos en el centro, lo que hacen arriba y abajo](../EN/img/editor_wire_print.jpg)

Elija las páginas y, después, **Color** o **Tonos de gris**. En gris, las uniones se distinguen por su tono, su grosor, su trazo y una línea hueca. **Imprimir** abre la impresión del dispositivo; **Guardar como PDF** pone todas las hojas en un solo PDF vectorial: nítido a cualquier tamaño, con textos que se pueden buscar y copiar.

### Ajustar la controladora de vuelo

La parte **Controladora de vuelo** de la página Modelo da los ajustes que hay que introducir en Betaflight, INAV, ArduPilot o Rotorflight: el receptor y el orden de los canales, cada modo con su canal (CH y AUX) y su rango, los perfiles y, por último, lo que se ajusta solo en la radio. Todo se lee en el modelo.

![Controladora de vuelo: los modos de Betaflight, sus canales y sus rangos](../EN/img/editor_fc.jpg)

En cada barra, la zona de color es el rango que hay que introducir y el trazo negro es el valor que envía la radio. **Por comprobar** señala lo que daría problemas: dos valores demasiado próximos, un modo mandado por dos canales, una posición que no corresponde a ningún modo conocido.

Esta página solo se lee: no cambia nada. **Cambiar** elige el aparato y la controladora de vuelo; **Láminas para imprimir…** pone estos ajustes en hojas A4.

## Unir los botones a los canales

Un botón controla un interruptor lógico o una variable global; para actuar sobre el dron, esa salida debe ir a un **canal**. El editor muestra estas uniones y las escribe, sin pasar por Companion.

**En el botón.** En EDIT, bajo «Lo que dirige el botón», la línea **Canal** da el canal controlado y el valor enviado (por ejemplo «CH9: 1500 µs»), o «No actúa sobre nada en el modelo» en naranja. **Unir…** elige el canal y el valor de cada estado; **Cambiar…** los cambia o los quita (**Quitar el enlace**).

**Todo de una vez.** **Unir automáticamente…** propone un canal libre para cada mando que aún no actúa sobre nada. Usted cambia un canal o elige «no enlazar» y confirma. Este botón se ofrece tras crear un perfil, en el panel de comprobación de la página Botones y en la parte **Botones y canales** del modelo (en Escritura).

- Los canales propuestos están libres y los envía el módulo, a partir de CH6. **CH5 (AUX1) nunca se propone**: es el canal de armado con ELRS y la mayoría de los controladores de vuelo.
- Un grupo de opciones ocupa un solo canal, con un valor por botón: −100, 0 y 100 % para tres botones.
- El trim del stick no actúa en estos canales.
- Un canal ajustado a mano de otra forma (un limitador de gas, por ejemplo) se describe, nunca se cambia: **Ver el canal** lleva a él.
- La unión espera en el editor; **Guardar** la escribe con todo el conjunto.

La parte **Botones y canales** del modelo enumera cada mando, página por página, con sus canales, sus valores en µs y sus demás efectos (funciones especiales, modos de vuelo). Los valores se calculan con el mezclador de la radio, con los sticks abajo, en el centro y arriba.

**Rangos para el controlador de vuelo.** Al final de esta parte, una tabla da, para cada canal desde AUX1, el rango que hay que poner para cada estado en la pestaña Modes de Betaflight o INAV. Señala dos estados demasiado próximos y los límites de ELRS: CH5 envía 2 posiciones; CH6 a CH11 envían 6 en modo Hybrid y 64 o más en modo Wide.

![Botones y canales: cada mando, su canal y los rangos](../EN/img/editor_links.jpg)

## El control en tierra

La parte **Comprobación en tierra** del modelo es una hoja para marcar, hecha a partir del propio modelo: sticks y trims, armado (cómo armar, qué desarma, si se puede armar con el gas subido), interruptores y potenciómetros, cada botón de EdgeTX Switcher, otros canales, pérdida de señal. Cada línea da el valor esperado en µs.

1. Quite las hélices y abra el monitor de canales de la radio, o la pestaña **Receiver** de Betaflight.
2. Haga lo que dice la línea y compare; márquela si coincide.
3. **Imprimir** da la hoja en papel.

Las marcas se conservan para este modelo, en este dispositivo. **Cuando cambia un ajuste, solo hay que rehacer las líneas afectadas**: se desmarcan y se ponen naranjas. El panel de comprobación recuerda por dónde va. Si hay cambios aún sin guardar, la hoja lo dice: la radio todavía no tiene esos ajustes.

> ⚠️ La hoja ayuda a no olvidar nada; no sustituye la prueba real en la radio y el dron.

![La hoja de control en tierra](../EN/img/editor_ground.jpg)

## Leer un modelo EdgeTX completo

El botón **Modelo** de la barra superior abre la página **Modelo**: todos los ajustes de un modelo EdgeTX, con palabras corrientes, y los ajustes de la radio. En esta página, el mismo botón se llama **Botones**: devuelve la configuración de los botones tal como estaba (Esc también); el modelo abierto y sus cambios pendientes se quedan allí.

![Página Modelo: el canal CH5 y lo que lo controla](../EN/img/editor_model.jpg)

**El modelo mostrado** es el del conjunto: el modelo EdgeTX que lleva el nombre de la configuración, en el proyecto. Su nombre y su archivo se muestran en la barra superior (en un ordenador) y en el panel de comprobación. Se muestra **tal como lo escribirá el guardado**: lo que EdgeTX Switcher añade para sus botones (interruptores lógicos, script, pantalla del widget…) ya está ahí, con la marca «EdgeTX Switcher». El archivo `RADIO/radio.yml` del conjunto da el tipo de cada interruptor (2 o 3 posiciones, momentáneo) y el nombre de los potenciómetros. Para abrir otro modelo, o importar el de la radio, use **Proyecto** de la barra superior: es el mismo menú que en la página Botones.

**Los botones de la barra superior**, visibles incluso al final de la página:

- **Escritura / Lectura**, justo después del nombre del modelo, un botón de dos lados; los demás botones están en el mismo orden que en la página Botones. El modo activo se reduce a su inicial: **R** sobre verde en Lectura, **W** parpadeando en rojo en Escritura. El otro lado lleva el nombre completo del modo que se elige con un clic. En un móvil solo se ven las dos iniciales. En **Lectura** no se puede cambiar nada; **Escritura** permite cambiar los interruptores lógicos, mezclas, entradas, salidas, curvas, modos de vuelo, variables globales, funciones especiales, pantallas, temporizadores, ajustes del modelo, módulos, sensores y los ajustes de la radio (véase más abajo);
- **Deshacer** y **Rehacer**: los mismos que en la página Botones (véase [Deshacer un cambio](#deshacer-un-cambio));
- **la comprobación**: una marca verde cuando todo está en orden; si no, el número de puntos por comprobar. La ayuda emergente resume; un clic abre los detalles: puntos por comprobar (cada uno lleva a su parte), archivo y proyecto, cambios pendientes, **ajustes de los que depende el vuelo** (modo de sticks, gas, armado, módulo, failsafe, aviso de gas), espacio usado y resultado del control de formato.

**Las partes**, a la izquierda, están ordenadas por tema, cada una con su pictograma; la parte mostrada está sobre fondo naranja. En un móvil o en una ventana estrecha forman una banda de pictogramas que se desplaza, en la que solo la parte mostrada lleva su nombre.

| Tema | Parte | Contenido |
| --- | --- | --- |
| Probar | TEST | El modelo calculado como lo hace la radio, en directo (véase más abajo). |
| | Ground check | La hoja para marcar antes de volar (véase [arriba](#el-control-en-tierra)). |
| Mandos | Unir | Un mando de la radio unido a una necesidad, sin manejar interruptores lógicos (véase [arriba](#unir-un-mando-a-una-necesidad)). |
| | Botones y canales | Lo que envía cada botón de EdgeTX Switcher y los rangos para el controlador de vuelo (véase [arriba](#unir-los-botones-a-los-canales)). |
| | Physical switches | Tipo y posición de arranque de cada interruptor; cada potenciómetro con el nombre de la radio (S1 y S2 en la TX15), su tipo y lo que lo usa; cada trim y su ajuste en cada modo de vuelo. |
| | Interruptores lógicos | Cada uno en una frase, con sus condiciones (AND, duración, retardo, persistente) y la lista de lo que lo usa. |
| Mezcla | Inputs | De dónde viene cada entrada. |
| | Channels | Cada canal con sus líneas de mezcla en el orden de la radio. Bajo cada línea, lo que la controla: interruptores lógicos, entradas, variables globales, hasta los interruptores físicos. Ejemplo: CH5 ARM ← L9 (Sticky) ← L8 (SE↓ AND SF↓) ← L16 (Thr < −95). |
| | Outputs | Límites, centro e inversión de cada canal. |
| En vuelo | Flight modes | Interruptor de cada modo y ajuste de cada trim (desactivado, propio o de otro modo, valor). |
| | Variables (GV) | Valor de cada variable global en cada modo de vuelo. |
| | Functions (SF) | Lo que hace cada función especial y lo que la activa. |
| Ajustes | Screens | Las vistas principales del modelo: disposición, widgets y lo que EdgeTX muestra alrededor (barra superior, modo de vuelo, deslizadores S1 / S2, trims). |
| | Ajustes del modelo | Temporizadores, curvas, módulos, sensores y ajustes del modelo. |
| | Ajustes de la radio | Los ajustes comunes a todos los modelos, con el tema de la pantalla. |
| Archivo | Whole file | El contenido completo del archivo, tal como está escrito, con un filtro. |
| | File check | El resultado de las comprobaciones. |

Los números son los de la radio y de Companion: L1 es el primer interruptor lógico, CH1 el primer canal, GV1 la primera variable global, SF1 la primera función especial, I1 la primera entrada, FM0 el modo de vuelo por defecto. Una referencia en azul (por ejemplo **L9**) lleva al elemento.

**Un cambio cada vez.** Un formulario abierto (una mezcla, un tema, un temporizador…) termina con **Confirmar** o **Cancelar**. Hasta entonces, las demás partes se atenúan y no se puede hacer nada más: si hace clic en otro sitio, un mensaje en la parte superior de la página nombra lo que se está cambiando y ofrece **Confirmar** y **Cancelar**. Cuando hay que corregir un valor, lo dice.

![Un formulario abierto: el mensaje que pide confirmar o cancelar](../EN/img/editor_model_wait.jpg)

### TEST

La parte **TEST** calcula el modelo como lo hace la radio, cada 10 ms: mueva los sticks (con su deslizador o arrastrando su dibujo: uno sigue al otro) y los potenciómetros S1 y S2 (doble clic para centrar), los interruptores (SA a SF según su tipo, SF momentáneo) y los trims. Verá en directo cada canal (en % y µs), la pantalla de EdgeTX Switcher, el modo de vuelo, los interruptores lógicos activados y las variables globales.

**La misma radio que en la página Botones.** Los interruptores **Footer**, **Audio**, **Armado** y **[Radio](#la-radio-real)** y el altavoz **[Pitidos](#los-pitidos)** son los mismos que en la página Botones, y todo lo que haga en una página se ve en la otra, anuncios incluidos. Un ajuste cambiado en un lado actúa enseguida en el otro, sin interrumpir la prueba. **Todo centrado** devuelve los sticks al centro; **Restablecer** vuelve a empezar como al encender el modelo (interruptores lógicos persistentes en su estado guardado, botones en su estado de arranque), en las dos páginas.

**Interruptores momentáneos y trims.** SF y los dos botones de cada trim (− y +) actúan mientras los pulsa. El **candado** junto a ellos los mantiene pulsados, para probar varios mandos juntos; **Soltar todo** los suelta todos. Mostrar el menú Footer cierra el candado del interruptor que lo llama. Los trims se nombran por su lugar en la radio (T1 horizontal derecho, T2 vertical derecho, T3 vertical izquierdo, T4 horizontal izquierdo) y por su stick. Están dibujados en su sitio: T3 y T2 entre los dos sticks, T4 y T1 debajo. Su valor, u «off», aparece entre los dos botones; un botón mantenido se repite como en la radio, y un trim elegido en `PAGE_PREV` / `PAGE_NEXT` pasa la página.

**Los botones SW1 a SW6** actúan a través de las páginas de EdgeTX Switcher, como en la radio. El recuadro **EdgeTX Switcher** muestra la página actual (◀ ▶ para pasar páginas) y sus seis botones; una pulsación hace lo que hace el script: grupos RADIO o EXCLUSIVE, botones momentáneos, interruptores lógicos Sticky conmutados, variables globales escritas (valor activo o inactivo), página cambiada por la variable contador, botones bloqueados mientras la radio está armada (bloqueo). Este comportamiento se comprobó con el firmware compilado desde sus fuentes (3360 estados con las llamadas del script). Sin la configuración de este modelo, SW1 a SW6 se mueven directamente, y la herramienta lo dice.

**Los scripts Lua** del modelo y de la radio se ejecutan 20 veces por segundo, como en la radio: los de los [LED de los sticks](#los-sticks-y-sus-led), los de las funciones especiales y los de las mezclas. Se oyen sus anuncios, y lo que cambian (interruptores lógicos, variables globales, salidas de mezcla) actúa en la prueba. Un script ausente o con fallo se nombra bajo los mandos.

![TEST: modelo armado, canales, pantalla e interruptores lógicos en directo](../EN/img/editor_model_test.jpg)

Este cálculo es el del firmware EdgeTX 2.12: se comparó, estado por estado, con el firmware compilado desde sus fuentes, en modelos de prueba que usan todas las funciones (interruptores lógicos, modos de vuelo con transiciones, variables globales, entradas, curvas, líneas de mezcla, retardos y ralentización, salidas, funciones Override y Adjust GV, temporizadores, pitidos, grupos de botones, plato cíclico de helicóptero). Lo que un script Lua obtiene de la radio se comparó del mismo modo: todas las fuentes, todas las posiciones, la descripción completa de dos modelos, 209 llamadas y 69 anuncios. La telemetría y el entrenador no se simulan (valor 0, interruptor apagado), salvo lo que pida en **Telemetría simulada**; la herramienta lo dice cuando el modelo los usa. Antes de volar, compruebe siempre en tierra, sin hélices, en la propia radio.

### Modificar los interruptores lógicos

En modo **Escritura** (botón de la barra superior) puede cambiar, añadir o eliminar los interruptores lógicos del modelo. No se escribe nada hasta que confirma el guardado.

![Modo Escritura: L16 cambiado y pendiente, L9 en edición](../EN/img/editor_model_edit.jpg)

- **Modificar** abre el interruptor lógico con palabras corrientes: su tipo (valor comparado con un umbral, dos valores comparados, dos condiciones combinadas, enclavamiento Sticky, pulso Edge, intermitente Timer, cambio de un valor), luego sus partes con las palabras de la radio (fuente, comparación, valor, interruptor, tiempos), «y solo si», el retardo, la duración y, para un enclavamiento, Persistent. La frase resultante se muestra mientras escribe. **Confirmar** solo es posible cuando todo está completo y dentro de los rangos de la radio (un umbral va de −100 a 100 %, de −150 a 150 % para un canal; los tiempos ofrecidos son los que la radio puede guardar: 0.1 s hasta 2 s, después 0.5 s hasta 60 s y después 1 s hasta 175 s).
- **Eliminar** elimina el interruptor lógico; si se usa en otra parte (canal, otro interruptor lógico, función especial), se nombran esos usos antes de confirmar.
- **+ Añadir un interruptor lógico** crea uno en un número libre.
- Un cambio confirmado queda **pendiente**: el interruptor lógico se marca «cambiado», «new» o «eliminado», y todas las partes (Channels, TEST…) ya lo usan, igual que la página Botones. **Volver al original** devuelve un interruptor lógico a como está en el archivo; **Descartarlos todos** quita todos los cambios pendientes del modelo y de la radio (**Deshacer**, arriba, los recupera).
- Los interruptores lógicos controlados por EdgeTX Switcher (enclavamiento sin disparador) llevan la marca **Lua**: cambiarlos cambia el funcionamiento de sus botones. Los que usan telemetría se cambian por ahora en Companion o en la radio.

Los cambios esperan en el editor, con el recordatorio «aún sin guardar». **Ver** muestra cada uno antes y después, en frases, con lo que lo usa. **Guardar** (o Ctrl+S, o el menú **Guardar · Exportar**) los escribe con todo el conjunto, como para los botones; **Exportar una copia a…** los escribe con el conjunto en la radio o en otra copia. Las versiones del modelo, antes y después de cada escritura, se conservan en este dispositivo: menú **Proyecto**, **Historial**.

Antes de guardar nada, se comprueba el archivo modificado: formato EdgeTX de la radio respetado, archivo releído idéntico, cada interruptor lógico cambiado releído como se pidió, ningún otro ajuste cambiado. Esta escritura se comprobó con el firmware EdgeTX 2.12.5 compilado desde sus fuentes: 2850 cambios (interruptores lógicos, mezclas, entradas, salidas, curvas, modos de vuelo, variables globales, funciones especiales) que cubren todas las opciones ofrecidas, cada uno leído y vuelto a escribir por el firmware de forma idéntica byte a byte. Antes de volar, compruebe en tierra en la radio, sin hélices.

### Modificar las mezclas, entradas, salidas y curvas

En modo **Escritura** (modelos de EdgeTX 2.12):

![Edición de una línea de mezcla de CH1](../EN/img/editor_model_mix.jpg)

- **Canales**: cada línea de mezcla tiene **Modificar**, **Eliminar**, **↑** y **↓** (orden en el canal); cada canal tiene **+ Añadir una mezcla**, y **+ Añadir una mezcla** en la parte superior añade una línea en el canal que elija. El formulario recoge los ajustes de la radio: canal, operación (sumar, multiplicar, reemplazar), fuente (con inversión), peso y desplazamiento (valor o variable global), curva (diferencial, expo, función o curva), interruptor, modos activos, trim, retardos, ralentización, aviso y nombre;
- **Entradas**: los mismos botones para las líneas de cada entrada, **+ Nueva entrada**; el formulario añade el nombre de la entrada, el lado (ambos, positivo o negativo) y el trim (ninguno, el del stick u otro);
- **Salidas**: **Modificar** en cada canal, o **Ajustar otro canal…**: nombre, mínimo, máximo, subtrim, centro PPM (µs), subtrim simétrico, invertido. Los límites siguen el ajuste «Límites ampliados» del modelo (100 % o 150 %);
- **Ajustes del modelo**: **Modificar** en cada curva, o **+ Nueva curva** (una recta de 5 puntos para empezar): nombre, puntos equidistantes o libres, número de puntos (2 a 17), suavizado, valor de cada punto y, para los puntos libres, su posición. La curva se dibuja mientras escribe. Todas las curvas comparten 512 puntos como máximo, como en la radio.

Solo se aceptan valores completos y dentro de los rangos de la radio («Por completar: …» en caso contrario). Un canal, una entrada, una salida o una curva modificados se marcan «cambiado»; **Volver al original** los deja como en el archivo. Los cambios esperan aparte, como para los interruptores lógicos: el TEST los usa enseguida, y **Ver** los muestra antes y después.

Las mezclas, entradas, salidas y curvas de un modelo de EdgeTX 2.10 o 2.11 siguen siendo de solo lectura (se indica).

### Modificar los modos de vuelo y las variables globales

En modo **Escritura** (modelos de EdgeTX 2.12):

- **Modos de vuelo**: **Modificar** en cada modo, **Eliminar** (salvo FM0) o **+ Añadir un modo de vuelo**. El formulario sigue los ajustes de la radio: nombre, interruptor (FM0, el modo por defecto, no tiene; sin interruptor, otro modo nunca está activo), transición de entrada y de salida (0 a 25 s) y, para cada trim: desactivado, usado como interruptor de 3 posiciones, trim propio del modo (con su valor) o el trim de otro modo, con o sin un desplazamiento propio. Eliminar un modo borra también sus valores de las variables globales;
- **Variables globales**: **Modificar** en cada variable, o **Ajustar otra variable…**: nombre (3 caracteres), unidad (ninguna o %), precisión (1 o 0.1), mínimo, máximo, valor mostrado en la radio cuando cambia, y el valor en cada modo de vuelo: un valor propio, entre el mínimo y el máximo, o «= FMn», el valor de otro modo.

Como en las demás partes, un cambio espera aparte, el TEST lo usa enseguida y **Ver** lo muestra antes y después.

### Modificar las funciones especiales

En modo **Escritura** (modelos de EdgeTX 2.12), la parte **Funciones (SF)** ofrece **Modificar** y **Eliminar** en cada función, y **+ Añadir una función especial** (en el primer número libre). El formulario sigue los ajustes de la radio:

- el **disparador** (interruptor, interruptor lógico, modo de vuelo, ON, One; con inversión). La radio no conserva una función sin disparador, por lo que es obligatorio;
- la **función**: todas las que la radio ofrece en un modelo (Override, Trainer, Instant trim, Reset, Set timer, Adjust GV, Volume, Set failsafe, Play sound, Play track, Play value, Lua script, BG music, Vario, Haptic, SD logs, Backlight, Screenshot, Racing mode, No touch, Set main screen, Audio amp off, RGB leds, Push CS), con una frase que dice lo que hace;
- sus **parámetros**, con los rangos de la radio: canal y valor, temporizador y duración, variable global con su modo (valor fijo, valor de una fuente, valor bruto, otra variable, aumentar / disminuir), fuente, sonido, archivo o script (1 a 8 caracteres), módulo, interruptor de función y duración, pantalla, intervalo;
- la **repetición** de las funciones que la tienen (una vez, una vez salvo al arrancar, cada 1 a 60 s; continuamente o una vez para un script);
- **Enabled**: sin marcar, la función queda en el modelo sin actuar.

Las funciones que EdgeTX Switcher mantiene por sí mismo (su script de páginas y el bloqueo táctil) no se cambian aquí: se ajustan en la página Botones. Una función Adjust GV u Override modificada actúa enseguida en el TEST. La escritura de las funciones especiales se comprobó con el firmware EdgeTX 2.12.5 compilado desde sus fuentes: 400 cambios, todos los tipos y todos los parámetros en sus límites, leídos y vueltos a escribir de forma idéntica por el firmware.

### Interruptores y potenciómetros: arranque y nombres

En **Escritura**, la parte **Interruptores físicos** permite elegir, para cada interruptor no momentáneo, la **posición esperada al arrancar**: la radio avisa si el interruptor no está ahí al encenderla. También permite dar un **nombre** de 3 caracteres a cada interruptor y potenciómetro; la radio lo muestra en todas partes, para todos los modelos. El tipo de un interruptor (2 o 3 posiciones, momentáneo) se ajusta en la radio, porque depende de la pieza montada.

### Pantallas: el sitio del widget EdgeTX Switcher

El widget EdgeTX Switcher necesita toda la pantalla: la disposición **Full screen** (`1 x 1`) solo con la barra superior, o **App mode** (modo táctil). Si en su pantalla se muestran el modo de vuelo, los deslizadores S1 / S2 o los trims, la zona es más pequeña y la radio muestra «Hay que ajustar esta pantalla».

- En cada guardado y en cada copia, el editor corrige esta pantalla: App mode si el modo táctil está activado (`TOUCH = ON`); si no, Full screen solo con la barra superior; una pantalla ya en App mode se conserva. Si el modelo no tiene pantalla para los botones, se añade (véase [Instalar EdgeTX Switcher en la radio](#instalar-edgetx-switcher-en-la-radio)). El firmware vuelve a escribir este resultado de forma idéntica.
- En la parte **Pantallas**, cada pantalla muestra sus ajustes. La pantalla del widget aparece tal como la escribirá el guardado; en modo **Escritura**, **Activar el modo táctil (App mode)** y **Salir del modo táctil (1 x 1)** cambian a la vez la pantalla del modelo y el ajuste `TOUCH` de los botones. En las demás pantallas, marque o desmarque la barra superior, el modo de vuelo, los deslizadores S1 / S2, los trims y el espejo: se ajustan pantalla por pantalla, como en Companion.

### Modificar los temporizadores, los ajustes del modelo, los módulos y los sensores

La parte **Ajustes del modelo** muestra, en modo **Escritura**, un botón **Modificar** en cada ficha:

| Ficha | Lo que se ajusta |
| --- | --- |
| **Imagen del modelo** | una imagen de `/IMAGES` o una foto del dispositivo, recortada a 192 × 114 puntos y guardada con el conjunto. La radio la muestra en la lista de modelos. |
| **Temporizadores 1–3** | modo (en marcha, gas por encima del ralentí, proporcional al gas, arranca en la primera activación…), interruptor, duración (`m:ss`; `0:00` = cronómetro), sentido mostrado, pitido cada minuto, cuenta atrás (silenciosa, pitidos, voz, con vibración) y su inicio (5 a 30 s), conservación, nombre. **Eliminar** detiene un temporizador. |
| **Ajustes del modelo** | límites y trims ampliados, indicación y paso de los trims, trim de gas solo al ralentí, gas invertido, aviso de gas (y su posición), aviso de telemetría, aviso de potenciómetros, filtro de oscilaciones. |
| **Entrenador (modelo)** | modo (maestro, alumno, conector trainer, Bluetooth, módulo externo…), primer canal, número de canales. |
| **Alertas de señal débil** | niveles de alerta baja y crítica (el crítico debe ser menor). |
| **Módulo interno / Módulo externo** | primer canal, número de canales (nunca más allá de CH32), armado por el canal 5 (CH5) o por un interruptor en un módulo CRSF / ELRS. **Failsafe**: se ofrece solo para los módulos cuyo failsafe envía la radio (FrSky, FlySky, módulo multiprotocolo), con una línea por canal para las posiciones elegidas. **Con ELRS o Crossfire, el failsafe no se ajusta en la radio**: se ajusta en el receptor y en el controlador de vuelo (Betaflight). El tipo de módulo se elige en la radio. |
| **Sensores de telemetría** | nombre (4 caracteres), decimales, grabado en los registros, valor conservado al apagar, filtro, desplazamiento automático, solo valores positivos. **Eliminar** quita un sensor que ya no existe; la radio lo vuelve a encontrar en la siguiente búsqueda si aún existe. |

Solo se aceptan los valores que la radio puede guardar; un valor imposible se nombra y **Confirmar** queda en gris. Como los demás cambios, esperan en el editor, el TEST los usa, **Ver** los muestra antes y después (solo los valores que cambian) y **Guardar** los escribe con el conjunto. En el archivo solo cambian las líneas de los valores modificados.

> ⚠️ Tras cambiar el armado o el failsafe, haga un control en tierra, sin hélices.

### Los ajustes de la radio

La parte **Ajustes de la radio** muestra los ajustes de la propia radio (`RADIO/radio.yml`), comunes a todos los modelos, y la radio (tipo, versión de EdgeTX, modo de sticks, tema, modelo seleccionado). En modo **Escritura**:

- **Tema de la pantalla**: los colores y la imagen de fondo de la radio. Elija un tema del proyecto (carpeta `THEMES`), o **Crear un tema a partir de una foto…**: un archivo del dispositivo o una imagen del proyecto, que se coloca y amplía al tamaño de la pantalla, con un nombre y los colores de un tema existente. El nuevo tema se escribe con el conjunto;
- **Ajustes generales de la radio**: sonido (pitidos, volumen principal, volúmenes de los pitidos, los anuncios, el variómetro y la música, duración de los pitidos), vibración (modo, fuerza, duración), arranque e idioma (sin anuncio al arrancar, sin vibración al encender y apagar, idioma de los anuncios), pantalla (retroiluminación, pantalla apagada tras unos segundos), alertas y batería (nivel de batería, alerta de inactividad, «sonido apagado», alertas de señal y de trainer al apagar, pila del reloj), otros (zona horaria, unidades imperiales, identificador del propietario);
- **Entrenador (radio)**: para cada stick del maestro, el canal del alumno que lo controla, su acción (desactivado, suma, reemplaza) y su peso.

![Elegir o crear el tema de la pantalla](../EN/img/editor_theme.jpg)

El modo de sticks y la calibración se ajustan en la radio. La calibración de una radio nunca se sustituye. Los ajustes cambiados se escriben con el conjunto, en `RADIO/radio.yml`, con su suma de control recalculada: la radio acepta el archivo al arrancar.

**Comprobado con el firmware.** 2300 cambios de estos ajustes, incluidas las posiciones de arranque, los nombres y la imagen (temporizadores, ajustes del modelo, trainer, alertas, módulos, failsafe, sensores, ajustes de la radio y trainer de la radio, todos los valores en sus límites), fueron leídos y vueltos a escribir por EdgeTX 2.12.5 compilado desde sus fuentes: los archivos son idénticos byte a byte.

**Comprobaciones:**

- el archivo se compara, ajuste por ajuste, con el formato EdgeTX de la radio (versiones 2.10, 2.11 y 2.12, todas las radios); el resultado aparece en el panel del botón de comprobación;
- el archivo se lee y se vuelve a escribir con las reglas de la radio: el resultado debe ser idéntico byte a byte;
- se recalcula la suma de control de `RADIO/radio.yml`;
- se muestran observaciones útiles: interruptor lógico usado pero ausente, interruptor lógico que usa otro calculado después de él (su efecto llega un ciclo más tarde, unos milisegundos).

Para otra versión de EdgeTX, el contenido se muestra sin control de formato, y se indica.

## Perfiles preparados

Los perfiles se ofrecen en **Nuevo proyecto**, en **Modelo nuevo** y cuando un modelo aún no tiene configuración. Son 15: quad Betaflight, tinywhoop, cinewhoop, largo alcance GPS, avión y ala volante INAV, dron ArduPilot (6 modos de vuelo), avión RC clásico, planeador, helicóptero, coche, barco, crawler, dron de filmación y un perfil vacío.

![Los perfiles](../EN/img/editor_profiles.jpg)

Sigue una pregunta: el canal de armado para el bloqueo, y su sentido. Después se crean las páginas y los botones:

- cada **grupo de opciones** (por ejemplo ANGLE, HORIZON, ACRO) controla una **variable global**, con un valor por botón;
- cada **botón solo** (por ejemplo BEEPER) controla un **interruptor lógico**;
- los números evitan los que ya usa el modelo de la tarjeta.

Un resumen enumera las salidas por conectar. Si el modelo EdgeTX está en el proyecto, **Unir automáticamente…** las envía a los canales libres (véase [Unir los botones a los canales](#unir-los-botones-a-los-canales)). Si no, en EdgeTX: una mezcla con fuente MAX y peso GVn para una variable global, y una mezcla MAX activada por Ln para un interruptor lógico. Después, ajuste los rangos en Betaflight, INAV o ArduPilot.

> Hasta la versión 0.12.0, esta página aconsejaba una mezcla con *fuente* GVn al 100 %. Ese ajuste solo envía alrededor del 10 % del valor: si lo usó, sustitúyalo por una mezcla con fuente MAX y peso GVn.

Ningún perfil pone el armado ni el corte de motor en un botón de la pantalla: siguen en interruptores físicos.

## Historiales

El menú **Proyecto** tiene una opción **Historial**, con tres formas de volver atrás:

| | |
| --- | --- |
| **Configuración EdgeTX Switcher** | Una versión con fecha de la configuración en cada apertura, cada guardado y cada actualización desde la radio. |
| **Modelo EdgeTX** | El modelo antes y después de cada escritura. **Recuperar** lo devuelve al editor (nada se escribe antes de **Guardar**); **Descargar** lo descarga como archivo. |
| **Copias automáticas** | Los archivos reemplazados por las 5 últimas escrituras en el proyecto, incluidos el modelo y los ajustes de la radio. Elija una fecha: se muestra la lista de archivos y, después, **Restaurar estos archivos** los escribe. Se conserva la calibración actual de la radio. |

Para la configuración:

![El historial de un archivo](../EN/img/editor_history.jpg)

- Se conservan hasta **100 versiones** por archivo, y ninguna se borra antes de un año.
- **Cargar** vuelve a abrir una versión; **Descargar** la descarga como archivo.
- El trabajo no guardado se conserva como borrador, incluidos el modelo y los ajustes de la radio, aunque el móvil cierre la aplicación: se ofrece en la siguiente apertura.

El historial se guarda en el dispositivo, en el navegador o la aplicación que se usa.

### Cambiar de dispositivo

Cada dispositivo, y cada forma de abrir el editor, guarda sus propios ajustes y su historial. Para trasladarlos:

1. en el dispositivo antiguo: **Proyecto > Historial > Configuración EdgeTX Switcher > Exportar el historial**, y **Ajustes de la herramienta > Exportar**;
2. en el nuevo: importe estos dos archivos.

Sus proyectos se transportan con una **Copia de seguridad completa (.tar.gz)**: en el nuevo dispositivo, es el punto de partida de un nuevo proyecto.

## El registro

El engranaje ⚙️, en el extremo derecho de la barra superior, abre un panel sobre toda la página; se convierte entonces en una cruz, que lo cierra. Arriba: el **idioma** del editor, el libro 📖 (los manuales en línea, en ese idioma) y la llave 🔧 (los ajustes de la herramienta). Abajo a la izquierda: la versión del editor.

En el centro, el **registro**: todos los mensajes del editor, todas las preguntas con la respuesta elegida y los archivos abiertos, con fecha y solo de lectura, los más recientes abajo. Los fallos aparecen en color. Se conservan las últimas 1.000 líneas en el dispositivo; **Copiar** las pone en el portapapeles y **Vaciar el diario** las borra tras confirmar.

![El registro](../EN/img/editor_journal.jpg)

## Salir

La **✕** de la barra superior, en la página Botones y en la página Modelo, cierra el conjunto abierto y vuelve a la pantalla de inicio.

En un ordenador, el pequeño pictograma de salida, en el extremo derecho de la barra superior, cierra el editor. No aparece en un móvil ni en una tableta: Android e iOS conservan la aplicación en memoria, y su propio gesto de cierre es mejor.

El editor pregunta siempre antes de cerrar un conjunto o de salir, aunque todo esté guardado. También preguntan el botón Atrás de un móvil y la cruz de la ventana. Si algo no está guardado, la pregunta es **¿Descartar los cambios?**: **Quedarse** (la opción propuesta) le deja en la página para guardar; **Salir sin guardar** cierra el editor y esos cambios se pierden. Si el navegador no permite que la página se cierre sola (una pestaña normal), un mensaje lo dice: cierre la pestaña. Al cerrar la ventana con su propia cruz, la pregunta es la del navegador, cuyo texto no se puede cambiar.

## Ajustes de la herramienta

El engranaje ⚙️, en el extremo derecho de la barra superior, y después la llave 🔧 abren los ajustes del editor. No cambian nada en el archivo de la radio. La ayuda de cada parte está tras el **?** junto a su título. Abajo se indican la versión del editor y la versión de EdgeTX Switcher que instala; el mismo texto aparece al pasar el ratón sobre el nombre de la herramienta, arriba a la izquierda, y en el registro. Debajo: la dirección de la página oficial y **Informar de un problema** (véase [Comunicar un problema](#comunicar-un-problema)).

Los ajustes están plegados por temas. Toque una línea para abrirla; lo elegido se escribe al final. La cruz de arriba a la derecha cierra la ventana de los ajustes, como todas las demás ventanas.

- **Pantalla**: idioma, ajustes mostrados, texto grande, ayuda, fondo de la vista previa;
- **Radio y tamaños de pantalla**: la radio de la vista previa, la forma de sus teclas, la vista previa en todos los tamaños de pantalla;
- **Anuncios de voz**;
- **Proyecto y archivos**: carpeta del proyecto, texto del archivo, copia de estos ajustes;
- **Ayuda y documentación**: manuales, visita guiada, atajos de teclado, registro, comunicar un problema;
- **Versión de la herramienta**.

| Ajuste | Función |
| --- | --- |
| 🌐 **Idioma de la herramienta** | Idioma del editor: 14 idiomas, los mismos que los del script de la radio y los manuales (también en la lista de arriba a la derecha). En el primer inicio es el del dispositivo. El árabe se escribe de derecha a izquierda. El idioma de los mensajes de la radio se elige en los ajustes generales del archivo. |
| 🧩 **Ajustes mostrados** | **Completo**: todos los ajustes. **Simplificado**: véase [más abajo](#vista-simplificada). |
| 👓 **Texto grande**, **Ayuda siempre visible** | Dos interruptores, para todo el editor. La visita guiada y la lista de atajos de teclado están en **Ayuda y documentación**. |
| 🔘 **Forma de las teclas bajo la pantalla** | Cada forma se muestra con su dibujo: redonda, cuadrada, rectángulos, rectángulos verticales, flechas u horquillas. La opción **Espacio en el centro** deja un pequeño espacio entre las dos mitades de la fila (3 y 3 botones, o 2 y 2 en una radio de 4 botones), para todas las formas. El ejemplo muestra el resultado. Al elegir una radio se ajustan la forma y el espacio como en sus botones, cuando se conocen; después puede cambiarlos. |
| 💾 **Carpeta del proyecto** | Dónde está el proyecto abierto, y **Cambiar** para abrir otro. También sirve para los anuncios y los fondos de pantalla. |
| 🔊 **Anuncios de voz** | Activa los anuncios en TEST y ajusta su volumen. |
| 🖼️ **Fondo de la vista previa** | Al principio, el fondo del tema elegido en la radio (`RADIO/radio.yml`), leído en la carpeta `THEMES` del proyecto; si ese tema no está, la imagen de EdgeTX, como en la radio. Una línea dice cuál se muestra. Puede elegir otra imagen, o ninguna, para juzgar la legibilidad de los textos. Las imágenes de la tarjeta SD se leen después de abrirse los ajustes y luego se conservan: en un móvil, la lista puede tardar unos segundos en llenarse la primera vez. |
| 📐 **Radio y tamaños de pantalla** | La radio de la vista previa: 20 radios, una por línea, ordenadas por marca. Al abrir un proyecto, se reconoce por sus ajustes (`radio.yml`); una TX15 y una TX15 MAX son iguales ahí, y su elección se conserva. Puede elegir otra radio distinta de la de los archivos abiertos, para ver cómo queda la página en ella: se dibuja enseguida, también en la página Modelo, sigue elegida la próxima vez, y una línea permite volver. Los interruptores que los archivos abiertos no tienen se dibujan y se nombran en gris. **Ver la vista previa en todos los tamaños de pantalla** muestra la página en los cuatro tamaños de pantalla de EdgeTX (se dibuja solo al abrirlo). |
| 📤 **Copia de estos ajustes** | Exporta o importa los ajustes de la herramienta, para otro dispositivo. |
| 🔄 **Versión de la herramienta** | **Buscar una actualización**: solo cuando pulsa este botón, el editor pide a su página oficial el número de la última versión; no se envía nada más. Si existe una versión más reciente, **Actualizar ahora** la instala y reinicia el editor (se conserva su trabajo en curso). Una copia sin conexión (zip) remite a la página de descarga. |

### Vista simplificada

La vista **Simplificado** muestra los ajustes habituales y pliega los demás. Se elige en los ajustes de la herramienta, y se mantiene en este dispositivo.

- **Página Botones**: en cada recuadro, los ajustes menos habituales están bajo una sola línea, **Opciones avanzadas**. La línea nombra los que usa su archivo; un clic los abre.
- **Página Modelo**: se muestran diez partes. **Más partes** abre las demás (interruptores lógicos, entradas, mezclas, salidas, modos de vuelo, variables, funciones especiales, archivo completo). Una parte con un cambio pendiente sigue visible.

Nada se quita ni se cambia en sus archivos, y un punto por comprobar en un ajuste plegado lo abre.

## Atajos de teclado

| Tecla | Acción |
| --- | --- |
| Ctrl+S | Guardar |
| Ctrl+Shift+S | Exportar una copia a… |
| Ctrl+O | Menú Proyecto |
| Ctrl+Z / Ctrl+Y | Deshacer / rehacer (páginas Botones y Modelo) |
| Ctrl+, | Ajustes de la herramienta |
| E / T | Modo EDIT / TEST |
| PageUp / PageDown | Página anterior / siguiente |
| 1 … 6 | EDIT: elegir SW1 a SW6; TEST: pulsar |
| ← → | TEST: página anterior / siguiente; en un rango seleccionado: valor anterior / siguiente |
| F | TEST: mostrar el menú Footer |
| V | Abrir la comprobación |
| H | Historial |
| Enter | Confirmar la agrupación en curso |
| Esc | Cerrar, deseleccionar, cancelar la agrupación en curso |
| ? | Lista de atajos |

En un Mac, Ctrl es la tecla ⌘.

## Actualizar, desinstalar

**Actualizar la aplicación.** Instalada desde la página del editor, se actualiza sola al abrirla con Internet. Antes de cada escritura (Guardar, Exportar, Copia de seguridad completa), comprueba también que es la última versión y propone la actualización si hace falta, sin perder su trabajo. Para comprobarlo enseguida, use **Buscar una actualización** en los ajustes de la herramienta. Las nuevas versiones están en la [página de descarga](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest). Instalada desde el archivo zip: sustituya `index.html` en la carpeta de la aplicación por la nueva versión, inicie una vez el lanzador y abra la aplicación. Sus ajustes y su historial se conservan.

**Desinstalar.** En la aplicación, abra el menú ⋮ y después **Uninstall** (en un móvil: pulsación larga en el icono y después **Uninstall** o **Quitar**). Si usó el archivo zip, elimine también su carpeta. Sus archivos de modelo en la radio no se tocan.

## Preguntas frecuentes

**¿Hace falta conexión a Internet?** No para trabajar: el editor funciona por completo en su dispositivo, y el script EdgeTX Switcher que instala es el que lleva dentro. Antes de escribir, solo lee en Internet el número de su última versión, para actualizarse si hace falta; no se envía nada. Sin conexión, escribe de todos modos y lo dice. La página Anuncios descarga además su motor de voz, una sola vez y a petición suya; sus anuncios no se envían.


**Mi archivo no aparece en la radio.** Compruebe que está en `/SCRIPTS/SWPAGE/`, que tiene exactamente el nombre del modelo, y reinicie la radio.

**«Guardar» está en gris.** No hay ningún proyecto abierto: cree uno, o abra uno.

**El modelo de la radio no es el del editor.** Use **Proyecto > Actualizar desde la radio**: el conjunto de la radio se escribe enseguida en el proyecto, que queda idéntico a la radio.

**La copia a la radio muestra una diferencia en `radio.yml`.** El editor muestra cada ajuste que difiere. Cuando la radio tiene ajustes más recientes (fondo, anuncio de inicio…), elija **Keep the settings of the destination**, o importe antes desde la radio. Cuando solo difiere la forma de escribir el archivo, se dice y no se escribe nada.

**No se reconoce mi carpeta.** Elija la raíz de la tarjeta, la que contiene `MODELS` y `SCRIPTS`. En la radio conectada por USB, es la propia unidad. Un proyecto necesita una estructura de radio reconocida; para una copia, se puede usar otra carpeta de todos modos.

**¿Dónde están las versiones antiguas reemplazadas en la radio?** En `/SCRIPTS/SWPAGE/BACKUP/` en la tarjeta, como archivos `.zip` (los 5 últimos). Para volver a ponerlas: **Proyecto > Historial > Copias automáticas**.

**El editor dice que una escritura no terminó.** La radio se desconectó o la aplicación se cerró durante una escritura. Elija **Dejar como antes** y guarde de nuevo.

**Mis trims son para volar: ¿puede desactivarlos el editor?** No, salvo los que su archivo nombra para pasar páginas o mostrar el menú Footer, y la confirmación lo dice. Hasta la versión 0.12.0, un archivo sin línea `PAGE_PREV` / `PAGE_NEXT` desactivaba también el trim de alerones al guardar. Para restaurarlo: parte **Modos de vuelo** del modelo, en Escritura, **Modificar** en el modo, y elija «own» para este trim.

**El historial ha desaparecido.** Pertenece a cada navegador y a cada forma de abrir el editor. Abra el editor como de costumbre, o importe un historial exportado.

**¿Puedo seguir cambiando el archivo a mano?** Sí. El editor conserva sus comentarios y solo reescribe las líneas cambiadas. El [manual de usuario](MANUAL.md) describe cada línea del archivo.

## Comunicar un problema

Los problemas, preguntas e ideas se escriben en la página del proyecto, en GitHub: [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). Hace falta una cuenta gratuita de GitHub. Escriba en **inglés o francés**.

1. En el editor, abra el engranaje ⚙️ > 🔧 y después **Informar de un problema**.
2. Pulse **Copiar la información**: se copian los números de versión, el navegador y el registro. Contienen los nombres de sus archivos y modelos, nada más.
3. Pulse **Abrir GitHub**, elija el tipo de informe, describa lo que hizo, lo que esperaba y lo que ocurrió, y pegue la información.

El editor nunca envía nada por sí mismo: usted elige lo que publica. Los informes son públicos, así que no incluya nada personal. A menudo ayuda añadir su archivo de ajustes (`/SCRIPTS/SWPAGE/<model>.txt`) o una foto de la pantalla.

## Historial de versiones

El historial se mantiene en inglés: [Version history](../EN/EDITOR.md#version-history).
