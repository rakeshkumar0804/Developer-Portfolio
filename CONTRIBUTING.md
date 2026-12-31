# Contributing

Thanks for taking an interest in this portfolio. Small, focused changes are easiest to review.

## Local setup

```bash
npm install
cp .env.example .env   # fill in your own values; never commit .env
npm run dev
```

The contact/ask features need the keys documented in `.env.example`. The site itself runs without them.

## Before opening a pull request

```bash
npm test        # smoke, email handler and portfolio data tests
npm run build   # production build must succeed
```

- Keep changes additive and scoped to one concern per pull request.
- Match the existing style (`.editorconfig` covers indentation and line endings).
- If you change visible content, check it at a mobile width as well as desktop.
- Update the README in the same pull request if setup, scripts, or structure change.

## Reporting issues

Use the issue templates. For a visual bug, include a screenshot and the browser/viewport size where you saw it.
