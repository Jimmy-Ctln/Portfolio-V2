import type { Experience, Formation } from '../types';

export const fullstackExperience: Experience = {
  badge: 'EXPÉRIENCE ACTUELLE',
  period: '2024 → 2026',
  title: 'Développeur Fullstack',
  org: 'Aura Aero',
  bullets: [
    'Intégration de data agents pour collecter des données via API.',
    "Développement d'applications métiers (dashboards, outils internes) pour automatiser les workflows.",
    "Développement d'API REST et intégration de services externes.",
    'Optimisation de librairies Python internes (transformation & structuration des données).',
  ],
};

export const fullstackFormations: Formation[] = [
  {
    badge: '2024–2026',
    period: '',
    title: "Concepteur Développeur d'Applications",
    org: "École O'clock · Diplôme niveau 6 (Bac+3)",
  },
  {
    badge: '2023',
    period: '',
    title: 'Développeur Web',
    org: 'OpenClassrooms · Diplôme niveau 5 (Bac+2)',
  },
];

export const streamingExperience: Experience = {
  badge: 'AUTO-ENTREPRENEUR',
  period: '2018 → 2023',
  title: 'Créateur de contenus',
  description:
    "Community manager, vidéaste et animateur de compétitions e-sport. Cinq ans à produire du contenu et à faire grandir une communauté.",
};

export const streamingFormation: Formation = {
  badge: 'FORMATION',
  period: '2021',
  title: 'Créateur de contenus numériques',
  org: 'Gaming Campus, Lyon · janvier → août 2021',
};

export const airbusExperience: Experience = {
  badge: 'EXPÉRIENCE FONDATRICE',
  period: '2017 → 2020',
  title: 'Mécanicien avion A350',
  org: 'Airbus',
  bullets: [
    'Responsable de ligne carburant sur A350, en poste 30.',
    'Maintenance aéronautique sur ligne carburant.',
    'Travail en équipe en environnement critique et réglementé.',
  ],
};

export const airbusFormation: Formation = {
  badge: 'FORMATION INITIALE',
  period: '2014 → 2015',
  title: 'Bac professionnel aéronautique',
  org: 'Saint-Maximin (60)',
  description: 'La discipline, la sécurité et le travail bien fait — les fondations de tout ce qui a suivi.',
};
