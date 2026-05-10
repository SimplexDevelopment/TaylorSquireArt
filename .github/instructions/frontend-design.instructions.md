---
description: "Use when creating or changing UI, styling, layout, responsive behavior, motion, typography, color systems, and gallery presentation. Enforces dark gothic/victorian direction with accessible readability and high visual intent."
name: "Frontend Design and UX"
applyTo: "**/*.{html,css,scss,js,jsx,ts,tsx}"
---

# Frontend Design and UX Instructions

## Design Intent
- Express a dark, gothic/victorian art identity with modern usability.
- Avoid generic, boilerplate, or interchangeable portfolio aesthetics.
- Visual decisions should feel deliberate and gallery-grade.

## Core Aesthetic Rules
- Use layered dark backgrounds with texture, gradients, or subtle motif patterns.
- Favor moody neutrals, deep charcoals, and selective accent tones.
- Use typographic contrast intentionally (display + readable body pairing).
- Avoid visual clutter; preserve strong negative space around artwork.

## Required UX Structure
- Home page should clearly include:
  - hero with distinct value statement
  - artist statement/bio preview
  - featured works preview with clear pathway to Gallery
  - contact teaser/CTA
- Gallery page should include:
  - medium-based filtering
  - newest-first default sorting
  - lightbox/fullscreen viewing
  - clear display of availability and exact price

## Responsiveness
- Design mobile-first, then scale up.
- Ensure artwork cards, text blocks, and controls remain legible and tappable on small screens.
- Avoid horizontal overflow and tiny interaction targets.

## Interaction and Motion
- Use motion sparingly and purposefully:
  - tasteful load-in reveals
  - subtle transitions for filters and lightbox states
- Avoid distracting animations that compete with artwork.
- Respect reduced-motion preferences.

## Accessibility for Dark UI
- Confirm contrast passes WCAG 2.1 AA for text and controls.
- Keep strong visible focus states.
- Do not rely on color alone to communicate availability/status.
- Ensure filter and lightbox interactions are keyboard operable.

## Content Presentation Rules
- Artwork is always primary visual focus.
- Text should support the artwork, not overpower it.
- Show exact price in a consistent format.
- Mark Sold/Available clearly in card and detail contexts.

## Implementation Preferences
- Define and use CSS custom properties for palette, spacing, and typography tokens.
- Keep design primitives reusable and centralized.
- Build predictable component variants rather than ad-hoc one-offs.
