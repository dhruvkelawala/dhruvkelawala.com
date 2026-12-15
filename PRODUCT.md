# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Founders and engineers working on coding agents want to see how Dhruv thinks about reliability. Recruiters should be able to find the same project evidence and a way to get in touch in under two minutes. Some visitors arrive on small screens or laptops with graphics disabled.

## Product Purpose

Let a visitor experience a familiar engineering problem. Agents can generate a lot of code. Fixing a mistake once still leaves the next agent free to repeat it. Turn a correction into a check and see it keep catching mistakes while permitting good work.

## Positioning

Dhruv is an AI gardener and a product engineer in London. He builds tools to catch the mistakes his agents keep making. Visitors can try those checks in the garden and see how he applies them in his work.

## Operating Context

A visitor can try the garden, jump straight to the work or switch to a plain document. Keep the fast reading path complete and independent of the game state. The website is a static build with no account, live agent or backend.

## Capabilities and Constraints

- React, TypeScript and Vite. Give project and contact text a server-rendered HTML fallback.
- The garden uses original pixel art, WebGL2 and native HTML controls. A static scene must still support the interactions.
- Maintain project descriptions and links in `src/content/site.ts`. Check public descriptions and owner-approved project evidence before publishing claims. Keep private work unlinked. Describe project maturity accurately.
- The three plots rotate through nineteen mistakes, including seven animated stories. Each planted rule protects against one mistake and adds flowers to the garden. Keep the rules in the visitor's browser.
- The checks use illustrative inputs. Label examples and distinguish them from measured production results. Never run user-supplied code.
- The commit snapshot uses public default branches. Refresh it explicitly and keep normal builds independent of GitHub.
- Run the build, lint and browser checks before shipping. Keep the design detector clean at 1280×800 and 390×844.

## Brand Commitments

- Personal, clear first-person copy. Use the work itself as evidence.
- Credit Lauren Tan (@poteto) for the garden metaphor.
- Dhruv’s confirmed public contacts are dhruvrk2000@gmail.com, github.com/dhruvkelawala, linkedin.com/in/dhruvrk2000 and x.com/dhruv_kelawala.
- Keep the personal footer detail about nine tattoos and one needy cat.

## Product Principles

1. Show what changes on the next run.
2. Keep all the evidence accessible without requiring a single pull.
3. Preserve a distinction between a demonstration and a fact about a project.
4. Keep the site deployable as static files and cheap to update.

## Accessibility & Inclusion

Use native links, buttons, dialogs and labelled controls. Honor reduced motion with the plain view and let visitors opt into a still garden. Sound starts off. Preserve keyboard navigation, visible focus, readable contrast, pause controls and explanations of changes in text.
