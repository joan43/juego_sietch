/** Compone funciones de derecha a izquierda: componer(f, g)(x) = f(g(x)). */
export const componer = (...funciones) => valor =>
  funciones.reduceRight((resultado, funcion) => funcion(resultado), valor);

/** Función de orden superior: recibe un predicado y devuelve un filtro reutilizable. */
export const filtrarCon = predicado => lista => lista.filter(predicado);

/** Crea una copia ordenada sin modificar la lista original. */
export const ordenarPor = (selector, direccion = 'asc') => lista =>
  [...lista].sort((a, b) => {
    const diferencia = selector(a) - selector(b);
    return direccion === 'asc' ? diferencia : -diferencia;
  });

/** Redondeo convencional simétrico, también para números negativos. */
export const redondearEfecto = valor =>
  Math.sign(valor) * Math.floor(Math.abs(valor) + 0.5);
