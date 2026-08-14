# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters, founders, and senior engineers at AI companies (agent
infrastructure, coding tools, developer infrastructure) who arrive at this site
shortly after Dhruv submits an application. The site is the post-application
verification step. Secondary: engineers and collaborators arriving from GitHub
or X.

## Product Purpose

Personal portfolio of Dhruv Kelawala. Success = a reviewer confirms within two
minutes that the AI pivot is real: production systems shipped, every claim
verifiable via a link or an audited number, and the positioning understood:
"production engineer who builds reliable systems around unreliable LLMs."

## Positioning

The career is presented as a versioned changelog: v1.0.0 the Argent/web3 era,
v2.x production AI. No neighboring portfolio can truthfully copy this because
the metaphor depends on the actual pivot history it documents.

## Operating Context

Active job search run from ../career-ops (~10 tailored applications/week to AI
companies, London hybrid preferred, sponsorship needed for ~12 months). The
site is expected to update as new releases ship; update cost must stay trivial.

## Capabilities and Constraints

- Single-page site. React 19 + Vite + Tailwind v4.
- Content facts come ONLY from ../career-ops/PROJECTS.md (August 2026 source
  audit). Do-not-use (superseded/stale): "983 tests", "0 vs 4 baseline",
  "12 ADRs". Use instead: 90/90 zero-fabrication vs 4/20 control, 32 ADRs.
- Honesty rules: Forayy = "API live, mobile client in testing" (no adoption
  claims); loopwatch = personal alpha; no repo links for private/internal work
  (fluper-mario, forayy); Visaroy links to the live app only.
- `npx impeccable detect` must report 0 findings at 1280x800 and 390x844; it is
  a build gate, not a spot check.

## Brand Commitments

- Voice: dry, terminal-flavored, concrete numbers over adjectives; one
  personality line in the footer (9 tattoos, 1 needy cat).
- Confirmed contact identity: dhruvrk2000@gmail.com,
  linkedin.com/in/dhruvrk2000, github.com/dhruvkelawala,
  x.com/dhruv_kelawala.
- Direction confirmed by Dhruv 2026-08-14: Changelog concept (prototype
  variant C), serif body typography, no 3D hero, no custom cursor, no global
  cursor hiding, no GSAP.

## Evidence on Hand

- ../career-ops/PROJECTS.md — source-verified project facts (primary source)
- ../career-ops/AI-PIVOT-STRATEGY.md — positioning and one-line narrative
- ../career-ops/application-answer-voice.md — voice reference
- src/prototype/NOTES.md — recorded verdict and final spec
- No photos, testimonials, press, or customer quotes exist. Do not fabricate.

## Product Principles

1. Every claim is verifiable: a live link, a public repo, or an audited number.
2. Content over decoration. The one animation (diffs applying) must encode
   meaning, never ambient motion.
3. The changelog is the narrative: version history renders the pivot story.
4. Updates must be cheap: a new release entry is a data-file edit.
5. Readable by engineers and non-engineers alike: serif prose carries the
   story, mono carries the evidence.

## Accessibility & Inclusion

WCAG AA enforced by the impeccable detector (contrast, text sizes, motion).
`prefers-reduced-motion` disables the diff-apply animation.
