// src/lib/nav.ts
// Navegación principal de Los Amigos de Rubén (LADR).

export interface NavChild {
  path: string;
  title: string;
  menuLabel: string;
  image?: string;
  meta?: string;
}

export interface NavItem {
  path: string;
  title: string;
  menuLabel: string;
  icon: string;
  group: 'main' | 'pro';
  sectionId?: string;
  children?: NavChild[];
}

export const navItems: NavItem[] = [
  {
    path: '/#inicio',
    title: 'Inicio',
    menuLabel: 'Inicio',
    icon: '★',
    group: 'main',
    sectionId: 'inicio'
  },
  {
    path: '/#que-hacemos',
    title: 'Qué hacemos',
    menuLabel: 'Qué hacemos',
    icon: '⚡',
    group: 'main',
    sectionId: 'que-hacemos'
  },
  {
    path: '/#directores',
    title: 'Directores',
    menuLabel: 'Directores',
    icon: '👥',
    group: 'main',
    sectionId: 'directores'
  },
  {
    path: '/#transparencia',
    title: 'Transparencia',
    menuLabel: 'Actas y Transparencia',
    icon: '📋',
    group: 'pro',
    sectionId: 'transparencia'
  },
  {
    path: '/#contacto',
    title: 'Contacto',
    menuLabel: 'Contacto',
    icon: '✉️',
    group: 'pro',
    sectionId: 'contacto'
  }
];
