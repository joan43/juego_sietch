import { EstadoRelacion } from '../types.js';

/** Representa una relación independiente con uno de los actores políticos. */
export class RelacionPolitica {
  #actor;
  #valor;

  constructor(actor, valorInicial = 0) {
    this.#actor = actor;
    this.#valor = Math.min(100, Math.max(-100, Number(valorInicial) || 0));
  }

  get actor() { return this.#actor; }
  get valor() { return this.#valor; }

  modificar(cantidad) {
    if (!Number.isFinite(cantidad)) throw new TypeError('La modificación de relación debe ser numérica.');
    this.#valor = Math.min(100, Math.max(-100, this.#valor + cantidad));
  }

  obtenerCondicion() {
    if (this.#valor < -30) return EstadoRelacion.HOSTIL;
    if (this.#valor > 30) return EstadoRelacion.ALIADO;
    return EstadoRelacion.NEUTRAL;
  }

  toJSON() {
    return { actor: this.#actor, valor: this.#valor, condicion: this.obtenerCondicion() };
  }
}
