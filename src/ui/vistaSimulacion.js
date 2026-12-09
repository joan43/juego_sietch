import {
  NOMBRE_ACTOR, NOMBRE_RECURSO, TipoActorPolitico as Actor,
  EstadoSimulacion, FaseTurno, TipoObjetivoCambio
} from '../types.js';
import { ordenarRelaciones } from '../services/reglasComunidad.js';

const escapar = valor => String(valor ?? '').replace(/[&<>"']/g, caracter => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[caracter]));

const formatoNumero = valor => new Intl.NumberFormat('es-AR', { maximumFractionDigits: 1 }).format(valor);

const iconos = {
  POBLACION: '⌂', AGUA: '◉', ALIMENTOS: '✦', ESPECIA: '◆', INFLUENCIA: '◎', ESTABILIDAD: '✧'
};

const mostrarCambios = cambios => {
  if (!cambios?.length) return '<span class="muted">Sin cambios de estado.</span>';
  return cambios.map(cambio => {
    const objetivo = cambio.objetivo === TipoObjetivoCambio.RELACION
      ? `Relación · ${NOMBRE_ACTOR[cambio.actor] ?? cambio.actor}`
      : ({ POBLACION: 'Población', AGUA: 'Agua', ALIMENTOS: 'Alimentos', ESPECIA: 'Especia', INFLUENCIA: 'Influencia política', ESTABILIDAD: 'Estabilidad' }[cambio.objetivo] ?? cambio.objetivo);
    const signo = cambio.cantidad > 0 ? '+' : '';
    return `<span class="change-chip ${cambio.cantidad >= 0 ? 'positive' : 'negative'}">${escapar(objetivo)} ${signo}${formatoNumero(cambio.cantidad)}</span>`;
  }).join(' ');
};

const renderWelcome = () => `
  <main class="welcome-shell">
    <section class="welcome-panel">
      <div class="eyebrow">ARRAKIS · CONSEJO DEL SIETCH</div>
      <div class="welcome-mark" aria-hidden="true"><span>✧</span></div>
      <h1>El destino de un<br><em>sietch Fremen</em></h1>
      <p class="welcome-copy">La especia sostiene imperios. El agua sostiene pueblos. Durante diez turnos, cada decisión del consejo definirá el futuro de tu comunidad.</p>
      <div class="welcome-facts">
        <div><strong>10</strong><span>turnos políticos</span></div>
        <div><strong>4</strong><span>actores en juego</span></div>
        <div><strong>3</strong><span>misiones posibles</span></div>
      </div>
      <button class="button button-primary button-start" data-action="start">Iniciar simulación <span>→</span></button>
      <p class="welcome-note">Estado inicial: 120 habitantes · Agua 100 · Alimentos 80 · Especia 30</p>
    </section>
    <aside class="welcome-aside">
      <div class="sun-disc"></div>
      <div class="dune dune-one"></div><div class="dune dune-two"></div><div class="dune dune-three"></div>
      <div class="aside-caption"><span>PLANETA ARRAKIS</span><span>EL AGUA ES VIDA</span></div>
    </aside>
  </main>`;

const renderMetric = (label, value, icon, options = {}) => {
  const max = options.max ?? null;
  const pct = max ? Math.max(0, Math.min(100, (value / max) * 100)) : null;
  return `<article class="metric-card ${options.className ?? ''}">
    <div class="metric-top"><span class="metric-icon">${icon}</span><span class="metric-label">${escapar(label)}</span></div>
    <div class="metric-value">${formatoNumero(value)}<small>${options.suffix ?? ''}</small></div>
    ${pct !== null ? `<div class="metric-track"><span style="width:${pct}%"></span></div>` : '<div class="metric-rule"></div>'}
  </article>`;
};

const renderRelations = sietch => {
  const relaciones = ordenarRelaciones(sietch.relaciones);
  const condition = {
    HOSTIL: ['Hostil', 'hostile'], NEUTRAL: ['Neutral', 'neutral'], ALIADO: ['Aliado', 'ally']
  };
  return `<section class="panel relations-panel">
    <div class="panel-heading"><div><span class="eyebrow">TABLERO DIPLOMÁTICO</span><h2>Relaciones políticas</h2></div><span class="panel-index">04 ACTORES</span></div>
    <div class="relations-list">${relaciones.map(relacion => {
      const [texto, clase] = condition[relacion.obtenerCondicion()];
      const width = Math.max(0, Math.min(100, (relacion.valor + 100) / 2));
      return `<div class="relation-row">
        <div class="relation-name"><span class="relation-dot ${clase}"></span><span>${escapar(NOMBRE_ACTOR[relacion.actor])}</span></div>
        <div class="relation-meter"><span class="relation-meter-fill ${clase}" style="width:${width}%"></span><i class="relation-zero"></i></div>
        <div class="relation-score">${relacion.valor > 0 ? '+' : ''}${relacion.valor}</div>
        <span class="relation-status ${clase}">${texto}</span>
      </div>`;
    }).join('')}</div>
    <p class="panel-footnote">Hostil: menos de −30 · Aliado: más de +30 · Neutral: de −30 a +30.</p>
  </section>`;
};

const motivoAlternativa = (alternativa, sietch) => {
  const faltantes = alternativa.cambios
    .filter(cambio => cambio.cantidad < 0 && [TipoObjetivoCambio.AGUA, TipoObjetivoCambio.ALIMENTOS, TipoObjetivoCambio.ESPECIA].includes(cambio.objetivo))
    .filter(cambio => {
      const tipo = cambio.objetivo;
      return sietch.recursos.obtener(tipo) < Math.abs(cambio.cantidad);
    });
  if (!faltantes.length) return '';
  return `Faltan ${faltantes.map(item => `${Math.abs(item.cantidad)} de ${NOMBRE_RECURSO[item.objetivo]}`).join(' y ')}`;
};

const renderEventPhase = sim => {
  const evento = sim.obtenerAcontecimientoActual();
  if (!evento) return '<div class="empty-state">No hay acontecimientos pendientes.</div>';
  const validas = sim.obtenerAlternativasValidas();
  return `<section class="panel event-panel">
    <div class="panel-heading"><div><span class="eyebrow">TURNO ${String(sim.turnoActual).padStart(2, '0')} · DECISIÓN DEL CONSEJO</span><h2>${escapar(evento.titulo)}</h2></div><span class="event-symbol">${String(sim.turnoActual).padStart(2, '0')}</span></div>
    <p class="event-description">${escapar(evento.descripcion)}</p>
    <div class="option-grid">${evento.alternativas.map(alternativa => {
      const disponible = validas.some(item => item.identificador === alternativa.identificador);
      const motivo = disponible ? 'Alternativa disponible' : motivoAlternativa(alternativa, sim.sietch);
      return `<article class="option-card ${disponible ? '' : 'option-disabled'}">
        <div class="option-top"><span class="option-letter">${escapar(alternativa.identificador)}</span><span class="option-availability">${disponible ? 'EJECUTABLE' : 'NO DISPONIBLE'}</span></div>
        <h3>${escapar(alternativa.descripcion)}</h3>
        <div class="option-effects">${mostrarCambios(alternativa.cambios)}</div>
        <button class="button ${disponible ? 'button-outline' : 'button-muted'}" data-action="decision" data-option="${escapar(alternativa.identificador)}" ${disponible ? '' : 'disabled'}>
          ${disponible ? 'Elegir alternativa' : escapar(motivo || 'No disponible')} ${disponible ? '<span>→</span>' : ''}
        </button>
      </article>`;
    }).join('')}</div>
    <p class="panel-footnote">Las consecuencias se aplican únicamente después de confirmar una alternativa válida.</p>
  </section>`;
};

const renderMissionPhase = sim => {
  const actoresNegociables = sim.obtenerNegociacionesDisponibles();
  const actorPrimero = actoresNegociables[0] ?? '';
  const misionInfo = [
    { nombre: 'Exploración', costo: '5 de agua', dificultad: 50, actor: 'Imperio', detalle: 'Éxito: +10 especia y +5 influencia. Fracaso: −10 estabilidad.' },
    { nombre: 'Abastecimiento', costo: '5 de especia', dificultad: 30, actor: 'Harkonnen', detalle: 'Éxito: +15 agua y +15 alimentos. Fracaso: −5 influencia.' },
    { nombre: 'Negociación', costo: '5 de especia', dificultad: 40, actor: 'Actor elegido (relación ≥ 30)', detalle: 'Éxito: +15 relación y +10 influencia. Fracaso: −10 relación.' }
  ];
  const actorPara = nombre => nombre === 'Exploración' ? Actor.IMPERIO : nombre === 'Abastecimiento' ? Actor.HARKONNEN : actorPrimero;
  const tarjetas = misionInfo.map((info, indice) => {
    const actor = actorPara(info.nombre);
    const mision = sim.obtenerMision(info.nombre);
    const disponible = info.nombre === 'Negociación'
      ? actoresNegociables.length > 0 && mision.puedeIniciarse(sim.sietch, actor)
      : mision.puedeIniciarse(sim.sietch);
    return `<div class="mission-mini ${disponible ? '' : 'mission-unavailable'}">
      <div class="mission-mini-head"><span class="mission-number">0${indice + 1}</span><span class="mission-state ${disponible ? 'ready' : 'locked'}">${disponible ? 'DISPONIBLE' : 'BLOQUEADA'}</span></div>
      <h3>${info.nombre}</h3><p class="mission-cost">Costo ${info.costo} · Dificultad ${info.dificultad}</p>
      <p>${escapar(info.detalle)}</p>
      <small>Relación evaluada: ${escapar(info.actor)}</small>
    </div>`;
  }).join('');

  return `<section class="panel mission-panel">
    <div class="panel-heading"><div><span class="eyebrow">OPERACIÓN OPCIONAL · UNA POR TURNO</span><h2>Elegir una misión</h2></div><span class="panel-index">FASE 02</span></div>
    <p class="event-description">Después de resolver el acontecimiento, el consejo puede realizar una misión o cerrar el turno sin intervenir.</p>
    <div class="mission-cards">${tarjetas}</div>
    <form class="mission-form" data-form="mission">
      <div class="form-field"><label for="mission-select">Tipo de misión</label>
        <select id="mission-select" name="mission"><option>Exploración</option><option>Abastecimiento</option><option>Negociación</option></select>
      </div>
      <div class="form-field" id="actor-field" ${actoresNegociables.length ? '' : 'hidden'}><label for="actor-select">Actor para negociar</label>
        <select id="actor-select" name="actor" ${actoresNegociables.length ? '' : 'disabled'}>
          ${actoresNegociables.map(actor => `<option value="${actor}">${escapar(NOMBRE_ACTOR[actor])} · ${sim.sietch.obtenerRelacion(actor).valor} puntos</option>`).join('')}
        </select>
        ${actoresNegociables.length ? '<small>Se permite negociar desde 30 puntos, aunque la condición todavía figure neutral.</small>' : '<small>Ningún actor alcanzó 30 puntos de relación.</small>'}
      </div>
      <div class="form-field"><label for="strategy-select">Estrategia del consejo</label>
        <select id="strategy-select" name="strategy"><option value="Precavida">Precavida · +10 capacidad / 75 % éxito / 50 % fracaso</option><option value="Equilibrada" selected>Equilibrada · valores originales</option><option value="Audaz">Audaz · −10 capacidad / 150 % éxito / 150 % fracaso</option></select>
      </div>
      <div class="mission-form-actions"><p id="mission-check" class="mission-check">Seleccioná una misión para comprobar sus requisitos.</p><button class="button button-primary" type="submit" id="execute-mission">Ejecutar misión <span>→</span></button></div>
    </form>
    <div class="skip-row"><span>También podés conservar los recursos y no realizar ninguna misión.</span><button class="text-button" data-action="skip">Omitir misión y cerrar turno →</button></div>
  </section>`;
};

const renderClosePhase = sim => {
  const resultado = sim.ultimoResultadoMision;
  let contenido = '';
  if (resultado) {
    contenido = `<div class="mission-result ${resultado.exitosa ? 'success' : 'failure'}">
      <span class="eyebrow">RESULTADO DE LA MISIÓN</span>
      <h3>${resultado.exitosa ? 'Operación exitosa' : 'Operación fallida'} · ${escapar(resultado.nombre)}</h3>
      <div class="result-numbers"><div><small>Capacidad</small><strong>${formatoNumero(resultado.capacidadCalculada)}</strong></div><div><small>Dificultad</small><strong>${formatoNumero(resultado.dificultadAplicada)}</strong></div><div><small>Diferencia</small><strong>${resultado.resultadoFormula > 0 ? '+' : ''}${formatoNumero(resultado.resultadoFormula)}</strong></div></div>
      <div class="option-effects">${mostrarCambios(resultado.cambiosAplicados)}</div>
    </div>`;
  } else {
    contenido = `<div class="mission-result neutral-result"><span class="eyebrow">CIERRE DE TURNO</span><h3>${escapar(sim.mensajeEstado)}</h3><p>El turno se contabilizará al continuar.</p></div>`;
  }
  return `<section class="panel close-panel">
    <div class="panel-heading"><div><span class="eyebrow">TURNO ${String(sim.turnoActual).padStart(2, '0')} · RESUMEN</span><h2>El consejo concluye su sesión</h2></div><span class="panel-index">FASE 03</span></div>
    ${contenido}
    <button class="button button-primary continue-button" data-action="close-turn">${sim.turnoActual === 10 ? 'Presentar informe final' : 'Cerrar turno y continuar'} <span>→</span></button>
  </section>`;
};

const renderHistory = historial => {
  if (!historial.length) return '<div class="history-empty">Todavía no hay decisiones registradas.</div>';
  return `<div class="history-list">${[...historial].reverse().map(registro => {
    if (registro.tipoRegistro === 'MISION') {
      const actorDetalle = registro.actor ? ` · Actor: ${NOMBRE_ACTOR[registro.actor] ?? registro.actor}` : '';
      return `<article class="history-item"><div class="history-marker mission-marker">✦</div><div class="history-body"><div class="history-meta"><span>TURNO ${registro.turno}</span><span>MISIÓN</span><span class="history-outcome ${registro.exito ? 'text-success' : 'text-danger'}">${registro.exito ? 'EXITOSA' : 'FALLIDA'}</span></div><h3>${escapar(registro.tipo)} · ${escapar(registro.estrategia)}</h3><p>${escapar(actorDetalle)} · Capacidad ${formatoNumero(registro.capacidad)} contra dificultad ${formatoNumero(registro.dificultad)} · resultado ${registro.resultado > 0 ? '+' : ''}${formatoNumero(registro.resultado)}</p><div class="history-changes">${mostrarCambios(registro.cambios)}</div></div></article>`;
    }
    return `<article class="history-item"><div class="history-marker event-marker">${registro.noResuelto ? '!' : '◆'}</div><div class="history-body"><div class="history-meta"><span>TURNO ${registro.turno}</span><span>ACONTECIMIENTO</span><span>${registro.noResuelto ? 'NO RESUELTO' : 'DECISIÓN'}</span></div><h3>${escapar(registro.titulo)}</h3><p>${escapar(registro.alternativa)}</p><div class="history-changes">${mostrarCambios(registro.cambios)}</div></div></article>`;
  }).join('')}</div>`;
};

const renderFinal = (sim, error) => {
  const informe = sim.informeFinal;
  const rebelion = informe.estabilidad === 0;
  return `<div class="final-shell">
    <section class="final-hero ${rebelion ? 'revolt' : ''}">
      <span class="eyebrow">INFORME DEL CONSEJO · ARRAKIS</span>
      <div class="final-seal">${rebelion ? '!' : '✧'}</div>
      <h1>${rebelion ? 'La rebelión<br><em>ha comenzado</em>' : 'El destino del<br><em>sietch está escrito</em>'}</h1>
      <p>${rebelion ? 'La estabilidad llegó a cero y la comunidad se levantó contra el consejo. La simulación terminó de inmediato.' : 'Se completaron los diez turnos. Estos son los resultados de las decisiones políticas y sociales del consejo.'}</p><p class="final-social-label">Condición social final: <strong>${escapar(informe.estadoSocial.replaceAll('_', ' '))}</strong></p>
      <div class="final-stats"><div><strong>${informe.turnosCompletados}/10</strong><span>turnos completados</span></div><div><strong>${informe.resumenMisiones.realizadas}</strong><span>misiones realizadas</span></div><div><strong>${informe.resumenMisiones.exitosas}</strong><span>misiones exitosas</span></div></div>
    </section>
    <section class="final-content">
      <div class="panel-heading"><div><span class="eyebrow">BALANCE FINAL</span><h2>Estado de la comunidad</h2></div><span class="panel-index">ARRAKIS · FIN</span></div>
      <div class="metrics-grid final-metrics">
        ${renderMetric('Población', informe.poblacion, '⌂')}
        ${renderMetric('Agua', informe.recursos.agua, '◉')}
        ${renderMetric('Alimentos', informe.recursos.alimentos, '✦')}
        ${renderMetric('Especia', informe.recursos.especia, '◆')}
        ${renderMetric('Influencia política', informe.influencia, '◎', { max: 100 })}
        ${renderMetric('Estabilidad', informe.estabilidad, '✧', { max: 100 })}
      </div>
      <div class="panel final-relations"><div class="panel-heading"><div><span class="eyebrow">DIPLOMACIA</span><h2>Relaciones finales</h2></div></div>
        ${informe.relaciones.map(relacion => `<div class="final-relation-row"><span>${escapar(NOMBRE_ACTOR[relacion.actor])}</span><strong>${relacion.valor > 0 ? '+' : ''}${relacion.valor}</strong><small>${relacion.condicion === 'HOSTIL' ? 'Hostil' : relacion.condicion === 'ALIADO' ? 'Aliado' : 'Neutral'}</small></div>`).join('')}
      </div>
      <div class="panel endings-panel"><div class="panel-heading"><div><span class="eyebrow">CONCLUSIÓN POLÍTICA</span><h2>Desenlaces alcanzados</h2></div></div>
        ${informe.desenlaces.map(desenlace => `<article class="ending-card ${desenlace.tipo === 'REBELION' ? 'ending-revolt' : ''}"><span class="ending-symbol">${desenlace.tipo === 'REBELION' ? '!' : '✧'}</span><div><h3>${escapar(desenlace.nombre)}</h3><p>${escapar(desenlace.descripcion)}</p></div></article>`).join('')}
      </div>
      <div class="panel final-history"><div class="panel-heading"><div><span class="eyebrow">REGISTRO COMPLETO</span><h2>Historial de la simulación</h2></div><span class="panel-index">${informe.historial.length} REGISTROS</span></div>${renderHistory(informe.historial)}</div>
      <button class="button button-primary" data-action="restart">Iniciar una nueva simulación <span>↻</span></button>
    </section>
  </div>${error ? `<div class="toast toast-error">${escapar(error)}</div>` : ''}`;
};

const renderRunning = (sim, error) => {
  const sietch = sim.sietch;
  const social = {
    COHESIONADA: ['Cohesionada', 'social-good'], TENSIONADA: ['Tensionada', 'social-warn'],
    EN_CRISIS: ['En crisis', 'social-danger'], REBELION: ['Rebelión', 'social-danger']
  }[sietch.obtenerEstadoSocial()];
  const faseLabel = {
    [FaseTurno.ACONTECIMIENTO]: 'Decisión pendiente', [FaseTurno.MISION]: 'Misión opcional',
    [FaseTurno.CIERRE]: 'Cierre de turno'
  }[sim.faseActual] ?? 'En curso';
  const faseContenido = sim.faseActual === FaseTurno.ACONTECIMIENTO
    ? renderEventPhase(sim)
    : sim.faseActual === FaseTurno.MISION ? renderMissionPhase(sim)
      : renderClosePhase(sim);

  return `<div class="app-shell">
    <header class="topbar"><a class="brand" href="#inicio" aria-label="Sietch Fremen"><span class="brand-mark">✧</span><span>SIETCH <b>FREMEN</b></span></a><div class="topbar-right"><span class="system-label">SIMULACIÓN POLÍTICA Y SOCIAL</span><span class="live-indicator"><i></i> EN CURSO</span></div></header>
    <main class="dashboard">
      <section class="dashboard-intro"><div><div class="eyebrow">ARRAKIS · CONSEJO DE SUPERVIVENCIA</div><h1>El futuro se decide <em>turno a turno.</em></h1><p>Administrá los recursos, cuidá la estabilidad y elegí con quién construir el destino del sietch.</p></div>
        <div class="turn-card"><span class="eyebrow">TURNO ACTUAL</span><strong>${String(sim.turnoActual).padStart(2, '0')}<small> / 10</small></strong><div class="turn-track"><span style="width:${(sim.turnoActual / 10) * 100}%"></span></div><span class="turn-phase">${faseLabel}</span></div>
      </section>
      <div class="status-strip"><span class="status-pill ${social[1]}"><i></i> ${social[0]}</span><span>${escapar(sim.mensajeEstado)}</span></div>
      <section class="metrics-grid">
        ${renderMetric('Población', sietch.poblacion, '⌂')}
        ${renderMetric('Agua', sietch.recursos.agua, '◉')}
        ${renderMetric('Alimentos', sietch.recursos.alimentos, '✦')}
        ${renderMetric('Especia', sietch.recursos.especia, '◆')}
        ${renderMetric('Influencia política', sietch.influenciaPolitica, '◎', { max: 100 })}
        ${renderMetric('Estabilidad', sietch.estabilidad, '✧', { max: 100, className: sietch.estabilidad < 40 ? 'metric-danger' : '' })}
      </section>
      <div class="main-grid"><div class="main-column">${faseContenido}
        <section class="panel history-panel"><div class="panel-heading"><div><span class="eyebrow">MEMORIA DEL SIETCH</span><h2>Últimas decisiones</h2></div><span class="panel-index">${sim.historial.length} REGISTROS</span></div>${renderHistory(sim.historial)}</section>
      </div><aside class="side-column">${renderRelations(sietch)}
        <section class="side-note"><span class="eyebrow">REGLA DEL DESIERTO</span><p>Al comienzo de cada turno se consumen <strong>5 de agua</strong> y <strong>4 de alimentos</strong>. Cada recurso que no pueda cubrirse reduce la estabilidad en 10.</p><div class="side-note-line"></div><span>EL AGUA ES VIDA</span></section>
      </aside></div>
      <footer class="app-footer"><span>SIETCH FREMEN · TÉCNICAS AVANZADAS DE PROGRAMACIÓN</span><span>ARRAKIS · 10 TURNOS</span></footer>
    </main>
    ${error ? `<div class="toast toast-error" role="alert">${escapar(error)}</div>` : ''}
  </div>`;
};

export const renderizarAplicacion = (root, sim, callbacks, error = '') => {
  if (!sim) {
    root.innerHTML = renderWelcome();
  } else if (sim.estado === EstadoSimulacion.FINALIZADA) {
    root.innerHTML = renderFinal(sim, error);
  } else {
    root.innerHTML = renderRunning(sim, error);
  }

  root.querySelectorAll('[data-action]').forEach(elemento => {
    elemento.addEventListener('click', evento => {
      const accion = evento.currentTarget.dataset.action;
      if (accion === 'start') callbacks.iniciar();
      if (accion === 'decision') callbacks.resolver(evento.currentTarget.dataset.option);
      if (accion === 'skip') callbacks.omitir();
      if (accion === 'close-turn') callbacks.cerrar();
      if (accion === 'restart') callbacks.reiniciar();
    });
  });

  const form = root.querySelector('[data-form="mission"]');
  if (form) {
    const missionSelect = form.querySelector('#mission-select');
    const actorField = form.querySelector('#actor-field');
    const actorSelect = form.querySelector('#actor-select');
    const executeButton = form.querySelector('#execute-mission');
    const check = form.querySelector('#mission-check');
    const actualizarDisponibilidad = () => {
      const nombre = missionSelect.value;
      const actor = nombre === 'Negociación' ? actorSelect?.value : undefined;
      const mision = sim.obtenerMision(nombre);
      const puede = nombre === 'Negociación'
        ? Boolean(actor) && mision.puedeIniciarse(sim.sietch, actor)
        : mision.puedeIniciarse(sim.sietch);
      actorField.hidden = nombre !== 'Negociación';
      executeButton.disabled = !puede;
      if (puede) {
        check.textContent = 'La misión cumple los requisitos de recursos y relación. La resolución será determinista.';
        check.className = 'mission-check check-ok';
      } else {
        check.textContent = nombre === 'Negociación' && !actor
          ? 'No hay actores con relación igual o superior a 30.'
          : 'No se cumplen los requisitos de recursos o relación política.';
        check.className = 'mission-check check-error';
      }
    };
    missionSelect.addEventListener('change', actualizarDisponibilidad);
    actorSelect?.addEventListener('change', actualizarDisponibilidad);
    actualizarDisponibilidad();
    form.addEventListener('submit', evento => {
      evento.preventDefault();
      callbacks.ejecutar({
        nombre: missionSelect.value,
        estrategia: form.querySelector('#strategy-select').value,
        actor: missionSelect.value === 'Negociación' ? actorSelect?.value : undefined
      });
    });
  }
};
