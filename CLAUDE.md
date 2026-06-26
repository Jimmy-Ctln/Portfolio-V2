# CLAUDE.md

## Contexte

Réaliser un portfolio en Astro.js en se basant strictement sur le fichier `portfolio.html` fourni comme source de vérité.

Le but n'est PAS de réinterpréter, moderniser ou modifier le design.

Le résultat final doit être une reproduction fidèle du portfolio existant avec une architecture Astro moderne, maintenable et optimisée.

---

## Stack technique obligatoire

- Astro.js
- TypeScript
- Tailwind CSS

---

## Règles absolues

### Respect du portfolio existant

- Ne rien inventer.
- Ne rien supprimer.
- Ne rien modifier visuellement sans justification présente dans le fichier source.
- Respecter exactement :
  - les textes ;
  - les couleurs ;
  - les espacements ;
  - les tailles ;
  - les animations ;
  - les transitions ;
  - les effets visuels ;
  - les sections ;
  - la hiérarchie du contenu ;
  - le responsive existant.

Le fichier `portfolio.html` est la seule source de vérité.

Si une information n'existe pas dans le fichier source, ne pas l'inventer.

---

## Architecture Astro

Organiser le projet proprement :

```txt
src/
├── components/
├── layouts/
├── sections/
├── pages/
├── styles/
└── types/
```

Créer des composants réutilisables uniquement lorsque cela permet réellement d'éviter la duplication.

Ne pas sur-composantiser.

---

## Composants

Identifier automatiquement les blocs réutilisables du portfolio :

Exemples possibles :

- Header
- Navigation
- Hero
- About
- Skills
- Experience
- Projects
- Contact
- Footer
- Buttons
- Cards
- SectionTitle

Créer uniquement les composants réellement présents dans le HTML source.

---

## Performance

Optimiser au maximum les performances.

### Astro

- Utiliser les composants Astro par défaut.
- Éviter le JavaScript inutile.
- Favoriser le rendu statique.
- Hydrater uniquement lorsque nécessaire.

### Images

- Utiliser les composants Astro Image lorsque pertinent.
- Lazy loading.
- Dimensions explicites.
- Formats modernes.

### CSS

- Utiliser Tailwind proprement.
- Éviter les classes inutiles.
- Éviter les styles dupliqués.

### JavaScript

- Aucun JavaScript client inutile.
- Supprimer tout code mort.
- Réduire au maximum le bundle.

Objectif :

- Lighthouse Performance > 95

---

## SEO

Le portfolio doit être optimisé pour le référencement.

### Meta

Configurer :

- title
- description
- robots
- canonical
- Open Graph
- Twitter Cards

### Structure

Utiliser une structure sémantique :

```html
<header>
  <main>
    <section>
      <footer></footer>
    </section>
  </main>
</header>
```

Respecter la hiérarchie :

```html
<h1>
  <h2>
    <h3></h3>
  </h2>
</h1>
```

Ne jamais casser la structure SEO existante.

### Données structurées

Ajouter les Schema.org pertinents uniquement à partir des informations présentes dans le portfolio.

Ne jamais inventer de données.

Objectif :

- Lighthouse SEO > 100

---

## Accessibilité

Respecter les bonnes pratiques :

- aria-label lorsque nécessaire
- contraste suffisant
- navigation clavier
- focus visibles
- textes alternatifs

Objectif :

- Lighthouse Accessibility > 95

---

## Responsive

Le portfolio doit être mobile first et pleinement responsive. Ceci prime sur la fidélité pixel-perfect au
`portfolio.html` d'origine : ce fichier n'avait aucun breakpoint, le rendu mobile doit être conçu (pas inventé
visuellement, mais adapté techniquement) à partir du design desktop existant.

Règles :

- Concevoir/vérifier chaque section d'abord en largeur mobile (~375px), puis étendre vers desktop avec les
  breakpoints Tailwind (`sm:`, `md:`, `lg:`).
- Aucune grille à colonnes fixes ne doit forcer un débordement horizontal sur mobile (`grid-cols-1` puis
  `md:grid-cols-[...]`).
- La nav fixe et les éléments décoratifs (blobs, halos) ne doivent jamais chevaucher le contenu ni provoquer de
  scroll horizontal visible.
- Toujours vérifier visuellement (captures d'écran ou navigateur) à ~375px et en desktop large avant de
  considérer une section terminée.

Ne pas inventer de variantes desktop ou mobile qui changeraient le contenu ou le design visuel d'origine — seule
l'adaptation technique (stacking, tailles fluides) est attendue.

---

## TypeScript

Utiliser TypeScript strict.

Créer des types pour :

- projets
- compétences
- expériences
- données réutilisées

Éviter le type any.

---

## Qualité du code

Le code produit doit être :

- lisible
- maintenable
- factorisé
- documenté lorsque nécessaire

Supprimer :

- code mort
- styles inutilisés
- imports inutilisés

---

## Consigne finale

Avant chaque implémentation :

1. Analyser le HTML source.
2. Reproduire exactement le comportement existant.
3. Identifier les composants réutilisables.
4. Optimiser sans modifier le rendu.
5. Vérifier SEO, accessibilité et performances.

Rappel :

Ne rien inventer.
Ne pas réinterpréter le design.
Le fichier `portfolio.html` reste la référence absolue.
