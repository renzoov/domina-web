# domina-web: decisiones de diseño

Se acuerdan en una sesión de preguntas y respuestas (grill-me) que empezó el 2026-12-11. El temario propuesto está en [`temario.md`](temario.md).

## Producto

- Curso en español sobre cómo funciona la web y la internet, hermano de domina-js, domina-html, domina-git y domina-patrones.
- **Público:** alguien que ya hizo HTML o JS (o los cursos hermanos) pero no sabe nada de redes. Sabe hacer una página y usar el navegador, pero nunca vio qué pasa entre el Enter y el píxel. Quien llega de cero puede seguirlo, porque es sobre todo conceptual y visual; para quien sabe más hay recuadros opcionales «Bajo el capó».
- Es un curso **teórico y visual**: casi no hay código ni terminal. El peso lo llevan los gráficos y las animaciones.
- Los libros orientan el orden y la cobertura del temario. **Nunca se copia su contenido**: todo se escribe desde cero y se actualiza con investigación propia.

## Estructura

- Tres líneas, con un selector arriba como en domina-git: **El viaje** (0–10), **La infraestructura del camino** (11–17) y **Los protocolos** (18–25). La numeración de las secciones sigue de una línea a la siguiente.
- Cada sección tiene sus lecciones y cierra con un reto.
## Visualizadores

- Tres piezas, animadas con GSAP:
  1. **Mapa del viaje** (la firma de la web): los nodos del camino (navegador, router, DNS, internet, CDN, balanceador, servidor) y un paquete que viaja entre ellos paso a paso, con «Siguiente» y las flechas del teclado. Un panel muestra qué lleva el paquete y una frase explica el paso. Es el mismo mapa en todo el curso; cada lección hace zoom en su tramo.
  2. **Diagrama de secuencia animado**: una columna por actor y flechas en el tiempo, para los handshakes y el ida y vuelta. Va sincronizado con el mapa: el mapa dice *por dónde*, la secuencia *cuándo*.
  3. **Ilustraciones animadas sueltas** para lo que no cabe en las anteriores (encapsulación, cifrado…).
- El mapa y la secuencia los mueve un **motor de red simulado** en TypeScript puro (sin DOM y con pruebas), como el motor de Git de domina-git. La lección describe un *escenario* (estado de las cachés, protocolo, CDN, tipo de red) y el motor calcula el viaje: paradas, milisegundos de cada una y mensajes que van y vuelven. El alumno tiene **interruptores** («¿y si…?») para cambiar el escenario y ver cómo cambia el viaje. Si un escenario no tiene sentido, la compilación falla. El motor crece con el temario: implementa solo lo que pide cada sección.
- Las ilustraciones sueltas van con pasos escritos a mano.

## Lecciones

- Anatomía de domina-git y domina-js: primera pantalla con la intro, el visualizador y «Qué mirar en el mapa»; después el cuerpo; los ejercicios en el panel «¡A practicar!» al costado.
- Cuatro piezas propias:
  1. **Míralo tú mismo** (ver «Práctica real»).
  2. **La analogía y dónde se rompe**: la analogía del concepto y el punto donde deja de ser cierta.
  3. **Antes y ahora**: lo que cambió con los años (Server Push → 103 Early Hints, certificados de 398 → 200 días…), para quien lee material viejo.
  4. **Bajo el capó**: plegable opcional con el detalle técnico (formato del paquete, campos, RFC).
- Recuadros teñidos con un borde fino de 1 px del mismo color, como en domina-git.

## Ejercicios

- Cinco tipos:
  1. **Opciones**: preguntas sobre lo que muestra el mapa o la secuencia.
  2. **Ordena el viaje**: arrastrar paradas o mensajes a su orden (handshake TLS, resolución DNS…).
  3. **Sé el paquete**: hacer clic en el nodo al que va el paquete ahora.
  4. **Detective**: una cascada de Network, unas cabeceras o un error (502, certificado vencido, `no-store` mal puesto), y encontrar la causa.
  5. **Misión con interruptores**: un objetivo («que la segunda visita cargue en menos de 50 ms»). Se cumple cambiando interruptores y cabeceras del escenario; el motor comprueba el resultado, no el camino.
- Los tipos 1 y 2 van en casi todas las lecciones, el 3 y el 4 donde aplican, y el 5 sobre todo en los retos.
- Como en las webs hermanas: panel fijo «¡A practicar!» al costado, ejercicios de uno en uno, pistas que se piden de a una y una explicación con cada respuesta. El reto de cierre de cada sección mezcla los tipos y termina con una misión.

