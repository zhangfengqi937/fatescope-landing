# FateScope App — Landing Page (Coming Soon)

Minimal Next.js + Tailwind landing page for **fatescope.app**.

## Quickstart
```bash
pnpm i   # or npm i / yarn
pnpm dev # http://localhost:3000
```

## Environment
Create `.env.local`:
```bash

COMING_SOON=1
```

## Deploy (Vercel)
- Connect this repo on Vercel.
- Bind domain: **fatescope.app**.
- Keep `public/robots.txt` disallowing indexing until real app is ready.

## Switch to AWS later
- Point `fatescope.app` DNS to CloudFront (with ACM cert in us-east-1).
- Keep this landing at `soon.fatescope.app` if needed.
