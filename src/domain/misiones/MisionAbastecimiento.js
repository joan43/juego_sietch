import { Mision } from './Mision.js';
import { TipoActorPolitico as Actor, TipoObjetivoCambio as Objetivo, TipoRecurso } from '../../types.js';

export class MisionAbastecimiento extends Mision {
  constructor() { super('Abastecimiento', TipoRecurso.ESPECIA, 5, 30); }
  obtenerRelacionEvaluada(sietch) { return sietch.obtenerRelacion(Actor.HARKONNEN).valor; }
  validarCondicionEspecifica(sietch) { return sietch.obtenerRelacion(Actor.HARKONNEN).valor >= -50; }
  obtenerCambiosResultado(exito) {
    return exito
      ? [{ objetivo: Objetivo.AGUA, cantidad: 15 }, { objetivo: Objetivo.ALIMENTOS, cantidad: 15 }]
      : [{ objetivo: Objetivo.INFLUENCIA, cantidad: -5 }];
  }
}
