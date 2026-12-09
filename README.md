# SIETCH FREMEN — Simulación política y social de Arrakis

Aplicación web desarrollada para el Trabajo Práctico Final de **Técnicas Avanzadas de Programación**. Permite administrar un sietch Fremen durante un máximo de diez turnos, resolver acontecimientos, mantener relaciones políticas y ejecutar misiones deterministas.

## 1. Requisitos

- Node.js 18 o superior (para ejecutar las pruebas automatizadas).
- Python 3 para levantar el servidor local incluido en el sistema, o cualquier servidor estático equivalente.
- Navegador moderno (Chrome, Edge, Firefox o equivalente).

La aplicación no necesita instalar dependencias externas. El código del juego está escrito en JavaScript con módulos ES.

## 2. Instalación y ejecución

1. Descomprimir `Sietch_Fremen_App.zip`.
2. Abrir una terminal dentro de la carpeta `Sietch_Fremen_App`.
3. Iniciar el servidor local:

   ```bash
   npm start
   ```

   En Windows, si no se utiliza npm, también se puede ejecutar:

   ```powershell
   py -m http.server 8000
   ```

   En Linux o macOS:

   ```bash
   python3 -m http.server 8000
   ```

4. Abrir en el navegador: <http://localhost:8000>
5. Presionar **Iniciar simulación**.

> Importante: no se recomienda abrir `index.html` directamente con doble clic. La aplicación utiliza módulos JavaScript y debe ejecutarse desde un servidor local.

## 3. Pruebas automatizadas

Desde la carpeta del proyecto:

```bash
npm test
```

Las pruebas verifican el mantenimiento de recursos, los límites del dominio, el redondeo de consecuencias, las estrategias de misión, el requisito de negociación con 30 puntos y el ciclo de diez turnos.

## 4. Organización del código

```text
Sietch_Fremen_App/
├── index.html
├── styles.css
├── package.json
├── README.md
├── src/
│   ├── main.js
│   ├── appController.js
│   ├── types.js
│   ├── data/
│   │   └── acontecimientos.js
│   ├── domain/
│   │   ├── Simulacion.js
│   │   ├── Sietch.js
│   │   ├── Recursos.js
│   │   ├── RelacionPolitica.js
│   │   ├── estrategias/
│   │   │   └── EstrategiasMision.js
│   │   └── misiones/
│   │       ├── Mision.js
│   │       ├── MisionExploracion.js
│   │       ├── MisionAbastecimiento.js
│   │       └── MisionNegociacion.js
│   ├── services/
│   │   ├── calculosMision.js
│   │   └── reglasComunidad.js
│   ├── utils/
│   │   └── utilidadesFuncionales.js
│   └── ui/
│       └── vistaSimulacion.js
├── tests/
│   └── simulacion.test.js
└── docs/
    ├── ENUNCIADO_ACTIVIDAD.md
    ├── UML_clases.webp
    └── DOCUMENTO_DISENO_UML_Y_DECISIONES.docx
```

### Responsabilidad de los módulos

