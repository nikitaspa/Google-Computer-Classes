# Google Computer Classes

Next.js, TypeScript, React, Tailwind CSS, React Hook Form, Zod and TanStack Query. The API is in the sibling google-computer-classes-api directory. Start that service first using its README.

## Run locally

Use Node 22. Run `npm ci` on a fresh checkout and `npm run dev`. Open http://localhost:3000. The default API origin is http://127.0.0.1:8000. Override API_ORIGIN before starting the development server or building for production. Next.js forwards /api/v1 and /sanctum/csrf-cookie to Laravel. Set the frontend host and port in the API's SANCTUM_STATEFUL_DOMAINS.

- /contact and /admissions submit to the centre. WhatsApp is an independent alternative that requires the visitor to send their message.
- /register requests student access. An administrator approves the student separately from the admission application.
- /login opens the correct dashboard for the account. /reset-password changes a known password. Forgotten passwords require a centre-assisted reset.
- Certificate verification uses the complete UUID. Files are available only after generation by the Redis worker.
- No browser-local demo records are imported. The initial public course list and guides are bundled for static rendering. TanStack Query reads the active catalogue and published content from Laravel. Keep the bundled catalogue aligned with the API seed file when changing the original public content.
- Existing custom CSS is retained. Tailwind utilities use the tw- prefix with preflight disabled.

## Content

The public catalogue covers the 22 courses supplied by the centre. The course exercises are learning suggestions. Confirm the syllabus with instructors before publishing it as official. The business information in src/constants/app.ts was checked against [the Google listing](https://share.google/41iGzLf4xYuSEDeBO) on 26 December 2026. The centre photo and Java announcement come from the listing. The laptop artwork is AI-generated and the logo was supplied by the centre.

## Checks

Run `npm run lint`, `npx tsc --noEmit` and `npm run build`. Serve production using `npm start`. Development and production output go to `.next-dev` and `.next` respectively. With the web server running use `npm test` or `npm test -- http://127.0.0.1:3001` to check all declared routes and course links.

## Vercel

Use the directory containing this package.json as the project root. Select Next.js and leave the build command and output directory overrides disabled. The production build creates `.next/BUILD_ID`.

Set `API_ORIGIN` to the deployed Laravel HTTPS origin without a trailing slash or `/api/v1`. Add the frontend hostname to Laravel's `SANCTUM_STATEFUL_DOMAINS`. Redeploy after changing the origin because the build embeds it in the rewrites.
