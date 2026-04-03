# Payments And Marketplace

## Goal

Enable organizers and facilities to run paid leagues with Stripe Connect while the platform takes an application fee.

## MVP scope

- Stripe Connect onboarding for organizations and individual users
- League pricing for free and paid leagues
- Stripe Checkout for paid league joins
- Webhook-driven membership activation and refund tracking

## Requirements

- Paid league publishing is blocked until payout details are ready.
- Membership status is driven by confirmed payment state, not client redirects.
- Payment and refund flows are idempotent and auditable.
- Stripe integration guidance must be validated against official Stripe docs even when a local skill is installed.

## Task breakdown

- Build Stripe Express onboarding entrypoints.
- Add league pricing configuration and seller payment account selection.
- Create checkout sessions with application fees.
- Process Stripe webhooks into local checkout, payment, refund, and membership records.
- Add payout readiness UI and payment audit views.
- Validate the external Stripe skill installed from `skills.sh`; if it does not cover Squads Connect marketplace needs well enough, create a repo-local Stripe Connect skill later.

## Acceptance criteria

- A qualified organizer can complete onboarding and publish a paid league.
- A player can complete checkout and receive active league membership.
- Refunds update local records and membership state.

## Non-goals

- Subscription billing for organizers
- Full merchant-of-record abstraction
