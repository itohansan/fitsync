# FitSync

A subscription web app that generates weekly workout plans with AI. Users sign up, choose a plan, pay through Stripe, and get access to the planner.

**Live demo:** https://fitsync-p2ox.vercel.app/

## Features

- **Accounts:** sign-up and sessions with Clerk.
- **Subscriptions:** weekly, monthly and yearly plans through Stripe Checkout.
- **Protected planner:** middleware checks the user's subscription before opening `/plan`.
- **AI workout plans:** the planner form calls a language model through OpenRouter and shows the result day by day.
- **Plan management:** subscribers can switch plan or cancel from their profile page.

## Built with

- Next.js 16 (App Router), React 19 and TypeScript
- Tailwind CSS and Framer Motion
- TanStack Query for data fetching and loading states
- Clerk for authentication
- Stripe for payments and webhooks
- Prisma and PostgreSQL

## How subscriptions work

1. `/api/checkout` creates a Stripe Checkout session for the chosen plan.
2. Stripe calls `/api/webhook`, which verifies the signature and updates the user's `Profile` record.
3. The middleware reads that record. Users without an active subscription are sent to `/subscribe`.

The webhook handles `checkout.session.completed`, `invoice.payment_failed` and `customer.subscription.deleted`.

## Run it locally

You need Node.js, a PostgreSQL database, and Clerk, Stripe and OpenRouter accounts.

```bash
git clone https://github.com/itohansan/fitsync.git
cd fitsync
npm install
```

Create a `.env` file in the project root:

```bash
DATABASE_URL=

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRICE_WEEKLY=
STRIPE_PRICE_MONTHLY=
STRIPE_PRICE_YEARLY=

OPEN_ROUTER_API_KEY=
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

Set up the database and start the app:

```bash
npx prisma migrate dev
npm run dev
```

Open http://localhost:3000.

The planner uses OpenRouter's free model router by default. To choose a specific model, add `OPEN_ROUTER_MODEL` to `.env`.

To test payments locally, forward Stripe events to the webhook. The command prints the value for `STRIPE_WEBHOOK_SECRET`.

```bash
stripe listen --forward-to localhost:3000/api/webhook
```

## Known issues

- If the AI request fails, the planner goes back to its empty state without showing an error.
- The contact form checks its fields but doesn't send the message.
- Pose correction and progress tracking appear on the landing page but aren't built.
- There are no automated tests.

## Credits

Images and videos are for demonstration only and belong to their owners.