- **domain/** contiene las entidades, sus reglas y el ciclo de vida de la simulación. La clase `Sietch` controla los cambios de población, recursos, influencia, estabilidad y relaciones.
- **domain/misiones/** implementa las misiones. `Mision` define el procedimiento común mediante Método Plantilla; las tres misiones concretas sobrescriben las operaciones que varían.
- **domain/estrategias/** contiene las estrategias intercambiables de Strategy: Precavida, Equilibrada y Audaz.
- **data/** define los diez acontecimientos y sus alternativas como datos de configuración, no como clases independientes.
- **services/** reúne cálculos puros y reglas de negocio que pueden probarse sin navegador.
- **utils/** incluye composición de funciones, una función de orden superior y utilidades funcionales.
- **ui/** se ocupa de renderizar la interfaz y capturar interacciones. No calcula resultados de misiones ni modifica directamente las reglas del dominio.
- **appController.js** traduce las acciones de la interfaz a llamadas del dominio.

## 5. Reglas implementadas

- Estado inicial: población 120, agua 100, alimentos 80, especia 30, influencia 40 y estabilidad 70. Las relaciones con los cuatro actores comienzan en 0.
- Al iniciar cada turno se consumen hasta 5 unidades de agua y 4 de alimentos. Cada déficit reduce la estabilidad en 10; la población no se modifica por el mantenimiento.
- Los diez acontecimientos aparecen en el orden del enunciado. Se aplican exclusivamente los cambios de la alternativa elegida y solo se habilitan opciones cuyos costos de recursos pueden cubrirse.
- Las relaciones se limitan a −100..100. Menos de −30 es hostil, más de 30 es aliado y el resto es neutral.
- Exploración cuesta 5 de agua y evalúa la relación con el Imperio. Abastecimiento cuesta 5 de especia y evalúa la relación con Harkonnen. Negociación cuesta 5 de especia y requiere al menos 30 puntos con el actor seleccionado.
- Se permite como máximo una misión por turno. Una misión fallida también cuenta como realizada y consume su costo.
- La capacidad base es `(estabilidad × 0,5) + (relación × 0,3) + 20`. El resultado mayor o igual a cero implica éxito; no se utiliza azar.
- El informe final presenta recursos, población, influencia, estabilidad, relaciones, misiones e historial, además de todos los desenlaces alcanzados.

## 6. Criterios de diseño y acuerdos del documento UML

Se incorporó en `docs/` el documento original de diseño UML y decisiones, además de la imagen del diagrama y el enunciado de actividad. El documento de diseño prevalece en los siguientes puntos donde aclara contradicciones o completa decisiones de implementación:

1. **Estrategias:** Precavida suma +10 a capacidad; Equilibrada no modifica capacidad; Audaz resta −10. El modificador de dificultad de las tres estrategias es 0. Los multiplicadores de recompensa y penalización son 75 %/50 %, 100 %/100 % y 150 %/150 %, respectivamente.
2. **Crisis:** si la estabilidad está entre 1 y 39, se suma +10 a la dificultad de cualquier misión.
3. **Relación exactamente igual a 30:** el actor todavía se muestra como neutral (aliado es estrictamente mayor que 30), pero cumple el requisito numérico de negociación (mayor o igual a 30).
4. **Sin alternativas ejecutables:** se registra el acontecimiento como no resuelto, no se habilita una misión y el turno puede cerrarse sin aplicar consecuencias.
5. **Rebelión:** si la estabilidad llega a 0, la simulación termina de inmediato. El turno interrumpido no se contabiliza como completado.
6. **Persistencia:** esta versión mantiene la partida en memoria; al recargar el navegador se reinicia.

## 7. Ejemplos para la demostración

El video de demostración no se incluye en este ZIP porque será grabado por el grupo. Para mostrar funcionalidades principales, se recomienda que el video enseñe:

- Inicio y valores iniciales del sietch, junto con el mantenimiento automático del turno.
- Un acontecimiento con una alternativa seleccionada y los indicadores actualizados.
- Una alternativa deshabilitada por falta de recursos (cuando se presente esa situación).
- Una misión con estrategia Precavida, Equilibrada o Audaz, mostrando capacidad, dificultad y resultado.
- Una negociación cuando algún actor tenga 30 o más puntos de relación.
- El historial y el informe final después de diez turnos, o el desenlace prioritario de rebelión.

## 8. Material de diseño incluido

- `docs/UML_clases.webp`: diagrama UML visual entregado.
- `docs/DOCUMENTO_DISENO_UML_Y_DECISIONES.docx`: especificación textual UML, responsabilidades y decisiones de diseño.
- `docs/ENUNCIADO_ACTIVIDAD.md`: reglas y requisitos funcionales de la actividad.
