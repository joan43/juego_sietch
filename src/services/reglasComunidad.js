import {
  EstadoSocial, TipoActorPolitico as Actor, TipoDesenlace,
  TipoObjetivoCambio, TipoRecurso
} from '../types.js';
import { filtrarCon, ordenarPor } from '../utils/utilidadesFuncionales.js';

const recursosPorObjetivo = {
  [TipoObjetivoCambio.AGUA]: TipoRecurso.AGUA,
  [TipoObjetivoCambio.ALIMENTOS]: TipoRecurso.ALIMENTOS,
  [TipoObjetivoCambio.ESPECIA]: TipoRecurso.ESPECIA
};

/** @param {number} estabilidad @returns {string} Obtiene un estado social derivado. */
export const obtenerEstadoSocial = estabilidad => {
  if (estabilidad <= 0) return EstadoSocial.REBELION;
  if (estabilidad >= 70) return EstadoSocial.COHESIONADA;
  if (estabilidad >= 40) return EstadoSocial.TENSIONADA;
  return EstadoSocial.EN_CRISIS;
};

/** @param {number} valor @returns {string} */
export const obtenerCondicionRelacion = valor => {
  if (valor < -30) return 'HOSTIL';
  if (valor > 30) return 'ALIADO';
  return 'NEUTRAL';
};

/** @param {import('../types.js').AlternativaConfig} alternativa @param {import('../domain/Sietch.js').Sietch} sietch @returns {boolean} */
export const puedeEjecutarseAlternativa = (alternativa, sietch) => {
  const costos = alternativa.cambios
    .filter(cambio => cambio.cantidad < 0 && recursosPorObjetivo[cambio.objetivo]);
  return costos.every(cambio =>
    sietch.recursos.puedeConsumir(recursosPorObjetivo[cambio.objetivo], Math.abs(cambio.cantidad))
  );
};

/** @param {import('../types.js').AlternativaConfig[]} alternativas @param {import('../domain/Sietch.js').Sietch} sietch @returns {import('../types.js').AlternativaConfig[]} */
export const obtenerAlternativasValidas = (alternativas, sietch) =>
  filtrarCon(alternativa => puedeEjecutarseAlternativa(alternativa, sietch))(alternativas);

/** @param {import('../domain/RelacionPolitica.js').RelacionPolitica[]} relaciones @returns {import('../domain/RelacionPolitica.js').RelacionPolitica[]} */
export const ordenarRelaciones = relaciones =>
  ordenarPor(relacion => relacion.valor, 'asc')(relaciones);

/** Evalúa todos los desenlaces ordinarios; la rebelión tiene prioridad absoluta. */
/** @param {import('../domain/Sietch.js').Sietch} sietch @returns {import('../types.js').Desenlace[]} */
export const evaluarDesenlaces = sietch => {
  if (sietch.estabilidad === 0) {
    return [{
      tipo: TipoDesenlace.REBELION,
      nombre: 'Rebelión',
      descripcion: 'La estabilidad llegó a cero. La comunidad se rebeló y la simulación terminó inmediatamente.'
    }];
  }

  const resultados = [];
  const relacionFremen = sietch.obtenerRelacion(Actor.FREMEN).valor;
  const relacionExterna = [Actor.HARKONNEN, Actor.ATREIDES, Actor.IMPERIO]
    .some(actor => sietch.obtenerRelacion(actor).valor > 50);

  if (sietch.estabilidad >= 70 && sietch.influenciaPolitica >= 60 && relacionFremen > 30) {
    resultados.push({
      tipo: TipoDesenlace.AUTONOMIA_CONSOLIDADA,
      nombre: 'Autonomía consolidada',
      descripcion: 'El sietch conserva su cohesión, influencia política y una relación sólida con las comunidades Fremen.'
    });
  }

  if (sietch.estabilidad >= 60 && sietch.recursos.agua > 20 &&
      sietch.recursos.alimentos > 20 && sietch.poblacion > 100) {
    resultados.push({
      tipo: TipoDesenlace.COMUNIDAD_PROSPERA,
      nombre: 'Comunidad próspera',
      descripcion: 'La población se mantiene y la comunidad conserva reservas suficientes de agua y alimentos.'
    });
  }

  if (relacionExterna) {
    resultados.push({
      tipo: TipoDesenlace.INFLUENCIA_EXTERNA,
      nombre: 'Sietch bajo influencia externa',
      descripcion: 'Una Gran Casa o el Imperio alcanzó una relación superior a 50 con el sietch.'
    });
  }

  if (resultados.length === 0) {
    resultados.push({
      tipo: TipoDesenlace.COMUNIDAD_DEBILITADA,
      nombre: 'Comunidad debilitada',
      descripcion: 'El sietch no alcanzó los requisitos de autonomía consolidada, prosperidad ni influencia externa.'
    });
  }
  return resultados;
};

/** @param {import('../domain/Sietch.js').Sietch} sietch @param {number} turnosCompletados @param {import('../types.js').RegistroHistorial[]} historial @returns {import('../types.js').InformeFinal} */
export const generarInformeFinal = (sietch, turnosCompletados, historial) => {
  const registrosMision = historial.filter(registro => registro.tipoRegistro === 'MISION');
  const resumenMisiones = registrosMision.reduce((acumulado, registro) => ({
    realizadas: acumulado.realizadas + 1,
    exitosas: acumulado.exitosas + (registro.exito ? 1 : 0)
  }), { realizadas: 0, exitosas: 0 });

  return {
    turnosCompletados,
    recursos: sietch.recursos.toJSON(),
    poblacion: sietch.poblacion,
    influencia: sietch.influenciaPolitica,
    estabilidad: sietch.estabilidad,
    estadoSocial: sietch.obtenerEstadoSocial(),
    relaciones: ordenarRelaciones(sietch.relaciones).map(relacion => relacion.toJSON()),
    resumenMisiones,
    historial: historial.map(registro => structuredClone(registro)),
    desenlaces: evaluarDesenlaces(sietch)
  };
};
