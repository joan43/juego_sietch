import { Recursos } from './Recursos.js';
import { RelacionPolitica } from './RelacionPolitica.js';
import {
  EstadoSocial, TipoActorPolitico, TipoObjetivoCambio, TipoRecurso
} from '../types.js';

/** Entidad central: estado del sietch y punto controlado de aplicación de cambios. */
export class Sietch {
  #poblacion;
  #recursos;
  #influenciaPolitica;
  #estabilidad;
  #relaciones;

  constructor(
    poblacion = 120,
    recursos = new Recursos(100, 80, 30),
    influenciaPolitica = 40,
    estabilidad = 70,
    relaciones = Object.values(TipoActorPolitico).map(actor => new RelacionPolitica(actor, 0))
  ) {
    this.#poblacion = Math.max(0, Number(poblacion) || 0);
    this.#recursos = recursos instanceof Recursos ? recursos : new Recursos(...Object.values(recursos));
    this.#influenciaPolitica = this.#limitarIndicador(influenciaPolitica);
    this.#estabilidad = this.#limitarIndicador(estabilidad);
    this.#relaciones = relaciones;
  }

  get poblacion() { return this.#poblacion; }
  get recursos() { return this.#recursos; }
  get influenciaPolitica() { return this.#influenciaPolitica; }
  get estabilidad() { return this.#estabilidad; }
  get relaciones() { return [...this.#relaciones]; }

  #limitarIndicador(valor) {
    return Math.min(100, Math.max(0, Number(valor) || 0));
  }

  /**
   * Aplica el consumo obligatorio de agua y alimentos al inicio del turno.
   * @returns {{ objetivo: string, cantidad: number, deficit: number, requerido: number }[]}
   */
  aplicarMantenimientoTurno() {
    const consumos = [
      { tipo: TipoRecurso.AGUA, requerido: 5, objetivo: TipoObjetivoCambio.AGUA },
      { tipo: TipoRecurso.ALIMENTOS, requerido: 4, objetivo: TipoObjetivoCambio.ALIMENTOS }
    ];
    const detalle = consumos.map(({ tipo, requerido, objetivo }) => {
      const disponible = this.#recursos.obtener(tipo);
      const consumido = Math.min(disponible, requerido);
      this.#recursos.consumir(tipo, consumido);
      const deficit = requerido - consumido;
      if (deficit > 0) this.modificarEstabilidad(-10);
      return { objetivo, cantidad: -consumido, deficit, requerido };
    });
    return detalle;
  }

  obtenerRelacion(actor) {
    const relacion = this.#relaciones.find(item => item.actor === actor);
    if (!relacion) throw new Error(`No existe una relación para el actor ${actor}.`);
    return relacion;
  }

  obtenerEstadoSocial() {
    if (this.#estabilidad === 0) return EstadoSocial.REBELION;
    if (this.#estabilidad >= 70) return EstadoSocial.COHESIONADA;
    if (this.#estabilidad >= 40) return EstadoSocial.TENSIONADA;
    return EstadoSocial.EN_CRISIS;
  }

  /**
   * Aplica un cambio de negocio respetando los límites de cada atributo.
   * @param {import('../types.js').Cambio} cambio
   * @returns {void}
   */
  aplicarCambio(cambio) {
    const { objetivo, cantidad, actor } = cambio;
    if (!Number.isFinite(cantidad)) throw new TypeError('El cambio debe tener una cantidad numérica.');
    switch (objetivo) {
      case TipoObjetivoCambio.POBLACION:
        this.#poblacion = Math.max(0, this.#poblacion + cantidad);
        break;
      case TipoObjetivoCambio.AGUA:
        this.#recursos.modificar(TipoRecurso.AGUA, cantidad);
        break;
      case TipoObjetivoCambio.ALIMENTOS:
        this.#recursos.modificar(TipoRecurso.ALIMENTOS, cantidad);
        break;
      case TipoObjetivoCambio.ESPECIA:
        this.#recursos.modificar(TipoRecurso.ESPECIA, cantidad);
        break;
      case TipoObjetivoCambio.INFLUENCIA:
        this.modificarInfluencia(cantidad);
        break;
      case TipoObjetivoCambio.ESTABILIDAD:
        this.modificarEstabilidad(cantidad);
        break;
      case TipoObjetivoCambio.RELACION:
        this.obtenerRelacion(actor).modificar(cantidad);
        break;
      default:
        throw new Error(`Objetivo de cambio desconocido: ${objetivo}`);
    }
  }

  /** @param {import('../types.js').Cambio[]} cambios @returns {void} */
  aplicarCambios(cambios = []) {
    cambios.forEach(cambio => this.aplicarCambio(cambio));
  }

  modificarPoblacion(cantidad) {
    this.#poblacion = Math.max(0, this.#poblacion + cantidad);
  }

  modificarInfluencia(cantidad) {
    this.#influenciaPolitica = this.#limitarIndicador(this.#influenciaPolitica + cantidad);
  }

  modificarEstabilidad(cantidad) {
    this.#estabilidad = this.#limitarIndicador(this.#estabilidad + cantidad);
  }

  toJSON() {
    return {
      poblacion: this.#poblacion,
      recursos: this.#recursos.toJSON(),
      influenciaPolitica: this.#influenciaPolitica,
      estabilidad: this.#estabilidad,
      estadoSocial: this.obtenerEstadoSocial(),
      relaciones: this.#relaciones.map(relacion => relacion.toJSON())
    };
  }
}
