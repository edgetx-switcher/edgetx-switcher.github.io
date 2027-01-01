# EdgeTX Switcher — Manual de uso

Versión 0.7.5

> Este manual se tradujo con ayuda de IA y no lo ha revisado un hablante nativo. En caso de duda, los manuales en [inglés](../EN/MANUAL.md) y en [francés](../FR/MANUAL.md) son la referencia. Los nombres de los menús de EdgeTX se dejan en inglés; en el capítulo de instalación están en el idioma de la radio, con el inglés entre paréntesis.

![Los seis botones de la radio y su página en la pantalla](../img/radio.png)

**EdgeTX Switcher da varias vidas a los seis botones luminosos SW1 a SW6 de su radio.** Cada página de la pantalla les asigna un nuevo juego de funciones: modos de vuelo, limitador de gas, LED del dron, pitidos… Los LED de los botones toman los colores de la página mostrada y una tabla en la parte inferior de la pantalla resume el estado del modelo.

**Contenido**

1. [En pocas palabras](#en-pocas-palabras)
2. [Instalación en la radio](#instalación-en-la-radio)
3. [La pantalla](#la-pantalla)
4. [Los botones](#los-botones)
5. [Cambiar de página](#cambiar-de-página)
6. [El menú Footer](#el-menú-footer)
7. [Bloqueo en vuelo](#bloqueo-en-vuelo)
8. [Confirmación por telemetría](#confirmación-por-telemetría)
9. [Modo táctil](#modo-táctil)
10. [Radios con selector de 6 posiciones](#radios-con-selector-de-6-posiciones)
11. [Configuración](#configuración)
12. [Referencia del archivo de configuración](#referencia-del-archivo-de-configuración)
13. [Mensajes y solución de problemas](#mensajes-y-solución-de-problemas)
14. [Seguridad](#seguridad)
15. [Radios compatibles](#radios-compatibles)
16. [Glosario](#glosario)
17. [Comunicar un problema](#comunicar-un-problema)
18. [Historial de versiones](#historial-de-versiones)
19. [Anexo: instalación a mano](#anexo-instalación-a-mano)

## En pocas palabras

| | |
| --- | --- |
| 📄 **Hasta 15 páginas** | Cada página da un nuevo papel a los seis botones SW1 a SW6. |
| 💡 **LED que hablan** | Cada botón se ilumina con el color de su función, página a página. |
| 🔊 **Anuncios de voz** | La radio anuncia el ajuste elegido y el número de página. |
| 📊 **Una tabla de estado** | La parte inferior de la pantalla muestra en palabras claras el estado de los canales importantes: armado, modo de vuelo, potencia de vídeo… |
| ⬅️➡️ **El menú Footer** | Una fila de botones adicional, siempre igual, que aparece al mantener un interruptor. Sirve, entre otras cosas, para cambiar de página. |
| 🔒 **Bloqueo en vuelo** | Con el dron armado, los botones y la pantalla táctil pueden quedar bloqueados. |
| 👆 **Modo táctil** | De forma opcional, los botones también se tocan en la pantalla; la barra superior y los trims se dibujan de nuevo. |
| 🎛️ **El selector de 6 posiciones** | En las TX16S MK II, T16 y T18, sus seis posiciones sustituyen a SW1 a SW6. |
| ✏️ **Un editor visual** | Todo se configura desde un ordenador o un móvil, viendo la pantalla de la radio. El editor también puede instalar el script y completar el modelo EdgeTX en la tarjeta SD. |

EdgeTX Switcher es libre y de código abierto. Funciona en las radios con pantalla en color con EdgeTX 2.12 o posterior que tengan los botones de función SW1 a SW6 o un selector de 6 posiciones. Se diseñó con las RadioMaster TX15 y TX15 MAX.

> **Lo que no hace.** EdgeTX Switcher no pilota el dron directamente: controla interruptores lógicos y variables globales de su modelo. El modelo los usa después en sus mezclas, modos de vuelo o funciones especiales.

## Instalación en la radio

El editor hace toda la instalación: no hay nada que ajustar en la radio. La instalación se hace una vez por modelo.

> ⚠️ **Antes de empezar**: haga una copia de seguridad del modelo, quite las hélices en todas las pruebas y compruebe que la radio tiene EdgeTX 2.12 o posterior.

1. Abra **https://edgetx-switcher.github.io/** en Chrome o Edge, en un ordenador o un teléfono Android, e [instale el editor](EDITOR.md#instalar-el-editor).
2. Conecte la radio por USB (modo **Almaz. USB (SD)**), toque **Nuevo proyecto** y elija la radio: el editor copia sus archivos en su dispositivo.
3. Abra su proyecto en EdgeTX Switcher Config, prepare sus botones y elija **Guardar · Exportar > Guardar**.
4. La primera vez, elija dónde poner EdgeTX Switcher **en la radio** (vea la imagen) y confirme.
5. Conecte la radio por USB (modo **Almaz. USB (SD)**), luego **Guardar · Exportar > Exportar una copia a…** y elija la radio. El editor lee primero sus ajustes: si algo impide la instalación, dice qué hay que cambiar y no escribe nada.
6. Al final de la copia, el editor dice en qué pantalla de la radio están sus botones. Expulse la radio, desconéctela, deslice hasta esa pantalla y siga con [Comprobar](#-comprobar).

El editor copia los archivos, ajusta los botones SW1 a SW6 y los interruptores lógicos, pone en marcha el motor, añade la pantalla de los botones y los indicadores, y libera los trims usados.

![La parte «En la radio» de la ventana: la pantalla de los botones y la barra superior](img/install_editor.png)

- **Pantalla de los botones**: toque el número que quiera. Se añade después de sus pantallas, salvo que elija otro. Sus pantallas conservan su contenido; las siguientes avanzan un número.
- **Barra superior**: el indicador de página y el indicador AUDIO ON / OFF ocupan un lugar cada uno. Si no hay bastante espacio, la ventana dice cuántos lugares hacen falta y cuántos hay libres: toque en la barra un elemento para quitarlo, o desmarque un indicador.

¿No quiere usar el editor? Vea [Anexo: instalación a mano](#anexo-instalación-a-mano).

### ✅ Comprobar

1. Reinicie la radio: aparece la tabla y la barra superior muestra «1/5» con el ejemplo suministrado.
2. Mantenga SF y pulse SW6: la página cambia, con sus textos y sus LED.
3. Pulse cada botón: su casilla y su LED cambian, y las salidas lo siguen.
4. Apague y encienda la radio: los botones recuperan su estado.

### Si aparece un mensaje en lugar de los botones

No hay nada roto: el mensaje dice qué falta por hacer. Aparece cuando falta un paso en una instalación a mano, cuando después se ha cambiado un ajuste en la radio, o cuando la copia se ha interrumpido. Con el editor, exporte de nuevo a la radio: repone lo que falta. Sin el editor, siga esta tabla.

![Dos mensajes: la pantalla por ajustar y el motor sin iniciar](img/install_check.png)

| Usted ve | Por qué | Haga |
| --- | --- | --- |
| «Hay que ajustar esta pantalla» | El modo de vuelo, los sliders o los trims siguen a la vista, o la disposición tiene varios recuadros. | Paso ⑤, puntos **5** y **6**. |
| «EdgeTX Switcher no está iniciado», «-/-» o «AUDIO -» en la barra | Falta la función especial o no está activada. Es normal antes del paso ④. | Paso ④. Si ya está hecho, reinicie la radio. |
| «EdgeTX Switcher está detenido» y «Archivo ausente» | El modelo aún no tiene su archivo, o el archivo no lleva el nombre del modelo. | Paso ①. |
| «EdgeTX Switcher está detenido» y un número de línea, «ERR» en la barra | Una línea del archivo es incorrecta. | Corrija esa línea, o abra el archivo en el editor: la muestra. |
| Un aviso que nombra SW1 a SW6 al encender | La radio sigue comprobando la posición de los botones. | Paso ②, **Chequeos prevuelo**. |
| Ningún botón | Está en otra pantalla. | Deslice hasta la pantalla de los botones (o tecla PAGE). |

## La pantalla

EdgeTX Switcher ocupa una pantalla entera de la radio. Arriba, los botones de la página; abajo, la tabla de estado.

![La pantalla de EdgeTX Switcher, con los elementos numerados](../img/screen.png)

| | Elemento | Qué muestra |
| --- | --- | --- |
| ① | **Indicador de página** | La página mostrada y el número de páginas: «3/5». Queda visible en la barra superior, en todas las pantallas de la radio. |
| ② | **Indicador de grupo** | El número del botón activo del grupo, sobre un fondo de su color. |
| ③ | **Botón activo** | Su casilla está enmarcada o rellena con su color. |
| ④ | **Grupo en dos filas** | El borde de puntos indica que el grupo sigue en la fila siguiente. |
| ⑤ | **Botón solo** | Una casilla redondeada por los dos lados, separada de las vecinas. |
| ⑥ | **Tabla de estado** | El estado de los canales importantes, igual en todas las páginas. Un marco o un fondo de color señala un estado que conviene vigilar. De forma opcional, una marca o una cruz dice si el dron [confirma ese estado](#confirmación-por-telemetría). |

En la radio, los seis botones están numerados del 1 al 6: son los botones SW1 a SW6 de EdgeTX.

En la pantalla, los botones se colocan en dos filas: SW1 a SW3 arriba, SW4 a SW6 abajo. Cada página puede elegir otra disposición, hasta seis botones en una sola fila.

**Leer la forma de las casillas.** Los botones de un grupo están unidos: el grupo empieza con un borde redondeado, sus botones se separan con líneas de puntos y termina con un borde redondeado. Un botón solo está redondeado por los dos lados.

## Los botones

### Tres formas de reaccionar

Cada botón pertenece a un grupo o está solo. De ello depende lo que hace una pulsación.

| Tipo | Una pulsación | Otra pulsación en el botón activo |
| --- | --- | --- |
| 🔘 **Grupo RADIO** | El botón se enciende y el anterior se apaga. Siempre hay un botón encendido. | No cambia nada; el anuncio se repite. |
| 🔲 **Grupo EXCLUSIVE** | El botón se enciende y el anterior se apaga. | El botón se apaga: ya no queda ningún botón del grupo encendido. |
| ⏻ **Botón solo** | El botón se enciende. | El botón se apaga. |

Un grupo RADIO conviene a un ajuste con varias posiciones, como un limitador de gas al 20, 60 o 100 %. Un botón solo conviene a una función de encendido y apagado, como los pitidos del dron.

![Tres formas de repartir los seis botones en grupos](../EN/img/groups.png)

Un grupo reúne de 2 a 6 botones seguidos. Las salidas y los LED reaccionan al instante. Si se pulsan dos botones a la vez, se tienen en cuenta los dos.

### Los LED

Los LED muestran siempre la página actual.

| El botón está… | Su LED |
| --- | --- |
| encendido | toma su color «ON» |
| apagado | toma su color «OFF» o el color de reposo de la radio |
| sin usar en esta página | queda apagado |

### Los anuncios

En cada pulsación, la radio anuncia el ajuste elegido tras un breve retardo. Si pasa deprisa de un botón a otro dentro de un grupo, solo se anuncia el último. Un interruptor de la radio puede silenciar todos los anuncios.

### Cambiar de página no cambia nada

Cada página conserva sus ajustes, esté o no en pantalla. Si el limitador de gas está al 60 % en la página 1, ir a la página 4 para ajustar el volumen lo deja al 60 %.

### Al encender

Los botones recuperan el estado que tenían al apagar. Se muestra la página 1. Un botón sin memoria parte de su estado inicial.

## Cambiar de página

Lo más sencillo es usar las flechas del menú Footer:

1. **Mantenga el interruptor SF** pulsado. El menú Footer aparece en la parte inferior de la pantalla.
2. **Pulse SW6** ➡️ para la página siguiente, o **SW1** ⬅️ para la anterior.
3. **Suelte SF.** Los botones vuelven a controlar la página mostrada.

Las páginas forman un bucle: tras la última viene la primera. El indicador de página lo sigue, los LED toman enseguida los colores de la nueva página y la radio anuncia su número.

> 💡 **Otros mandos pueden cambiar de página**, en lugar de las flechas o además de ellas: un trim, un interruptor momentáneo o un interruptor lógico, hasta seis en cada sentido. Se eligen con los parámetros `PAGE_PREV` y `PAGE_NEXT` (véase la referencia). Se puede cambiar de página desde cualquier pantalla de la radio. No se usa ningún trim si no se elige: un trim elegido aquí deja de ajustar su stick. En un avión, un planeador o un helicóptero, conserve las flechas del menú Footer.

## El menú Footer

El menú Footer es una fila de botones adicional, la misma en todas las páginas. Funciona como la tecla Mayúsculas de un teclado: queda en pantalla **mientras mantiene su interruptor** y desaparece al soltarlo.

![El menú Footer en la parte inferior de la pantalla](../EN/img/footer.png)

Mientras está en pantalla:

- ocupa el lugar de la tabla de estado, en la parte inferior;
- los botones de la página siguen visibles arriba, sin cambios;
- SW1 a SW6 controlan los botones del menú, y sus LED toman los colores de este.

### El menú suministrado

| Botón | Pictograma | Función |
| --- | --- | --- |
| SW1 | ⬅️ | Página anterior. |
| SW4 | ⚙️ | Libre para sus propios ajustes. |
| SW5 | 🔒 | Candado del bloqueo en vuelo. |
| SW6 | ➡️ | Página siguiente. |

En el archivo suministrado, el menú aparece con el interruptor **SF** mantenido, o con los trims verticales T2 y T3 empujados en cualquier sentido. Puede elegir otros mandos, hasta seis: deben volver solos al reposo al soltarlos (interruptor momentáneo, trim o interruptor lógico).

### Dos clases de botones

- **Botón MOMENTARY**: cada pulsación da un impulso breve y el botón se suelta solo. En reposo, su casilla es de puntos. Las flechas son botones MOMENTARY.
- **Botón solo**: cada pulsación lo enciende o lo apaga, y su estado se conserva cuando el menú desaparece. El candado es un botón solo.

### Las alarmas siguen visibles

Una casilla de estado que parpadea, como «ARMED», sigue visible sobre el menú Footer, en su lugar habitual. Nunca se pierde una alerta.

## Bloqueo en vuelo

En vuelo, una pulsación accidental puede cambiar un ajuste. El bloqueo lo impide.

![La radio bloqueada durante el vuelo](../EN/img/lock.png)

### Cómo funciona

La radio se bloquea cuando **el dron está armado** y **el candado está cerrado** 🔒. El candado se cierra en cada encendido.

Durante el bloqueo:

- SW1 a SW6 no tienen efecto, ni en las páginas ni en el menú Footer;
- la pantalla táctil está desactivada; en modo táctil, el widget sigue a pantalla completa pero no reacciona a los toques ni a las teclas;
- la palabra **BLOQUEADO** aparece en rojo en el centro de la pantalla;
- los trims elegidos en `PAGE_PREV`, `PAGE_NEXT` y para el menú Footer dejan de tener efecto; los demás trims, los que sirven para volar, siguen con EdgeTX;
- los demás mandos de `PAGE_PREV` y `PAGE_NEXT` (interruptor momentáneo, interruptor lógico) siguen cambiando de página, y el interruptor del menú Footer sigue mostrándolo.

**Desarmar siempre lo desbloquea todo.** El candado queda cerrado: volverá a bloquear en el siguiente armado.

### Volar sin bloqueo

Antes de armar, mantenga SF y pulse **SW5**: el candado se abre 🔓. No se puede abrir en vuelo, porque los botones están bloqueados.

> ℹ️ EdgeTX Switcher no puede bloquear las teclas SYS, MDL, TELE, PAGE y RTN ni la rueda. EdgeTX tiene su propio bloqueo: en **Radio Setup**, active **Key lock (SYS+MDL hold)** y luego mantenga SYS y MDL a la vez para bloquear o desbloquear.

## Confirmación por telemetría

La tabla de estado muestra lo que la radio **pide**. Con la telemetría también puede mostrar si el dron lo ha **hecho**: el controlador de vuelo puede, por ejemplo, rechazar el armado aunque el interruptor de la radio esté en posición.

![Dos tablas de estado: armado confirmado, armado no confirmado](../EN/img/telemetry.png)

| Signo | Significado | Sonido |
| --- | --- | --- |
| Marca verde | El dron confirma el estado pedido. | Ninguno. |
| Cruz roja | El dron no lo ha confirmado tras el plazo (3 segundos por defecto). | Un anuncio, una sola vez: «Fallo de telemetría», o el suyo. |
| Sin signo | No se comprueba nada: espera de la respuesta, dron apagado o estado del que el dron no dice nada. | Ninguno. |

También se puede comprobar un canal sin casilla en la tabla de estado: el anuncio es entonces el único signo.

### Lo que el dron puede confirmar

La respuesta viene de un **sensor de telemetría** del modelo. El sensor `FM` (modo de vuelo), que Betaflight e INAV envían a través de un receptor ELRS o Crossfire, basta para lo principal:

| Estado | Confirmado por `FM` |
| --- | --- |
| Armado | Sí. |
| Modos de vuelo Angle, Horizon y Acro | Sí. |
| Airmode | Solo en Acro: en Angle y Horizon, el dron no dice nada. |
| Modo tortuga, zumbador, potencia, modo PIT | No con Betaflight. |

### Lo que hace falta

1. **En el dron**: la telemetría activada. En Betaflight, es la función **Telemetry** de la pestaña Configuration.
2. **En la radio**: el sensor `FM` en **Modelo > Telemetry**. El editor lo añade al modelo; sin el editor, inicie la búsqueda de sensores con el dron encendido.
3. **Con ELRS**: un valor de **Telem Ratio** suficiente, por ejemplo 1:8 o 1:16. Cuanto más bajo es, más tarda la respuesta: alargue el plazo en consecuencia. El valor **Race** corta la telemetría una vez armado: el armado nunca podría confirmarse.
4. **En el archivo**: la sección [`[TELEMETRY]`](#telemetry-confirmación-por-telemetría), escrita por el editor o a mano.

El sensor dispone de al menos 10 segundos para dar su primer valor tras establecerse el enlace: encender el dron no provoca ningún anuncio. Si se pierde el enlace, los signos se borran sin anuncio: EdgeTX ya avisa. Los anuncios de fallo obedecen al interruptor `MUTE`.

> ⚠️ Una marca verde indica que el controlador de vuelo declara ese estado. No sustituye la comprobación antes de volar.

## Modo táctil

De forma opcional, los botones de la página también se pueden tocar en la pantalla. El modo táctil se activa por modelo con `TOUCH = ON`. Necesita una radio con pantalla táctil: TX15, TX16S, T18…

![Modo táctil: la pantalla habitual y, después, el tacto activado](../EN/img/touch_normal.png)

### Cómo funciona

EdgeTX solo transmite los toques a un widget cuando este ocupa la pantalla en modo de pantalla completa. Por eso EdgeTX Switcher usa la disposición **App mode** de EdgeTX: el widget está solo en la vista y dibuja él mismo la barra superior y, si lo desea, los trims.

- **Sin ningún gesto**, la pantalla se parece a la habitual y los botones SW1 a SW6 funcionan con normalidad. En la primera visualización, un mensaje recuerda que una pulsación larga activa el tacto.
- **Una pulsación larga en la pantalla (1 segundo aproximadamente)** activa el tacto. Aparece una esquina doblada amarilla en la casilla del número de página.
- **Mantener RTN** desactiva el tacto. SYS, MDL y TELE también lo desactivan: la radio responde a partir de la pulsación siguiente.

![Tacto activado: esquina doblada amarilla, casilla tocada con marco](../EN/img/touch_active.png)

| Gesto o tecla | Efecto |
| --- | --- |
| Tocar una casilla | Pulsación de ese botón. La casilla se enmarca al contacto; la acción se produce al levantar el dedo, con una breve vibración. |
| Deslizar el dedo a la izquierda / a la derecha | Página siguiente / página anterior. |
| PAGE >, PAGE <, rueda | Página siguiente o anterior. |
| SYS, MDL, TELE, mantener RTN | Sale del modo táctil. |

El gesto debe repetirse tras cada cambio de vista y cada reinicio: EdgeTX no recuerda el modo de pantalla completa.

**Durante el bloqueo en vuelo**, el widget sigue a pantalla completa pero ya no reacciona a nada: ni toques ni teclas. La esquina amarilla desaparece.

### La barra superior

EdgeTX Switcher dibuja la barra superior en los mismos lugares y tamaños que EdgeTX. El pequeño botón EdgeTX, arriba a la izquierda, sigue visible. Las zonas se eligen en la sección `[TOPBAR]` o en el editor, que puede retomar la barra superior real del modelo.

| Zona | Qué muestra |
| --- | --- |
| `PAGE` | El número de página, y la esquina doblada cuando el tacto está activado. |
| `TIME` | La hora y la fecha de la radio. |
| `RADIO` | Las barras de recepción y la batería de la radio. |
| `VALUE` | Un valor de EdgeTX: tensión, telemetría (RSSI, LQ, RxBt…), canal. |
| `TIMER` | Un temporizador del modelo, de 1 a 3. |
| `TEXT` | Un texto fijo, en el color elegido. |
| `SWITCH` | El estado de un interruptor: un texto y un color para ON, un texto y un color para OFF. |

El ancho de una zona se cuenta en unidades de la barra superior de EdgeTX: la barra tiene 6 en una pantalla de 480 px de ancho, 5 en 320 px y 7 en 800 px.

### Los trims

Con `TRIMS = ON`, los cuatro trims se dibujan en su lugar habitual, según los valores del modelo. El contenido queda entonces un poco más pequeño.

### Instalar el modo táctil

En lugar del paso ⑤ de la instalación:

1. Toque el logotipo EdgeTX, luego **UI Setup**, la pestaña **+** y **Add Screen**.
2. **Diseño** (Layout): elija **App mode**.
3. Coloque el widget **SwPage** en la única zona. Los widgets SwPgNum y SwAudio no hacen falta: las zonas `PAGE` y `SWITCH` los sustituyen.
4. En el archivo, ponga `TOUCH = ON`, y `TRIMS = ON` para ver los trims; luego reinicie la radio.

## Radios con selector de 6 posiciones

> ⚠️ **Experimental**: este modo aún no se ha probado en una radio real. Haga una prueba completa en tierra, sin hélices, antes de volar, e informe de lo que no funcione.

Las RadioMaster TX16S MK II y MK I, y las Jumper T16 y T18 no tienen botones SW1 a SW6, sino un selector de 6 posiciones: seis teclas luminosas, de las que solo una está pulsada a la vez. Con `SIXPOS = 6POS`, sus seis posiciones se convierten en los botones.

- **Pasar a otra posición equivale a pulsar ese botón.** La posición al encender no es una pulsación: cada página conserva su estado memorizado.
- **Un solo grupo RADIO por página**, que reúne todos sus botones: solo una posición se ilumina a la vez. Sin botón solo, sin grupo EXCLUSIVE, sin menú Footer, sin candado.
- **La radio gestiona los LED**: muestran la posición del selector, no los colores de las páginas.
- **Las páginas se cambian** con los mandos elegidos en `PAGE_PREV` y `PAGE_NEXT`: un interruptor momentáneo (SH en la TX16S) o trims.

**Tras un cambio de página**, el selector ya está en una posición. Para elegir el botón de esa posición, pase antes por otra, o use una de estas ayudas:

- una **marca amarilla**, en la esquina de la casilla, muestra la posición del selector cuando no es el botón activo;
- el interruptor **`SIXPOS_APPLY`**, por ejemplo `SH_` (momentáneo en la TX16S), aplica la posición actual a la página;
- en **modo táctil**, tocar la casilla elige el botón directamente.

> ⚠️ Antes de volar, pruebe cada posición, página por página, con las hélices quitadas.

## Configuración

Todos los ajustes de un modelo caben en un archivo de texto, `/SCRIPTS/SWPAGE/<model name>.txt`. Hay dos formas de modificarlo:

| | |
| --- | --- |
| ✏️ **El editor EdgeTX Switcher Config** | La forma recomendada. Ve la pantalla de la radio mientras configura, y el archivo se comprueba exactamente como en la radio. Funciona en ordenadores y móviles. También puede instalar el script, completar el modelo EdgeTX y copiarlo todo en la radio. Tiene su propio manual: [EdgeTX Switcher Config — Manual del editor](EDITOR.md). |
| 📝 **Un editor de texto** | El archivo es texto sin formato. La parte siguiente describe cada línea. |

Tras cada cambio, copie el archivo en la tarjeta SD (el editor puede hacerlo) y **reinicie la radio**: el archivo se lee al encender.

Conserve siempre una copia de su archivo fuera de la radio.

## Referencia del archivo de configuración

Esta parte describe cada línea del archivo. Con el editor no necesita leerla: está aquí como referencia.

### Reglas de escritura

- Una instrucción por línea: `PARAMETER = value`.
- Todo lo que sigue a `#` es un comentario.
- El archivo se divide en secciones, cada una con un título entre corchetes.
- Las palabras clave se escriben en inglés, en mayúsculas o minúsculas. Los decimales llevan punto: `0.3`.
- Texto sin formato, guardado en UTF-8 o ANSI.

| Sección | Número | Contenido |
| --- | --- | --- |
| `[GENERAL]` | 1 | Ajustes comunes a todas las páginas. |
| `[PAGE]` | 1 a 15 | Una sección por página, en el orden de aparición. |
| `[STATUS]` | 0 o 1 | La tabla de estado. |
| `[FOOTER_MENU]` | 0 o 1 | El menú Footer. |
| `[TELEMETRY]` | 0 o 1 | Lo que debe confirmar la telemetría. |
| `[TOPBAR]` | 0 o 1 | La barra superior del modo táctil. |

El archivo válido más pequeño crea una página con un grupo de tres botones:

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

| Parámetro | Valores | Por defecto | Función |
| --- | --- | --- | --- |
| `LANGUAGE` | `EN FR ES DE IT PT NL PL RU JA KO ZH AR ID` | `EN` | Idioma de los mensajes y textos de la herramienta. |
| `PAGE_PREV` | 1 a 6 interruptores, o `AUTO` | vacío | Mandos que muestran la página anterior. `AUTO`: trim horizontal del stick derecho, hacia la izquierda. Vacío: ningún mando (las flechas del menú Footer cambian de página). |
| `PAGE_NEXT` | 1 a 6 interruptores, o `AUTO` | vacío | Mandos que muestran la página siguiente. `AUTO`: el mismo trim, hacia la derecha. Vacío: ningún mando. |
| `SOUND_DIR` | carpeta | carpeta del idioma | Carpeta de los archivos de sonido, por ejemplo `/SOUNDS/en/`. |
| `MUTE` | interruptor | vacío | Posición de interruptor que silencia los anuncios. |
| `ANNOUNCE_PAGE` | `YES`, `NO` | `YES` | Anuncia el número de página. |
| `ANNOUNCE_DELAY` | 0 a 5 s | 0.6 | Espera antes de anunciar un botón. |
| `ANNOUNCE_PAGE_DELAY` | 0 a 5 s | 0.3 | Espera antes de anunciar una página. |
| `POPUP_TIME` | 0.5 a 10 s | 3 | Tiempo que permanecen en pantalla las ventanas de información (opción `POPUP=`). |
| `STARTUP` | `MEMORY`, `DEFAULT` | `MEMORY` | Estado de los botones al encender: memorizado o por defecto. |
| `LED_OFF` | color | `RM_BLUE` | LED de un botón inactivo sin color OFF. |
| `HIGHLIGHT` | `FILL`, `FRAME`, `NONE` | `FILL` | Botón activo: casilla rellena, casilla enmarcada o sin resaltar. |
| `INDICATOR_STYLE` | `FILL`, `FRAME` | `FILL` | Aspecto de los indicadores de grupo. |
| `GROUP_INDICATOR_MAIN` | `ON`, `OFF` | `ON` | Indicadores de grupo de las páginas ajustadas a `MAIN`. |
| `SHADOW` | `YES`, `NO` | `YES` | Sombra bajo los textos, para leerlos sobre una imagen de fondo. |
| `EMPTY_TEXT` | 8 caracteres | `EMPTY` en inglés | Texto de los botones sin usar. Vacío: casilla en blanco. |
| `LOCK_ARMED` | canal, `>` o `<`, umbral en % | ausente | Condición «dron armado», por ejemplo `CH5 > 50`. |
| `LOCK_TOUCH` | `L1` a `L64` | ausente | Interruptor lógico que desactiva la pantalla táctil durante el bloqueo. |
| `LOCK_TEXT` | 16 caracteres, sin acentos | `LOCKED` en inglés | Texto mostrado durante el bloqueo. |
| `BUTTONS` | `SW1` a `SW6`, `-` | los seis en orden | Orden de los botones; `-` para un botón que falta (radios con cuatro botones). |
| `PAGE_COUNTER_GV` | 1 a 15 | ausente | El firmware cuenta los cambios de página en esta variable global (con dos funciones especiales «Adjust»). |
| `TOUCH` | `ON`, `OFF` | `OFF` | Modo táctil: vista en disposición App mode, barra superior dibujada por el widget. |
| `TRIMS` | `ON`, `OFF` | `OFF` | Modo táctil: dibuja los cuatro trims. |
| `SIXPOS` | fuente, por ejemplo `6POS` | ausente | Radios con selector de 6 posiciones: las seis posiciones son los botones. |
| `SIXPOS_APPLY` | interruptor | ausente | Con `SIXPOS`: el interruptor que aplica la posición actual a la página. |

**Nombres de los interruptores.** Escríbalos como los muestra la radio.

| Interruptor | Escritura | Ejemplo |
| --- | --- | --- |
| Interruptor físico: arriba, centro, abajo | `^`, `-`, `_` | `SA^`, `SC-`, `SF_` |
| Todas las posiciones menos una | `!` delante | `!SA_` |
| Trim, por su lugar: T1 horizontal derecho, T2 vertical derecho, T3 vertical izquierdo, T4 horizontal izquierdo | T, número, `-` o `+` | `T3-`, `T2+` |
| Trim, por su stick | stick, `-` o `+` | `Ail-`, `Ail+` |
| Interruptor lógico | `L` y su número | `L25` |

### [PAGE]

| Línea | Por defecto | Función |
| --- | --- | --- |
| `NAME = text` | vacío | Nombre de la página, 50 caracteres como máximo. |
| `TITLE = YES` | `NO` | Muestra el nombre entre los botones y la tabla de estado. |
| `MAX_COLUMNS = n` | 3 | Botones por fila, de 1 a 6, en dos filas como máximo. |
| `GROUP_INDICATOR = ON`, `OFF` o `MAIN` | `MAIN` | Indicadores de grupo de la página. |
| `SOUND = file` | ninguno | Sonido que se reproduce al mostrar la página, en lugar de su número. |
| `GROUP = SW1 SW2 SW3 : RADIO` | ninguno | Crea un grupo `RADIO` o `EXCLUSIVE` de botones seguidos. |
| `SWn = ...` | — | Describe el botón n. Sin línea, o con `SWn = NONE`, el botón no se usa. |

Cuando se muestran los indicadores, solo puede empezar un grupo en cada fila de botones. Si no, aparece una **E** roja en el indicador: cambie el reparto de los grupos o el número de columnas, o ponga `GROUP_INDICATOR = OFF`.

### La línea de un botón

```
SWn = announcement, text, outputs, ON colour, OFF colour, options
```

| Campo | Contenido | Si está vacío |
| --- | --- | --- |
| anuncio | Nombre del archivo de sonido, sin `.wav`. | Obligatorio. |
| texto | Texto de la casilla, 8 caracteres como máximo, o un pictograma. | El nombre del anuncio. |
| salidas | Lo que controla el botón, separado por espacios (16 como máximo). | Ninguna salida. |
| color ON | Color del botón activo. | `GREEN` |
| color OFF | Color del botón inactivo. | LED en `LED_OFF`, casilla sin color. |
| opciones | Palabras clave separadas por comas. | Ninguna. |

Un guion `-` significa «nada».

| Salida | Efecto | Para |
| --- | --- | --- |
| `L22` | El interruptor lógico 22 sigue al botón. | Cualquier botón. |
| `GV3=100` | La variable global 3 vale 100 cuando el botón está encendido. | Grupo RADIO. |
| `GV3=100/0` | 100 cuando el botón está encendido, 0 en caso contrario. | Botón solo, grupo EXCLUSIVE. |
| `PAGE_PREV`, `PAGE_NEXT` | Cambia de página en cada pulsación. | Botón MOMENTARY del menú Footer. |

Una salida pertenece a un solo botón. Los botones de un mismo grupo pueden compartir una variable global.

**Botones vinculados.** Varios botones fuera de todo grupo (en páginas distintas, o en una página y en el menú Footer) pueden tener exactamente las mismas salidas, por ejemplo `L30`. Comparten entonces un único estado: pulsar uno actúa sobre todos, y sus casillas y LED muestran el mismo estado. Los botones vinculados son todos MOMENTARY o no lo es ninguno; un botón de un grupo no puede compartir sus salidas.

| Opción | Efecto |
| --- | --- |
| `DEFAULT` | Botón encendido cuando no hay nada memorizado. |
| `MUTE` | Sin anuncio para este botón. |
| `SOUND_OFF=file` | Sonido que se reproduce al apagar el botón. |
| `TEXT_OFF=text` | Texto del botón inactivo. Solo para botones solos. |
| `BLINK=ACTIVE`, `BLINK=INACTIVE` | La casilla parpadea con el botón encendido, o apagado. Ritmo ajustable: `BLINK=ACTIVE 0.7/0.3`. |
| `LOCK` | Convierte el botón en el candado del bloqueo en vuelo. Uno por archivo, botón solo, sin salida. |
| `POPUP=text` | En cada pulsación, una ventana de información muestra este texto por encima de todo durante `POPUP_TIME` segundos, con el número de versión de EdgeTX Switcher. El botón actúa al mismo tiempo. 60 caracteres como máximo, sin comas. Para todos los botones, en las páginas y en el menú Footer. |

En el archivo suministrado, el engranaje del menú Footer (SW4) tiene una ventana de información: una pulsación también muestra la versión instalada de EdgeTX Switcher.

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

| Parámetro | Por defecto | Función |
| --- | --- | --- |
| `SWITCH` | `SF_` | De 1 a 6 mandos que muestran el menú mientras se mantienen: interruptor momentáneo, trim o interruptor lógico. Ni un botón SW1 a SW6, ni un mando que ya cambie de página. |
| `MAX_COLUMNS` | 3 | Botones por fila. El menú no debe tapar los botones de las páginas. |
| `MOMENTARY_TIME` | 0.3 | Duración del impulso de un botón MOMENTARY, de 0.1 a 5 s. |
| `GROUP = SWn : MOMENTARY` | — | Hace que el botón sea MOMENTARY. Sin esta línea, es un botón solo. |

El menú Footer no tiene grupos de varios botones.

### Pictogramas

El texto de un botón puede ser un pictograma, escrito solo en el campo: `£P£NAME£P£` para la forma rellena, `£P£NAME_OFF£P£` para el contorno.

![Los pictogramas disponibles](../img/pictograms.png)

### [STATUS]: la tabla de estado

Cada casilla vigila un canal y muestra un texto según su valor. Elige la línea cuyo valor está más cerca del valor del canal.

```
[STATUS]
CELLS       = 6
MAX_COLUMNS = 3
S1 = CH5
S1 = 0,   disarm, DISARMED, NONE
S1 = 100, armed,  ARMED,    FRAME, RED, BLINK=YES
```

| Línea | Función |
| --- | --- |
| `CELLS` | Número de casillas, de 1 a 12 (6 por defecto). |
| `MAX_COLUMNS` | Casillas por fila (3 por defecto). |
| `Sn = CHn` | La casilla n vigila el canal n (CH1 a CH32). |
| `Sn = value, name, text, display, colour, BLINK=` | Una línea por valor: valor en % (-150 a 150), nombre, texto de 8 caracteres como máximo, `NONE`, `FRAME` o `FILL`, color, parpadeo `BLINK=YES` o `BLINK=0.7/0.3`. |

Sin ninguna línea `Sn` no hay tabla: los botones ocupan toda la altura.

### [TELEMETRY]: confirmación por telemetría

La sección es opcional y necesita EdgeTX Switcher 0.7.3 o posterior: un script anterior rechaza un archivo que la contenga. Describe hasta 12 canales; para cada uno, un sensor y lo que debe decir para cada valor del canal.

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

| Línea | Función |
| --- | --- |
| `FAIL_DELAY` | Plazo común antes de la cruz y del anuncio, de 0.5 a 20 segundos (3 por defecto). |
| `FAIL_SOUND` | Anuncio de fallo común, en `SOUND_DIR`. Sin esta línea: «Fallo de telemetría», suministrado en `/SCRIPTS/SWPAGE/LANG/`. |
| `CHn = sensor, announcement, delay` | Canal comprobado y nombre del sensor, tal como lo muestra la radio. El anuncio y el plazo de este canal son opcionales; `-` toma el ajuste común. |
| `CHn = value, check` | Una línea por valor del canal, como en la tabla de estado: valor en % y, después, lo que debe decir el sensor. |

| Comprobación | Confirmado cuando |
| --- | --- |
| `ARMED`, `DISARMED` | El dron está armado, desarmado (sensor `FM`). |
| `IS ANGL STAB` | El texto del sensor es una de estas palabras. |
| `NOT RTH` | El texto del sensor no es ninguna de estas palabras. |
| `> 50`, `< 50` | El número que da el sensor es superior, inferior. |
| `-` | Nunca se comprueba: ni signo ni anuncio. |

Escriba **todos** los valores del canal, con `-` para los que no se comprueban: un valor ausente se leería como el más cercano. El signo aparece en cada casilla de la tabla de estado que vigila el canal. Si no se encuentra ningún archivo de sonido, la radio emite dos pitidos.

### Colores

| Nombre | Código | Nombre | Código |
| --- | --- | --- | --- |
| `RED` | FF0000 | `CYAN` | 00FFFF |
| `GREEN` | 00FF00 | `PURPLE` | 8000FF |
| `BLUE` | 0000FF | `MAGENTA` | FF00FF |
| `ORANGE` | FF8800 | `PINK` | FF4080 |
| `AMBER` | FFAA00 | `WHITE` | FFFFFF |
| `YELLOW` | FFFF00 | `BLACK`, `OFF` | 000000 (LED apagado) |
| `RM_BLUE` | 105C98 | | |

Cualquier otro color se escribe con seis cifras hexadecimales, sin `#`: `FF8800`.

> 🎨 **Consejos de lectura.** Reserve el rojo y el parpadeo para los estados peligrosos. Use un solo color por significado en todas las páginas. Si todo parpadea, nada destaca.

### [TOPBAR]: la barra superior del modo táctil

Una línea `ZONE = …` por zona, de izquierda a derecha, 8 zonas como máximo. El ancho va de 1 a 7 unidades; el total no supera el ancho de la barra (6 unidades en 480 px). Sin sección `[TOPBAR]`, la barra muestra el estado de la radio, la página y la hora.

| Zona | Línea | Ejemplo |
| --- | --- | --- |
| `PAGE` | `ZONE = PAGE, width` | `ZONE = PAGE, 1` |
| `TIME` | `ZONE = TIME, width` | `ZONE = TIME, 1` |
| `RADIO` | `ZONE = RADIO, width` | `ZONE = RADIO, 1` |
| `VALUE` | `ZONE = VALUE, width, source, label` | `ZONE = VALUE, 1, tx-voltage, BAT` |
| `TIMER` | `ZONE = TIMER, width, number` | `ZONE = TIMER, 1, 1` |
| `TEXT` | `ZONE = TEXT, width, text, colour` | `ZONE = TEXT, 2, TINYWHOOP, WHITE` |
| `SWITCH` | `ZONE = SWITCH, width, switch, text ON, colour ON, text OFF, colour OFF` | `ZONE = SWITCH, 2, !SC-, AUDIO ON, 64D264, AUDIO OFF, FF6464` |

La etiqueta de `VALUE`, el número de `TIMER` y el color de `TEXT` son opcionales. Los textos tienen 12 caracteres como máximo. Un color es un nombre o un valor `RRGGBB`; `-` conserva el color por defecto.

### Idiomas

`LANGUAGE` elige el idioma de los mensajes: inglés, francés, español, alemán, italiano, portugués, neerlandés, polaco, ruso, japonés, coreano, chino, árabe, indonesio. El ruso, el japonés, el coreano y el chino necesitan un firmware EdgeTX en el mismo idioma. Como EdgeTX no tiene fuente árabe, con `AR` los mensajes siguen en inglés. Las palabras clave y los textos de los botones nunca se traducen.

## Mensajes y solución de problemas

EdgeTX Switcher nunca se queda en silencio: cada problema produce un mensaje.

### Dónde leer los mensajes

| Lugar | Qué se lee |
| --- | --- |
| Pantalla de los botones | El mensaje completo: un título y, después, qué hay que hacer. Un error en el archivo da el número de la línea afectada. |
| Barra superior | «-/-»: el motor no está en marcha. «ERR»: el archivo contiene un error. «AUDIO -»: uno u otro. |
| Tarjeta SD | `/SCRIPTS/SWPAGE/error.log` contiene el último mensaje de error. |

### Mensajes más frecuentes

| Mensaje | Qué hacer |
| --- | --- |
| «EdgeTX Switcher no está iniciado» | Cree o vuelva a activar la función especial **Lua Script > swpage** (paso ④) y reinicie la radio. |
| «Archivo ausente» | Dé al archivo el nombre exacto del modelo, en `/SCRIPTS/SWPAGE/`. |
| «library missing or unreadable» (biblioteca ausente o ilegible) | Copie de nuevo `swlib.lua` en la tarjeta SD. |
| «EdgeTX 2.12 or newer is required» (se necesita EdgeTX 2.12 o posterior) | Actualice la radio. |
| «Hay que ajustar esta pantalla» | En UI Setup, pestaña de esa pantalla: Diseño = Full screen, Panel superior activado, Modo de vuelo, Sliders y Trims desactivados (paso ⑤). En modo táctil: disposición App mode. |
| «Los botones han cambiado» | Reinicie la radio. |
| «el archivo no es texto plano» | Guarde el archivo en UTF-8 o ANSI. |
| «[TOPBAR]: n unidades como máximo en esta pantalla» | Reduzca el ancho o el número de las zonas `[TOPBAR]`. |
| «SIXPOS: … unknown on this radio» (desconocido en esta radio) | Escriba el nombre de la fuente del selector como lo muestra la radio, o quite `SIXPOS` en una radio con botones SW1 a SW6. |
| Mensaje con número de línea | Corrija la línea indicada. El editor muestra los mismos mensajes y señala la línea. |

### Síntomas sin mensaje

| Síntoma | Causa probable y solución |
| --- | --- |
| Las páginas no cambian. | El interruptor de `PAGE_PREV` o `PAGE_NEXT` está mal escrito: escríbalo como lo muestra la radio. |
| Al cambiar de página se desplaza un stick. | El trim usado sigue ajustando: desactívelo en los modos de vuelo. |
| Un LED tiene un color erróneo una vez de cada dos. | No está marcada una casilla «Allow Lua override». |
| Una pulsación actúa sobre varios botones. | Los botones están en un grupo de EdgeTX: ponga «Group» en «---». |
| Un «!» rojo marca una casilla. | El interruptor lógico no es Sticky, o V1 y V2 no están en «----». |
| Una «E» roja llena un indicador. | Dos grupos empiezan en la misma fila: revise la disposición de la página. |
| El estado no se recupera al encender. | El botón no tiene salida, o el interruptor lógico no es «Persistent». |
| Un botón no se anuncia. | Falta el archivo de sonido, o el interruptor `MUTE` está en posición. |
| No aparece el indicador de página o de AUDIO. | Coloque el widget SwPgNum o SwAudio en la barra superior (paso ⑤, puntos **9** a **12**). |
| Un cambio no tiene efecto. | Reinicie la radio. |
| Una cruz roja aunque el dron está armado. | La telemetría está desactivada o es demasiado lenta (ajuste ELRS Telem Ratio, nunca **Race**), o el plazo es demasiado corto. |
| Ni marca ni cruz. | Falta el sensor `FM` en el modelo, la telemetría está desactivada en el dron o este estado no tiene comprobación en `[TELEMETRY]`. |
| Falta un texto o una línea en la pantalla, o se queda cuando no debería. | Cree un archivo vacío `/WIDGETS/SwPage/classic.txt` en la tarjeta SD y reinicie la radio: toda la pantalla se vuelve a dibujar cada vez, como antes de la versión 0.7.4. Comuníquelo también, con una foto. |
| Tocar no hace nada. | Haga una pulsación larga en la pantalla. Compruebe `TOUCH = ON` y la disposición App mode. Durante el bloqueo en vuelo, el tacto está desactivado. |
| Selector de 6 posiciones: una posición no hace nada. | Es la posición que ya estaba puesta: pase por otra, o use el interruptor `SIXPOS_APPLY`. |

> 🧭 **Método.** Mire la barra superior, lea el mensaje, corrija la línea indicada y reinicie la radio. En caso de duda, vuelva a la última copia del archivo que funcionaba: el editor guarda un historial de sus versiones.

## Seguridad

EdgeTX Switcher está diseñado para no dejar nunca una salida en un estado desconocido.

- **El archivo se comprueba antes de cualquier acción.** Al menor error, no cambia ninguna salida.
- **Solo los botones SW1 a SW6 activan una función** (o las posiciones del selector de 6 posiciones), además de tocar las casillas en modo táctil, si lo activa. Nunca un interruptor.
- **Durante el bloqueo en vuelo** no actúan ni los botones, ni el tacto, ni las teclas del widget.
- **Un grupo RADIO siempre tiene una salida activa.** La nueva salida se enciende antes de que se apague la anterior.
- **La pantalla muestra el estado real.** Una salida cambiada en otra parte del modelo se restablece de inmediato.
- **La radio nunca arranca bloqueada**, y desarmar siempre desbloquea, incluso si el script encuentra un error. Si el canal de armado no se puede leer durante un instante en vuelo, la radio sigue bloqueada.
- **Si la radio se reinicia sola en vuelo** (corte de corriente o bloqueo), EdgeTX vuelve a arrancar sin ejecutar los scripts Lua. Los interruptores lógicos Sticky conservan su estado: sus funciones siguen como antes del corte, pero los botones SW1 a SW6 y su visualización ya no actúan. Aterrice y, después, apague y encienda la radio.

> ⚠️ **Precauciones**
>
> - Quite las hélices antes de probar ajustes que afecten al gas.
> - Mantenga el armado en un interruptor físico de la radio.
> - Tras cada cambio, compruebe cada botón, página por página.
> - Conserve una copia de su archivo fuera de la radio.

### La carga de la radio

EdgeTX Switcher está hecho para ser ligero, incluso en las radios menos potentes:

- EdgeTX calcula y envía los canales en una tarea prioritaria; los scripts Lua siempre pasan después. Por eso EdgeTX Switcher no puede retrasar los mandos de vuelo.
- La pantalla solo se vuelve a dibujar donde algo cambia. Veinte veces por segundo, el script usa unas 580 instrucciones Lua y la visualización unas 300, para un límite de 20 000 fijado por EdgeTX. Pulsar un botón usa unas 5000, y cambiar de página 14 000 como máximo. Con doce canales comprobados por telemetría, el máximo, el script llega a 3000. Estas cifras se miden en el banco de pruebas, con el código real del script.
- Con el firmware EdgeTX 2.12.5 compilado para ordenador, la visualización de la radio exige aproximadamente la mitad del trabajo que con la versión 0.7.3, para la misma imagen.
- El archivo de configuración se lee por partes pequeñas al arrancar y, después, se liberan de la memoria las partes que solo sirven para leerlo.

Para ver la carga real en su radio, abra la pantalla **Statistics** del menú principal, página **DEBUG**: **Tmix max** es el cálculo más largo de los canales y **Lua scripts** da la duración más larga de los scripts. Ponga a cero los valores de esta página, use la radio en tierra unos minutos cambiando de página y vuelva a leerlos.

## Radios compatibles

EdgeTX Switcher se adapta solo al tamaño de la pantalla, a las fuentes y a los LED de la radio. El mismo archivo da la misma pantalla en cada radio.

![Los mismos ajustes en cuatro tamaños de pantalla](../img/radios.png)

| Radio | Pantalla | Qué hacer | Estado |
| --- | --- | --- | --- |
| RadioMaster TX15 MAX | 480 × 320 | Nada | ✅ Probada en la radio |
| RadioMaster TX15, GX15 | 480 × 320 | Nada | Prevista, aún sin probar |
| RadioMaster TX16S MK3 | 800 × 480 | Nada | Prevista, aún sin probar |
| RadioMaster GX10 | 320 × 240 | Nada (EdgeTX posterior a 2.12.5) | Prevista, aún sin probar |
| Jumper T15 Pro, T15-H7, T22 | 480 × 320 | Nada | Prevista, aún sin probar |
| Jumper T18H7 | 480 × 272 | Nada | Prevista, aún sin probar |
| HelloRadioSky V15 | 480 × 272 | Nada | Prevista, aún sin probar |
| HelloRadioSky V12 | 320 × 240 | Nada | Prevista, aún sin probar |
| FlySky ST16 | 480 × 320 | Nada | Prevista, aún sin probar |
| Jumper T15 | 480 × 320 | Botones en **Toggle**: sus LED no se pueden controlar. | Prevista, aún sin probar |
| FlySky PA01 | 320 × 240 | Cuatro botones: `BUTTONS = SW1 SW2 SW3 SW4 - -` | Prevista, aún sin probar |
| RadioMaster TX16S MK II y MK I, Jumper T16 y T18 | 480 × 272 | Selector de 6 posiciones: `SIXPOS = 6POS` | ⚠️ Experimental: nunca probado en una radio real |

«Prevista, aún sin probar»: la radio se tiene en cuenta (tamaño de pantalla, fuentes, LED, botones) y se comprueba en el banco de pruebas, pero nadie la ha probado aún de verdad. Haga una prueba completa en tierra, sin hélices, antes de volar.

| No compatible | Motivo |
| --- | --- |
| Radios con pantalla monocroma (Boxer, Zorro, TX12, Pocket, MT12…) | El widget necesita una pantalla en color. |
| Radios en color sin botones de función ni selector de 6 posiciones (FlySky NV14, EL18…) | No hay botones que convertir en páginas de botones. |

El modo táctil necesita una radio con pantalla táctil (TX15, TX16S, T18…). En una pantalla de 320 px de ancho, es preferible usar tres columnas como máximo y textos cortos.

## Glosario

| Término | Definición |
| --- | --- |
| 2POS | Tipo de botón que cambia de posición en cada pulsación. |
| Selector de 6 posiciones | Seis teclas luminosas, de las que solo una está pulsada a la vez (TX16S MK II, T16, T18). |
| App mode | Disposición de una vista EdgeTX: un único widget en toda la pantalla, sin la barra superior de EdgeTX ni los trims. |
| Pantalla completa | Estado de un widget que recibe los toques y las teclas de la radio. Se activa con una pulsación larga. |
| Barra superior | Franja en la parte superior de la pantalla: estado de la radio, hora, widgets de la barra. |
| Modo táctil | Opción de EdgeTX Switcher que permite tocar las casillas en la pantalla. |
| Variable global | Número del modelo, GV1 a GV15, que leen las mezclas. |
| Grupo | Botones seguidos que forman un mismo ajuste: solo uno está encendido a la vez. |
| Indicador de grupo | Casilla cuadrada a la izquierda de una fila: número del botón activo del grupo. |
| Interruptor lógico | Interruptor virtual del modelo, L01 a L64. |
| Canal | Señal enviada al dron, CH1 a CH32. |
| Motor | El script `swpage.lua`. Lee los botones y controla las salidas, los LED y los anuncios. |
| Menú Footer | Fila de botones común a todas las páginas, visible mientras se mantiene su interruptor. |
| Botón MOMENTARY | Botón del menú Footer que da un impulso breve en cada pulsación. |
| Salida | Lo que controla un botón: un interruptor lógico o una variable global. |
| Página | Un juego de funciones para los seis botones. |
| Sensor | Valor recibido del dron por telemetría, listado en **Modelo > Telemetry**. `FM` es el modo de vuelo. |
| Botón solo | Botón que no pertenece a ningún grupo: cada pulsación lo enciende o lo apaga. |
| Función especial | Línea del modelo que desencadena una acción. Una de ellas arranca el motor. |
| Tabla de estado | Las casillas de la parte inferior de la pantalla, que muestran el estado de los canales. |
| Sticky | Tipo de interruptor lógico que conserva su estado. Es el único que un script puede controlar. |
| SwPage, SwPgNum, SwAudio | Nombres técnicos de los widgets: la tabla de botones, el indicador de página y el indicador AUDIO ON / OFF. |
| Telemetría | Información que el dron envía a la radio. |
| Toggle | Tipo de botón que solo está encendido mientras se pulsa. |
| Widget | Pequeño programa de visualización colocado en una zona de la pantalla. |

## Comunicar un problema

Los problemas, preguntas e ideas se escriben en la página del proyecto, en GitHub: [github.com/edgetx-switcher/edgetx-switcher.github.io/issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues). Se necesita una cuenta gratuita de GitHub. Escriba en **inglés o francés**.

Indique la radio, su versión de EdgeTX, la versión de EdgeTX Switcher (la muestra el engranaje del menú Footer en el archivo suministrado), qué hizo, qué esperaba y qué ocurrió. El mensaje mostrado por la radio, su archivo de configuración (`/SCRIPTS/SWPAGE/<model>.txt`) y una foto de la pantalla ayudan mucho. En el editor, ⚙️ > **Informar de un problema** copia por usted los datos útiles.

Los informes son públicos: no incluya nada personal.

## Historial de versiones

El historial se mantiene en inglés: [Version history](../EN/MANUAL.md#version-history).

## Anexo: instalación a mano

Este anexo solo sirve si no quiere usar el editor: el editor hace por sí mismo todo lo que sigue.

Las imágenes son de una radio de 480 x 320. Las palabras entre paréntesis son las de una radio en inglés. En una radio sin pantalla táctil, la rueda y la tecla ENTER sustituyen al toque.

### ① Copiar los archivos en la tarjeta SD

Descargue `EdgeTX-Switcher_v<version>.zip` de la [página de descargas](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest). Descomprima el paquete y copie su contenido en la raíz de la tarjeta SD: las carpetas `SCRIPTS` y `WIDGETS` se colocan solas en su sitio. En la tarjeta, los archivos conservan sus nombres técnicos.

| Archivo | Carpeta de la tarjeta SD |
| --- | --- |
| `swpage.lua` (el motor) | `/SCRIPTS/FUNCTIONS/` |
| `swlib.lua` y la carpeta `LANG` | `/SCRIPTS/SWPAGE/` |
| su archivo de configuración | `/SCRIPTS/SWPAGE/` |
| widget **SwPage** (los botones y la tabla) | `/WIDGETS/SwPage/` |
| widget **SwPgNum** (el indicador de página) | `/WIDGETS/SwPgNum/` |
| widget **SwAudio** (el indicador AUDIO ON / OFF) | `/WIDGETS/SwAudio/` |

**El archivo de configuración lleva exactamente el nombre del modelo.** Para el modelo «TinyWhoop», se llama `TinyWhoop.txt`. Se incluye un ejemplo comentado en cada idioma: `LANG/EN/MODEL_EXAMPLE.txt`, `LANG/FR/MODEL_EXAMPLE.txt`…

Los archivos de sonido de los anuncios (`.wav`) van en la carpeta de sonidos de su idioma, por ejemplo `/SOUNDS/en/`.

### ② Preparar los botones SW1 a SW6

Toque el logotipo EdgeTX, luego **Model Settings**, y baje hasta **Customizable switches**. Ajuste los seis botones así:

| Ajuste | Valor |
| --- | --- |
| Type | **2POS** |
| Group | **---** (ninguno) |
| Allow Lua override, bajo el color OFF | **activado** |
| Allow Lua override, bajo el color ON | **activado** |

En **Chequeos prevuelo** (Pre-start Checks), parte **Switches**, toque SW1 a SW6 hasta que estén en blanco. Si no, la radio se detiene en un aviso en cada inicio: es EdgeTX Switcher quien repone el estado de los botones.

En una radio con selector de 6 posiciones, este paso no es necesario.

### ③ Preparar los interruptores lógicos

Cada interruptor lógico mandado por un botón se ajusta así: función **Pega** (Sticky), V1 y V2 en **---**, **Persistente** (Persistent) **activado**. Las variables globales no necesitan ningún ajuste.

Para el bloqueo en vuelo, añada:

- el interruptor lógico **L60**: Pega, V1 y V2 en **---**, **Persistente desactivado**;
- una función especial: interruptor **L60**, acción **No Touch**, activada.

### ④ Poner en marcha el motor

En **Model Settings**, pestaña **Funciones especiales** (Special Functions), toque **+**, elija una línea libre y rellénela:

| Trigger | Función (Function) | Valor (Value) | Repeat | Enable |
| --- | --- | --- | --- | --- |
| **ON** | **Lua Script** | **swpage** | **On** | **activado** |

![A la izquierda, la función especial; a la derecha, los seis botones del paso ②](img/install_model.png)

### ⑤ Colocar los widgets

Reserve una pantalla para los botones: sus otras pantallas no cambian.

![El menú UI Setup, luego la pestaña + y el botón Add Screen](img/install_screen1.png)

- **1** y **2**: toque el logotipo EdgeTX, arriba a la izquierda, y luego **UI Setup**.
- **3** y **4**: toque la pestaña **+** y luego **Add Screen**. Se abren los ajustes de la nueva pantalla.

![La disposición Full screen, luego los tres ajustes que hay que apagar](img/install_screen2.png)

- **5**: toque el dibujo junto a **Diseño** (Layout) y elija **Full screen**.
- **6**: apague **Modo de vuelo** (Flight mode), **Sliders** y **Trims**. Deje **Panel superior** (Top bar) activado.
- **7**: toque **Config. widgets** (Setup widgets) y luego el recuadro.

![El widget SwPage, luego la pestaña de la barra superior](img/install_screen3.png)

- **8**: elija **SwPage**. Toque el logotipo EdgeTX para volver a los ajustes.
- **9** y **10**: toque la primera pestaña, **Top Bar**, y luego **Config. widgets**.

![Una casilla libre de la barra, luego el widget SwPgNum](img/install_bar.png)

- **11**: toque una casilla libre. Si la radio propone «Borrar widget» (Remove widget), la casilla está ocupada aunque parezca vacía: pruebe la siguiente.
- **12**: elija **SwPgNum**, el indicador de página. Haga lo mismo con **SwAudio** en otra casilla si su archivo tiene una línea `MUTE`: muestra cuándo están silenciados los anuncios.

Vuelva a la pantalla principal y deslice hasta la nueva pantalla (o tecla PAGE).

![Los botones, con los dos indicadores en la barra superior](img/install_done.png)

### ⑥ Liberar los trims que use

Un trim que cambia de página o muestra el menú Footer ya no debe desplazar su stick. En los **modos de vuelo** del modelo, desactive cada uno de esos trims. EdgeTX Switcher podrá seguir usándolos.

> ⚠️ El trim desactivado deja de ajustar su stick. En un dron FPV (Betaflight, iNav), los trims no se usan en vuelo: no cambia nada. En un avión, un planeador o un helicóptero, no use los trims de los sticks para EdgeTX Switcher.
