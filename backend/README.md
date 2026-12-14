# Portfolio API

NestJS + Prisma + PostgreSQL. Serves the portfolio's projects and the dashboard that manages them.

## Run it

Needs Node, pnpm and Docker.

```bash
pnpm install
cp .env.example .env         # then fill in JWT_SECRET, OPENROUTER_* and ADMIN_*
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
| `POST /api/chat` (public) | `{ message, history? }` → `{ answer }`; 10 messages a minute |
| `GET /api/admin/projects` | All projects; `?search`, `?status`, `?categoryId`, `?page`, `?pageSize` |
| `GET /api/admin/projects/technologies` | Technology names already in use |
| `GET`, `PATCH`, `DELETE /api/admin/projects/:id`, `POST /api/admin/projects` | Manage projects |
| `GET`, `POST /api/admin/categories`, `PATCH`, `DELETE /api/admin/categories/:id` | Manage categories |
| `GET`, `POST /api/admin/companies`, `PATCH`, `DELETE /api/admin/companies/:id` | Manage companies |

- A project needs `title`, `categoryId`, `client` and `summary`. The slug is made from the title when left out, and a new project is a `DRAFT`.
- `PATCH` changes only the fields it is given; `features`, `technologies` and `gallery` are replaced whole.
- A project's company is optional: send the `companyId` of one that was added before, or `null`.
- A category or company with projects can't be deleted (409).

The input rules are in the `*.schemas.ts` file of each module.

## Check it

```bash
pnpm test       # schemas and slugs
pnpm test:e2e   # the API, on a database of its own (portfolio_test) in the container
pnpm lint
```
