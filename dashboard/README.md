# Portfolio dashboard

Where the portfolio's projects, categories and companies are managed. Next.js, talking to the API in `../backend`.

```bash
pnpm install
cp .env.example .env.local   # address of the API
pnpm dev                     # http://localhost:3002
```

The API has to be running (see `../backend/README.md`). Sign in with the account that `pnpm seed:admin` creates there.

- The browser never talks to the API: pages read it on the server, and every change goes through a Server Action (`lib/actions/`).
- The API's token is kept in an httpOnly cookie for as long as it is valid (12 hours). The API checks it on every request.
- Input rules live in the API only. Its messages are shown next to the fields they are about.
- The layout takes after Exprovia's core dashboard (home cards, table, sectioned editor with a floating save bar), in the portfolio's own colours.
- Colours and fonts are tokens in `app/globals.css`, the same theme as the portfolio.
