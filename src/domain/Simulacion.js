import { Sietch } from './Sietch.js';
import { MisionExploracion } from './misiones/MisionExploracion.js';
import { MisionAbastecimiento } from './misiones/MisionAbastecimiento.js';
import { MisionNegociacion } from './misiones/MisionNegociacion.js';
import {
  EstadoSimulacion, FaseTurno, TipoActorPolitico, TipoObjetivoCambio
} from '../types.js';
import { obtenerAlternativasValidas, generarInformeFinal } from '../services/reglasComunidad.js';

/** Coordina el ciclo de vida de la partida y las fases de cada turno. */
export class Simulacion {
  /** @param {Sietch} sietch @param {import('../types.js').AcontecimientoConfig[]} acontecimientos */
  constructor(sietch = new Sietch(), acontecimientos = []) {
    this.sietch = sietch;
    this.acontecimientos = [...acontecimientos];
    this.misionesDisponibles = [new MisionExploracion(), new MisionAbastecimiento(), new MisionNegociacion()];
    this.historial = [];
    this.turnoActual = 1;
    this.turnosCompletados = 0;
    this.faseActual = FaseTurno.MANTENIMIENTO;
    this.estado = EstadoSimulacion.EN_CURSO;
    this.misionRealizadaEnTurno = false;
    this.iniciada = false;
    this.informeFinal = null;
    this.ultimoResultadoMision = null;
    this.mensajeEstado = '';
  }

  iniciar() {
    if (this.iniciada) return;
    this.iniciada = true;
    this.iniciarTurno();
  }

  iniciarTurno() {
    if (this.estado === EstadoSimulacion.FINALIZADA) return;
    this.faseActual = FaseTurno.MANTENIMIENTO;
    this.misionRealizadaEnTurno = false;
    this.ultimoResultadoMision = null;
    const mantenimiento = this.sietch.aplicarMantenimientoTurno();
    const consumos = mantenimiento.map(item => `${item.objetivo.toLowerCase()}: ${Math.abs(item.cantidad)} consumidas${item.deficit ? ` (déficit ${item.deficit})` : ''}`).join(' · ');
    this.mensajeEstado = `Mantenimiento del turno ${this.turnoActual}: ${consumos}.`;

    if (this.comprobarRebelion()) return;
    this.faseActual = FaseTurno.ACONTECIMIENTO;

    const acontecimiento = this.obtenerAcontecimientoActual();
    if (!acontecimiento) {
      this.finalizar();
      return;
    }

    if (!this.obtenerAlternativasValidas().some(() => true)) {
      this.historial.push({
        tipoRegistro: 'ACONTECIMIENTO',
        turno: this.turnoActual,
        titulo: acontecimiento.titulo,
        alternativa: 'Sin alternativa ejecutable',
        cambios: [],
        noResuelto: true
      });
      this.faseActual = FaseTurno.CIERRE;
      this.mensajeEstado = `El acontecimiento «${acontecimiento.titulo}» quedó sin resolver: no hay recursos para ejecutar ninguna alternativa. Este turno se cerrará sin misión.`;
    }
  }

  obtenerAcontecimientoActual() {
    return this.acontecimientos.find(acontecimiento => acontecimiento.numeroTurno === this.turnoActual) ?? null;
  }

  obtenerAlternativasValidas() {
    const acontecimiento = this.obtenerAcontecimientoActual();
    return acontecimiento ? obtenerAlternativasValidas(acontecimiento.alternativas, this.sietch) : [];
  }

  obtenerMision(nombre) {
    return this.misionesDisponibles.find(mision => mision.nombre === nombre) ?? null;
  }

  obtenerNegociacionesDisponibles() {
    return Object.values(TipoActorPolitico).filter(actor => this.sietch.obtenerRelacion(actor).valor >= 30);
  }

