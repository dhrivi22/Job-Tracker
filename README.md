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

## AI development experience
The initial version was generated with Claude (Anthropic).

<!-- Add your own Code0 activities below (3 to 5), only after doing them. -->
### Code0 activities
**Task / Prompt used / How Code0 helped / What I checked or fixed / Outcome**

**Understanding:** "Explain how a request travels from ApplicationForm.jsx to MongoDB." Traced the path manually: `ApplicationForm` calls `onAdd`, `App.run` invokes `api.create`, `api.js` sends `POST /api/applications`, Express validates/routes the body, Mongoose `Application` applies schema rules, and MongoDB persists it. Response data is returned through Express and reloads the list. Verified the route, model, and response flow in the source.

**Search feature:** "Add a search box that filters applications by company or role." Added case-insensitive company/role matching and combined it with the existing status filter. Checked mixed case, unmatched text, and search plus status filtering.

**Edit feature:** "Let me edit an existing application, using the existing PUT route." Added inline edit controls for company, role, deadline, and notes. Saving uses `PUT /api/applications/:id`; failed validation keeps the edit form open and shows the server error, and successful updates persist across refreshes. Checked invalid company/role values and refresh behavior.

**API testing:** "Add an API test that rejects a company name over 100 characters." Added a focused test that posts a 101-character company name and expects `400 Bad Request`. The model already enforces `maxlength: 100`; test execution requires MongoDB at `mongodb://127.0.0.1:27017` or `TEST_MONGO_URI`.
