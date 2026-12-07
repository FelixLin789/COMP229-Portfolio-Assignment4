# Wenbo Lin’s Portfolio

A React portfolio with an Express API and MongoDB. Visitors can browse the portfolio and create an account. Administrators can manage projects, qualifications and saved contacts.

## Run locally

Install Node.js 24, npm and MongoDB. Copy `.env.example` to `.env` if you need a different connection string. The default development database is `Portfolio` on port 27017.

```sh
npm ci
npm --prefix client ci
npm run dev
```

Open the URL printed by Vite. For the production build, run `npm run build` and `npm start` from the repository root, then open `http://127.0.0.1:3000`. Express serves both the built client and the API. `GET /api/health` indicates whether the database connection is ready.

## Configure a deployment

Connect the GitHub repository to Netlify with `main` as the production branch. Netlify reads `netlify.toml`, publishes the Vite build, and routes `/api/*` and `/auth/*` to the same-origin Express function. Pushes to the production branch trigger Netlify builds.

Set `NODE_ENV=production`, `MONGODB_URI` for the application’s Atlas database, and a randomly generated `JWT_SECRET` of at least 32 characters in the Netlify Functions environment. On a Node host, build with `npm ci && npm --prefix client ci && npm run build` and start with `npm start`.

To provision the administrator, set `PORTFOLIO_ADMIN_EMAIL` and `PORTFOLIO_ADMIN_PASSWORD` with a password of at least 12 characters, then run `npm run admin:create` against the intended database. The command creates a new administrator account. Choose an address without an existing account.

## Run the tests

```sh
npm run test:unit
npm run lint
```

For Cypress, use Chrome, a dedicated test database and a test administrator. Start the built portfolio, export the test administrator’s email and password as `PORTFOLIO_ADMIN_EMAIL` and `PORTFOLIO_ADMIN_PASSWORD`, then run `npm run test:e2e`. Set `CYPRESS_BASE_URL` if you changed the app’s port. The Cypress spec creates test data and saves its screenshots and video under `cypress/screenshots` and `cypress/videos`.

The GitHub Actions workflow builds the client, runs the unit suite and runs Cypress with a disposable MongoDB service. It saves Cypress screenshots and video as workflow artifacts.
