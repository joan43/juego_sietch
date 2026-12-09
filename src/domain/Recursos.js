import { TipoRecurso } from '../types.js';

/** Agrupa recursos y garantiza que ninguno pueda quedar por debajo de cero. */
export class Recursos {
  #agua;
  #alimentos;
  #especia;

  constructor(agua = 100, alimentos = 80, especia = 30) {
    this.#agua = Math.max(0, Number(agua) || 0);
    this.#alimentos = Math.max(0, Number(alimentos) || 0);
    this.#especia = Math.max(0, Number(especia) || 0);
  }

  get agua() { return this.#agua; }
  get alimentos() { return this.#alimentos; }
  get especia() { return this.#especia; }

  obtener(tipo) {
    const valores = {
      [TipoRecurso.AGUA]: this.#agua,
      [TipoRecurso.ALIMENTOS]: this.#alimentos,
      [TipoRecurso.ESPECIA]: this.#especia
    };
    if (!(tipo in valores)) throw new Error(`Recurso desconocido: ${tipo}`);
    return valores[tipo];
  }

  puedeConsumir(tipo, cantidad) {
    return Number.isFinite(cantidad) && cantidad >= 0 && this.obtener(tipo) >= cantidad;
  }

  consumir(tipo, cantidad) {
    if (!this.puedeConsumir(tipo, cantidad)) {
      throw new Error(`No hay suficiente ${String(tipo).toLowerCase()} para cubrir el costo.`);
    }
    this.modificar(tipo, -cantidad);
  }

  modificar(tipo, cantidad) {
    if (!Number.isFinite(cantidad)) throw new TypeError('La cantidad del recurso debe ser numérica.');
    const nuevoValor = Math.max(0, this.obtener(tipo) + cantidad);
    switch (tipo) {
      case TipoRecurso.AGUA: this.#agua = nuevoValor; break;
      case TipoRecurso.ALIMENTOS: this.#alimentos = nuevoValor; break;
      case TipoRecurso.ESPECIA: this.#especia = nuevoValor; break;
      default: throw new Error(`Recurso desconocido: ${tipo}`);
    }
  }

  toJSON() {
    return { agua: this.#agua, alimentos: this.#alimentos, especia: this.#especia };
  }
}
