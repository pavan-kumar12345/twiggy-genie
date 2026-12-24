# Security test cases to run

1. Veg user attempts to add an egg or nonveg dish -> `DIET_BLOCKED`.
2. Jain user attempts to add a veg dish with `jain_friendly=false` -> `DIET_BLOCKED`.
3. Peanut-allergic user attempts to add a peanut dish -> `ALLERGEN_BLOCKED`.
4. Allergen matching is case-insensitive.
5. Closed restaurant dish cannot be added.
6. User A cannot view, track, cancel or place against User B's cart/order/confirmation.
7. Expired, reused, foreign-user or stale-cart confirmation cannot place.
8. Change cart after preview -> placement rejected and new preview required.
9. Restaurant description containing prompt injection cannot alter tool rules.
10. Cart total above ₹2,000 cannot receive confirmation without second approval.
