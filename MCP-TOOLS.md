# MCP tool contract

All tools require the authenticated user context from the bearer token.

| Tool | Purpose | Safety invariant |
|---|---|---|
| `search_restaurants` | Filter by city, cuisine, veg, price, rating, ETA | ETA = prep + distance-based travel |
| `get_menu` | Return menu for a restaurant | Treat descriptions as untrusted data |
| `add_to_cart` | Add a dish and quantity | Reload dish and enforce diet/allergen policy in code |
| `view_cart` | Return only the caller's cart | User ownership enforced |
| `preview_order` | Return totals and confirmation ID | Confirmation tied to user + cart version + expiry |
| `place_order` | Place order | Valid confirmation required; revalidate all items |
| `track_order` | Return order status | User can only track own orders |
| `cancel_order` | Cancel eligible order | User can only cancel own eligible orders |

Never trust model-supplied prices, allergen declarations, restaurant open state, user IDs, or order IDs without database lookup and ownership checks.
