# Space Tourism Website

A responsive, multi-page space tourism website built with React, React Router, Vite, and Tailwind CSS.

## Features

- Home, Destination, Crew, and Technology pages.
- Client-side navigation with React Router.
- Destination, crew, and technology selectors powered by local JSON data.
- Responsive layouts for mobile, tablet, and desktop screens.
- Keyboard-accessible navigation and selection controls.
- Reduced-motion support for visitors who prefer less animation.

## Getting started

### Requirements

- Node.js
- pnpm (the project lockfile uses pnpm)

### Install dependencies

```bash
pnpm install
```

### Start the development server

```bash
pnpm dev
```

### Create a production build

```bash
pnpm build
```

### Preview the production build

```bash
pnpm preview
```

## Project structure

```text
src/
  components/
    Navbar.jsx
  pages/
    Home.jsx
    Destination.jsx
    Crew.jsx
    Technology.jsx
  starter-code/
    data.json
  App.jsx
  main.jsx
  index.css
public/
  assets/
```

## Accessibility notes

Interactive controls use native buttons and links, selected states are exposed with ARIA attributes, images have text alternatives where appropriate, and reduced-motion preferences are respected.

## Data

Page content for destinations, crew members, and technology is stored in `src/starter-code/data.json`.
