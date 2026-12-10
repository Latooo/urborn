import type { ImageMetadata } from 'astro';
import detalleOrigin from '../assets/img/galeria/detalle-origin.jpg';
import detalleUrb000 from '../assets/img/galeria/detalle-urb000.jpg';
import detalleRbrn from '../assets/img/galeria/detalle-rbrn.jpg';
import detalleIsotipo from '../assets/img/galeria/detalle-isotipo.jpg';
import calleGrafiti from '../assets/img/galeria/calle-grafiti.jpg';
import calleEspalda from '../assets/img/galeria/calle-espalda.jpg';
import calleAerea from '../assets/img/galeria/calle-aerea.jpg';
import posterPasillo from '../assets/video/pasillo-poster.jpg';
import videoPasillo from '../assets/video/pasillo.mp4?url';

/**
 * Lugar de una pieza en la rejilla: columna, fila donde empieza y cuántas filas ocupa.
 * Las filas miden el 35% del ancho de una columna, así que 4 filas dan una celda de proporción
 * ~0,70 (la de las fotos de detalle) y 5 filas una de ~0,56 (la del video y las fotos de calle,
 * que son casi 9:16). Así casi nada se recorta y todas las columnas terminan a la misma altura.
 */
type Lugar = readonly [columna: number, fila: number, filas: number];

interface Pieza {
  alt: string;
  /** Celular: 2 columnas de 18 filas. */
  movil: Lugar;
  /** Computador: 4 columnas de 9 filas. */
  escritorio: Lugar;
  /** Cuánto más ancha que la celda se dibuja la foto al recortarla (para pedir la resolución justa). */
  ancho?: number;
}

export interface Foto extends Pieza {
  tipo: 'foto';
  imagen: ImageMetadata;
}

export interface Video extends Pieza {
  tipo: 'video';
  src: string;
  poster: ImageMetadata;
}

// Fotos y video que mandó el cliente (diciembre 2026). El video va sin audio (era ruido de ambiente)
// y con un fundido a negro al inicio y al final para que el bucle no salte.
export const galeria = {
  titulo: 'Lookbook',
  piezas: [
    {
      tipo: 'video',
      src: videoPasillo,
      poster: posterPasillo,
      alt: 'Video: un modelo con la camiseta URBORN camina de espaldas por un pasillo oscuro hasta perderse en la sombra.',
      movil: [1, 1, 5],
      escritorio: [1, 1, 5],
    },
    {
      tipo: 'foto',
      imagen: detalleOrigin,
      alt: 'Detalle del estampado frontal: the origin, made in???.',
      movil: [2, 1, 4],
      escritorio: [1, 6, 4],
    },
    {
      tipo: 'foto',
      imagen: detalleIsotipo,
      alt: 'Primer plano del isotipo R impreso sobre la tela negra.',
      movil: [1, 6, 4],
      escritorio: [2, 1, 4],
    },
    {
      tipo: 'foto',
      imagen: calleEspalda,
      alt: 'Espalda de la camiseta URBORN con el cuervo y la frase we were never made to fit in.',
      movil: [2, 5, 5],
      escritorio: [2, 5, 5],
    },
    {
      tipo: 'foto',
      imagen: calleGrafiti,
      alt: 'Modelo de espaldas con la camiseta URBORN frente a un muro con grafitis, de noche.',
      movil: [1, 10, 5],
      escritorio: [3, 1, 5],
    },
    {
      tipo: 'foto',
      imagen: detalleRbrn,
      alt: 'Detalle del estampado RBRN, born from the unknown.',
      movil: [1, 15, 4],
      escritorio: [3, 6, 4],
    },
    {
      tipo: 'foto',
      imagen: calleAerea,
      alt: 'Vista desde arriba de un modelo caminando por la calle con la camiseta URBORN.',
      movil: [2, 10, 4],
      escritorio: [4, 1, 4],
      ancho: 1.1,
    },
    {
      tipo: 'foto',
      imagen: detalleUrb000,
      alt: 'Detalle del estampado frontal: urb.000 the origin, est. MMXXVI made in???.',
      movil: [2, 14, 5],
      escritorio: [4, 5, 5],
      ancho: 1.3,
    },
  ] satisfies (Foto | Video)[],
};
