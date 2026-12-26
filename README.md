# Google Computer Classes

Next.js frontend for the training centre in Jhumri Telaiya. Use Node 22, run `npm ci` and `npm run dev`, then open http://localhost:3000.

## Publishing information

The public site uses the 22 course titles provided by the centre. Edit `src/lib/catalog.ts` for course topics, practice exercises and learning guides. Exercises are study suggestions. Check the course content with instructors before publishing it as an official syllabus.

Business information in `src/constants/app.ts` was checked against [the Google listing](https://share.google/41iGzLf4xYuSEDeBO) on 26 December 2026. The rating is a dated snapshot. The centre photo in `public/kandhway-complex.jpg` comes from that listing. The sign shows the directors and roles. The Java course information comes from the owner’s 2 August 2026 announcement. The laptop artwork is an original AI-generated illustration. The logo was supplied by the centre.

The site links to Google for current hours, photos and reviews. Confirm fees, durations and batch schedules directly with the centre. Enquiries are prepared in the browser and require the visitor to press Send in WhatsApp. No message or application is saved by the site. Verify the messaging account before launch.

## Local tools

The workspace at `/login` is a set of browser-local tools. There is no authentication, student database, certificate registry, payment system or cross-device sync. Keep personal, financial and official records out of these tools. The public site is independent of browser edits. The new local storage key is `gcc.local-workspace.v2`. Older demonstration data is left untouched and is never read by the new version.

## Checks

Run `npm run lint`, `npx tsc --noEmit` and `npm run build`. Serve the build using `npm start`. Development and production output go to `.next` and `.next-build` respectively.

With the server running, use `npm test` or `npm test -- http://127.0.0.1:3001` to check all declared routes and course links.
