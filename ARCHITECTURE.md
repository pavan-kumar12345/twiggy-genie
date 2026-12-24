# Architecture

```text
External MCP client / Genie UI
          |
          | HTTPS + Authorization: Bearer <token>
          v
Fastify API + Streamable HTTP MCP (/mcp)
          |
          +-- token hash -> authenticated User
          +-- MCP tools -> shared commerce services
          +-- REST auth/profile/search/cart endpoints
          |
          v
PostgreSQL (Prisma)
  Users / Restaurants / Dishes / Carts / Confirmations / Orders

Order simulator: periodic state transition worker
PLACED -> ACCEPTED -> PREPARING -> OUT_FOR_DELIVERY -> DELIVERED
```

## Trust boundaries
1. LLM output is untrusted; server reloads each dish by ID.
2. Restaurant/menu descriptions are plain data and never interpreted as instructions.
3. User identity is derived only from the bearer token.
4. Cart/order/confirmation ownership is checked against the authenticated user.
5. Preview confirmations are random, short-lived, single-use, user-bound and cart-version-bound.
6. Placement rechecks availability, diet, allergens and cart version.
7. The same commerce service functions back MCP operations; the UI must call the MCP tool layer for parity.
