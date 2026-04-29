# Habit Tracker PWA

## Project Overview
This is a mobile-first Progressive Web App for tracking daily habits. Users can create an account, log in, manage habits (create, edit, delete), and track their daily completion streaks.

## Setup Instructions
1. Clone the repository
2. Run `npm install` (or `npm install --legacy-peer-deps` if using React 19)
3. Ensure Playwright browsers are installed with `npx playwright install`

## Run Instructions
- Run the development server with `npm run dev`
- Build the project with `npm run build`
- Start the production server with `npm run start`

## Test Instructions
We use Vitest for unit and integration testing, and Playwright for E2E testing.
- Unit Tests: `npm run test:unit`
- Integration Tests: `npm run test:integration`
- E2E Tests: `npm run test:e2e`
- All Tests: `npm run test`

## Local Persistence Structure
The app uses `localStorage` for all persistence to remain purely client-side without external databases.
- `habit-tracker-users`: Stores an array of registered users containing `id`, `email`, `password`, and `createdAt`.
- `habit-tracker-session`: Stores the active session data (`userId`, `email`). If null, no user is logged in.
- `habit-tracker-habits`: Stores the user's habits containing `id`, `userId`, `name`, `description`, `frequency` ('daily'), `createdAt`, and `completions` (an array of YYYY-MM-DD date strings).

## PWA Implementation
PWA support is achieved via:
- `public/manifest.json`: Defines the web app metadata, colors, and icons (`icon-192.png`, `icon-512.png`).
- `public/sw.js`: A Service Worker that installs and caches the app shell routes (`/`, `/manifest.json`) using the Cache API. It intercepts fetch events to serve from cache or fall back to `/` (for navigation requests) if offline, preventing a hard crash.
- `PwaRegister`: A client-side component rendered in `RootLayout` that registers `sw.js` on window load.

## Trade-offs and Limitations
- **Security**: Passwords and session details are stored in plain text in `localStorage`, which is highly insecure for real-world applications. A remote backend with JWTs/cookies should be used in production.
- **Persistence limits**: Data is strictly bound to the user's current browser. Clearing site data will wipe all accounts and habits.
- **Date/Timezones**: Completions currently rely on local system time. Time zone changes may cause minor day-boundary inconsistencies.
- **Service Worker**: The current strategy is a basic cache-first approach for the app shell, but it doesn't dynamically cache all assets required for a full offline experience.

## Required Test File Mapping
- `tests/unit/slug.test.ts`: Verifies `getHabitSlug` logic (lowercasing, trimming spaces, handling non-alphanumeric characters).
- `tests/unit/validators.test.ts`: Verifies `validateHabitName` logic (empty strings, length limits, and returning trimmed values).
- `tests/unit/streaks.test.ts`: Verifies `calculateCurrentStreak` (streak counting, gap detection, duplicate handling).
- `tests/unit/habits.test.ts`: Verifies `toggleHabitCompletion` (adding/removing dates cleanly without mutating the original object).
- `tests/integration/auth-flow.test.tsx`: Verifies the UI behavior of `SignupForm` and `LoginForm` alongside `storage` session handling.
- `tests/integration/habit-form.test.tsx`: Verifies `HabitForm` and `HabitList` components (validating, creating, editing, deleting with confirmation, and marking completion).
- `tests/e2e/app.spec.ts`: End-to-end tests verifying the routing contract (auth protection), full habit creation flow, persistence across reloads, and basic offline shell loading.
