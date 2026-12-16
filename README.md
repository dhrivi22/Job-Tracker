# Application Tracker

A small MERN app for students to track internship and job applications, deadlines and progress in one place.

## Features
- Add an application with company, role, deadline and notes
- Move it through Applied, Assessment, Interview, Offer, Rejected
- Filter by status with live counts; delete with confirmation
- Client and server validation with readable error messages

## Technologies
MongoDB, Mongoose, Express 5, Node.js, React, Vite

## Architecture
React (`client/`) → `/api` (Vite proxy) → Express routes → Mongoose model → MongoDB

    server/src/   app.js, server.js, models/, routes/, middleware/
    client/src/   App.jsx, api.js, components/

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/applications?status= | List (optional filter) |
| POST | /api/applications | Create |
| PUT | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Setup and run
Needs Node.js 22+ and MongoDB (local or Atlas).

    cd server
    npm install
    cp .env.example .env     # set MONGO_URI
    npm run dev

In a second terminal:

    cd client
    npm install
    npm run dev              # open http://localhost:5173

## Testing
With MongoDB running: `cd server && npm test`. Seven API tests cover create, validation (including company length), malformed JSON, update, filtering, invalid input and delete. Set `TEST_MONGO_URI` to use another database; **it is dropped by the tests**.

## Screenshot
![Application Tracker](screenshot.png)

## Known limitations
- No login: anyone who can reach the API can read and change the data
- No pagination; filtering and search happen in the browser
- No automated frontend tests
- The production build needs a host or proxy that forwards `/api`


### Code0 activities

### 1. Understanding the Full-Stack Request Flow
* **Prompt used:** `"Explain how a request travels from ApplicationForm.jsx to MongoDB."`
* **How Code0 helped:** Mapped the end-to-end execution path across the React frontend, Vite `/api` proxy, Express router, and Mongoose model.
* **What I checked or fixed:** Manually traced the exact chain in the codebase (`ApplicationForm.jsx` calling `onAdd` → `App.jsx` invoking `api.create` → `api.js` sending `POST /api/applications` → Express route validation → Mongoose `Application` schema enforcement → MongoDB persistence and list refresh).
* **Outcome:** Confirmed how client inputs, validation errors, and response payloads flow across layers before adding new features.

### 2. Search Filter by Company or Role
* **Prompt used:** `"Add a search box that filters applications by company or role."`
* **How Code0 helped:** Generated a case-insensitive search input and filtering logic integrated with the existing application list state.
* **What I checked or fixed:** Tested mixed-case queries, unmatched search terms, and combining text search with active status filter tabs (`Applied`, `Assessment`, `Interview`, `Offer`, `Rejected`) to make sure live counts and filtered results stayed consistent.
* **Outcome:** Users can search by company name or role in real time alongside status filtering.

### 3. Inline Application Editing
* **Prompt used:** `"Let me edit an existing application, using the existing PUT route."`
* **How Code0 helped:** Scaffolded inline edit controls for `company`, `role`, `deadline`, and `notes` wired to `PUT /api/applications/:id`.
* **What I checked or fixed:** Verified that submitting invalid fields keeps the edit form open and surfaces the server validation error, and confirmed that valid edits persist across full page refreshes.
* **Outcome:** Added full in-place editing without duplicating backend routes or losing validation feedback.

### 4. Backend API Validation Test for Company Length
* **Prompt used:** `"Add an API test that rejects a company name over 100 characters."`
* **How Code0 helped:** Wrote a targeted integration test posting a 101-character `company` value and asserting a `400 Bad Request` response.
* **What I checked or fixed:** Verified that the Mongoose schema enforces `maxlength: 100`, ran the full suite with `cd server && npm test` against MongoDB, and temporarily removed `maxlength` to confirm the test reliably fails when the constraint is absent.
* **Outcome:** Expanded the backend test suite to 7 automated API tests covering boundary validation.