## Práctica real

- Recuadro **«Míralo tú mismo»** donde aplique, con dos niveles:
  - **En el navegador** (lo principal, sin instalar nada): pestaña Network (cascada, cabeceras, columna Protocol con h2/h3, «disk cache»), el candado y el certificado, `chrome://net-internals/#dns`.
  - **En la terminal** (extra opcional): `nslookup`/`dig`, `ping`, `tracert`/`traceroute`, `curl -I`, con su salida esperada y pestañas por sistema operativo.
- Sin escenarios descargables en zip.

## Heredado de las webs hermanas

- Español, tuteando. Gratis y sin cuentas.
- Los términos técnicos en inglés (handshake, cache hit, edge) aparecen la primera vez junto a su traducción; después se usa el que se dice en la práctica.
- Progreso en `localStorage` con copia descargable; páginas «Mi progreso» y «Para el camino».
- Buscador Pagefind (atajo `/`). Glosario con el nombre en inglés de cada término; la primera aparición en las lecciones enlaza a su definición.
- Astro 7, MDX con content collections, `build.format: 'file'`, `trailingSlash: 'never'`, prefetch al pasar el mouse. Despliegue en Cloudflare Pages (`domina-web.pages.dev`).
- `docs/` con `PRODUCT.md`, `DESIGN.md` y `decisiones.md`.

## Diseño

- **10 bocetos**, todos con fondo oscuro (nada de fondo blanco), cada uno con una dirección distinta: paleta, tipografía, forma del mapa y tono. Ninguno se parece a las webs hermanas (pizarrón verde, metro, imprenta riso). Elige el usuario; no se elige por él.
- Los 10 muestran la misma pantalla: la lección «El resolvedor recursivo, paso a paso» (sección 3), con el selector de las tres líneas, la barra lateral, el mapa del viaje animado en bucle, un recuadro de cada tipo y el panel «¡A practicar!». Cada línea con su color.
- Van en `docs/bocetos/01…10` con una página índice para compararlos.
- **Elegido (2026-12-11): la mezcla del 04 Neón con el mapa del 02 Plano nocturno** (`docs/bocetos/11-neon-plano.html`). Del 04: fondo violeta noche `#0b0617`, magenta `#ff4fd8` (línea 1), cian `#3ef0ff` (línea 2), amarillo `#ffe45c` (línea 3), brillo de neón en la ruta, el paquete y el nodo activo, y la tipografía Outfit (títulos) · Manrope (texto) · Space Mono. Del 02: el mapa con cajas, rutas en ángulo recto, el paquete en rombo, la cuadrícula y las cotas.
- Con el elegido se arman la portada y la página de temario, y después se fija `DESIGN.md`.
- Cada sección es un **tramo** del viaje. El reto de cierre se llama **«Fin del tramo»**.
- El selector de las líneas, el logo con su favicon y el fondo de la web tienen que ser **propios**: nada igual a domina-git ni a domina-patrones (el usuario no quiere que todas sus webs se repitan). Se eligen entre alternativas en `docs/bocetos/piezas.html`.
  - **Selector de líneas: S7 «Osciloscopio»**. Debajo de la línea elegida late una onda de señal de su color; las demás quedan planas.
  - Logo y favicon: **L1 «La tecla Enter»** original (elegido frente a las alternativas de `docs/bocetos/alternativas.html`).
  - Fondo: **F1 «Plano con pulsos»** original (cuadrícula del mapa con pistas en ángulo recto y pulsos de luz), fijo detrás de toda la web.
  - Diseño unido en `docs/bocetos/final.html`, con un probador de 10 tipografías (T1 = la actual Outfit/Manrope/Space Mono). Tipografía elegida: **T3** — títulos Space Grotesk (700), texto IBM Plex Sans, código y etiquetas IBM Plex Mono.
  - Portada: como en las webs hermanas, no es una página «de frente». Se ve dentro del esqueleto de siempre: menú lateral con los tramos de la línea activa (ninguno marcado), selector de líneas arriba y la portada en el contenido. Sale al entrar por primera vez y al pulsar el logo. Bocetos en `docs/bocetos/portada-temario.html`. Arriba de la portada va el **H1 «El navegador»**: se escribe la URL, se pulsa Enter, se encienden las paradas con sus milisegundos y la página se dibuja.
  - Página de cada línea (temario): **A «Ruta de estaciones»**. Una línea vertical con cada tramo como estación numerada (rellena si está completa, brillando si está en curso). Cada tramo se despliega y muestra todas sus lecciones (✓ vistas, «estás aquí») y el reto «Fin del tramo». La página toma el color de la línea.

