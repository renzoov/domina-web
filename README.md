<div align="center">

# domina.web

**¿Qué pasa cuando pulsas Enter?**
Un curso gratuito, en español y paso a paso, sobre cómo funciona la web: del Enter al píxel.

[**Abrir el curso →**](https://domina-web.pages.dev)

![Portada de domina.web](docs/capturas/portada.png)

</div>

## Qué es

domina.web sigue a un paquete desde que pulsas Enter hasta que la página aparece en pantalla: lo que el navegador decide antes de salir, el DNS, tu red, internet, TCP, TLS, HTTP, el servidor y el camino de vuelta. Después abre las piezas que el viaje cruza (cachés, proxies, CDN, balanceadores) y los protocolos por dentro.

Está pensado para quien ya hizo una página web pero nunca vio qué pasa entre el Enter y el píxel. Es sobre todo visual: poca teoría seca y mucho movimiento.

- **Sin cuentas ni servidor.** El progreso se guarda solo en tu navegador y se puede descargar como copia.
- **Gratis y en español**, escrito desde cero y actualizado a 2026 (TLS 1.3, HTTP/3, ECH, certificados de 200 días…).
- **Funciona en el celular**, con teclado y con lector de pantalla, y respeta «reducir movimiento».

## Las tres líneas

26 tramos, 158 lecciones y 642 ejercicios. Cada tramo termina con un reto, «Fin del tramo».

| Línea | Tramos | De qué trata |
| --- | --- | --- |
| **El viaje** | 0 a 10 | El recorrido completo, en orden: antes de salir, DNS, tu red local, cruzar internet, TCP, TLS, HTTP, el servidor y del byte al píxel. |
| **Infraestructura** | 11 a 17 | Las piezas del camino: caché a fondo, proxies, CDN, balanceo y escalado, puertas y escudos, dónde vive un sitio y qué hacer cuando algo falla. |
| **Protocolos** | 18 a 25 | Cada protocolo por dentro: HTTP/1.1, HTTP/2, QUIC y HTTP/3, tiempo real, APIs, seguridad en el navegador, otros protocolos de internet y quién gobierna internet. |

## Cómo se aprende

### El mapa del viaje

El mismo mapa acompaña todo el curso. Un paquete lo recorre paso a paso mientras un diagrama de secuencia muestra cada mensaje con su tiempo. Los interruptores «¿Y si…?» cambian el escenario (caché vacía, sin HTTPS, HTTP/3, red móvil o satelital) para ver qué cambia en el viaje.

![El mapa del viaje en una lección de DNS](docs/capturas/mapa-animado.png)

### Ilustraciones paso a paso

Cada idea difícil tiene su dibujo animado, con «Anterior» y «Siguiente» para avanzar a tu ritmo.

![Ilustración del paso de HTTP a WebSocket](docs/capturas/ilustracion.png)

### Práctica

Cinco tipos de ejercicio: elegir, escribir, ordenar el viaje, ser el paquete y hacer de detective con un registro o una captura. Las misiones piden cambiar el escenario hasta cumplir un objetivo.

![Misiones y casos del reto de DNS](docs/capturas/ejercicios.png)

### Las lecciones

Cada lección explica una idea con analogías, recuadros «Bajo el capó» para quien quiere más, y «Míralo tú mismo» para comprobarlo en las herramientas de tu navegador. La primera vez que aparece un término, enlaza a su definición en el glosario.

| Escritorio | Celular |
| --- | --- |
| ![Una lección en escritorio](docs/capturas/leccion.png) | ![La misma lección en el celular](docs/capturas/celular.png) |

## Para el camino

Páginas de consulta para volver cuando las necesites:

- **[Mapa del viaje](https://domina-web.pages.dev/mapa):** el recorrido completo con todos los interruptores y las 10 paradas enlazadas a sus tramos.
- **[Socorro: mi web no carga](https://domina-web.pages.dev/socorro):** del síntoma a la capa y a la causa. Cada error dice qué significa, por qué suele pasar, cómo comprobarlo y dónde está explicado.
- **[Puertos y códigos](https://domina-web.pages.dev/puertos-y-codigos):** puertos, códigos de estado y cabeceras, con buscador.
- **[Glosario](https://domina-web.pages.dev/glosario):** 124 términos con su nombre en inglés y su lección.
- **[Mi progreso](https://domina-web.pages.dev/progreso):** lo que llevas por línea y tramo, la próxima lección y una copia descargable.
- **[Buscador](https://domina-web.pages.dev/buscar):** todo el curso, con filtro por línea.

| Socorro | Buscador |
| --- | --- |
| ![Socorro: mi web no carga](docs/capturas/socorro.png) | ![El buscador con resultados](docs/capturas/buscador.png) |

## Desarrollo

Hecho con [Astro](https://astro.build) 7 y MDX, sin framework de interfaz: cada parte interactiva es un componente de Astro con su script. Las animaciones usan [GSAP](https://gsap.com) y el buscador, [Pagefind](https://pagefind.app), que arma el índice al compilar.

Necesitas Node 22.23 o superior.

```sh
npm install
npm run dev        # servidor local en http://localhost:4321
npm run build      # compila en dist/ y arma el índice del buscador
npm run preview    # sirve lo compilado
npm run og         # regenera las imágenes para compartir en redes (necesita Edge o Chrome)
npx astro check    # revisa los tipos
```

El índice del buscador se arma con `npm run build`. En modo desarrollo se usa el de la última compilación, así que basta compilar una vez.

### Dónde está cada cosa

```text
src/
├── content/lecciones/   las lecciones en MDX: <línea>/<tramo>/<tema>.mdx, y fin-del-tramo.mdx por tramo
├── data/
│   ├── temario.ts       las tres líneas, sus tramos y lecciones (de aquí salen los menús y las rutas)
│   └── apoyo.ts         datos de las páginas para el camino: síntomas, puertos, códigos, cabeceras, glosario
├── components/
│   ├── Visualizador.astro   el mapa del viaje con sus interruptores y la secuencia
│   ├── ilustraciones/       una ilustración por idea, con sus pasos
│   └── ejercicios/          Opciones, Escribe, Ordena, Detective, SeElPaquete, Mision
├── lib/
│   ├── motor/               calcula el viaje y sus tiempos según el escenario
│   ├── enlaces-glosario.mjs enlaza la primera aparición de cada término al glosario
│   └── rutas.ts             comprueba al compilar que ningún enlace apunte a una lección que no existe
├── pages/               portada, temario de cada línea, lecciones y páginas para el camino
└── scripts/progreso.ts  el progreso guardado en el navegador
scripts/og.mjs           genera public/og/, la imagen para compartir de cada página
docs/                    decisiones del proyecto, temario y bocetos de diseño
```

### Agregar una lección

1. Agrega su título al tramo en `src/data/temario.ts`.
2. Crea el `.mdx` en `src/content/lecciones/<línea>/<tramo>/`, con el slug que sale del título.
3. Compila. Si falta algo o un enlace apunta mal, la compilación falla y dice dónde.
4. Corre `npm run og` para crear su imagen para compartir.

Las decisiones de contenido y de diseño (público, tono, tipos de ejercicio, identidad visual) están en [`docs/decisiones.md`](docs/decisiones.md), y el temario completo en [`docs/temario.md`](docs/temario.md).

## ¿Viste un error?

Cada lección tiene al final un enlace para avisar, con la página ya completada. También puedes [abrir un reporte](https://github.com/renzoov/domina-web/issues/new/choose) directamente.

<div align="center">

Creado por [@renzoov](https://github.com/renzoov)

</div>
