# OctoFit Tracker architecture

OctoFit Tracker is a three-tier application for a school fitness program. The starter code includes API contracts and intentionally incomplete implementation points so you can use GitHub Copilot agent mode in a test-driven loop.

![Three-tier OctoFit architecture](../.github/images/octofit-architecture.svg)

## Tier boundaries

- **Presentation tier**: React 19, Vite, React Router, Bootstrap, and a shared API client in `octofit-tracker/frontend/src`.
- **Logic tier**: Express and TypeScript routes/services in `octofit-tracker/backend/src` expose `/api/*` behavior on port `8000`.
- **Data tier**: Mongoose models and seed data in `octofit-tracker/backend/src/models` and `src/scripts/seed.ts` persist to MongoDB on port `27017`.

## Ports and environment rules

- MongoDB: `27017`
- Express API: `8000`
- Vite frontend: `5173`
- The browser calls relative `/api` paths. Vite proxies them to `http://localhost:8000`, so the unauthenticated API port stays private in Codespaces. `VITE_API_BASE_URL` can override the base URL.

## API contract

| Capability | Method and path | Expected behavior |
| --- | --- | --- |
| Activity tracking | `GET /api/activities`, `POST /api/activities` | List and create valid activity records. POST accepts `userId`, `teamId`, `type`, and `minutes`; `userId` and `teamId` must be well-formed IDs for an existing user and team; otherwise respond with a deliberate 4xx (never a 500 from a cast error). A created activity stores the submitted `user`, `team`, `type`, and `minutes` plus computed `points` and `occurredAt`. |
| Teams | `GET /api/teams`, `POST /api/teams` | List and create teams with members. Created and listed teams keep the submitted `name` and `mascot`. Reject a team without a name with `400`. |
| Leaderboard | `GET /api/leaderboard` | Return teams ordered by the sum of their activity points, highest first. Each entry has `teamName`, `totalPoints`, and a 1-based `rank`. |
| Workout suggestions | `GET /api/workouts/suggestions/:userEmail` | Recommend workouts from recent activity patterns for the matching seeded user's email address. The first suggestion's `focus` matches that user's goal or recent activity, with a `reason` explaining why. An email with no matching user returns a deliberate 4xx (for example, `404`). |

## Implementation decisions

Implementation decisions:

- Presentation tier decision: Keep the existing React pages and shared API client.
- Logic tier decision: Keep request validation and business behavior in Express services.
- Data tier decision: Keep Mongoose models and MongoDB.
- Activity tracking approach: Require an existing user and team; award one point per workout minute.
- Team management approach: Create and list teams with their submitted member IDs.
- Leaderboard approach: Sum activity points by team, sort highest first, and assign 1-based ranks.
- Workout suggestions approach: Prefer workouts matching the user's goal, then recent activity, and explain each recommendation.

## Test plan

Run these checks and use failures to locate the affected tier:

- Backend tests: `npm test --prefix octofit-tracker/backend` (data models, seed behavior, API behavior, and the one-point-per-minute rule).
- Frontend tests: `npm test --prefix octofit-tracker/frontend` (API rendering and loading, empty, and error states).
- Backend build: `npm run build --prefix octofit-tracker/backend` (TypeScript errors in backend code).
- Frontend build: `npm run build --prefix octofit-tracker/frontend` (frontend TypeScript errors or production bundle errors).

Latest verification: all backend and frontend tests and both builds passed.
