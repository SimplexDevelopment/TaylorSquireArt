---
description: "Use when configuring hosting, deploys, forms, identity/auth, serverless functions, environment variables, and operational workflows on Netlify."
name: "Netlify Platform Operations"
applyTo: "netlify.toml, **/netlify/**, **/functions/**, **/*.{ts,js,yml,yaml,json}"
---

# Netlify Platform Operations Instructions

## Hosting and Deployment Defaults
- Netlify is the required deployment target.
- Keep setup simple enough for long-term solo ownership.
- Use deploy previews and production branch flow for safer updates.

## Auth and Editor Access
- Use Netlify-friendly authentication for owner-only editing access.
- Keep login flow straightforward (email/password preferred).
- Restrict editing/admin interfaces to authenticated users only.

## Contact Form Behavior (Required)
Ensure contact workflow supports:
- inline success feedback after submit
- notification to tsquire09@gmail.com
- auto-reply to submitter
- persisted submission records in Netlify tooling

## Security and Operational Guardrails
- Never expose secrets in client-side code.
- Store sensitive values in Netlify environment variables.
- Apply server-side validation for untrusted inputs.
- Add anti-spam controls consistent with approved project choice (honeypot baseline).

## Function Usage
- Use serverless functions only when necessary for secure backend logic.
- Keep functions small, deterministic, and focused.
- Avoid overengineering custom backend systems that Taylor cannot maintain.

## Reliability
- Design failure states that are user-friendly and actionable.
- Provide fallback messaging if email delivery has transient issues.
- Preserve observability with practical logging while avoiding sensitive data leakage.

## Cost and Vendor Rules
- Do not add paid services or paid integrations for core workflows.
- Prefer native Netlify features and open/free tooling.