  /** @param {string} idAlternativa @returns {void} */
  resolverAcontecimiento(idAlternativa) {
    if (this.faseActual !== FaseTurno.ACONTECIMIENTO) throw new Error('No hay un acontecimiento pendiente de decisión.');
    const acontecimiento = this.obtenerAcontecimientoActual();
    const alternativa = acontecimiento?.alternativas.find(item => item.identificador === idAlternativa);
    const validas = this.obtenerAlternativasValidas();
    if (!alternativa || !validas.some(item => item.identificador === idAlternativa)) {
      throw new Error('Esa alternativa no está disponible o no cuenta con recursos suficientes.');
    }

    this.sietch.aplicarCambios(alternativa.cambios);
    this.historial.push({
      tipoRegistro: 'ACONTECIMIENTO',
      turno: this.turnoActual,
      titulo: acontecimiento.titulo,
      alternativa: `${alternativa.identificador}. ${alternativa.descripcion}`,
      cambios: alternativa.cambios.map(cambio => ({ ...cambio })),
      noResuelto: false
    });

    this.mensajeEstado = `Decisión aplicada: ${alternativa.identificador}. ${alternativa.descripcion}.`;
    if (this.comprobarRebelion()) return;
    this.faseActual = FaseTurno.MISION;
  }

  /**
   * @param {string} nombreMision
   * @param {import('../types.js').EstrategiaMision} estrategia
   * @param {string} [actor]
   * @returns {import('../types.js').ResultadoMision | undefined}
   */
  ejecutarMision(nombreMision, estrategia, actor) {
    if (this.faseActual !== FaseTurno.MISION) throw new Error('Primero tenés que resolver el acontecimiento del turno.');
    if (this.misionRealizadaEnTurno) throw new Error('Ya se ejecutó una misión durante este turno.');
    const mision = this.obtenerMision(nombreMision);
    if (!mision) throw new Error('La misión seleccionada no existe.');

    const resultado = mision.ejecutar(this.sietch, estrategia, actor);
    this.ultimoResultadoMision = { ...resultado, nombre: mision.nombre };
    this.misionRealizadaEnTurno = true;
    this.historial.push({
      tipoRegistro: 'MISION',
      turno: this.turnoActual,
      tipo: mision.nombre,
      actor,
      estrategia: estrategia.nombre,
      capacidad: resultado.capacidadCalculada,
      dificultad: resultado.dificultadAplicada,
      resultado: resultado.resultadoFormula,
      exito: resultado.exitosa,
      cambios: resultado.cambiosAplicados.map(cambio => ({ ...cambio }))
    });

    this.mensajeEstado = `${mision.nombre}: misión ${resultado.exitosa ? 'exitosa' : 'fallida'} con estrategia ${estrategia.nombre}.`;
    if (this.comprobarRebelion()) return;
    this.faseActual = FaseTurno.CIERRE;
    return resultado;
  }

  omitirMision() {
    if (this.faseActual !== FaseTurno.MISION) throw new Error('No hay una misión pendiente para omitir.');
    this.mensajeEstado = 'El consejo decidió no realizar una misión este turno.';
    this.faseActual = FaseTurno.CIERRE;
  }

  /** Cierra un turno normal o finaliza la partida después del décimo. @returns {void} */
  cerrarTurno() {
    if (this.faseActual !== FaseTurno.CIERRE) throw new Error('El turno todavía no está listo para cerrarse.');
    if (this.comprobarRebelion()) return;
    this.turnosCompletados += 1;
    if (this.turnosCompletados >= 10) {
      this.finalizar();
      return;
    }
    this.turnoActual += 1;
    this.iniciarTurno();
  }

  comprobarRebelion() {
    if (this.sietch.estabilidad === 0) {
      this.finalizar();
      return true;
    }
    return false;
  }

  /** @returns {import('../types.js').InformeFinal} */
  finalizar() {
    if (this.estado === EstadoSimulacion.FINALIZADA) return this.informeFinal;
    this.estado = EstadoSimulacion.FINALIZADA;
    this.faseActual = FaseTurno.FINALIZADA;
    this.informeFinal = generarInformeFinal(this.sietch, this.turnosCompletados, this.historial);
    this.mensajeEstado = this.sietch.estabilidad === 0
      ? 'La rebelión terminó la simulación.'
      : 'Se completaron los diez turnos. El consejo presenta su informe final.';
    return this.informeFinal;
  }
}
