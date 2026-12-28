// src/lib/nav.ts
// Registro central de navegación para Los Amigos de Rubén (LADR).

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
  children?: NavChild[];
}

export const navItems: NavItem[] = [
  {
    path: '/',
    title: 'Comunidad',
    menuLabel: 'Comunidad',
    icon: '★',
    group: 'main'
  },
  {
    path: '/directores/',
    title: 'Directores',
    menuLabel: 'Directores',
    icon: '👥',
    group: 'main'
  },
  {
    path: '/en-vivo/',
    title: 'Eventos',
    menuLabel: 'Eventos y Archivo',
    icon: '⚡',
    group: 'main'
  },
  {
    path: '/actas/',
    title: 'Actas',
    menuLabel: 'Actas y Transparencia',
    icon: '📋',
    group: 'pro'
  },
  {
    path: '/contacto/',
    title: 'Contacto',
    menuLabel: 'Únete / Contacto',
    icon: '✉️',
    group: 'pro'
  }
];
