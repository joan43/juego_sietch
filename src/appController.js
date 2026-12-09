import { Simulacion } from './domain/Simulacion.js';
import { Sietch } from './domain/Sietch.js';
import { acontecimientos } from './data/acontecimientos.js';
import { crearEstrategia } from './domain/estrategias/EstrategiasMision.js';
import { renderizarAplicacion } from './ui/vistaSimulacion.js';

/** Coordina las acciones de pantalla sin incorporar reglas de negocio. */
export class ControladorSimulacion {
  constructor(root) {
    this.root = root;
    this.simulacion = null;
    this.error = '';
    this.render();
  }

  render() {
    renderizarAplicacion(this.root, this.simulacion, {
      iniciar: () => this.iniciar(),
      resolver: id => this.ejecutarSeguro(() => this.simulacion.resolverAcontecimiento(id)),
      ejecutar: datos => this.ejecutarSeguro(() => this.ejecutarMision(datos)),
      omitir: () => this.ejecutarSeguro(() => this.simulacion.omitirMision()),
      cerrar: () => this.ejecutarSeguro(() => this.simulacion.cerrarTurno()),
      reiniciar: () => this.iniciar()
    }, this.error);
  }

  iniciar() {
    this.error = '';
    this.simulacion = new Simulacion(new Sietch(), acontecimientos);
    this.simulacion.iniciar();
    this.render();
  }

  ejecutarMision({ nombre, estrategia, actor }) {
    const estrategiaElegida = crearEstrategia(estrategia);
    this.simulacion.ejecutarMision(nombre, estrategiaElegida, actor);
  }

  ejecutarSeguro(operacion) {
    try {
      this.error = '';
      operacion();
    } catch (error) {
      this.error = error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
    }
    this.render();
  }
}
