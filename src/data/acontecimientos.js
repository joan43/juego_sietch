import { TipoActorPolitico as Actor, TipoObjetivoCambio as Objetivo } from '../types.js';

/** Configuración fija de los diez acontecimientos de la actividad. */
export const acontecimientos = [
  {
    numeroTurno: 1,
    titulo: 'Refugiados del desierto',
    descripcion: 'Un grupo de 20 Fremen solicita ingresar al sietch. El consejo debe decidir si puede recibirlos y asumir el costo de su manutención.',
    alternativas: [
      { identificador: 'A', descripcion: 'Aceptar a los refugiados', cambios: [
        { objetivo: Objetivo.POBLACION, cantidad: 20 }, { objetivo: Objetivo.ALIMENTOS, cantidad: -15 },
        { objetivo: Objetivo.AGUA, cantidad: -10 }, { objetivo: Objetivo.ESTABILIDAD, cantidad: 5 }
      ] },
      { identificador: 'B', descripcion: 'Rechazar el ingreso', cambios: [
        { objetivo: Objetivo.INFLUENCIA, cantidad: -5 }, { objetivo: Objetivo.ESTABILIDAD, cantidad: -10 },
        { objetivo: Objetivo.ESPECIA, cantidad: 5 }
      ] }
    ]
  },
  {
    numeroTurno: 2,
    titulo: 'Oferta de la Casa Harkonnen',
    descripcion: 'Un representante ofrece recursos a cambio de información sobre rutas utilizadas por los Fremen.',
    alternativas: [
      { identificador: 'A', descripcion: 'Aceptar el acuerdo', cambios: [
        { objetivo: Objetivo.ESPECIA, cantidad: 20 }, { objetivo: Objetivo.INFLUENCIA, cantidad: 10 },
        { objetivo: Objetivo.ESTABILIDAD, cantidad: -15 }, { objetivo: Objetivo.RELACION, actor: Actor.HARKONNEN, cantidad: 20 }
      ] },
      { identificador: 'B', descripcion: 'Rechazar la oferta', cambios: [
        { objetivo: Objetivo.INFLUENCIA, cantidad: 5 }, { objetivo: Objetivo.ESTABILIDAD, cantidad: 5 },
        { objetivo: Objetivo.RELACION, actor: Actor.HARKONNEN, cantidad: -10 }
      ] }
    ]
  },
  {
    numeroTurno: 3,
    titulo: 'Disputa por el agua',
    descripcion: 'Dos familias del sietch reclaman una mayor participación en las reservas de agua.',
    alternativas: [
      { identificador: 'A', descripcion: 'Distribuir las reservas equitativamente', cambios: [
        { objetivo: Objetivo.AGUA, cantidad: -10 }, { objetivo: Objetivo.ESTABILIDAD, cantidad: 15 }
      ] },
      { identificador: 'B', descripcion: 'Priorizar a los trabajadores de extracción', cambios: [
        { objetivo: Objetivo.AGUA, cantidad: -5 }, { objetivo: Objetivo.ESPECIA, cantidad: 10 },
        { objetivo: Objetivo.ESTABILIDAD, cantidad: -10 }
      ] }
    ]
  },
  {
    numeroTurno: 4,
    titulo: 'Solicitud de una comunidad aliada',
    descripcion: 'Un sietch vecino solicita ayuda para abastecer a sus habitantes.',
    alternativas: [
      { identificador: 'A', descripcion: 'Enviar suministros', cambios: [
        { objetivo: Objetivo.AGUA, cantidad: -15 }, { objetivo: Objetivo.ALIMENTOS, cantidad: -10 },
        { objetivo: Objetivo.INFLUENCIA, cantidad: 15 }, { objetivo: Objetivo.RELACION, actor: Actor.FREMEN, cantidad: 15 }
      ] },
      { identificador: 'B', descripcion: 'Negarse a colaborar', cambios: [
        { objetivo: Objetivo.ALIMENTOS, cantidad: 5 }, { objetivo: Objetivo.INFLUENCIA, cantidad: -10 },
        { objetivo: Objetivo.RELACION, actor: Actor.FREMEN, cantidad: -15 }
      ] }
    ]
  },
  {
    numeroTurno: 5,
    titulo: 'Patrulla imperial',
    descripcion: 'Una patrulla imperial comienza a investigar los movimientos de la comunidad.',
    alternativas: [
      { identificador: 'A', descripcion: 'Ocultar las rutas y refugios', cambios: [
        { objetivo: Objetivo.AGUA, cantidad: -10 }, { objetivo: Objetivo.ESTABILIDAD, cantidad: 10 },
        { objetivo: Objetivo.RELACION, actor: Actor.IMPERIO, cantidad: -15 }
      ] },
      { identificador: 'B', descripcion: 'Sobornar a la patrulla', cambios: [
        { objetivo: Objetivo.ESPECIA, cantidad: -15 }, { objetivo: Objetivo.INFLUENCIA, cantidad: 10 },
        { objetivo: Objetivo.RELACION, actor: Actor.IMPERIO, cantidad: 10 }
      ] }
    ]
  },
  {
    numeroTurno: 6,
    titulo: 'Disputa por el liderazgo',
    descripcion: 'Un grupo cuestiona las decisiones del consejo y propone reemplazar a sus integrantes.',
    alternativas: [
      { identificador: 'A', descripcion: 'Convocar una asamblea y negociar', cambios: [
        { objetivo: Objetivo.ALIMENTOS, cantidad: -10 }, { objetivo: Objetivo.ESTABILIDAD, cantidad: 15 },
        { objetivo: Objetivo.INFLUENCIA, cantidad: -5 }
      ] },
      { identificador: 'B', descripcion: 'Imponer la autoridad del consejo', cambios: [
        { objetivo: Objetivo.ESTABILIDAD, cantidad: -20 }, { objetivo: Objetivo.INFLUENCIA, cantidad: 10 },
        { objetivo: Objetivo.RELACION, actor: Actor.FREMEN, cantidad: -10 }
      ] }
    ]
  },
  {
    numeroTurno: 7,
    titulo: 'Acceso a un depósito de especia',
    descripcion: 'Se descubre un depósito que podría mejorar la situación económica del sietch, pero su explotación representa un riesgo.',
    alternativas: [
      { identificador: 'A', descripcion: 'Organizar la extracción', cambios: [
        { objetivo: Objetivo.ALIMENTOS, cantidad: -10 }, { objetivo: Objetivo.ESPECIA, cantidad: 25 },
        { objetivo: Objetivo.ESTABILIDAD, cantidad: -10 }
      ] },
      { identificador: 'B', descripcion: 'Abandonar la zona', cambios: [
        { objetivo: Objetivo.AGUA, cantidad: 5 }, { objetivo: Objetivo.ESTABILIDAD, cantidad: 10 }
      ] }
    ]
  },
  {
    numeroTurno: 8,
    titulo: 'Propuesta de alianza',
    descripcion: 'Una comunidad Fremen ofrece establecer una alianza permanente.',
    alternativas: [
      { identificador: 'A', descripcion: 'Aceptar la alianza', cambios: [
        { objetivo: Objetivo.ESPECIA, cantidad: -5 }, { objetivo: Objetivo.INFLUENCIA, cantidad: 15 },
        { objetivo: Objetivo.ESTABILIDAD, cantidad: 10 }, { objetivo: Objetivo.RELACION, actor: Actor.FREMEN, cantidad: 20 }
      ] },
      { identificador: 'B', descripcion: 'Mantener la independencia', cambios: [
        { objetivo: Objetivo.INFLUENCIA, cantidad: 5 }, { objetivo: Objetivo.ESTABILIDAD, cantidad: 5 },
        { objetivo: Objetivo.RELACION, actor: Actor.FREMEN, cantidad: -10 }
      ] }
    ]
  },
  {
    numeroTurno: 9,
    titulo: 'Intervención de la Casa Atreides',
    descripcion: 'Un emisario Atreides ofrece apoyo a cambio de colaboración política.',
    alternativas: [
      { identificador: 'A', descripcion: 'Aceptar el acuerdo', cambios: [
        { objetivo: Objetivo.ALIMENTOS, cantidad: 15 }, { objetivo: Objetivo.INFLUENCIA, cantidad: 20 },
        { objetivo: Objetivo.ESTABILIDAD, cantidad: 5 }, { objetivo: Objetivo.RELACION, actor: Actor.ATREIDES, cantidad: 20 }
      ] },
      { identificador: 'B', descripcion: 'Rechazar el acuerdo', cambios: [
        { objetivo: Objetivo.ESTABILIDAD, cantidad: 10 }, { objetivo: Objetivo.INFLUENCIA, cantidad: -5 },
        { objetivo: Objetivo.RELACION, actor: Actor.ATREIDES, cantidad: -10 }
      ] }
    ]
  },
  {
    numeroTurno: 10,
    titulo: 'El futuro del sietch',
    descripcion: 'El consejo debe decidir cómo afrontar el futuro de la comunidad.',
    alternativas: [
      { identificador: 'A', descripcion: 'Fortalecer la autonomía Fremen', cambios: [
        { objetivo: Objetivo.AGUA, cantidad: -15 }, { objetivo: Objetivo.ALIMENTOS, cantidad: -10 },
        { objetivo: Objetivo.INFLUENCIA, cantidad: 15 }, { objetivo: Objetivo.ESTABILIDAD, cantidad: 20 },
        { objetivo: Objetivo.RELACION, actor: Actor.FREMEN, cantidad: 10 }
      ] },
      { identificador: 'B', descripcion: 'Buscar protección de una Gran Casa', cambios: [
        { objetivo: Objetivo.ESPECIA, cantidad: -10 }, { objetivo: Objetivo.INFLUENCIA, cantidad: 20 },
        { objetivo: Objetivo.ESTABILIDAD, cantidad: -10 }, { objetivo: Objetivo.RELACION, actor: Actor.ATREIDES, cantidad: 10 }
      ] }
    ]
  }
];
