import { test } from 'node:test';
import assert from 'node:assert/strict';
import { viajar, porFase, idasYVueltas, EscenarioInvalido } from './red.ts';

test('el viaje base pasa por las paradas en orden y termina en el píxel', () => {
  const v = viajar();
  const paradas = [...new Set(v.pasos.map((p) => p.parada))];
  assert.deepEqual(paradas, ['url', 'cache', 'dns', 'tcp', 'tls', 'http', 'servidor', 'pixel']);
  assert.equal(v.pasos.at(-1)!.t, v.total);
});

test('los tiempos acumulados crecen y suman bien', () => {
  const v = viajar();
  let t = 0;
  for (const p of v.pasos) { t += p.ms; assert.equal(p.t, t); assert.ok(p.ms >= 0); }
});

test('con la caché del resolvedor llena se ahorran las tres preguntas', () => {
  const vacia = viajar({ dns: 'vacia' }), llena = viajar({ dns: 'resolvedor' });
  assert.equal(vacia.pasos.length - llena.pasos.length, 6);
  assert.ok(llena.total < vacia.total);
});

test('con la página en la caché del navegador no se sale a la red', () => {
  const v = viajar({ cacheNavegador: true });
  assert.ok(v.pasos.every((p) => p.camino.length === 1));
  assert.ok(v.total < 100);
});

test('HTTP/3 ahorra una ida y vuelta frente a TCP + TLS', () => {
  assert.equal(idasYVueltas(viajar({ transporte: 'tcp' })), 3);
  assert.equal(idasYVueltas(viajar({ transporte: 'quic' })), 2);
  assert.equal(idasYVueltas(viajar({ https: false })), 2);
});

test('el satélite geoestacionario es mucho más lento que la fibra', () => {
  assert.ok(viajar({ red: 'satelite' }).total > 4 * viajar({ red: 'fibra' }).total);
});

test('HTTP/3 sin HTTPS es un escenario inválido', () => {
  assert.throws(() => viajar({ transporte: 'quic', https: false }), EscenarioInvalido);
});

test('las fases cubren todo el viaje sin huecos', () => {
  const v = viajar();
  const f = porFase(v);
  assert.equal(f[0].desde, 0);
  assert.equal(f.at(-1)!.hasta, v.total);
  for (let i = 1; i < f.length; i++) assert.equal(f[i].desde, f[i - 1].hasta);
});
