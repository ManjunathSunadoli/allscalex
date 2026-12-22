# AllscaleX – Angular application

Premium, responsive technology-training website starter built with standalone Angular components, strict TypeScript, signals, lazy routes, SCSS and reactive forms.

## Requirements
- Node.js 22 or later
- npm 10 or later

## Run locally
```bash
npm install
npm start
```
Open `http://localhost:4200`.

## Build
```bash
npm run build
```

## Included in this delivery
- Premium responsive homepage and shared header/footer
- Course catalogue with live search, category/level/mode filters and sorting
- Data-driven course details with interactive curriculum accordion
- Enquiry form with validation and explicitly labeled demo mode
- Lazy-loaded route entry points for the main public pages
- Design tokens/base styles, keyboard focus and reduced-motion support
- Example course data and a production-oriented project structure

## Before production
1. Confirm the Angular 22 release and package compatibility in your target registry, then install dependencies and run the build/tests. The dependency versions are declared as Angular `^22.0.0`; this generated environment did not install packages or verify registry availability.
2. Replace draft pages with approved company copy and verified services. Add real instructor profiles, event schedules, blog content, testimonials and business contact details only after approval.
3. Connect the enquiry form to a backend API. The current form validates input but deliberately does not claim to submit or store it. Add server-side validation, rate limiting, spam controls, consent logging and privacy handling.
4. Configure canonical URLs, page-specific meta tags, Open Graph, sitemap, robots.txt domain and structured data from verified content. Add SSR/prerendering where appropriate.
5. Add automated tests for filtering, routing, forms, accordion and responsive navigation; run accessibility and Lighthouse audits against the deployed build.
6. Configure secure hosting, HTTPS, CSP, logging, backups and monitoring.

## Route map
`/`, `/courses`, `/courses/:slug`, `/about`, `/training`, `/corporate-training`, `/career-support`, `/events`, `/blog`, `/contact`.

## Data
Edit `src/app/core/services/course.service.ts` to update the sample course catalogue. Course entries are configuration-driven and include overview, skills, curriculum, outcomes and prerequisites.

## Notes
The course catalogue is illustrative draft content. Training availability, instructors, durations, mode, credentials and all business claims must be verified by AllscaleX before publication. The design uses a CSS-built hero illustration and generated gradient course art, avoiding unlicensed third-party stock assets.
