# Taylor Squire Art Project Instructions

## Mission
Build and maintain a two-page artist website for Taylor Squire Art that showcases artwork, publishes pricing, and captures buyer inquiries.

## Non-Negotiable Product Scope
- Only two public pages are in scope for v1 and v1.x: Home and Gallery.
- Do not add checkout, cart, payment gateways, or direct e-commerce flows.
- The site advertises and showcases art for sale; sales are initiated through contact inquiries.
- Gallery items must show exact pricing, not price ranges.
- Contact form is required and must support:
  - inline success feedback
  - notification to Taylor at tsquire09@gmail.com
  - auto-reply confirmation to the visitor
  - persistence of submissions in Netlify tooling

## Owner-Operated Requirement
Taylor is non-technical and must be able to manage the site independently.
- Prefer no-code or low-code editing experiences.
- Do not design workflows that require local development setup for routine content updates.
- All ongoing content updates must be possible through authenticated web login.
- Avoid introducing paid services or paid tiers.

## Platform and Hosting Constraints
- Hosting target is Netlify.
- Prefer Netlify-native capabilities first (Identity/auth, forms/functions where appropriate, deploy previews, environment management).
- Keep architecture simple, supportable, and low-maintenance for a solo owner.

## Visual Direction
- Visual style: dark, gothic/victorian, art-forward, premium feel.
- Maintain strong readability and accessibility despite dark palette.
- Build intentional, distinctive design; avoid generic template look.
- Mobile and desktop experiences are both required.

## Content and Editing Expectations
The editing system must allow Taylor to:
- add, edit, and delete artwork
- upload and replace artwork images
- set and edit title, description, medium, dimensions, price, and availability
- mark pieces as Available or Sold
- reorder featured artworks on Home
- edit website text content without code changes

## Engineering Priorities
Prioritize in this order:
1. Correctness and maintainability
2. Owner usability (non-technical workflows)
3. Performance and accessibility
4. Visual polish

## Decision Rules for Copilot
When proposing or implementing changes:
- Keep solutions within the two-page scope unless explicitly asked otherwise.
- Reject or defer features that create e-commerce complexity.
- Prefer free, Netlify-compatible, owner-friendly approaches.
- Choose implementation paths that minimize long-term maintenance burden.
- If a change risks breaking owner self-service editing, redesign before proceeding.
- Do not introduce breaking architectural shifts without explicit approval.

## Default Technical Conventions
- Use TypeScript for application and server-side JavaScript code.
- Keep components modular and small; avoid deep coupling.
- Prefer schema-driven content models for artwork and editable page sections.
- Centralize shared constants and validation rules.
- Use environment variables only for secrets and deployment-specific config.

## Accessibility Baseline
- Target WCAG 2.1 AA.
- Ensure keyboard navigability for all interactive UI.
- Ensure visible focus states and adequate color contrast.
- Require meaningful alt text for artwork images.
- Preserve semantic heading order and landmark usage.

## SEO and Legal Baseline
- Include and maintain Privacy Policy, Terms of Use, and Copyright notice.
- Implement per-page SEO metadata with strong defaults.
- Ensure Gallery content is discoverable by search engines.
- Analytics are not required in current scope unless explicitly requested later.

## Delivery Approach
- Build quickly to a usable prototype, then polish.
- For each major change, preserve clear upgrade paths and avoid lock-in to paid vendors.
- Favor explicit, readable code over clever abstractions.

## Out of Scope (Unless Explicitly Requested)
- Online checkout/payment processing
- Multi-artist marketplace features
- Blog/newsletter systems
- Advanced analytics and tracking stacks
- Any paid dependency for core editing or hosting workflow
