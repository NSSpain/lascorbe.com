# A little world · Luis Ascorbe

A personal website you can walk around: an original four-colour pixel-art bedroom, a home downstairs, and a little town. Discover five stories about Luis, his apps, NSSpain and talks, social links, and experience.

**Play:** https://nsspain.github.io/lascorbe.com/ (after the first merge and Pages deployment).

## Run locally

No dependencies, package installation, bundler, or API keys. Python 3 serves the static site; Node 22+ runs the checks.

```sh
python3 -m http.server 8000 --bind 0.0.0.0 --directory public
# Open http://localhost:8000
```

Or `npm run dev`. Open the served URL, not an HTML file directly: JavaScript modules need HTTP.

```sh
npm run check
npm test
```

No pre-commit hooks are configured. CI runs syntax checks and the dependency-free Node test suite, including a graph traversal proving every map and interaction can be reached, bidirectional transitions, collisions, and subpath-safe assets.

## Controls

Click the world to focus it. Use arrow keys or WASD to move, Enter / Space / Z to interact, and B / Escape to close a story. Phones have a holdable D-pad and round A/B buttons. All controls also work with a keyboard. Walk beside an object to inspect it; an exclamation mark marks an interaction. Bottom-right stairs lead downstairs; the door at the bottom leads outside.

Sound is off until explicitly enabled. All music and SFX are original Web Audio synthesis. Found stories are kept in local storage (if available); the rest works without storage. No analytics, trackers, external fonts, external game libraries, or external assets. `public/about.html` contains the same personal information as accessible static HTML with no JavaScript dependency.

## Deploy on GitHub Pages

Set repository **Settings → Pages → Source → GitHub Actions**. The workflow checks every PR, then publishes only `public/` on pushes to `main`. It needs the standard Pages environment, `pages: write`, and `id-token: write`. All asset paths are relative, so the project URL and a future custom domain both work. DNS and any custom domain setup are deliberately unchanged.

## Edit the world

- `public/content.js`: personal stories and links.
- `public/about.html`: keep this no-JS version in sync with personal-content edits.
- `public/world.js`: map objects, collision footprints, transitions, and movement.
- `public/render.js`: all original pixel art, drawn directly on canvas.
- `public/game.js`: keyboard/pointer input, dialogs, discoveries, and the game loop.
- `public/audio.js`: original chiptune and SFX.
- `public/style.css`: responsive page, console, dialogs, and text page.

## Content provenance & art

Personal facts were sourced from [Luis’s original About page](https://lascorbe.com/about/), [LinkedIn](https://www.linkedin.com/in/lascorbe/), [Twitter / X bio](https://x.com/lascorbe), [GitHub](https://github.com/Lascorbe), [Eat](https://joineat.app), and [Engineers.SG](https://engineers.sg/presenter/luis-ascorbe/). Current work history comes from LinkedIn rather than the older 2020 About page. MacroLog is the project name; its public landing page is Eat. No private project source or credentials are shipped.

All characters, maps, furniture, sounds, and music are newly created for this project. No Nintendo / Pokémon assets or melodies are used. No affiliation with Nintendo, Game Freak, or The Pokémon Company.
