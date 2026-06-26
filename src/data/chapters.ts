import type { ChapterMeta } from '../types';

export const chapters: ChapterMeta[] = [
  {
    id: 'ch1',
    number: '01',
    label: 'LE PRÉSENT',
    navLabel: 'PRÉSENT',
    titleLines: ['Développeur', 'Fullstack'],
    accent: 'teal',
    screenLabel: 'Chapitre 01 — Fullstack',
  },
  {
    id: 'ch2',
    number: '02',
    label: "L'EXPRESSION",
    navLabel: 'EXPRESSION',
    titleLines: ['Créateur', 'de contenu'],
    accent: 'pink',
    screenLabel: 'Chapitre 02 — Streaming',
  },
  {
    id: 'ch3',
    number: '03',
    label: "L'ORIGINE",
    navLabel: 'ORIGINE',
    titleLines: ['Mécanicien', 'aéronautique'],
    accent: 'blue',
    screenLabel: 'Chapitre 03 — Airbus',
  },
];
