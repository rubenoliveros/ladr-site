export interface Director {
  id: string;
  name: string;
  role: 'Director' | 'Directora';
  scope: string;
  photo: string | null; // Placeholder: reemplazar cuando se seleccionen las fotos
  photoAlt: string;
  bio: string;
}

export interface ProjectBand {
  id: string;
  name: string;
  status: 'active' | 'forming' | 'seasonal' | 'archived';
  category: string;
  summary: string;
  coverPhoto: string | null;
}

export interface CommunityMember {
  id: string;
  name: string;
  roles: string[];
  projectIds: string[];
  active: boolean;
  photo: string | null;
}

export const SITE_META = {
  name: 'Los Amigos de Rubén',
  shortName: 'LADR',
  tagline: 'Comunidad musical y de entretenimiento con proyectos vivos y rotativos.',
};

/**
 * Equipo core (Directores).
 * No se listan instrumentos: los tres lideran y coordinan el proyecto completo.
 */
export const CORE_DIRECTORS: Director[] = [
  {
    id: 'david',
    name: 'David',
    role: 'Director',
    scope: 'Dirección general y operación de comunidad',
    photo: null,
    photoAlt: 'Foto pendiente de David, director de Los Amigos de Rubén',
    bio: 'Placeholder — agregar breve bio cuando se definan textos y fotos.',
  },
  {
    id: 'maria',
    name: 'María',
    role: 'Directora',
    scope: 'Dirección general y coordinación de proyectos',
    photo: null,
    photoAlt: 'Foto pendiente de María, directora de Los Amigos de Rubén',
    bio: 'Placeholder — agregar breve bio cuando se definan textos y fotos.',
  },
  {
    id: 'ruben',
    name: 'Rubén',
    role: 'Director',
    scope: 'Dirección general y visión creativa',
    photo: null,
    photoAlt: 'Foto pendiente de Rubén, director de Los Amigos de Rubén',
    bio: 'Placeholder — agregar breve bio cuando se definan textos y fotos.',
  },
];

/**
 * Proyectos / bandas que pueden coexistir dentro de la comunidad LADR.
 */
export const PROJECTS: ProjectBand[] = [
  {
    id: 'ladr-collective',
    name: 'Los Amigos de Rubén',
    status: 'active',
    category: 'Colectivo principal',
    summary: 'Núcleo comunitario que impulsa bandas, sesiones y proyectos de entretenimiento.',
    coverPhoto: null,
  },
];

/**
 * Integrantes rotativos de la comunidad (se llena a medida que entren y participen en proyectos).
 */
export const COMMUNITY_MEMBERS: CommunityMember[] = [];
