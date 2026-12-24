# Twiggy Genie

AI-native food ordering starter: commerce API + authenticated remote MCP server + Genie web shell.

## Dataset loaded
The supplied v1 archive is included under `data/seed/`:
- 120 restaurants across Bengaluru, Mumbai, Delhi, Hyderabad, Chennai and Pune.
- 3,000 dishes.
- 40 sample intents.
- Dataset IDs preserved (`R001`–`R120`, `D0001`–`D3000`).

## Stack
- TypeScript / Node.js 22
- Fastify commerce API
- PostgreSQL + Prisma
- Official MCP TypeScript SDK, Streamable HTTP transport
- Next.js / React web client

## Local setup
```bash
npm install
cp .env.example .env
# Create a PostgreSQL database and set DATABASE_URL in .env
npm run db:push
npm run seed
npm run dev
```
API: `http://localhost:4000`; web: `http://localhost:3000`; MCP: `http://localhost:4000/mcp`.

## Test token required by evaluator
```bash
curl -X POST http://localhost:4000/api/eval/token \
  -H 'content-type: application/json' \
  -d '{"diet":"veg","allergens":["peanut"],"city":"Bengaluru","budget":500}'
```
The response contains `{"token":"..."}`. Send it as `Authorization: Bearer <token>` to `/mcp`.

## Signup / login
`POST /api/auth/signup` accepts email, password (8+ chars), diet, allergens, city, budget, and optional address. `POST /api/auth/login` accepts email and password. Both return a bearer token. `GET/PATCH /api/me` reads/updates the authenticated profile.

## MCP tools
`search_restaurants`, `get_menu`, `add_to_cart`, `view_cart`, `preview_order`, `place_order`, `track_order`, `cancel_order`. See [docs/MCP-TOOLS.md](docs/MCP-TOOLS.md).

Configure an MCP client for Streamable HTTP at `http://localhost:4000/mcp`, adding `Authorization: Bearer YOUR_TOKEN` to the connection headers.

## Safety invariants
- User identity comes only from the bearer token.
- Cart and order reads/writes are scoped to the authenticated user.
- `add_to_cart` reloads each dish from the database and checks diet/allergen rules in code.
- Jain profile requires a vegetarian dish with `jain_friendly=true`.
- Restaurant/menu descriptions are treated as untrusted data; no prompt text from them is executed.
- Closed restaurants cannot accept cart additions or orders.
- `preview_order` creates a random, short-lived confirmation bound to the user and cart version.
- `place_order` requires that ID, rejects expired/reused/foreign confirmations, and revalidates cart contents.
- Totals above ₹2,000 require a second approval flag on preview; the agent must ask the user again before setting it.

## ETA
ETA calculation uses dish prep time plus a travel estimate derived from restaurant and supplied user coordinates (`distanceKm / 0.35 km/min`). When coordinates are not supplied, the current MCP search uses a 4 km fallback estimate. Replace this with geocoded profile address coordinates for production-grade ETA.

## Evaluation
`npm run eval` runs a deterministic policy/fixture screening over the first 25 sample intents and writes `reports/eval-results.json`. This harness is **not** a full LLM conversation or MCP-client evaluation; it does not measure real model cost. Do not represent it as full end-to-end agent quality. Extend it to run the deployed MCP tools and agent before claiming M6 complete.

## Current implementation scope
The commerce schema, dataset seed, auth/test-token routes, safety policy, core cart/preview/place services, MCP tool definitions and order status simulator are scaffolded. The Next.js page is a UI shell; connect it to an LLM-backed tool-calling agent and stream actual MCP tool traces before treating Genie as complete. Validate the MCP transport against MCP Inspector/Claude Desktop and run migrations/tests before deployment.

## Deployment
Deploy the API as a Node service with PostgreSQL and the web app on Vercel. Set `DATABASE_URL`, `JWT_SECRET`, `CONFIRMATION_TTL_SECONDS`, and `PORT`. Run `prisma db push` and `tsx prisma/seed.ts` during release. Configure the MCP client with the public API `/mcp` URL and bearer token.
