export interface Tratamiento {
  slug: string;
  nombre: string;
  categoria: string;
  desc: string;
  detalle: string;
  duracion: string;
  precio: string;
  img: string;
  alt: string;
}

export const tratamientos: Tratamiento[] = [
  {
    slug: 'facial-alba',
    nombre: 'Facial ALBA',
    categoria: 'Facial',
    desc: 'Higiene profunda, peeling enzimático y vitamina C. Piel descansada en una sesión.',
    detalle:
      'Nuestro protocolo de base: diagnóstico de piel, doble limpieza, extracción suave, peeling enzimático adaptado y máscara antioxidante. Sin agujas, sin tiempo de recuperación.',
    duracion: '60 min',
    precio: 'desde 90 €',
    img: '/img/facial.jpg',
    alt: 'Aplicación de máscara facial con brocha durante el tratamiento',
  },
  {
    slug: 'neuromodulacion',
    nombre: 'Neuromodulación',
    categoria: 'Medicina facial',
    desc: 'Suaviza la expresión sin congelarla. Dosis conservadora y valoración médica previa.',
    detalle:
      'Trabajamos el tercio superior con dosis conservadoras: el objetivo es que sigas pareciendo tú, descansada. Incluye valoración médica y revisión a los 15 días.',
    duracion: '30 min',
    precio: 'desde 240 €',
    img: '/img/hero.jpg',
    alt: 'Médico realizando un tratamiento facial de precisión',
  },
  {
    slug: 'hialuronico',
    nombre: 'Ácido hialurónico',
    categoria: 'Medicina facial',
    desc: 'Hidratación profunda y reposición de volumen donde el rostro lo pide.',
    detalle:
      'Desde skinboosters de hidratación hasta reposición de volumen en pómulo, labio o surco. Producto premium trazable y retoque incluido cuando es necesario.',
    duracion: '45 min',
    precio: 'desde 320 €',
    img: '/img/mascarilla.jpg',
    alt: 'Tratamiento facial con máscara hidratante',
  },
  {
    slug: 'ritual-piedras',
    nombre: 'Ritual de piedras',
    categoria: 'Corporal',
    desc: 'Piedras volcánicas templadas y aroma botánico. Ochenta minutos fuera del mundo.',
    detalle:
      'Masaje corporal completo con piedras volcánicas templadas, aceite botánico y presión a tu medida. El tratamiento favorito de quien no sabía que lo necesitaba.',
    duracion: '80 min',
    precio: 'desde 110 €',
    img: '/img/ritual.jpg',
    alt: 'Masaje con piedras volcánicas templadas sobre la espalda',
  },
  {
    slug: 'drenaje',
    nombre: 'Drenaje corporal',
    categoria: 'Corporal',
    desc: 'Técnica manual que activa la circulación. Ligereza inmediata, piernas nuevas.',
    detalle:
      'Drenaje linfático manual método Vodder: descongestiona, deshincha y activa. Ideal en ciclos de 4 a 6 sesiones o como sesión puntual antes de un evento.',
    duracion: '60 min',
    precio: 'desde 85 €',
    img: '/img/masaje.jpg',
    alt: 'Aceite botánico aplicado durante un masaje de drenaje',
  },
];
