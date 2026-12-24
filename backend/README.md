# Portfolio API

NestJS + Prisma + PostgreSQL. Serves the portfolio's projects and the dashboard that manages them.

## Run it

Needs Node, pnpm and Docker.

```bash
pnpm install
cp .env.example .env         # then fill in JWT_SECRET and ADMIN_*
docker compose up -d --wait  # PostgreSQL 16 with pgvector, on port 5435
pnpm exec prisma migrate deploy
pnpm seed                    # the portfolio's projects and categories
pnpm seed:admin              # the dashboard login, from ADMIN_*
pnpm start:dev               # http://localhost:4000/api
```

`pnpm seed` writes the projects in `src/seed/projects.data.ts` over the ones with the same slug, so don't run it on a database whose projects were edited in the dashboard.

## Endpoints

Every route needs `Authorization: Bearer <token>` unless it is marked public.

| Route | What it does |
| --- | --- |
| `POST /api/auth/login` (public) | `{ email, password }` → `{ accessToken, expiresIn, user }`; 10 tries a minute |
| `GET /api/auth/me` | The signed-in user |
| `GET /api/projects` (public) | Published projects; `?category=<slug>`, `?featured=true` |
| `GET /api/projects/:slug` (public) | One published project |
| `GET /api/categories` (public) | Categories with their number of published projects |
| `GET /api/admin/projects` | All projects; `?search`, `?status`, `?categoryId`, `?page`, `?pageSize` |
| `GET /api/admin/projects/technologies` | Technology names already in use |
| `GET`, `PATCH`, `DELETE /api/admin/projects/:id`, `POST /api/admin/projects` | Manage projects |
| `GET`, `POST /api/admin/categories`, `PATCH`, `DELETE /api/admin/categories/:id` | Manage categories |
| `GET`, `POST /api/admin/companies`, `PATCH`, `DELETE /api/admin/companies/:id` | Manage companies |
| `POST /api/contact` (public) | `{ name, email, message }` → `{ ok: true }`, mailed to the owner; 5 messages per visitor in 10 minutes, 20 an hour in all |

- A project needs `title`, `categoryId`, `client` and `summary`. The slug is made from the title when left out, and a new project is a `DRAFT`.
- `PATCH` changes only the fields it is given; `features`, `technologies` and `gallery` are replaced whole.
- A project's company is optional: send the `companyId` of one that was added before, or `null`.
- A category or company with projects can't be deleted (409).

The input rules are in the `*.schemas.ts` file of each module.

## Contact form

`POST /api/contact` mails the portfolio's contact form to the owner with nodemailer, over SMTP. Its settings are optional, so the API starts without them:

| Variable | What it is |
| --- | --- |
| `SMTP_HOST`, `SMTP_PORT` | The mail server; the port is 587 (STARTTLS) when left out, 465 means TLS |
| `SMTP_USER`, `SMTP_PASSWORD` | Its login. For Gmail an [app password](https://myaccount.google.com/apppasswords), not the account's own |
| `CONTACT_TO_EMAIL` | Where the messages are delivered |
| `CONTACT_FROM_EMAIL` | Optional sender; `SMTP_USER` when left out |

- While one of them is missing or wrong the route answers 503, the form tells the visitor to email directly, and the log names the variable.
- 400 comes with one sentence the form shows as it is, 502 means the mail server refused, 429 is the limit.
- A filled-in `company` field (hidden in the form) marks a bot: it gets `{ ok: true }` and no mail is sent.
- The portfolio's server calls the route for the visitor and names them in `X-Visitor-IP`, which the per-visitor limit counts. A direct caller can make that header up, so the hourly limit for everybody is the real ceiling. Both are kept in memory: on Vercel each running instance counts on its own.

## Check it

```bash
pnpm test       # schemas, slugs and the contact form (no mail is sent)
pnpm test:e2e   # the API, on a database of its own (portfolio_test) in the container
pnpm lint
```
