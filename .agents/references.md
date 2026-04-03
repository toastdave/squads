# Agent References

## Product
- `docs/prds/*`
- `docs/prds/implementation-roadmap.md`

## Runtime And Tooling
- Canonical docs: `https://bun.com/docs`
- Preferred local skill: `bun`

## Auth
- Canonical docs: `https://www.better-auth.com/docs`
- LLM docs: `https://www.better-auth.com/llms.txt`
- Preferred local skill: `better-auth-best-practices`

## UI And Svelte
- Supporting docs: `https://svelte.dev/docs`
- Preferred local skills: `svelte-code-writer`, `frontend-design`
- Supporting local skill for tokens and system work: `tailwind-design-system`

## Database
- Canonical docs: `https://orm.drizzle.team/llms.txt`
- Supporting docs: `https://www.postgresql.org/docs/current/`
- Preferred local skill: `postgresql-optimization`

## Payments And Connect
- Canonical docs: `https://docs.stripe.com/llms.txt`
- Connect docs: `https://docs.stripe.com/connect.md`
- Marketplace docs: `https://docs.stripe.com/connect/marketplace.md`
- Accounts v2 docs: `https://docs.stripe.com/connect/accounts-v2.md`
- Checkout docs: `https://docs.stripe.com/api/checkout/sessions/create.md`
- Webhook docs: `https://docs.stripe.com/webhooks.md`
- Refund docs: `https://docs.stripe.com/refunds.md`
- Preferred local skill: install a Stripe skill from `skills.sh` and validate it against official Stripe docs before relying on it for Connect flows
- Policy: if the external Stripe skill does not cover Squads marketplace needs well enough, write a repo-local Stripe Connect skill later

## Docker
- Repo sources: `README.md`, `mise.toml`, `compose.yaml`
- Preferred local skill: `docker-expert`
- Optional local skill for Dockerfile optimization: `multi-stage-dockerfile`

## Git
- Preferred local skill: `git-commit`

## Browser Automation
- Preferred local skill: `agent-browser`

## Local Development
- `README.md`
- `mise.toml`
- `compose.yaml`
