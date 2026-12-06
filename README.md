# Yumora

Good food. Good mood. Every day. Multi-vendor food marketplace for Nigerian and international meals.

**Stack:** SvelteKit (Svelte 5) · Tailwind · Firebase (Auth, Firestore, Functions, FCM) · Cloudinary · Paystack/Flutterwave · Vercel

## Run
```bash
npm install
cp .env.example .env   # add Firebase keys
npm run dev
```

## Layout
- `src/routes/(customer)`, `(vendor)`, `(rider)`, `admin` – role-based areas in one shared project
- `src/lib` – components, services, types, config
- `firestore.rules` – role-based security rules (vendors cannot edit earnings or payouts; orders are created server-side)
- `functions/` – Paystack webhook (signature check, amount check, idempotent)
- `prototypes/` – clickable UI references for customer, vendor and admin

## Rules to keep
Verify prices and payments on the server. Commission is configured in `platformSettings`, not hardcoded. Every admin action is written to `auditLogs`.

## Auth
Email/password and Google via Firebase Auth. Every new account is a `customer`. To make an admin, set `role: "admin"` on that user in `users/{uid}` in the Firestore console. Vendor and rider roles are granted by the approval workflow (server-side), never by the client. Enable Email/Password and Google in Firebase Console → Authentication.

## Next
Auth and roles → vendor registration and approval → catalogue → cart/checkout/payments → vendor orders → riders and admin.
