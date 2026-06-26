# Portfolio — Jimmy Catalano

Portfolio personnel de Jimmy Catalano, développeur fullstack et concepteur d'applications.
Reproduction fidèle (architecture moderne, contenu inchangé) du design source `portfolio.html`, construite avec
Astro et Tailwind CSS, mobile first et responsive.

## Stack technique

- [Astro](https://astro.build) — rendu statique
- TypeScript (strict)
- Tailwind CSS v4

## Structure du projet

```text
src/
├── assets/images/   # images optimisées via astro:assets
├── components/      # composants réutilisables (ProjectCard, Nav, Footer, ImageSlot, ...)
├── data/            # contenu typé (projets, expériences, compétences, liens sociaux, ...)
├── layouts/         # layout HTML + SEO/Schema.org
├── sections/        # sections de la page (Hero, chapitres, Closing)
├── styles/          # styles globaux Tailwind
└── types/           # types TypeScript partagés
```

## Commandes

| Commande          | Action                                      |
| ------------------ | -------------------------------------------- |
| `npm install`       | Installe les dépendances                     |
| `npm run dev`        | Démarre le serveur de développement local    |
| `npm run build`       | Génère le build statique de production       |
| `npm run preview`      | Sert le build de production en local          |

## Contenu

Le contenu (projets, expériences, compétences, liens) est centralisé dans `src/data/` et typé via
`src/types/index.ts`, pour rester facile à mettre à jour sans toucher au markup.

Voir `CLAUDE.md` pour les règles de fidélité visuelle, de performance, de SEO et d'accessibilité du projet.
