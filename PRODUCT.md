# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Decision-makers at growing organizations — owners, operations leaders, and office managers at small-to-mid-size businesses without a dedicated IT staff. They are not technology specialists; their job is keeping the business running, and technology is a burden they want handled. They evaluate partners from proposals, references, and plain conversation — not from tech content.

## Product Purpose

Everelia is a technology consulting business providing technology management, technology consulting, helpdesk & support, and hardware management for growing organizations — one accountable partner from day-to-day operations through to strategy. The website is a single-page lead-generation surface. Success: a qualified visitor requests information through the contact form, which delivers to the business via SES.

## Positioning

One accountable partner for the whole technology picture — management, consulting, helpdesk, and hardware under one roof — so a growing organization never juggles three vendors. Senior, independent advice with 20+ years of experience; plans written so a non-specialist can follow them.

## Operating Context

- Single-page marketing landing; static HTML deployed to S3 + CloudFront behind everelia.com (see everelia-deploy skill).
- Contact form POSTs JSON `{name, email, org, message}` to an API Gateway + Lambda endpoint (SES): `https://1tlxbtu39g.execute-api.us-east-1.amazonaws.com/prod/`.
- Google Tag Manager container `GTM-PGJP9NMW` is installed — canonical gtm.js loader + noscript iframe must be preserved in any rebuild. GA4 (`G-EQQBM0RSF0`) and the Google tag (`GT-PJNQ9CKH`) fire from tags configured inside the container; never add a standalone gtag.js config to the HTML (double-counting). History: the head originally carried the GA4 measurement ID in the GTM loader slot (wrong ID type — nothing fired); fixed 2026-12-13.
- Redesign drafts are built as review artifacts and replace the production `index.html` only after Adrian's approval.

## Capabilities and Constraints

- Four services, confirmed: Technology Management, Technology Consulting, Helpdesk & Support, Hardware Management.
- Standing claims, confirmed true as of 2026-12-04: 20+ years of experience; 24/7 support ready; reply within one business day.
- Content policy (binding): never publish a phone number. Contact info = email (`hello@everelia.com`) and web form only.
- Preserve functionally: form endpoint + JSON contract, GTM tags, single-file deployability (self-contained HTML; external dependencies limited to what production already ships), `prefers-reduced-motion` support.
- No client names, testimonials, case studies, certifications, or pricing on hand. Do not fabricate any.

## Evidence on Hand

None beyond the site's own copy. No testimonials, named clients, case studies, press, or certifications exist yet. The draft stays claim-light per Adrian (2026-12-04); any future proof must be supplied by him.

## Product Principles

- One accountable partner — the whole technology picture under one roof beats a roster of vendors.
- Plain language — advice and plans a non-specialist can follow; no jargon as a moat.
- Partnership, not transaction — the same team from first conversation through delivery.
- Honest claims — nothing on the page without a confirmed fact behind it; absence of proof is stated, not papered over.