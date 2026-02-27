
import React from 'react';
import { Page, NavItem, ProjectData } from './types';

export const NAV_ITEMS: NavItem[] = [
  { id: Page.HOME, label: 'Início' },
  { id: Page.ABOUT, label: 'Sobre Nós' },
  { id: Page.PROJECTS, label: 'Projetos' },
  { id: Page.HELP, label: 'Como Ajudar' },
  { id: Page.SHOP, label: 'Loja Online' },
  { id: Page.CONTACT, label: 'Contato' },
];

export const PROJECTS: ProjectData[] = [
  {
    id: 'gunga',
    title: 'Sentinelas do Gunga',
    location: 'Praia do Gunga',
    description: 'Monitoramento contínuo das falésias e recuperação da vegetação nativa das encostas, combatendo a erosão e o descarte irregular de resíduos.',
    imageUrl: 'https://picsum.photos/seed/gunga/800/600'
  },
  {
    id: 'roteiro',
    title: 'Eco-Roteiro Vivo',
    location: 'Lagoa do Roteiro',
    description: 'Preservação dos manguezais e educação ambiental para pescadores locais, visando a sustentabilidade do ecossistema lagunar.',
    imageUrl: 'https://picsum.photos/seed/roteiro/800/600'
  },
  {
    id: 'barra',
    title: 'Recifes da Barra',
    location: 'Barra de São Miguel',
    description: 'Proteção da barreira de corais através da conscientização de banhistas e controle do turismo predatório nos recifes.',
    imageUrl: 'https://picsum.photos/seed/barra/800/600'
  }
];

export const COLORS = {
  primary: 'text-emerald-800',
  primaryBg: 'bg-emerald-800',
  secondary: 'text-sky-700',
  secondaryBg: 'bg-sky-700',
  accent: 'bg-amber-50',
  textMain: 'text-zinc-800',
};
