# Pokémon Battle — static classroom demo

This is the browser-only version of the original Flask/Heroku demo. It preserves the retro NES.css design, PokéAPI Pokémon selection, local browser storage, and simple randomized battles. No login or database is needed.

## Deploy with Surge

From the repository root (with Node.js installed):

```bash
npx surge ./docs
```

Follow the prompt to select a free Surge subdomain. Do not use a custom domain unless you own it.

## Test locally

A local server is preferable to opening a file directly:

```bash
python -m http.server 8000 --directory docs
```

Open http://localhost:8000 in your browser. Select a Pokémon, click Battle, and play.

## Notes

- Needs internet for PokéAPI, sprite URLs, fonts, and NES.css.
- Game progress stays in the local browser; no student accounts or personal data are collected by this demo.
- No official Pokémon affiliation. Check Pokémon intellectual-property usage rules before wide public distribution.
- The repository's existing Python/Flask files remain intact on the original `master` branch.
