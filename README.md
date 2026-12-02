# FundPulse — Client

Trust-first crowdfunding platform frontend (Next.js App Router, JavaScript only).

**Website Name:** FundPulse
**Live Site:** https://fundpulse.vercel.app _(update with your deployed URL)_
**Admin Login:** `admin@fundpulse.app` / `Admin@123456`

## Features

- Animated public home with a 3-slide hero, top-6 funded campaigns, testimonial slider, and 3 extra sections.
- Email/password + Google authentication (Better Auth) with JWT stored in `localStorage`.
- Reload-safe, role-based `ProtectedRoute` for Supporter, Creator, and Admin route groups.
- Supporter: explore, contribute, my contributions (pagination), buy credits (Stripe + fallback), payment history.
- Creator: dashboard review (approve/reject), add campaign (MongoDB image upload), my campaigns (update/delete with refund), withdrawals, payment history.
- Admin: dashboard stats, manage users, manage campaigns, withdrawal approvals, reported campaigns.
- MongoDB-backed image uploads for avatars and campaign covers.
- Floating notifications pop-up (newest-first, outside-click close).
- Fully responsive (mobile/tablet/desktop) with Tailwind CSS + DaisyUI + React Icons.

## Stack

- Next.js 14 (App Router) — JavaScript only
- Tailwind CSS + DaisyUI
- React Icons, Swiper, Better Auth

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run lint` — lint

## Env

Copy `.env.local.example` to `.env.local` and fill values (`NEXT_PUBLIC_API_URL`, Better Auth, Google OAuth).