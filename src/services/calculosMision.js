import { EstadoSocial } from '../types.js';
import { redondearEfecto } from '../utils/utilidadesFuncionales.js';

/** @param {number} estabilidad @param {number} relacion @returns {number} Fórmula determinista definida por la actividad. */
export const calcularCapacidad = (estabilidad, relacion) =>
  (estabilidad * 0.5) + (relacion * 0.3) + 20;

/** @param {string} estadoSocial @returns {number} La crisis agrega diez puntos a la dificultad. */
export const obtenerModificadorDificultadSocial = estadoSocial =>
  estadoSocial === EstadoSocial.EN_CRISIS ? 10 : 0;

/** @param {number} capacidad @param {number} dificultad @param {{capacidad?: number, dificultad?: number}} modificadores @returns {number} */
export const calcularResultado = (capacidad, dificultad, modificadores = {}) =>
  (capacidad + (modificadores.capacidad ?? 0)) -
  (dificultad + (modificadores.dificultad ?? 0));

/** @param {import('../types.js').Cambio[]} cambios @param {number} multiplicador @returns {import('../types.js').Cambio[]} Escala cada consecuencia individualmente. */
export const escalarCambios = (cambios, multiplicador) =>
  cambios.map(cambio => ({ ...cambio, cantidad: redondearEfecto(cambio.cantidad * multiplicador) }));

export { redondearEfecto };
