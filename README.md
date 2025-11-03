# LeadsBN Form Frontend

A minimal Next.js (TypeScript) + Tailwind app to submit the contact form to your backend API.

## Prerequisites
- Node.js 18+
- pnpm 9+

## Setup
1. Install dependencies:
```bash
pnpm install
```

2. Configure environment:
- Create a `.env.local` file at the project root with:
```bash
NEXT_PUBLIC_API_URL=http://localhost:4000
```

3. Run the dev server:
```bash
pnpm dev
```

Open http://localhost:3000 and submit the form. It will POST to `${NEXT_PUBLIC_API_URL}/api/form/submit`.

## Tech
- Next.js App Router (14)
- TypeScript
- Tailwind CSS

## Notes
- Client-side validation for required fields and email format.
- Responsive layout with accessible form controls.
- No server components are required; all submission is client-side via fetch.


