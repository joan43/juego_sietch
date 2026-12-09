import { Mision } from './Mision.js';
import { TipoActorPolitico as Actor, TipoObjetivoCambio as Objetivo, TipoRecurso } from '../../types.js';

export class MisionExploracion extends Mision {
  constructor() { super('Exploración', TipoRecurso.AGUA, 5, 50); }
  obtenerRelacionEvaluada(sietch) { return sietch.obtenerRelacion(Actor.IMPERIO).valor; }
  validarCondicionEspecifica(sietch) { return sietch.obtenerRelacion(Actor.IMPERIO).valor >= -50; }
  obtenerCambiosResultado(exito) {
    return exito
      ? [{ objetivo: Objetivo.ESPECIA, cantidad: 10 }, { objetivo: Objetivo.INFLUENCIA, cantidad: 5 }]
      : [{ objetivo: Objetivo.ESTABILIDAD, cantidad: -10 }];
  }
}
