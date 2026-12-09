import test from 'node:test';
import assert from 'node:assert/strict';
import { Sietch } from '../src/domain/Sietch.js';
import { Recursos } from '../src/domain/Recursos.js';
import { RelacionPolitica } from '../src/domain/RelacionPolitica.js';
import { Simulacion } from '../src/domain/Simulacion.js';
import { acontecimientos } from '../src/data/acontecimientos.js';
import { MisionExploracion } from '../src/domain/misiones/MisionExploracion.js';
import { MisionNegociacion } from '../src/domain/misiones/MisionNegociacion.js';
import {
  EstrategiaPrecavida, EstrategiaEquilibrada, EstrategiaAudaz
} from '../src/domain/estrategias/EstrategiasMision.js';
import { escalarCambios } from '../src/services/calculosMision.js';
import { TipoActorPolitico as Actor, EstadoRelacion } from '../src/types.js';

test('el mantenimiento consume recursos disponibles y penaliza cada déficit', () => {
  const sietch = new Sietch(120, new Recursos(2, 1, 30), 40, 70);
  const mantenimiento = sietch.aplicarMantenimientoTurno();
  assert.equal(sietch.recursos.agua, 0);
  assert.equal(sietch.recursos.alimentos, 0);
  assert.equal(sietch.estabilidad, 50);
  assert.equal(sietch.poblacion, 120);
  assert.equal(mantenimiento.length, 2);
  assert.equal(mantenimiento[0].deficit, 3);
  assert.equal(mantenimiento[1].deficit, 3);
});

test('los recursos, indicadores y relaciones respetan sus límites', () => {
  const recursos = new Recursos(1, 2, 3);
  recursos.modificar('AGUA', -20);
  assert.equal(recursos.agua, 0);

  const sietch = new Sietch(5, recursos, 95, 95);
  sietch.modificarPoblacion(-50);
  sietch.modificarInfluencia(50);
  sietch.modificarEstabilidad(50);
  assert.equal(sietch.poblacion, 0);
  assert.equal(sietch.influenciaPolitica, 100);
  assert.equal(sietch.estabilidad, 100);

  const relacion = new RelacionPolitica(Actor.HARKONNEN, 90);
  relacion.modificar(50);
  assert.equal(relacion.valor, 100);
  relacion.modificar(-250);
  assert.equal(relacion.valor, -100);
  assert.equal(relacion.obtenerCondicion(), EstadoRelacion.HOSTIL);
});

test('el redondeo de efectos es convencional y simétrico', () => {
  const cambios = escalarCambios([
    { objetivo: 'INFLUENCIA', cantidad: 5 },
    { objetivo: 'INFLUENCIA', cantidad: -5 }
  ], 1.5);
  assert.deepEqual(cambios.map(cambio => cambio.cantidad), [8, -8]);
});

test('Precavida, Equilibrada y Audaz modifican la capacidad y las recompensas', () => {
  const crearSietch = () => new Sietch(120, new Recursos(100, 80, 30), 40, 50);
  const mision = new MisionExploracion();

  const precavido = crearSietch();
  const resultadoPrecavido = mision.ejecutar(precavido, new EstrategiaPrecavida());
  assert.equal(resultadoPrecavido.capacidadCalculada, 45);
  assert.equal(resultadoPrecavido.resultadoFormula, 5);
  assert.equal(resultadoPrecavido.exitosa, true);
  assert.equal(precavido.recursos.agua, 95);
  assert.equal(precavido.recursos.especia, 38);

  const equilibrado = crearSietch();
  const resultadoEquilibrado = mision.ejecutar(equilibrado, new EstrategiaEquilibrada());
  assert.equal(resultadoEquilibrado.exitosa, false);
  assert.equal(equilibrado.estabilidad, 40);

  const audaz = crearSietch();
  const resultadoAudaz = mision.ejecutar(audaz, new EstrategiaAudaz());
  assert.equal(resultadoAudaz.exitosa, false);
  assert.equal(resultadoAudaz.resultadoFormula, -15);
  assert.equal(audaz.estabilidad, 35); // −10 × 1,5 = −15.
});

test('la crisis agrega diez puntos a la dificultad de la misión', () => {
  const sietch = new Sietch(120, new Recursos(100, 80, 30), 40, 30);
  const resultado = new MisionExploracion().ejecutar(sietch, new EstrategiaPrecavida());
  assert.equal(resultado.dificultadAplicada, 60);
  assert.equal(resultado.capacidadCalculada, 35);
  assert.equal(resultado.resultadoFormula, -15);
  assert.equal(resultado.exitosa, false);
});

test('negociación permite comenzar con relación exactamente igual a 30', () => {
  const relaciones = [
    new RelacionPolitica(Actor.HARKONNEN, 30),
    new RelacionPolitica(Actor.ATREIDES, 0),
    new RelacionPolitica(Actor.IMPERIO, 0),
    new RelacionPolitica(Actor.FREMEN, 0)
  ];
  const sietch = new Sietch(120, new Recursos(100, 80, 30), 40, 70, relaciones);
  const mision = new MisionNegociacion();
  assert.equal(sietch.obtenerRelacion(Actor.HARKONNEN).obtenerCondicion(), EstadoRelacion.NEUTRAL);
  assert.equal(mision.puedeIniciarse(sietch, Actor.HARKONNEN), true);
});

test('una partida puede completar los diez turnos y producir el informe', () => {
  const simulacion = new Simulacion(new Sietch(), acontecimientos);
  simulacion.iniciar();

  while (simulacion.estado !== 'FINALIZADA') {
    if (simulacion.faseActual === 'ACONTECIMIENTO') {
      const alternativa = simulacion.obtenerAlternativasValidas()[0];
      if (alternativa) simulacion.resolverAcontecimiento(alternativa.identificador);
    }
    if (simulacion.faseActual === 'MISION') simulacion.omitirMision();
    if (simulacion.faseActual === 'CIERRE') simulacion.cerrarTurno();
  }

  assert.equal(simulacion.turnosCompletados, 10);
  assert.equal(simulacion.informeFinal.turnosCompletados, 10);
  assert.ok(Array.isArray(simulacion.informeFinal.desenlaces));
  assert.equal(simulacion.informeFinal.recursos.agua >= 0, true);
});
