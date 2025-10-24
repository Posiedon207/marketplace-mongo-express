# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

Project overview
- Backend for a simple marketplace. Stack: Node.js, Express 5, MongoDB (Mongoose), JWT auth, input validation via express-validator.

Commands
- Setup env file
  - POSIX: cp .env.example .env
  - PowerShell: Copy-Item .env.example .env
- Install deps: npm install
- Run dev (with nodemon): npm run dev
- Start server: npm start
- Lint: not configured
- Tests: not configured (npm test exits). Running a single test is not applicable until a test runner is added.

Environment
- Required variables (see .env.example):
  - MONGODB_URI (e.g., mongodb://localhost:27017/marketplace)
  - JWT_SECRET (non-empty string used for signing tokens)
  - PORT (optional, defaults to 3000)

Backend architecture
- Entry point: src/server.js
  - Loads env, sets up CORS, request logging (morgan), JSON parsing.
  - Mounts route modules under /api/auth and /api/products.
  - Serves frontend static files from web/dist/ and handles SPA routing.
  - Global 404 and error handlers.
  - Connects to MongoDB via src/config/db.js and starts HTTP server on PORT.
- Database: src/config/db.js
  - Connects with mongoose.connect(uri). Process exits on connection failure.
- Models (Mongoose schemas)
  - src/models/User.js: email (unique, indexed, lowercase), password (hashed), name; timestamps enabled.
  - src/models/Product.js: title, description, price (>= 0), seller (ref User); timestamps enabled.
- Auth middleware: src/middleware/auth.js
  - Expects Bearer JWT in Authorization header; verifies with process.env.JWT_SECRET; sets req.user = { id }.
- Routes
  - Auth (src/routes/auth.js)
    - POST /api/auth/register: email + password (+ optional name); validation via express-validator; creates user; returns JWT and user summary.
    - POST /api/auth/login: email + password; returns JWT and user summary.
    - GET /api/auth/me: requires auth middleware; returns current user summary.
  - Products (src/routes/products.js)
    - Public: GET /api/products (list; populates seller email/name), GET /api/products/:id, HEAD /api/products (x-total-count), OPTIONS /api/products.
    - Authenticated: POST /api/products (creates with seller from req.user), PUT/PATCH /api/products/:id (updates), DELETE /api/products/:id.
- Controllers
  - src/controllers/authController.js: register/login/me business logic; password hashing via bcrypt; JWT via jsonwebtoken.
  - src/controllers/productController.js: CRUD, HEAD, and OPTIONS handlers; uses express-validator for create; PUT overwrites, PATCH merges.
- Validation
  - express-validator is applied in route definitions for auth and product creation.
- Error handling
  - Centralized 500 handler logs errors server-side and returns { message: 'Server error' }.

Frontend architecture (web/)
- Entry: web/src/main.jsx renders App wrapped in BrowserRouter.
- App (web/src/App.jsx)
  - AuthContext provides user state and login/register/logout methods.
  - JWT stored in localStorage; auto-fetches /api/auth/me on mount if token exists.
  - Routes: / (Home), /login, /register, /products/:id (ProductDetail), /new (NewProduct).
- API helper (web/src/api.js)
  - Wraps fetch; auto-attaches Bearer token for authenticated requests.
  - Reads VITE_API_URL env var (defaults to http://localhost:3000).
- Components
  - Header (web/src/components/Header.jsx): navbar with login/register or user avatar dropdown.
  - ProductCard (web/src/components/ProductCard.jsx): card for product grid.
  - ProductForm (web/src/components/ProductForm.jsx): form for creating/editing products.
- Pages
  - Home: lists products in grid; fetches from GET /api/products.
  - Login/Register: auth forms; navigate to / on success.
  - NewProduct: auth-gated form; creates product via POST /api/products.
  - ProductDetail: shows product; owner can delete.
- Styling: Tailwind + DaisyUI (corporate theme by default).

Notes for future improvements (non-blocking)
- Add linting (e.g., ESLint + Prettier) and wire npm run lint.
- Add a test runner (e.g., Jest) with npm test and document how to run a single test.
