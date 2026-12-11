// Base común de los bocetos de domina-web: arma la lección «El resolvedor recursivo,
// paso a paso» y anima el mapa del viaje y la secuencia con GSAP.
// Cada boceto define window.BOCETO = { layout, trazo, nodo, paquete, lema, logo, despues }.

(() => {
  const B = Object.assign(
    { layout: 'abanico', trazo: 'recta', nodo: 'circulo', paquete: 'punto', lema: 'La web por dentro', radioNodo: 10 },
    window.BOCETO || {}
  );
  const NS = 'http://www.w3.org/2000/svg';
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Datos de la lección ----------

  const NODOS = {
    nav: { nombre: 'Tu navegador', sub: 'Chrome', icono: 'TÚ' },
    res: { nombre: 'Resolvedor', sub: 'de tu proveedor', icono: 'R' },
    raiz: { nombre: 'Servidor raíz', sub: 'a.root-servers.net', icono: '.' },
    tld: { nombre: 'Servidor de .pe', sub: 'a.nic.pe', icono: '.pe' },
    aut: { nombre: 'Autoritativo', sub: 'ns1.ejemplo.pe', icono: 'NS' },
  };
  const ORDEN = ['nav', 'res', 'raiz', 'tld', 'aut'];

  const LAYOUTS = {
    abanico: { nav: [100, 180], res: [330, 180], raiz: [600, 62], tld: [690, 180], aut: [600, 298] },
    escalera: { nav: [90, 274], res: [270, 274], raiz: [430, 58], tld: [585, 166], aut: [720, 274] },
    anillo: { nav: [150, 290], res: [400, 185], raiz: [215, 70], tld: [640, 78], aut: [630, 292] },
    constelacion: { nav: [80, 258], res: [275, 150], raiz: [470, 56], tld: [665, 140], aut: [555, 292] },
    linea: { nav: [70, 200], res: [235, 200], raiz: [400, 200], tld: [565, 200], aut: [730, 200] },
  };

  const INICIO = 'Pulsaste Enter. Tu navegador necesita la IP de www.ejemplo.pe y no la tiene guardada: alguien tiene que averiguarla.';

  const PASOS = {
    vacia: [
      { de: 'nav', a: 'res', carga: '¿A de www.ejemplo.pe?', corta: 'consulta', ms: 12, texto: 'Tu navegador le pregunta al resolvedor de tu proveedor: «¿cuál es la dirección de www.ejemplo.pe?».' },
      { de: 'res', a: 'raiz', carga: '¿A de www.ejemplo.pe?', corta: 'consulta', ms: 20, texto: 'El resolvedor tampoco la tiene en su caché. Empieza por arriba: le pregunta a un servidor raíz.' },
      { de: 'raiz', a: 'res', carga: 'Referencia:\n.pe → a.nic.pe', corta: 'referencia', ms: 20, texto: 'La raíz no conoce la IP, pero sabe quién lleva los dominios .pe y le pasa su dirección.' },
      { de: 'res', a: 'tld', carga: '¿A de www.ejemplo.pe?', corta: 'consulta', ms: 15, texto: 'El resolvedor repite la misma pregunta, ahora al servidor de .pe.' },
      { de: 'tld', a: 'res', carga: 'Referencia:\nejemplo.pe → ns1.ejemplo.pe', corta: 'referencia', ms: 15, texto: 'El servidor de .pe tampoco tiene la IP, pero sabe cuál es el servidor autoritativo de ejemplo.pe.' },
      { de: 'res', a: 'aut', carga: '¿A de www.ejemplo.pe?', corta: 'consulta', ms: 25, texto: 'Tercera pregunta, esta vez a quien manda sobre ejemplo.pe.' },
      { de: 'aut', a: 'res', carga: 'A 203.0.113.10\nTTL 300 s', corta: 'A 203.0.113.10', ms: 25, texto: 'El autoritativo responde con la IP y un TTL: la respuesta vale durante 300 segundos.' },
      { de: 'res', a: 'nav', carga: 'A 203.0.113.10', corta: 'respuesta', ms: 12, texto: 'El resolvedor guarda la respuesta en su caché y se la da a tu navegador. 144 ms después del Enter, ya hay dirección.' },
    ],
    llena: [
      { de: 'nav', a: 'res', carga: '¿A de www.ejemplo.pe?', corta: 'consulta', ms: 12, texto: 'Tu navegador le pregunta al resolvedor, igual que antes.' },
      { de: 'res', a: 'nav', carga: 'A 203.0.113.10\n(de su caché)', corta: 'respuesta', ms: 12, texto: 'Esta vez el resolvedor ya tenía la respuesta en su caché (le quedan 240 s de TTL) y contesta sin preguntarle a nadie más: 24 ms en total.' },
    ],
  };

  const SECCIONES = [
    ['0', 'Antes de empezar', '4/4'], ['1', 'El mapa del viaje', '5/5'], ['2', 'Antes de salir', '5/5'],
    ['3', 'DNS: del nombre a la IP', '2/8'], ['4', 'Tu red local', '0/7'], ['5', 'Cruzar internet', '0/7'],
    ['6', 'TCP: abrir la conexión', '0/8'], ['7', 'TLS: el candado', '0/9'], ['8', 'HTTP: la conversación', '0/9'],
    ['9', 'Del otro lado: el servidor', '0/6'], ['10', 'Del byte al píxel', '0/5'],
  ];
  const LECCIONES_DNS = [
    ['Para qué existe el DNS', 'hecha'], ['La jerarquía: raíz, TLD y autoritativo', 'hecha'],
    ['El resolvedor recursivo, paso a paso', 'actual'], ['Cachés en cascada y TTL', ''],
    ['Tipos de registro', ''], ['DNS cifrado: DoH, DoT y DoQ', ''], ['DNSSEC', ''],
    ['Dominios: quién manda', ''], ['Reto de la sección', 'reto'],
  ];

  const LOGO = B.logo || `<svg viewBox="0 0 40 40" aria-hidden="true">
    <rect x="1" y="1" width="38" height="38" rx="10" fill="none" stroke="var(--acento)" stroke-width="2"/>
    <path d="M11 27 C 15 12, 25 28, 29 13" fill="none" stroke="var(--texto)" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="11" cy="27" r="3.6" fill="var(--texto)"/><circle cx="29" cy="13" r="3.6" fill="var(--texto)"/>
    <circle cx="20" cy="20" r="3" fill="var(--acento)"/></svg>`;

  // ---------- Marcado ----------

  const lateral = `
    <aside class="lateral">
      <a class="marca" href="#">${LOGO}<span><span class="marca-nombre">domina<span class="punto">.</span>web</span><span class="marca-lema">${B.lema}</span></span></a>
      <div class="buscar"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>Buscar un tema…<kbd>/</kbd></div>
      <p class="lat-titulo">Línea 1 · El viaje</p>
      <p class="lat-sub">16 de 73 lecciones publicadas</p>
      <ol class="secciones">
        ${SECCIONES.map(([n, t, c]) => `<li class="${n === '3' ? 'abierta' : ''}"><div class="sec-fila"><b>${n}</b><span>${t}</span><span class="cuenta">${c}</span></div>${
          n === '3' ? `<ul class="lecciones">${LECCIONES_DNS.map(([l, e]) => `<li class="${e}">${l}</li>`).join('')}</ul>` : ''
        }</li>`).join('')}
      </ol>
      <p class="lat-titulo">Para el camino</p>
      <ul class="camino"><li>Mapa del viaje</li><li>Socorro: mi web no carga</li><li>Puertos y códigos</li><li>Glosario</li><li>Mi progreso</li></ul>
    </aside>`;

  const viz = `
    <figure class="viz" tabindex="0" aria-label="Mapa del viaje: tramo DNS">
      <div class="viz-barra">
        <span class="viz-titulo">Mapa del viaje · <b>tramo DNS</b></span>
        <div class="interruptor">¿Y si…? Caché del resolvedor:
          <div class="opciones" role="group">
            <button data-modo="vacia" aria-pressed="true">vacía</button>
            <button data-modo="llena" aria-pressed="false">con la respuesta</button>
          </div>
        </div>
      </div>
      <div class="viz-cuerpo">
        <svg class="mapa" viewBox="0 0 800 370" role="img" aria-label="Nodos: tu navegador, el resolvedor, el servidor raíz, el servidor de .pe y el autoritativo"></svg>
        <div class="viz-lado">
          <div class="carga"><span class="etq">El paquete lleva</span><code id="carga">—</code></div>
          <div class="reloj"><span class="etq">Tiempo desde el Enter</span><b id="ms">0 ms</b><small id="ms-nota">sin respuesta todavía</small></div>
        </div>
      </div>
      <div class="secuencia-caja"><span class="etq">La misma historia, en el tiempo</span><svg class="secuencia" viewBox="0 0 800 300" aria-hidden="true"></svg></div>
      <div class="viz-pie">
        <p class="explica" aria-live="polite"></p>
        <div class="controles">
          <button class="anterior">‹ Anterior</button>
          <span class="paso"></span>
          <button class="siguiente">Siguiente ›</button>
          <button class="reiniciar" aria-label="Reiniciar">↺</button>
        </div>
      </div>
      <p class="demo">Demostración automática: toca cualquier botón o usa las flechas para tomar el control.</p>
    </figure>`;

  const leccion = `
    <article class="leccion">
      <div class="chips"><span class="chip-linea">1 · El viaje</span><span>3 · DNS</span><span>Lección 3/8</span><span>9 min</span></div>
      <h1>El resolvedor recursivo, paso a paso</h1>
      <p class="intro">Tu navegador no sabe dónde vive <strong>www.ejemplo.pe</strong>, y casi nunca sale a averiguarlo solo. Le encarga la búsqueda a un <strong>resolvedor recursivo</strong> (<em>recursive resolver</em>), que pregunta de servidor en servidor hasta dar con la respuesta. Míralo en el mapa y luego mueve el interruptor.</p>
      ${viz}
      <div class="que-mirar"><h3>Qué mirar en el mapa</h3><ul>
        <li>El resolvedor es el único que viaja: tu navegador hace <strong>una sola pregunta</strong> y espera.</li>
        <li>La raíz y el servidor de .pe no dan la IP: dan una <strong>referencia</strong>, «pregúntale a este otro».</li>
        <li>Con la caché llena, el viaje se corta en el segundo paso. Mira cómo cambia el reloj.</li>
      </ul></div>

      <h2>Una pregunta, tres derivaciones</h2>
      <p>El resolvedor empieza siempre por arriba de la jerarquía. Cada servidor conoce solo su parte: la raíz sabe quién lleva cada terminación (<code>.pe</code>, <code>.com</code>), el servidor de <code>.pe</code> sabe qué servidor manda sobre cada dominio, y solo ese último, el <strong>autoritativo</strong>, tiene la respuesta final.</p>

      <div class="recuadro r-analogia"><span class="etq">La analogía y dónde se rompe</span>
        <p>Es como pedirle al recepcionista del hotel que averigüe una dirección: llama a la municipalidad, que lo deriva al distrito, que le da el dato exacto. Tú solo esperas en el mostrador.</p>
        <p class="se-rompe"><strong>Dónde se rompe:</strong> el recepcionista casi nunca llama a nadie. Lo normal es que ya tenga la dirección anotada porque otro huésped preguntó antes, y esa nota caduca sola cuando vence su TTL.</p>
      </div>

      <h2>Por qué casi siempre es rápido</h2>
      <p>Un resolvedor atiende a miles de personas a la vez, así que las respuestas populares ya están en su caché. El viaje completo de ocho pasos es la excepción; lo común es el viaje corto de dos.</p>

      <div class="recuadro r-antes"><span class="etq">Antes y ahora</span>
        <div class="antes-ahora">
          <div><b>Antes</b>La pregunta viajaba siempre sin cifrar por el puerto 53, y cualquiera en el camino podía leer qué sitios visitabas.</div>
          <div><b>Ahora</b>Muchos navegadores la envían cifrada con DNS sobre HTTPS (DoH) a resolvedores como 1.1.1.1 u 8.8.8.8. Lo ves en la lección 6.</div>
        </div>
      </div>

      <div class="recuadro r-miralo"><span class="etq">Míralo tú mismo</span>
        <p><strong>En el navegador:</strong> abre <code>chrome://net-internals/#dns</code>, escribe un dominio y pulsa <em>Lookup</em>. Lo que ves es la respuesta que guardó tu navegador.</p>
        <p><strong>En la terminal</strong> (opcional):</p>
        <div class="pestanas" role="tablist"><button role="tab" aria-selected="true" data-tab="win">Windows</button><button role="tab" aria-selected="false" data-tab="unix">macOS y Linux</button></div>
        <pre class="terminal" data-panel="win"><span class="cmd">&gt; nslookup www.google.com</span>
Servidor:  dns.google
Address:  8.8.8.8

<span class="ojo">Respuesta no autoritativa:</span>   ← vino de la caché del resolvedor
Nombre:  www.google.com
Address:  142.250.0.104</pre>
        <pre class="terminal" data-panel="unix" hidden><span class="cmd">$ dig +trace www.google.com</span>
.               518400 IN NS a.root-servers.net.   <span class="ojo">← la raíz</span>
com.            172800 IN NS a.gtld-servers.net.   <span class="ojo">← el TLD</span>
google.com.     172800 IN NS ns1.google.com.       <span class="ojo">← el autoritativo</span>
www.google.com. 300    IN A  142.250.0.104</pre>
      </div>

      <details class="recuadro r-capo"><summary><span class="etq">Bajo el capó</span></summary>
        <p>La consulta es un mensaje UDP de unos 40 bytes al puerto 53, con un identificador de 16 bits para emparejar pregunta y respuesta. Tu navegador marca el bit <code>RD</code> (<em>recursion desired</em>): «resuélvelo tú por mí». El resolvedor, en cambio, pregunta a la raíz y al TLD sin ese bit, y ellos responden con registros <code>NS</code> en la sección de autoridad, más las IP de esos servidores (los registros <em>glue</em>).</p>
      </details>

      <nav class="navegacion"><a href="#"><small>‹ Anterior</small>La jerarquía: raíz, TLD y autoritativo</a><a href="#"><small>Siguiente ›</small>Cachés en cascada y TTL</a></nav>
    </article>`;

  const practica = `
    <aside class="practica"><div class="practica-caja">
      <div class="practica-cab"><h2>¡A practicar!</h2><small id="resueltos">0/5 resueltos</small></div>
      <p class="practica-nota">Tu progreso se guarda en este navegador.</p>
      <div class="puntos">${[1, 2, 3, 4, 5].map((n) => `<button data-ej="${n - 1}" aria-current="${n === 1}">${n}</button>`).join('')}</div>
      <div class="ejercicio" id="ejercicio"></div>
      <div class="practica-pie"><small id="pista">Resuelve este ejercicio para pasar al siguiente.</small><button class="boton" id="ej-siguiente">Siguiente ›</button></div>
    </div></aside>`;

  document.body.innerHTML = `<div class="app">${lateral}<main class="principal">
    <header class="cabecera"><nav class="lineas" aria-label="Líneas del curso">
      <button aria-current="true" style="--color-linea: var(--l1)">El viaje</button>
      <button style="--color-linea: var(--l2)">Infraestructura</button>
      <button style="--color-linea: var(--l3)">Protocolos</button>
    </nav></header>
    <div class="contenido">${leccion}${practica}</div></main></div>`;

  // ---------- Mapa ----------

  const svg = document.querySelector('.mapa');
  const pos = Object.fromEntries(Object.entries(LAYOUTS[B.layout]).map(([k, [x, y]]) => [k, { x, y }]));
  const el = (tag, attrs = {}, padre) => {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    if (padre) padre.appendChild(e);
    return e;
  };

  function camino(a, b, carril = 1) {
    const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
    const px = -dy / L, py = dx / L;
    if (B.trazo === 'curva') {
      const k = (B.layout === 'linea' ? 0.34 : 0.2) * L * carril;
      const mx = (a.x + b.x) / 2 + px * k, my = (a.y + b.y) / 2 + py * k;
      return `M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`;
    }
    if (B.trazo === 'codo') {
      const o = 5 * carril * (a.x <= b.x ? 1 : -1);
      const mx = (a.x + b.x) / 2 + o;
      return `M${a.x},${a.y + o} H${mx} V${b.y + o} H${b.x}`;
    }
    const o = 6 * carril;
    return `M${a.x + px * o},${a.y + py * o} L${b.x + px * o},${b.y + py * o}`;
  }

  const capaFondo = el('g', { class: 'capa-fondo' }, svg);
  const capaEnlaces = el('g', { class: 'capa-enlaces' }, svg);
  const capaRuta = el('g', { class: 'capa-ruta' }, svg);
  const capaNodos = el('g', { class: 'capa-nodos' }, svg);
  const capaPaquete = el('g', { class: 'capa-paquete' }, svg);

  for (const otro of ['nav', 'raiz', 'tld', 'aut']) {
    if (B.trazo === 'curva') {
      el('path', { class: 'enlace', d: camino(pos.res, pos[otro], 1) }, capaEnlaces);
      el('path', { class: 'enlace', d: camino(pos[otro], pos.res, 1) }, capaEnlaces);
    } else {
      el('path', { class: 'enlace', d: camino(pos.res, pos[otro], 0) }, capaEnlaces);
    }
  }

  const alto = { circulo: 32, caja: 26, pastilla: 23, hex: 33, estrella: 9, rombo: 34 }[B.nodo] ?? 30;
  const nodosEl = {};
  for (const k of ORDEN) {
    const { x, y } = pos[k];
    const g = el('g', { class: `nodo nodo-${k}`, transform: `translate(${x},${y})` }, capaNodos);
    if (B.nodo === 'caja') el('rect', { class: 'nodo-forma', x: -58, y: -26, width: 116, height: 52, rx: B.radioNodo }, g);
    else if (B.nodo === 'pastilla') el('rect', { class: 'nodo-forma', x: -62, y: -23, width: 124, height: 46, rx: 23 }, g);
    else if (B.nodo === 'hex') el('polygon', { class: 'nodo-forma', points: [0, 1, 2, 3, 4, 5].map((i) => { const a = Math.PI / 3 * i + Math.PI / 6; return `${(33 * Math.cos(a)).toFixed(1)},${(33 * Math.sin(a)).toFixed(1)}`; }).join(' ') }, g);
    else if (B.nodo === 'rombo') el('polygon', { class: 'nodo-forma', points: '0,-34 34,0 0,34 -34,0' }, g);
    else if (B.nodo === 'estrella') { el('circle', { class: 'nodo-halo', r: 20 }, g); el('circle', { class: 'nodo-forma', r: 9 }, g); }
    else el('circle', { class: 'nodo-forma', r: 32 }, g);
    if (B.nodo !== 'estrella') { const t = el('text', { class: 'nodo-icono' }, g); t.textContent = NODOS[k].icono; }
    const n = el('text', { class: 'nodo-nombre', y: alto + 21 }, g); n.textContent = NODOS[k].nombre;
    const s = el('text', { class: 'nodo-sub', y: alto + 37 }, g); s.textContent = NODOS[k].sub;
    if (k === 'res') { const c = el('text', { class: 'nodo-cache', y: alto + 52 }, g); c.textContent = 'caché: vacía'; nodosEl.cache = c; }
    nodosEl[k] = g;
  }

  // Paquete
  const paquete = el('g', { class: 'paquete' }, capaPaquete);
  if (B.paquete === 'sobre') {
    el('rect', { class: 'paquete-forma', x: -12, y: -8, width: 24, height: 16, rx: 2 }, paquete);
    el('path', { d: 'M-12,-8 L0,2 L12,-8', fill: 'none', stroke: 'var(--fondo)', 'stroke-width': 1.6 }, paquete);
  } else if (B.paquete === 'rombo') {
    el('rect', { class: 'paquete-halo', x: -13, y: -13, width: 26, height: 26, transform: 'rotate(45)' }, paquete);
    el('rect', { class: 'paquete-forma', x: -7, y: -7, width: 14, height: 14, transform: 'rotate(45)' }, paquete);
  } else if (B.paquete === 'anillo') {
    el('circle', { class: 'paquete-halo', r: 15 }, paquete);
    el('circle', { r: 8, fill: 'none', stroke: 'var(--mapa-paquete)', 'stroke-width': 3 }, paquete);
    el('circle', { class: 'paquete-forma', r: 3 }, paquete);
  } else {
    el('circle', { class: 'paquete-halo', r: 15 }, paquete);
    el('circle', { class: 'paquete-forma', r: 7 }, paquete);
  }
  const halo = paquete.querySelector('.paquete-halo');
  if (halo && !reducido) gsap.to(halo, { scale: 1.45, opacity: 0, duration: 1.1, repeat: -1, transformOrigin: 'center', ease: 'power1.out' });

  // ---------- Secuencia ----------

  const sec = document.querySelector('.secuencia');
  const colX = (k) => 70 + ORDEN.indexOf(k) * 165;
  function dibujarSecuencia(pasos) {
    sec.innerHTML = '';
    const h = 46 + pasos.length * 28 + 8;
    sec.setAttribute('viewBox', `0 0 800 ${h}`);
    for (const k of ORDEN) {
      const t = el('text', { class: 'sec-actor', x: colX(k), y: 18 }, sec); t.textContent = NODOS[k].nombre.replace('Servidor ', '');
      el('line', { class: 'sec-vida', x1: colX(k), x2: colX(k), y1: 28, y2: h - 4 }, sec);
    }
    let total = 0;
    pasos.forEach((p, i) => {
      total += p.ms;
      const y = 50 + i * 28, x1 = colX(p.de), x2 = colX(p.a), dir = Math.sign(x2 - x1);
      const g = el('g', { class: 'sec-paso' }, sec);
      el('line', { class: 'sec-flecha', x1, x2: x2 - dir * 6, y1: y, y2: y }, g);
      el('path', { class: 'sec-flecha', d: `M${x2 - dir * 9},${y - 5} L${x2 - dir * 2},${y} L${x2 - dir * 9},${y + 5}` }, g);
      const t = el('text', { class: 'sec-texto', x: (x1 + x2) / 2, y: y - 6 }, g); t.textContent = p.corta;
      const m = el('text', { class: 'sec-ms', x: 796, y: y + 4 }, g); m.textContent = `${total} ms`;
    });
  }

  // ---------- Estado y animación ----------

  const estado = { modo: 'vacia', i: 0, auto: !reducido };
  const $ = (s) => document.querySelector(s);
  const reloj = { v: 0 };
  let rutaActual = null;

  function mostrar(i, animar) {
    const pasos = PASOS[estado.modo];
    estado.i = i;
    const p = pasos[i - 1];
    const total = pasos.slice(0, i).reduce((s, x) => s + x.ms, 0);

    $('.explica').textContent = i === 0 ? INICIO : p.texto;
    $('#carga').textContent = i === 0 ? '—' : p.carga;
    $('.paso').textContent = `Paso ${i} de ${pasos.length}`;
    $('.anterior').disabled = i === 0;
    $('.siguiente').disabled = i === pasos.length;
    const terminado = i === pasos.length;
    $('#ms-nota').textContent = terminado ? 'tu navegador ya tiene la IP' : 'sin respuesta todavía';
    gsap.to(reloj, { v: total, duration: animar && !reducido ? 0.8 : 0, ease: 'power1.out', onUpdate: () => { $('#ms').textContent = `${Math.round(reloj.v)} ms`; } });

    const cacheLlena = estado.modo === 'llena' || i >= 7;
    nodosEl.cache.textContent = cacheLlena ? 'caché: www.ejemplo.pe ✓' : 'caché: vacía';
    nodosEl.cache.classList.toggle('llena', cacheLlena);

    const visitados = new Set(['nav', ...pasos.slice(0, i).flatMap((x) => [x.de, x.a])]);
    for (const k of ORDEN) {
      nodosEl[k].classList.toggle('visitado', visitados.has(k));
      nodosEl[k].classList.toggle('activo', !!p && (p.a === k));
    }
    sec.querySelectorAll('.sec-paso').forEach((g, j) => {
      g.classList.toggle('hecho', j < i - 1);
      g.classList.toggle('actual', j === i - 1);
    });

    if (rutaActual) { gsap.to(rutaActual, { opacity: 0, duration: 0.4, onComplete: (r) => r?.remove?.(), onCompleteParams: [rutaActual] }); rutaActual = null; }
    if (!p) { gsap.set(paquete, { x: pos.nav.x, y: pos.nav.y }); return; }

    const d = camino(pos[p.de], pos[p.a], 1);
    const ruta = el('path', { class: 'ruta', d }, capaRuta);
    const largo = ruta.getTotalLength();
    rutaActual = ruta;
    if (!animar || reducido) {
      gsap.set(ruta, { opacity: 0.9, strokeDasharray: largo, strokeDashoffset: 0 });
      const fin = ruta.getPointAtLength(largo);
      gsap.set(paquete, { x: fin.x, y: fin.y });
      return;
    }
    const prog = { t: 0 };
    gsap.set(ruta, { opacity: 0.9, strokeDasharray: largo, strokeDashoffset: largo });
    gsap.to(ruta, { strokeDashoffset: 0, duration: 0.95, ease: 'power2.inOut' });
    gsap.to(prog, {
      t: 1, duration: 0.95, ease: 'power2.inOut',
      onUpdate: () => { const q = ruta.getPointAtLength(prog.t * largo); gsap.set(paquete, { x: q.x, y: q.y }); },
    });
    gsap.fromTo(nodosEl[p.a].querySelector('.nodo-forma'), { scale: 1 }, { scale: 1.12, duration: 0.18, delay: 0.9, yoyo: true, repeat: 1, transformOrigin: 'center' });
  }

  function cambiarModo(modo) {
    estado.modo = modo;
    document.querySelectorAll('[data-modo]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.modo === modo)));
    dibujarSecuencia(PASOS[modo]);
    mostrar(0, false);
  }

  function tomarControl() {
    if (!estado.auto) return;
    estado.auto = false;
    $('.demo').classList.add('oculto');
  }

  function avanzar() {
    if (!estado.auto) return;
    const n = PASOS[estado.modo].length;
    if (estado.i < n) mostrar(estado.i + 1, true);
    else cambiarModo(estado.modo === 'vacia' ? 'llena' : 'vacia');
    gsap.delayedCall(estado.i === 0 ? 1.4 : estado.i === n ? 3.2 : 2.3, avanzar);
  }

  $('.siguiente').addEventListener('click', () => { tomarControl(); mostrar(Math.min(estado.i + 1, PASOS[estado.modo].length), true); });
  $('.anterior').addEventListener('click', () => { tomarControl(); mostrar(Math.max(estado.i - 1, 0), false); });
  $('.reiniciar').addEventListener('click', () => { tomarControl(); mostrar(0, false); });
  document.querySelectorAll('[data-modo]').forEach((b) => b.addEventListener('click', () => { tomarControl(); cambiarModo(b.dataset.modo); }));
  $('.viz').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); $('.siguiente').click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); $('.anterior').click(); }
  });

  cambiarModo('vacia');
  if (estado.auto) gsap.delayedCall(1.2, avanzar); else $('.demo').classList.add('oculto');

  // ---------- Pestañas del recuadro «Míralo tú mismo» ----------

  document.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('[data-tab]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    document.querySelectorAll('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== b.dataset.tab; });
  }));

  // ---------- Práctica ----------

  const EJERCICIOS = [
    { tipo: 'Opciones', pregunta: 'Con la caché del resolvedor vacía, ¿a cuántos servidores les pregunta el resolvedor antes de responderte?',
      opciones: ['A uno', 'A dos', 'A tres', 'A cuatro'], correcta: 2,
      explica: 'A tres: la raíz, el servidor de .pe y el autoritativo de ejemplo.pe. Tu navegador no cuenta: él le pregunta al resolvedor.' },
    { tipo: 'Ordena el viaje', orden: true, pregunta: 'Ordena lo que pasa, de primero a último.',
      items: ['El servidor de .pe deriva al autoritativo', 'Tu navegador le pregunta al resolvedor', 'El autoritativo responde con la IP', 'La raíz deriva al servidor de .pe'],
      correcto: [1, 3, 0, 2], explica: 'Navegador → raíz → .pe → autoritativo: de lo más general a lo más concreto.' },
    { tipo: 'Sé el paquete', pregunta: 'El resolvedor acaba de recibir la referencia de la raíz. ¿A qué nodo va el paquete ahora? (En la web, haces clic en el nodo del mapa.)',
      opciones: ['Tu navegador', 'Servidor de .pe', 'Autoritativo', 'Otra vez a la raíz'], correcta: 1,
      explica: 'La raíz le dijo «.pe lo lleva a.nic.pe», así que el resolvedor va a ese servidor.' },
    { tipo: 'Detective', pregunta: 'nslookup dice «Respuesta no autoritativa». ¿Qué significa?',
      opciones: ['Que el dominio no existe', 'Que la respuesta vino de la caché de un resolvedor, no del autoritativo', 'Que el DNS está caído', 'Que la IP es falsa'], correcta: 1,
      explica: 'Es lo normal: la respuesta te la dio un intermediario que la tenía guardada. Sigue siendo correcta hasta que venza el TTL.' },
    { tipo: 'Misión', mision: true, pregunta: 'Haz que tu navegador tenga la IP en menos de 30 ms. Usa el interruptor del mapa, avanza hasta el final y comprueba.',
      explica: '¡Lo lograste! Con la respuesta en la caché del resolvedor, el viaje dura 24 ms.' },
  ];
  const hechos = new Set();
  let actual = 0;
  const caja = $('#ejercicio');

  function marcarHecho() {
    hechos.add(actual);
    document.querySelector(`[data-ej="${actual}"]`).classList.add('ok');
    $('#resueltos').textContent = `${hechos.size}/5 resueltos`;
    $('#pista').textContent = actual < 4 ? '¡Bien! Pasa al siguiente.' : 'Completaste la práctica de esta lección.';
  }

  function verEjercicio(n) {
    actual = n;
    document.querySelectorAll('[data-ej]').forEach((b) => b.setAttribute('aria-current', String(Number(b.dataset.ej) === n)));
    const e = EJERCICIOS[n];
    $('#pista').textContent = hechos.has(n) ? 'Ya resolviste este ejercicio.' : 'Resuelve este ejercicio para pasar al siguiente.';
    let html = `<div class="ej-tipo">Ejercicio · ${e.tipo}</div><p class="ej-pregunta">${e.pregunta}</p>`;
    if (e.opciones) html += `<div class="ej-opciones">${e.opciones.map((o, i) => `<button data-op="${i}">${o}</button>`).join('')}</div>`;
    if (e.orden) html += `<ol class="orden">${e.items.map((t, i) => `<li data-i="${i}"><span>${t}</span><button data-mover="-1" aria-label="Subir">▲</button><button data-mover="1" aria-label="Bajar">▼</button></li>`).join('')}</ol><div class="practica-pie"><span></span><button class="boton sec" id="comprobar">Comprobar</button></div>`;
    if (e.mision) html += `<div class="practica-pie"><small id="mision-estado">Objetivo: menos de 30 ms</small><button class="boton sec" id="comprobar">Comprobar</button></div>`;
    html += `<p class="ej-explica oculto">${e.explica}</p>`;
    caja.innerHTML = html;
    if (!reducido) gsap.from(caja.children, { opacity: 0, y: 8, duration: 0.35, stagger: 0.05 });

    caja.querySelectorAll('[data-op]').forEach((b) => b.addEventListener('click', () => {
      const ok = Number(b.dataset.op) === e.correcta;
      b.classList.add(ok ? 'correcta' : 'incorrecta');
      if (ok) { caja.querySelector('.ej-explica').classList.remove('oculto'); marcarHecho(); }
      else $('#pista').textContent = 'Todavía no. Mira el mapa y vuelve a intentarlo.';
    }));
    caja.querySelectorAll('[data-mover]').forEach((b) => b.addEventListener('click', () => {
      const li = b.closest('li'), lista = li.parentElement;
      if (b.dataset.mover === '-1' && li.previousElementSibling) lista.insertBefore(li, li.previousElementSibling);
      if (b.dataset.mover === '1' && li.nextElementSibling) lista.insertBefore(li.nextElementSibling, li);
    }));
    caja.querySelector('#comprobar')?.addEventListener('click', () => {
      let ok;
      if (e.orden) ok = [...caja.querySelectorAll('.orden li')].map((li) => Number(li.dataset.i)).join() === e.correcto.join();
      else { const pasos = PASOS[estado.modo]; ok = estado.i === pasos.length && pasos.reduce((s, x) => s + x.ms, 0) < 30; }
      if (ok) { caja.querySelector('.ej-explica').classList.remove('oculto'); marcarHecho(); }
      else $('#pista').textContent = e.orden ? 'El orden no es ese todavía. Pista: de lo general a lo concreto.' : 'Todavía no: el viaje terminado tiene que durar menos de 30 ms.';
    });
  }
  document.querySelectorAll('[data-ej]').forEach((b) => b.addEventListener('click', () => verEjercicio(Number(b.dataset.ej))));
  $('#ej-siguiente').addEventListener('click', () => verEjercicio((actual + 1) % 5));
  verEjercicio(0);

  B.despues?.({ svg, pos, capaFondo, el, gsap, reducido });
})();
