import { Mision } from './Mision.js';
import { TipoObjetivoCambio as Objetivo, TipoRecurso } from '../../types.js';

export class MisionNegociacion extends Mision {
  constructor() {
    super('Negociación', TipoRecurso.ESPECIA, 5, 40);
    this.actorSeleccionado = null;
  }

  obtenerRelacionEvaluada(sietch, actor) {
    if (!actor) throw new Error('Seleccioná un actor para negociar.');
    return sietch.obtenerRelacion(actor).valor;
  }

  validarCondicionEspecifica(sietch, actor) {
    return Boolean(actor) && sietch.obtenerRelacion(actor).valor >= 30;
  }

  obtenerCambiosResultado(exito, actor) {
    return exito
      ? [
          { objetivo: Objetivo.RELACION, actor, cantidad: 15 },
          { objetivo: Objetivo.INFLUENCIA, cantidad: 10 }
        ]
      : [{ objetivo: Objetivo.RELACION, actor, cantidad: -10 }];
  }
}
