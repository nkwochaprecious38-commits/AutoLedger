# AutoLedger

AI-native accounting software with optional accounting services. Next.js 14 (App Router), TypeScript, Tailwind, Supabase (auth, Postgres, storage, RLS), Gemini, Stripe payment links.

## What is implemented
- **Public site:** homepage (hero, stats, two-ways, trust strip, AI suite, services, help picker, platform, integrations, visibility, customer stories, migration timeline, accountants, CTA, FAQ), pricing (monthly/yearly toggle, services estimator slider, eligibility, add-ons, FAQ), product/company/resource/legal pages, contact and demo forms (saved to `leads`), time-savings calculator.
- **Auth:** sign up, log in, log out, password recovery/reset, middleware-protected `/app/*`.
- **App:** overview (cash, burn, runway, margin, charts), transactions (manual add, CSV import, AI categorization with approve flow), invoices, reports (P&L), AI Chat (grounded in your data), AI Cowork (deterministic subscription detection + AI notes), documents (Supabase Storage), integrations status, billing + usage, settings (profile, accounts, password, notifications).
- **AI safety:** all arithmetic is deterministic (`lib/finance.ts`); the model only categorizes and explains. Credits are enforced server-side per plan (`lib/ai.ts`).
- **Payments:** Stripe Payment Links with `client_reference_id`. A plan is activated **only** by the signed webhook `/api/stripe/webhook`, never by a redirect.

## Not implemented / limitations (be aware)
- Live bank feeds (Plaid), Stripe/Mercury/Brex/Ramp/Gusto sync and QuickBooks import need third-party credentials; the Integrations page labels them "Not yet connected". CSV import works.
- The Scale tier and human accounting services are "talk to us" flows (lead capture), not self-serve checkout.
- Needs `GEMINI_API_KEY`; without it AI routes return a clear error.
- Webhook needs `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `SUPABASE_SERVICE_ROLE_KEY`. Without them payments cannot be confirmed automatically.
- Plan amounts are mapped by Stripe amount ($47/$57/$97 → starter/core/complete); the links must be priced accordingly.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill values.
3. Run `supabase/schema.sql` in the Supabase SQL editor (tables, RLS, signup trigger, storage bucket).
4. In Supabase Auth settings add your site URL and `https://YOUR-DOMAIN/auth/callback` as redirect URL.
5. `npm run dev`

## Stripe
Create a webhook endpoint `https://YOUR-DOMAIN/api/stripe/webhook` for `checkout.session.completed`, and put its signing secret in `STRIPE_WEBHOOK_SECRET`.

## Deploy on Hostinger (Node.js hosting)
1. Hostinger hPanel → Websites → Add website → **Node.js Apps**; connect this GitHub repo (or upload a zip).
2. Framework: Next.js. Node 20+. Build command `npm run build`, start command `npm run start`.
3. Add every variable from `.env.example` under Environment variables (server-only ones must not be prefixed `NEXT_PUBLIC_`).
4. Point your domain at the app and enable SSL. Set `NEXT_PUBLIC_SITE_URL` to the final URL, then redeploy.
Plain static/shared hosting cannot run this app (it needs a Node server).

## Environment variables
See `.env.example`. Server-only: `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`.
