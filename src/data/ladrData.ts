// src/data/ladrData.ts
// Fuente única de datos para Los Amigos de Rubén (LADR).
// No inventar bios, fechas ni cifras: lo pendiente va explícito como null / placeholder.

export interface Director {
  id: string;
  name: string;
  role: string;
  bio: string | null;
  photo: string | null;
}

export interface Pillar {
  icon: string;
  title: string;
  description: string;
}

export interface ActaItem {
  id: string;
  date: string;
  title: string;
  type: 'Asamblea' | 'Directiva' | 'Estatuto';
  summary: string;
  pdfUrl: string | null;
}

export const ladrData = {
  name: 'Los Amigos de Rubén',
  shortName: 'LADR',
  tagline: 'Comunidad musical y de entretenimiento con proyectos vivos y rotativos.',
  location: 'Colombia',
  logo: '/images/logo/ladr-logo.webp',
  mission:
    'Construir un espacio comunitario donde músicos, creadores y público se encuentren alrededor de proyectos vivos, eventos propios y decisiones transparentes.',
  vision:
    'Consolidar una red autogestionada y abierta que impulse talento local, documente sus decisiones mediante actas públicas y sostenga iniciativas culturales rotativas.',
  pillars: [
    {
      icon: '★',
      title: 'Comunidad activa',
      description: 'No somos solo una banda: somos una red de amigos, público y colaboradores que hacen posible cada encuentro.'
    },
    {
      icon: '⚡',
      title: 'Proyectos rotativos',
      description: 'Cada temporada abre espacio a nuevos formatos, colaboraciones y eventos en vivo sin encasillarnos en una sola fórmula.'
    },
    {
      icon: '📋',
      title: 'Transparencia y actas',
      description: 'Seguimos prácticas de gobernanza comunitaria y la política colombiana de tratamiento de datos (Ley 1581 de 2012).'
    }
  ] as Pillar[],
  directors: [
    {
      id: 'david',
      name: 'David',
      role: 'Director de la comunidad',
      bio: null,
      photo: null
    },
    {
      id: 'maria',
      name: 'María',
      role: 'Directora de la comunidad',
      bio: null,
      photo: null
    },
    {
      id: 'ruben',
      name: 'Rubén',
      role: 'Director de la comunidad',
      bio: null,
      photo: null
    }
  ] as Director[],
  actas: [
    {
      id: 'acta-001',
      date: 'Próximamente',
      title: 'Acta de constitución y lineamientos iniciales',
      type: 'Asamblea',
      summary: 'Documento base de organización, roles de dirección y reglas de participación comunitaria. PDF pendiente de publicación.',
      pdfUrl: null
    }
  ] as ActaItem[]
};
