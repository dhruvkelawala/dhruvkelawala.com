# Dhruv Kelawala · AI Gardener

A portfolio set in a London allotment. Three of the nineteen weeds grow at a time. Pull one of the first three to play a short story about a mistake an AI agent can make. Choose **Fix once** to retry it immediately or watch it grow back after six seconds in the meadow. **Plant rule** keeps the weed out of the rotation and lets you see how the agent handles a different request.

Every rule adds wildflowers. As the garden fills up, butterflies, a ladybird, a robin and a rabbit arrive. Open **Rules** to retry a check, inspect the growth data or reset your progress. **Next run** advances the simulation by hand, even when animations are paused.

**Explore my work** goes straight to 17 projects. Each section includes a small experiment with the same actions used in the garden. `?view=plain` opens the reading view. Visitors who prefer reduced motion start there and can choose a still garden.

## Run and check

Use a current Node release supported by Vite 7, such as Node 24.

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run build
npx playwright install chromium webkit
npm test
```

The build renders the reading view into the HTML, bundles the interactive site and runs the design detector. The browser tests use a local preview of the built `dist/` directory. Rebuild after changing the app. Run `npx playwright install firefox` and `npm run test:all` to include Firefox. On macOS 27, Playwright’s Firefox may exit before creating a profile. The same test project can run in Linux with `npx playwright test --project=firefox`.

To inspect a running build at both design sizes, run `npm run preview` and use the URL it prints.

```sh
npx impeccable detect http://localhost:4173 --viewport 1280x800
npx impeccable detect http://localhost:4173 --viewport 390x844
```

## How the site works

- `src/Portfolio.tsx` is shared by the rich view, plain view and static HTML generated in `vite.config.ts`. The rendering path for the static HTML must remain independent of browser APIs.
- The work index marks the current section as both columns scroll together. In the interactive view, `src/wheel.ts` eases large vertical wheel movements on devices with a fine pointer. Touch, keyboard, plain view and reduced motion use native scrolling.
- `src/garden/Garden.tsx` handles the reviews and the simulation clock. The clock stops during a review, while the garden is out of view and when the visitor pauses it.
- `src/garden/ecosystem.ts` rotates seven stories and twelve code checks through three plots. Planted species drop out of the rotation. The browser saves their IDs under `dk-garden-v2` and can read the original three plot numbers. Without browser storage, rules last until reload.
- `src/garden/stories.ts` contains the fictional dialogues and links to related engineering work. The story picker counts the seven story rules. The garden log counts all nineteen. Replaying a story leaves the saved rule in place.
- `src/garden/checks.ts` supplies twelve checks with example inputs for both the garden and the work sections. These examples illustrate engineering choices. They do not describe incidents in the listed projects.
- `src/garden/render.ts` and `meadow.frag.glsl` animate a small, nearest-neighbour WebGL2 surface. The canvas stops drawing offscreen, when hidden or on pause. The picture beneath it remains available on context loss or slow rendering. Controls and project text are HTML.
- The artwork is original. The garden metaphor is credited to [Lauren Tan’s posts](https://x.com/poteto/status/2090546476464451907) on [agent-generated code](https://x.com/poteto/status/2078527882499150286).

## Update content

Edit `src/content/site.ts`. The December 2026 refresh used the project READMEs, the public repository listings and the previous portfolio’s historical details. In particular, trunkr is in development, ghoops is an early personal release, and the figures from the old FluperMario evaluation are omitted. Keep internal tooling unlinked. Use the public app for Visaroy.

Run `npm run snapshot` to refresh `src/garden/snapshot.json`. This uses public commits to each repository's default branch over the preceding 91 days through midnight UTC. The logarithm of the commit count sets the height of the grass in that repository's third of the meadow. The script only writes after all three requests succeed. Builds and visits do not contact GitHub.

## Redraw the art

The PNGs in `public/garden/` ship with the site. To edit the scenery or characters, use Python 3 with Pillow and run the following from the repository root.

```sh
python3 art/landscape.py
python3 art/sprites.py
python3 art/stories.py
python3 art/ecology.py
python3 art/islands.py
```

The scenes have separate wide, tablet and portrait compositions. Islands reuse the orchard, glasshouse and character drawings. All fonts are bundled locally through Fontsource.

## Hosting

The output in `dist/` is a static website for a domain root. No server functions, API keys or accounts are required.
