import {
  calcularCapacidad, calcularResultado, escalarCambios,
  obtenerModificadorDificultadSocial
} from '../../services/calculosMision.js';

/**
 * Clase base abstracta. ejecutar() implementa el Método Plantilla:
 * validar, cobrar, calcular, resolver, aplicar y devolver resultado.
 */
export class Mision {
  constructor(nombre, costoTipo, costoCantidad, dificultadBase) {
    if (new.target === Mision) throw new Error('Mision es una clase abstracta y no se puede instanciar.');
    this.nombre = nombre;
    this.costoTipo = costoTipo;
    this.costoCantidad = costoCantidad;
    this.dificultadBase = dificultadBase;
  }

  /**
   * Comprueba el costo y las condiciones particulares sin modificar el estado.
   * @param {import('../Sietch.js').Sietch} sietch
   * @param {string} [actor]
   * @returns {boolean}
   */
  puedeIniciarse(sietch, actor) {
    return sietch.recursos.puedeConsumir(this.costoTipo, this.costoCantidad) &&
      this.validarCondicionEspecifica(sietch, actor);
  }

  /**
   * Ejecuta la secuencia común de una misión y devuelve el detalle auditable.
   * @param {import('../Sietch.js').Sietch} sietch
   * @param {import('../../types.js').EstrategiaMision} estrategia
   * @param {string} [actor]
   * @returns {import('../../types.js').ResultadoMision}
   */
  ejecutar(sietch, estrategia, actor) {
    if (!estrategia) throw new Error('Debe seleccionarse una estrategia.');
    if (!this.puedeIniciarse(sietch, actor)) {
      throw new Error(`No se puede iniciar ${this.nombre}: revisá el costo y las condiciones políticas.`);
    }

    // El costo se descuenta antes del cálculo, tal como establece el diseño.
    sietch.recursos.consumir(this.costoTipo, this.costoCantidad);

    const relacion = this.obtenerRelacionEvaluada(sietch, actor);
    const capacidadCalculada = calcularCapacidad(sietch.estabilidad, relacion);
    const dificultadAplicada = this.dificultadBase +
      estrategia.obtenerModificadorDificultad() +
      obtenerModificadorDificultadSocial(sietch.obtenerEstadoSocial());
    const resultadoFormula = calcularResultado(capacidadCalculada, dificultadAplicada, {
      capacidad: estrategia.obtenerModificadorCapacidad(),
      dificultad: 0
    });
    const exitosa = resultadoFormula >= 0;
    const multiplicador = exitosa
      ? estrategia.obtenerMultiplicadorExito()
      : estrategia.obtenerMultiplicadorFracaso();
    const cambiosAplicados = escalarCambios(this.obtenerCambiosResultado(exitosa, actor), multiplicador);
    sietch.aplicarCambios(cambiosAplicados);

    return {
      exitosa,
      capacidadCalculada,
      dificultadAplicada,
      resultadoFormula,
      actor,
      estrategia: estrategia.nombre,
      cambiosAplicados
    };
  }

  obtenerRelacionEvaluada(_sietch, _actor) {
    throw new Error('La subclase debe implementar obtenerRelacionEvaluada().');
  }

  validarCondicionEspecifica(_sietch, _actor) {
    throw new Error('La subclase debe implementar validarCondicionEspecifica().');
  }

  obtenerCambiosResultado(_exito, _actor) {
    throw new Error('La subclase debe implementar obtenerCambiosResultado().');
  }
}
