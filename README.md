# Maison Éclat — Fashion & Design Website

A modern, responsive frontend for a luxury fashion & design studio. Built with React, Vite, and Tailwind CSS.

## Features

- **Editorial aesthetic** — Cormorant Garamond + Outfit typography, warm ivory/terracotta palette
- **Fully responsive** — Mobile-first layout with slide-out nav, horizontal lookbook scroll
- **Scroll reveal animations** — Intersection Observer–driven fade-in effects
- **Rich sections** — Hero, Collections, Lookbook, About, Services, Testimonials, Contact
- **Accessible** — Semantic HTML, ARIA labels, keyboard-friendly navigation

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/     # UI sections (Navbar, Hero, Collections, etc.)
├── hooks/        # useScrollReveal animation hook
├── App.jsx       # Main layout
├── index.css     # Tailwind + custom styles
└── main.jsx      # Entry point
```

## Customization

- **Colors** — Edit `tailwind.config.js` (`noir`, `ivory`, `terracotta`, etc.)
- **Content** — Update text and data arrays in each component file
- **Images** — Replace CSS gradient placeholders with real images via `background-image` or `<img>` tags

## Tech Stack

- [React 18](https://react.dev/)
- [Vite 6](https://vite.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
