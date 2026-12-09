# beheld.tech

Marketing site and founding-membership application flow for **BeHeld** — a
membership community that turns the playbook of women who've already leveled
up, consulted, and built businesses into a personalized plan, backed by peer
accountability and coach connections.

Built with Next.js (App Router), React, TypeScript, and Tailwind CSS v4.

## Structure

```
src/
├── app/
│   ├── page.tsx                        # Landing page
│   ├── apply/
│   │   ├── page.tsx                    # 3-step application (client component)
│   │   ├── received/page.tsx           # Post-submission status
│   │   └── interview-scheduled/page.tsx
│   ├── welcome/page.tsx                # Post-approval / post-payment welcome
│   ├── membership/page.tsx             # Membership benefits + pricing
│   ├── about/page.tsx                  # Team + board of committee
│   └── globals.css                     # Design tokens (colors, fonts)
└── components/
    ├── Nav.tsx
    └── Footer.tsx
```

## Design system

Colors, type (Fraunces + Inter), and spacing follow the Paper design file
"Noble valley". Tokens live in `src/app/globals.css`:

| Token | Hex | Use |
| --- | --- | --- |
| `bone` | `#F4F0E4` | Page background |
| `ink` | `#1E2117` | Primary text, dark sections, nav |
| `moss` | `#3F5435` | Primary accent — CTAs, success states |
| `sage` | `#7C8F68` | Secondary accent — labels, dividers |
| `ochre` | `#C98A3B` | Warm accent — pending states, secondary CTAs |
| `hairline` | `#DCD5C3` | Borders/dividers on bone |

## Local development

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Backend: application → charge → CRM

The `/apply` flow is wired to a real backend:

1. Steps 1–2 collect profile, goals and plan in client state (no submission
   yet).
2. Step 3 calls `POST /api/create-payment-intent`, which creates a Stripe
   PaymentIntent for $5 with the applicant's data attached as `metadata`, and
   renders Stripe's `PaymentElement` to collect card details (card data never
   touches our server — Stripe Elements handles it directly).
3. On a successful charge, Stripe calls `POST /api/webhooks/stripe`. That
   handler verifies the webhook signature, reads the application data back
   out of the PaymentIntent's metadata, and creates/updates a HubSpot contact
   via `src/lib/hubspot.ts`.

See `.env.local.example` for required environment variables and the HubSpot
setup steps (private app + custom contact properties) needed before the
HubSpot side works. Without `HUBSPOT_ACCESS_TOKEN` set, the webhook logs a
warning and skips HubSpot instead of failing — so the Stripe charge can be
tested independently.

**Still manual, by design** (per the "Form → HubSpot + $5 charge only" scope):
reviewing applications, sending the Calendly link, and charging/crediting the
remaining membership balance all happen from the Stripe/HubSpot dashboards,
not through additional automation here.

## What's still a placeholder

- **Interview scheduling** needs a real Calendly (or similar) embed/link.
- Team/board photos in `/about` are placeholder initials — swap in real
  headshots when available.
- The "62 of 100 founding spots claimed" counter on `/membership` is
  hardcoded — wire it to real signup data before launch.

## Deploying

This project deploys to Vercel. Push to `main` (or merge a preview branch) and
Vercel builds and deploys automatically once the project is linked.
