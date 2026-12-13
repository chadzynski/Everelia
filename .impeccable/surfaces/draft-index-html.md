---
version: 1
slug: "draft-index-html"
primary_target: "draft/index.html"
related_targets: []
---

# Surface brief — Everelia landing draft (draft/index.html)

Scope: single-page lead-generation landing for everelia.com; rebuild draft. Production index.html stays untouched until Adrian approves.

Visitor mode: Persuade.

Audience: decision-makers at growing organizations — owners, operations leaders, office managers at small-to-mid-size businesses without dedicated IT staff. Non-specialists.

Job: understand in seconds that one accountable partner runs, advises on, supports, and equips their technology — then request information.

Action: the working request form (the dispatch panel), POSTing JSON {name, email, org, message} to the SES Lambda endpoint (https://1tlxbtu39g.execute-api.us-east-1.amazonaws.com/prod/). Secondary contact: hello@everelia.com.

Proof/content: confirmed claims only — 20+ years experience, 24/7 support ready, one-business-day reply, four services under one roof. No clients, testimonials, case studies, certifications, or pricing on hand; none invented.

Constraints: no phone numbers anywhere (binding policy). Preserve GTM G-EQQBM0RSF0 (head script + noscript iframe). Single-file deployable HTML; external dependencies limited to Google Fonts (as production ships). prefers-reduced-motion honored. Responsive 390→1600.

Chosen direction: SUPERSEDED 2026-12-04 — Adrian rejected the Service-Vehicle Livery draft ("I hate it") and pinned: something fresh, a new format, more of a hero image on the landing page. The active draft follows Adrian's pin (designer judgment within). The livery contract below is retained as the rejected-work record.

Memorable moment: the wrap's rear-door dispatch panel becomes the working request form; proof arrives as stamped enamel roundels, and every state change lands as one mechanical event.

Unresolved: final display/body face pairing confirmed at build (signage candidate: Barlow Condensed caps + Barlow body); stamp choreography capped at one orchestrated motion grammar.

## Direction contract

THESIS: The page is the service vehicle's livery — painted panels name what it carries and the rear-door dispatch panel is the working request form; it refuses the hero-plus-three-cards consultant template.

OWN-WORLD: Fleet green #0f4d3f committed absolutely over panel white #f5f4f0, signage black #16181a, signal amber #e8a020, reflective silver #c9ccd1. Painted steel panels with hairline seams, vinyl-signage caps, enamel roundels, reflective-stripe dividers, rubber-stamp marks. Named raises: history-bearing stamps (sticker accretion); flat-layer depth, no gloss/gradients/shadows (Lowicz papercut); drafting marks — dashed boundaries, station numbers, notch joins, solid-vs-dashed states (sewing pattern); mechanical-event motion (nixie counter); hairline tabular columns (ikeda datamatics); packed-field density (toy catalogue).

STORY: Visitor understands one accountable partner covers management, consulting, helpdesk, and hardware; believes it from the working form and confirmed claims; requests information.

FIRST VIEWPORT: The upper side panel at one scale — masthead band (EVERELIA. + "Technology, managed end to end"), one-line hook, call-panel primary action plainly clickable in the reading position, first service panel rows beginning below; daylight-legible thirty-foot type; no hero card shell.

FORM: Service-Vehicle Livery, position 4 of 7 on the resonance-ordered grounded list; seed:ffd79e82b8c9c42f.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.

## Working agreement (Adrian, 2026-12-04)

'Draft' requests get a desktop-only viewable HTML file fast — no decision-page or reviewer ceremony on draft rounds. Adrian reacts to the artifact; deeper refinement (mobile, other pages, polish) follows his direction. The finish contract (review + DESIGN.md) applies when a direction is settled for production.

## Round 2 (2026-12-13) — craft + rhythm pass, no direction change

Adrian: "continue working on the draft." The dark editorial world and photo hero stand; this pass executed designer judgment inside the pin (fresh format + hero image).

- Hero image vendored locally (draft/assets/hero.jpg, 1920x1282, Unsplash license, photographer credit unresolved) — no CDN hotlink; brand-photo swap remains open.
- Scrim rebalanced: bottom band un-crushed so photo detail returns; left text zone deepened so the brass headline and ghost buttons read; image grade lifted (brightness .7 → .78).
- New --edge token rgba(240,235,226,.42) (~3.7:1) replaces the failing #39424f border (~1.9:1) on ghost/nav buttons.
- Approach rebuilt: ghosted 80px numerals (repeating the services ledger motif — the page's weakest stretch) → "path" stations: brass dots + small numerals on a hairline connector, drawing the "One clear path" copy literally. Station type joined the shared 22px/16px item scale.
- --panel stepped to #161d29 and footer darkened to #0a0d12 so sections read as chapters; form card elevated with an offset-blur shadow.
- One gold unified (caps line → --brass); hero brass rule tightened to the headline block.
- Verified at 1440x900 over three render passes: GTM intact, SES form endpoint intact, no phone numbers, prefers-reduced-motion honored, hero loads from local assets. Remaining notes are taste-level (connector line quiet by design; open trailing end reads as "journey continues").
- Still open: optional visible photo credit, production promotion only after Adrian approves. (Mobile pass completed same day — see below.)

## Mobile pass (2026-12-13)

Adrian: "do a mobile pass." The desktop-first draft got real 390→1600 support.

- Cascade bug found + fixed: `.hero-inner` carries the `.wrap` class, and its own padding rule (same specificity, later source) overrode the wrap's side padding at every width — hero copy sat 32px left of every section; at ≤640 the mobile `.wrap` rule erased hero-inner's padding entirely (CTA flush with the hero bottom, 0px slack). Hero-inner padding is now self-contained per breakpoint (140/32/92 desktop, 120/32/64 ≤900, 120/18/72 ≤640). Copy aligns with sections at 390/768/1440 — verified.
- Mobile menu: hamburger (44×44, two-bar → X morph) + solid ink panel with Services/Approach/Contact at ≤900. Closes on link tap and Escape; aria-expanded/aria-controls; reduced-motion safe. Desktop unchanged (burger hidden).
- Header crowding fixed at ≤640: brand 25px, nav CTA 12px/tighter padding — the burger had been clipped off-screen by overflow-x:hidden at 390.
- Mobile tuning: hero bottom slack 72px; caps line-height 1.8 (wraps cleanly at 390); textarea min-height 120; footer link tap rows at 12px padding; footer grid gap tightened to 20px.
- Verified at 390/768/1440: zero horizontal overflow, menu open/close/Escape behavior, cross-section alignment, tap targets ≥44px.

## Hero image confirmed (2026-12-13)

Adrian: "keep the current hero image." The vendored corridor photo (draft/assets/hero.jpg, Unsplash license) is final for this draft — no swap, no further candidate hunting. License requires no attribution; the photographer credit stays unresolved in the code comment and a visible credit line remains optional if Adrian ever wants one.

Still open: production promotion only after Adrian approves.

## Production promotion + deploy (2026-12-13)

Adrian approved: "yes — change it, then deploy to prod." The "Service levels" caps fix landed (commit 6a36d23), the draft was promoted to root index.html with assets/hero.jpg vendored at root (2ba1f7a), and deployed: s3 sync + CloudFront invalidation. The skill's sync pattern was missing `--exclude ".git/*"` — a dry-run caught that it would have published the entire git history to the public bucket; the exclusion is now in the pattern and the everelia-deploy skill.

Verified live: everelia.com + www + CloudFront direct all serve the new 25664-byte index.html (last-modified Dec 13) and hero.jpg (200, image/jpeg, 339724 bytes). Served HTML contains GTM G-EQQBM0RSF0, the SES endpoint, the evergreen copyright span, "Experience drives success", "Service levels", hello@everelia.com — and no phone numbers. Production local copy (/home/adrian/everelia-production/index.html) refreshed.

Notes: bucket robots.txt already allows crawling (beta-era Disallow long gone). It referenced a sitemap.xml that did not exist — generated and deployed 2026-12-13 (single canonical URL https://everelia.com/, lastmod deploy date, application/xml + no-cache; lives at repo root so future syncs carry it). favicon.svg: September-era blue/amber icon was vendored + wired per Adrian ("add it in"), then he approved the brand-matched alternative ("Brand match it. I like it.") — the ink + brass "E." mark is now live (verified: brass present, old blue gone). A platform-identical path-outlined master + PNG exports (128/256/512/1024) live in `brand/` for Google Workspace use — that directory is excluded from site deploys. Letterform source: Gelasio Bold (Georgia-metric, OFL) via fontTools outline extraction.

## SEO round (2026-12-13)

Adrian: "pivot over to getting the website to appear in google searches, general SEO, etc." Audit + fixes shipped (commit 5ba8cbc):

- **Analytics loader fix**: GA4 measurement `G-EQQBM0RSF0` was loaded through the GTM container endpoint (`gtm.js` serves `GTM-` containers only) — it could never fire. Replaced with the proper gtag.js loader + inline config; GTM noscript iframe removed (gtag.js has none). Caveat: `googletagmanager.com` is connection-refused from this server's network (egress block — fonts.googleapis.com works as control), so the measurement ID's validity could NOT be endpoint-verified from here. Adrian to confirm the ID (or supply a `GTM-` container) and check GA4 real-time / Tag Assistant from his browser.
- **CloudFront `https-only` → `redirect-to-https`**: `http://` was a dead-end 403; now 301s to https (verified both hosts). Config change via get-distribution-config + update-distribution with ETag match.
- **Canonical** link pins the apex; www still serves duplicate content — a www→apex 301 via CloudFront Function offered as optional follow-up (canonical handles consolidation without infra risk).
- **Open Graph + Twitter cards** with a 1200×630 og:image (canvas-cropped from the hero, focus-matched to the on-page crop).
- **JSON-LD Organization schema** — confirmed facts only (name, url, description, email, image, knowsAbout = the four services). No address/phone: unconfirmed / binding no-phone policy.
- **Responsive hero**: srcset 480w/960w/1920w (canvas-generated) — mobile hero download 340KB → 31KB; desktop still selects 1920w.
- Verified live: all tags in served HTML, JSON-LD parses, all assets 200, 301s working, no phone numbers.

Handed to Adrian: Google Search Console property + sitemap submission (needs his Google account — DNS TXT via Route53 or meta-tag verification; I handle the AWS/site side once he has the token). Suggested next phases: www→apex redirect function, Google Business Profile for local search, off-page/backlinks.

**Analytics addendum (same day)**: Adrian confirmed the setup lives in Google Tag Manager (screenshot: container `GTM-PGJP9NMW` wired to GA4 `G-EQQBM0RSF0` + Google tag `GT-PJNQ9CKH`; container never installed on the site — "Finish connecting your website", "No Recent Data"). Installed the canonical GTM loader + noscript with the container ID (commit 2dd1e17, verified live); removed the standalone gtag.js config so the container's tags own tracking (no double-counting). PRODUCT.md + site-invariants reference updated. Adrian's side: complete the GTM wizard, confirm a GA4 tag + trigger exist and the container is published, then verify via Preview mode / GA4 real-time.

**Analytics addendum 2 (same day)**: Adrian's second screenshot confirmed the container's tag config — "Everelia Page Hit", GA4 Event type, measurement `G-EQQBM0RSF0`, All Pages trigger, green check on the container's Google tag. Added a `contact_form_success` dataLayer push on form success (event-only — no visitor PII into analytics) so a GTM GA4 Event tag + GA4 key event can track lead conversions — the site's defined success metric (commit f03fe7a, verified live). Adrian's side: custom-event trigger + GA4 Event tag for `contact_form_success`, publish, mark as key event in GA4; verify standard `page_view` events flow in real-time (the "Page Hit" custom event alone won't populate GA4's default traffic/pages reports).

**www→apex redirect (2026-12-13, Adrian: "lets go")**: Finished the September ghost — a `everelia-www-redirect` CloudFront function had existed in DEVELOPMENT stage since 2026-09-19 (www-redirect logic, never published, never attached, never committed). Rebuilt it in repo `infra/www-redirect.js`: exact host match (the September `startsWith("www.everelia.com")` had a prefix-spoofing vector), querystring preserved byte-for-byte, path preserved. Published LIVE, attached as viewer-request on E3TPGPSJ6ZAOF5. Verified: www root / path / UTM query / bare `?` all 301 correctly to apex; apex passthrough unaffected; http:// chains resolve. Lessons: (1) CloudFront Functions `request.querystring` is a parsed object with `{value}`/`{multiValue:[{value}]}` wrappers — the first fix string-concatenated the wrapper (`?[object Object]`, caught in live verification, fixed with `rawQueryString()`); (2) `publish-function` auto-updates attached LIVE behavior — no distribution redeploy needed; (3) an empty querystring object is truthy in JS. `infra/*` added to the deploy sync exclusions.
