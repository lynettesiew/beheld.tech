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

## What's still a placeholder

This is a front-end build of the design — forms are not yet wired to a real
backend. Before launch:

- **Application form** (`/apply`) needs to post to a CRM (e.g. HubSpot) and
  create a Stripe charge for the $5 reservation fee (SetupIntent/charge, not
  implemented here).
- **Interview scheduling** needs a real Calendly (or similar) embed/link.
- **Payment link** for the remaining membership balance, sent after approval,
  needs to be generated via Stripe.
- **Events page** (`/events`) embeds a Luma calendar via iframe. Swap
  `LUMA_CALENDAR_EMBED_SRC` in `src/app/events/page.tsx` for your real Luma
  calendar's embed URL (found under your calendar's Share settings on Luma).
- Team/board photos in `/about` are placeholder initials — swap in real
  headshots when available.
- The "62 of 100 founding spots claimed" counter on `/membership` is
  hardcoded — wire it to real signup data before launch.

## Deploying

This project deploys to Vercel. Push to `main` (or merge a preview branch) and
Vercel builds and deploys automatically once the project is linked.