## Construcción

- Se construye por fases: decisiones → 10 bocetos de diseño (todos oscuros, elige el usuario) → esqueleto → sección piloto → una sección por bloque de trabajo, publicando a medida que se termina.

## Pie de página (2026-12-11)

- Línea que abre el pie: **P19 «Circuito que se dibuja»**. Son dos pistas de circuito, una celeste y una rosa, que se trazan solas y se borran. Es original y reemplaza la vía de tres colores, que venía de domina-git. Antes se probaron P20 «Sobres en camino» y P16 «Tablero de códigos».
- Firma: **F12 «Descifrado»**. Unos caracteres al azar se ordenan hasta formar «@renzoov». Corre al aparecer en pantalla y después cada 4,5 s, y queda quieta si se pide menos movimiento. No lleva cartel de fondo.
- Se quitó la fila «Más para aprender».
- Bocetos: `docs/bocetos/pie.html` (https://claude.ai/artifact/Q5Vki9D7zkuiWVNAhXeDKn).

## Cartel de la lección y textos (2026-12-11)

- Cartel: **C2 «Estaciones del tramo»**, sin rosado para que no compita con el título, que va en degradado rosa a celeste.
  - Cada lección del tramo y el reto son un rombo celeste sobre una vía; el del reto tiene borde amarillo.
  - La lección actual es el rombo amarillo con brillo.
  - Las lecciones visitadas se ven rellenas. Cada rombo de una lección publicada lleva a esa lección.
- Bocetos: `docs/bocetos/cartel.html` (https://claude.ai/artifact/HyXxbosac8CwXC8E5bWBbC).
- Textos más legibles: `--tenue` pasó de #9a8cc2 a #c2b6e9 y `--cuerpo` de #c6b8e8 a #dcd2f6. El usuario dijo que el gris anterior «casi ni se visualiza».
- Menú lateral: cada lección lleva un rombo chico sobre un ramal celeste, con el mismo código de colores que el cartel. Relleno = visitada, amarillo = donde estás, borde amarillo = el reto, punteado = próximamente.

- Pie: la línea de arriba va sin animación. Ahora es **P5 «Fin de la respuesta»** (`HTTP/2 200 · content-type: text/html · fin del documento` entre dos filetes) y está a prueba. La firma F12 sigue animada porque el usuario quiere conservar esa animación. El fondo animado se queda como está ahora, con los pulsos al 0,22 y más lentos.

## Color en el texto de las lecciones (2026-12-11)

El usuario sentía las lecciones «demasiado blancas». Vio diez bocetos (`docs/bocetos/textos.html`, https://claude.ai/artifact/QFGLBD9PTFEzwKPgBLA5L7) y eligió la **T10, «Tres colores con sentido»**, con dos cambios: los títulos en degradado, como en la T1, y las fichas de número de la T4. El color de las fichas quedó a mi criterio.

- Cuerpo del texto: #d2c4f7, un lavanda algo más violeta.
- Inicio de cada punto de lista: **rosado**. Lo marca con la clase `inicio` el plugin `src/lib/inicio-de-punto.mjs`, que corre en Sätteri, el procesador de Markdown de Astro 7. Solo cuenta si la negrita es lo primero del punto.
- Conceptos (las demás negritas): **celeste**. Código: **amarillo**, como antes.
- Títulos h2: degradado de rosado a violeta y a celeste, del ancho del texto. Los h3: degradado de celeste a blanco.
- Listas numeradas: el número va en una **ficha violeta** (#c56cf0). No es rosada para no repetir el color del inicio del punto. Las viñetas de las listas sin números también son violetas.
- Las fichas solo se aplican a las listas propias de la lección y de los recuadros. Las de los ejercicios y las ilustraciones no se tocan.

## Menú «Para el camino» y vistas previas (2026-12-12)

- Menú lateral, bloque «Para el camino»: **M1 «Tarjetas mini» con los íconos de línea del M7**. Cada página es una tarjetita con su color y un ícono de línea con brillo; la actual y la que tiene el mouse encima se iluminan. Bocetos: `docs/bocetos/menu-camino.html` (https://claude.ai/artifact/Kgq7FxwE8hgj4MoDs3QFsi).
- Compartir en redes: cada página tiene su imagen de 1200×630 en `public/og/` (título, sección y color de la línea), generada con `npm run og`. Lleva Open Graph, tarjeta grande de X/Twitter, sitemap y robots.txt.
