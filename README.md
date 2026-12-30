# School Transport Manager: backend

Node.js, Express and PostgreSQL, using ES Modules.

## Setup
Needs Node 22.13 or later, and Docker (or a local PostgreSQL).

    npm ci
    cp .env.example .env
    docker compose up -d
    npm run migrate
    npm run dev

Check http://localhost:3000/health

## Checks
    npm run lint
    npm test

## Working rules
- One branch per task, merged by a reviewed pull request.
- Put each module's code in `src/modules/<module>/`.
- Add schema changes as new numbered files in `migrations/`, such as `001_schools.sql`. Do not edit an applied one.
- Use made-up data only.
