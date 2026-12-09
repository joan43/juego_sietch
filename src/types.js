/**
 * Tipos cerrados del dominio. Se documentan con JSDoc porque JavaScript no
 * incorpora enumeraciones ni interfaces de TypeScript de forma nativa.
 */
export const TipoActorPolitico = Object.freeze({
  HARKONNEN: 'HARKONNEN',
  ATREIDES: 'ATREIDES',
  IMPERIO: 'IMPERIO',
  FREMEN: 'FREMEN'
});

export const TipoRecurso = Object.freeze({
  AGUA: 'AGUA',
  ALIMENTOS: 'ALIMENTOS',
  ESPECIA: 'ESPECIA'
});

export const TipoObjetivoCambio = Object.freeze({
  POBLACION: 'POBLACION',
  AGUA: 'AGUA',
  ALIMENTOS: 'ALIMENTOS',
  ESPECIA: 'ESPECIA',
  INFLUENCIA: 'INFLUENCIA',
  ESTABILIDAD: 'ESTABILIDAD',
  RELACION: 'RELACION'
});

export const EstadoRelacion = Object.freeze({
  HOSTIL: 'HOSTIL',
  NEUTRAL: 'NEUTRAL',
  ALIADO: 'ALIADO'
});

export const EstadoSocial = Object.freeze({
  COHESIONADA: 'COHESIONADA',
  TENSIONADA: 'TENSIONADA',
  EN_CRISIS: 'EN_CRISIS',
  REBELION: 'REBELION'
});

export const EstadoSimulacion = Object.freeze({
  EN_CURSO: 'EN_CURSO',
  FINALIZADA: 'FINALIZADA'
});

export const FaseTurno = Object.freeze({
  MANTENIMIENTO: 'MANTENIMIENTO',
  ACONTECIMIENTO: 'ACONTECIMIENTO',
  MISION: 'MISION',
  CIERRE: 'CIERRE',
  FINALIZADA: 'FINALIZADA'
});

export const TipoDesenlace = Object.freeze({
  AUTONOMIA_CONSOLIDADA: 'AUTONOMIA_CONSOLIDADA',
  COMUNIDAD_PROSPERA: 'COMUNIDAD_PROSPERA',
  INFLUENCIA_EXTERNA: 'INFLUENCIA_EXTERNA',
  COMUNIDAD_DEBILITADA: 'COMUNIDAD_DEBILITADA',
  REBELION: 'REBELION'
});

export const NOMBRE_ACTOR = Object.freeze({
  [TipoActorPolitico.HARKONNEN]: 'Casa Harkonnen',
  [TipoActorPolitico.ATREIDES]: 'Casa Atreides',
  [TipoActorPolitico.IMPERIO]: 'Imperio',
  [TipoActorPolitico.FREMEN]: 'Comunidades Fremen'
});

export const NOMBRE_RECURSO = Object.freeze({
  [TipoRecurso.AGUA]: 'Agua',
  [TipoRecurso.ALIMENTOS]: 'Alimentos',
  [TipoRecurso.ESPECIA]: 'Especia'
});

/**
 * Contrato estructural de Strategy implementado por las tres estrategias.
 * @typedef {Object} EstrategiaMision
 * @property {() => number} obtenerModificadorCapacidad
 * @property {() => number} obtenerModificadorDificultad
 * @property {() => number} obtenerMultiplicadorExito
 * @property {() => number} obtenerMultiplicadorFracaso
 * @property {string} nombre
 */
/** @typedef {{ objetivo: string, cantidad: number, actor?: string }} Cambio */
/** @typedef {{ identificador: string, descripcion: string, cambios: Cambio[] }} AlternativaConfig */
/** @typedef {{ numeroTurno: number, titulo: string, descripcion: string, alternativas: AlternativaConfig[] }} AcontecimientoConfig */
/** @typedef {{ exitosa: boolean, capacidadCalculada: number, dificultadAplicada: number, resultadoFormula: number, actor?: string, estrategia: string, cambiosAplicados: Cambio[] }} ResultadoMision */
/** @typedef {{ turno: number, titulo: string, alternativa: string, cambios: Cambio[], noResuelto: boolean }} RegistroAcontecimiento */
/** @typedef {{ turno: number, tipo: string, actor?: string, estrategia: string, capacidad: number, dificultad: number, resultado: number, exito: boolean, cambios: Cambio[] }} RegistroMision */
/** @typedef {RegistroAcontecimiento | RegistroMision} RegistroHistorial */
/** @typedef {{ tipo: string, nombre: string, descripcion: string }} Desenlace */
/** @typedef {{ turnosCompletados: number, recursos: object, poblacion: number, influencia: number, estabilidad: number, relaciones: object[], resumenMisiones: object, historial: RegistroHistorial[], desenlaces: Desenlace[] }} InformeFinal */
