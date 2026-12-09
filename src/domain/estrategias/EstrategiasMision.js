/** Las estrategias implementan un contrato común e intercambiable (Strategy). */
export class EstrategiaPrecavida {
  get nombre() { return 'Precavida'; }
  obtenerModificadorCapacidad() { return 10; }
  obtenerModificadorDificultad() { return 0; }
  obtenerMultiplicadorExito() { return 0.75; }
  obtenerMultiplicadorFracaso() { return 0.50; }
}

export class EstrategiaEquilibrada {
  get nombre() { return 'Equilibrada'; }
  obtenerModificadorCapacidad() { return 0; }
  obtenerModificadorDificultad() { return 0; }
  obtenerMultiplicadorExito() { return 1; }
  obtenerMultiplicadorFracaso() { return 1; }
}

export class EstrategiaAudaz {
  get nombre() { return 'Audaz'; }
  obtenerModificadorCapacidad() { return -10; }
  obtenerModificadorDificultad() { return 0; }
  obtenerMultiplicadorExito() { return 1.5; }
  obtenerMultiplicadorFracaso() { return 1.5; }
}

export const crearEstrategia = nombre => {
  const estrategias = {
    Precavida: EstrategiaPrecavida,
    Equilibrada: EstrategiaEquilibrada,
    Audaz: EstrategiaAudaz
  };
  const ClaseEstrategia = estrategias[nombre];
  if (!ClaseEstrategia) throw new Error(`Estrategia desconocida: ${nombre}`);
  return new ClaseEstrategia();
};
