import type { SkillGroup } from '../types';

export const skillGroups: SkillGroup[] = [
  {
    label: 'FRONTEND',
    accent: 'teal',
    items: ['React', 'React Native', 'Vue.js', 'JavaScript', 'TypeScript', 'Tailwind', 'SCSS'],
  },
  {
    label: 'BACKEND',
    accent: 'blue',
    items: ['Node.js (NestJS)', 'Express', 'Python', 'API REST', 'RabbitMQ'],
  },
  {
    label: 'DATA',
    accent: 'purple',
    items: ['PostgreSQL', 'SQL', 'MongoDB'],
  },
  {
    label: 'DEVOPS',
    accent: 'teal',
    items: ['Git', 'GitHub', 'Docker', 'Jenkins', 'ArgoCD'],
  },
  {
    label: 'OUTILS & IA',
    accent: 'blue',
    items: ['Figma', 'Excalidraw', 'Drawio', 'ChatGPT', 'Claude Code'],
  },
];
