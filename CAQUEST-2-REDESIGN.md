# CAQuest 2.0 redesign plan

The React 19 and Vite client uses React Router, Tailwind, feature services and hooks, and shared components. AuthContext handles the existing local session and Axios adds the bearer token. ThemeContext stores the theme. The Express backend serves Mongoose data through REST and uses Socket.IO for support chat. Guests, students, and admins retain their existing access paths.

| Phase | Routes | Work and checks |
| --- | --- | --- |
| Foundation | All routes | Introduce light and dark tokens, typography, shared component states, responsive navigation, and a route-level loading boundary. Compare the route and access inventory against the baseline. |
| Public | /, /about, /contact, /faq, /blog, /blog/:id, /leaderboard, * | Build the landing page, unify editorial headings and surfaces, and check public navigation, contact submission and feedback, article links, FAQ expansion, ranks, and the 404. |
| Authentication | /login, /register, /forgot-password, /reset-password/:token | Apply a shared authentication presentation and accessible field states. Check redirects, validation, password recovery, and the existing Google entry points. |
| Student | /dashboard, /subjects/:level, /chapters/:subjectId, /questions/:chapterId, /quiz/:chapterId, /progress, /bookmarks, /profile | Add the workspace shell, live dashboard summaries, level navigation, and consistent course, practice, test, analytics, bookmark and account surfaces. Check selected level, protected redirects, answer/quiz behavior, progress, and account forms. |
| Subscription | /subscriptions, /payment/:planId, payment history in /profile | Style live plans, payment instructions, transaction submission, and approval statuses. Check the sale and approval contract with local test responses. |
| Administration | /admin, /admin/students, /admin/payments, /admin/content, /admin/questions, /admin/plans, /admin/chat, /admin/audit-logs | Unify the existing admin navigation, tables, status and action treatments. Check authorization, content controls, approvals, uploads, support and logs without writing production data. |

Email verification, standalone legal pages, and standalone settings have no routes in the baseline. Profile contains the existing account settings. Subject and chapter management share the content page. The baseline has no automated test script. Browser checks use an isolated local API boundary. Public landing statistics are limited to figures verifiable from the shipped application, because global database counts are restricted to admins.

## Review notes

The work is on `feature/caquest-2.0-redesign`. Start with `client/src/styles/` for the color, typography, layout, and motion rules. Shared controls and navigation live in `client/src/shared/components/`. The page changes live under `client/src/features/`, with dedicated layouts for the landing page, authentication, dashboard, and subscriptions. The public directory contains the optimized study photo, local fonts, and their licenses. App.jsx loads pages on demand.

All 30 route patterns match the baseline. The existing access guards, auth context, API services, subscription hooks, backend, and dependencies are unchanged. The landing practice example is separate from recorded student attempts.

## Verification

- The Vite production build and Git whitespace check passed. The entry bundle is 404 kB minified, about 130 kB compressed. The deferred editor bundle still triggers a size warning at 1.57 MB.
- Chrome exercised public, student, and admin routes with local API fixtures. Checks included registration, login, password recovery, contact, role restrictions, level selection, question submission, AI explanations, bookmarks, quiz scoring, transaction submission, and admin approval. Mobile, tablet, desktop, dark theme, keyboard dismissal, and reduced motion were checked.
- ESLint reported 21 errors and 7 warnings, down from 29 errors and 7 warnings on the baseline. The remaining findings include unused variables, hook dependencies, and React Fast Refresh exports. Neither package defines a test script.
- Signing in from a protected question URL lands on the dashboard. This also occurred in a separate baseline checkout. Review this behavior separately from the redesign.
- Browser tests used isolated responses. Live OAuth, email delivery, payment settlement, production database operations, and field Core Web Vitals remain unverified.
