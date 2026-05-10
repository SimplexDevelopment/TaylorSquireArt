---
description: "Use when designing content models, admin/editor flows, CMS integration, artwork CRUD, image handling, and any owner-editable data. Prioritizes non-technical self-management with free Netlify-compatible tooling."
name: "Content Model and Owner Admin"
applyTo: "**/*.{json,yml,yaml,md,ts,tsx,js,jsx}"
---

# Content Model and Owner Admin Instructions

## Ownership Constraint
Taylor must be able to run updates independently without coding.
- Prioritize an authenticated web editor experience on Netlify.
- Use Git-backed content storage with an editor UI suitable for non-technical users.
- Avoid workflows requiring CLI or local repo edits for routine content changes.

## Service Cost Constraint
- Use free-tier or fully free capabilities only.
- Do not require paid SaaS for core content management.

## Required Editable Domains
The admin/editor must support all of the following from UI:
- Artwork CRUD (create, read, update, delete)
- Artwork image upload and replacement
- Artwork metadata edits:
  - title
  - description
  - medium
  - dimensions
  - price (exact amount)
  - availability status (Available or Sold)
- Reordering featured artworks shown on Home
- Editing core website text content

## Canonical Content Shape
Use schema-driven content with validation.
- Each artwork entry should include stable id/slug, timestamps, and display fields.
- Keep content schema explicit and versionable.
- Validate required fields before publish/save.

## Image Rules
- Enforce auto-compression and optimization at upload or build pipeline stage.
- Enforce consistent aspect-ratio strategy for gallery card thumbnails.
- Preserve high visual quality while maintaining practical page performance.
- Require alt text for every artwork image.

## Publish Workflow
- Publishing may go directly live after authenticated edits (current approved preference).
- Preserve revision history through Git commits for rollback safety.
- Keep rollback procedure simple and documented.

## Safety and Validation
- Validate pricing format and non-empty core metadata.
- Validate availability values to known enum states.
- Guard against accidental deletion by requiring explicit confirmation in UI.
- Fail safely: never write malformed content records.

## Future Compatibility
- Keep the content model extensible (for optional future categories/series) without breaking v1 schemas.
- Do not introduce future-scope fields unless they have immediate use.
