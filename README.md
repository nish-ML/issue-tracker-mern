# Smart Issue & Maintenance Tracker

Full-stack MERN (MongoDB, Express.js, React.js, Node.js) application to create, filter, update, and delete campus or maintenance issues.

## Tech Stack
- Frontend: React.js (Vite), Axios
- Backend: Node.js, Express.js, CORS, dotenv
- Database: MongoDB Atlas with Mongoose
- AI Tool: Code0 VS Code Extension (frigga.code0)

## Folder Structure
- client/src/App.jsx - React UI, validation, status/priority filters, and CRUD actions
- server/models/Issue.js - Mongoose schema and field validations
- server/routes/issueRoutes.js - REST API endpoints (GET, POST, PUT, DELETE)
- server/.env.example - Sample environment variables
- server/server.js - Express server and MongoDB connection
- screenshots/ - Application, Code0, and backend screenshots

## Setup and Run
1. Backend:
   cd server
   npm install
   Create .env with PORT=5000 and MONGO_URI=<your_mongodb_uri>
   node server.js

2. Frontend:
   cd client
   npm install
   npm run dev
   Open http://localhost:5173/

## Screenshots
- Dashboard: screenshots/app-dashboard.png
- Filtering & Status Updates: screenshots/app-filtering.png
- Code0 in VS Code: screenshots/code0-usage.png
- Backend & Database: screenshots/backend-mongodb.png

## Testing & Known Limitations
- Tested form validation, issue creation, MongoDB persistence on reload, status updates, filters, and deletion.
- Known limitations: No authentication yet; runs locally on ports 5173 and 5000.

## AI Development Experience (Code0)
1. Mongoose Schema: Used Code0 to draft the Issue schema and enums; manually verified required fields and status/priority values in server/models/Issue.js.
2. Express CRUD Routes: Used Code0 to structure REST endpoints and query filters; verified HTTP status codes and error handling in server/routes/issueRoutes.js.
3. React UI & State: Used Code0 to help build form handling, filters, and status updates; tested validation, reload persistence, and delete actions in the browser.
4. Environment & DB Setup: Used Code0 to structure .env loading and Atlas connection flow; verified .env is gitignored and no secrets are committed.
