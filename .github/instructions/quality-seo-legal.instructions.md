---
description: "Use when implementing validation, testing, accessibility checks, SEO metadata, legal pages, and release quality standards for Taylor Squire Art."
name: "Quality, SEO, and Legal"
---

# Quality, SEO, and Legal Instructions

## Quality Bar
- Build toward quick prototype delivery, then iterative polish.
- Do not ship regressions in core journeys:
  - Home renders correctly
  - Gallery browsing/filtering works
  - lightbox interaction works
  - contact submit and confirmation work
- Prioritize clear, maintainable code over unnecessary abstraction.

## Testing Priorities
- Prefer tests for high-risk paths first:
  - gallery data rendering
  - filter/sort behavior
  - contact form validation and submit flow
- Add lightweight end-to-end checks for the two critical pages.
- Keep test setup practical and maintainable.

## Accessibility Requirements
- Target WCAG 2.1 AA.
- Verify keyboard-only operation across navigation, filters, lightbox, and form.
- Ensure semantic headings/landmarks and meaningful labels.
- Require descriptive alt text for non-decorative images.

## SEO Requirements
- Implement unique title and meta description for Home and Gallery.
- Ensure artwork content is crawlable and index-friendly.
- Use clean URL strategy and canonical tags where applicable.
- Include structured metadata when practical without heavy complexity.

## Legal Requirements
Always include and maintain:
- Privacy Policy
- Terms of Use
- Copyright notice (Taylor Squire Art, all rights reserved)

## Scope Discipline
- Keep implementation aligned to two-page scope unless explicitly expanded.
- Do not add analytics by default (currently out of scope).
- Reject direct payment/checkout features unless requirements change.
