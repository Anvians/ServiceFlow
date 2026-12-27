# Security review (Phase 7)

This was a self-review with automated probes, not an independent penetration test.

## Found and fixed

| Issue                                     | Fix                       |
| ----------------------------------------- | ------------------------- |
| Unlimited successful registrations        | 20 per hour per IP        |
| No cap on open bookings per customer      | 10 open upcoming bookings |
| Phone rule accepted mostly spaces         | Requires 10 to 15 digits  |
| Malformed JSON errors echoed request text | Generic message           |

## Also hardened

- A trailing slash in CLIENT_URL no longer breaks CORS.
- A server outage no longer looks like being logged out.
- Crashes show a plain page instead of technical details.

## Checked

Query-operator injection at login, oversized bodies, unsigned, wrong-key and expired
tokens, foreign origins, admin routes as guest and customer, access to other customers'
bookings and notifications, `npm audit` (0 known vulnerabilities on the review date),
and a search for committed connection strings and passwords.

## Known limitations

- The token is in localStorage, so a script injection flaw could read it.
- Logout does not revoke a token; it expires after one day by default.
- No email verification or password reset (both need an email service).
- Registration reveals whether an email already has an account.
- Rate limits are per IP, held in memory, and reset on restart.
- Simultaneous requests could slightly exceed the open-booking cap.
- The frontend's security headers are not configured yet (deployment phase).
