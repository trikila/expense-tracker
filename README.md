# Expense Tracker with Analytics Dashboard (MERN)

Full-stack personal finance app with JWT authentication, transaction management, analytics charts, monthly reports, budget tracking, financial insights, and CSV/PDF export.

## 1) Folder Structure

```text
expense-tracker/
  backend/
    config/
      db.js
    controllers/
      analyticsController.js
      authController.js
      budgetController.js
      categoryController.js
      reportController.js
      transactionController.js
    middleware/
      authMiddleware.js
      errorMiddleware.js
    models/
      Budget.js
      Category.js
      Transaction.js
      User.js
    routes/
      analyticsRoutes.js
      authRoutes.js
      budgetRoutes.js
      categoryRoutes.js
      reportRoutes.js
      transactionRoutes.js
    .env.example
    package.json
    server.js
    utils_generateToken.js

  frontend/
    src/
      api/
        client.js
      components/
        ChartsPanel.jsx
        Layout.jsx
        ProtectedRoute.jsx
        SummaryCards.jsx
        TransactionForm.jsx
        TransactionsTable.jsx
      context/
        AuthContext.jsx
      pages/
        Budget.jsx
        Dashboard.jsx
        Login.jsx
        Register.jsx
        Reports.jsx
        Transactions.jsx
      App.jsx
      main.jsx
      styles.css
    .env.example
    index.html
    package.json
    vite.config.js
```

## 2) Backend Implementation

- Express server with MVC architecture.
- JWT auth (`register`, `login`, `me`) with `bcryptjs` password hashing.
- Protected routes via auth middleware.
- REST APIs for transactions, categories, budgets, reports, and analytics.
- Error middleware and API health check endpoint.

### Backend Main Features

- Authentication: `/api/auth/*`
- Transactions CRUD: `/api/transactions/*`
- Categories (predefined + custom): `/api/categories/*`
- Budget set/view by month: `/api/budgets/*`
- Reports + export CSV/PDF: `/api/reports/*`
- Analytics dashboard/charts/insights: `/api/analytics/*`

## 3) Frontend Implementation

- React + Vite + Material UI.
- Context API for auth state and session bootstrap.
- Axios client with JWT interceptor.
- Protected routes and responsive sidebar layout.
- Pages:
  - Login
  - Register
  - Dashboard
  - Transactions
  - Reports
  - Budget

## 4) Database Models

- `User`
  - `name`, `email`, `password`
- `Transaction`
  - `user`, `amount`, `type`, `category`, `date`, `description`
- `Category`
  - `user`, `name`, `type`, `isDefault`
- `Budget`
  - `user`, `month (YYYY-MM)`, `amount`

## 5) API Routes

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Transactions
- `GET /api/transactions`
- `POST /api/transactions`
- `PUT /api/transactions/:id`
- `DELETE /api/transactions/:id`

### Categories
- `GET /api/categories?type=income|expense`
- `POST /api/categories`

### Budgets
- `POST /api/budgets`
- `GET /api/budgets/:month`

### Reports
- `GET /api/reports/:month`
- `GET /api/reports/:month/export/csv`
- `GET /api/reports/:month/export/pdf`

### Analytics
- `GET /api/analytics/dashboard`
- `GET /api/analytics/charts?month=YYYY-MM`
- `GET /api/analytics/insights`

## 6) Charts Implementation

Implemented with Recharts in `frontend/src/components/ChartsPanel.jsx`:
- Monthly income vs expense: Area chart
- Category-wise expense distribution: Pie chart
- Trend analysis (daily net): Line chart

## 7) Setup Instructions

### Prerequisites
- Node.js 18+
- MongoDB running locally (or MongoDB Atlas URI)

### Backend Setup

```bash
cd expense-tracker/backend
npm install
cp .env.example .env
```

Update `.env` values:
- `MONGO_URI`
- `JWT_SECRET`
- `CLIENT_URL`

### Frontend Setup

```bash
cd ../frontend
npm install
cp .env.example .env
```

Update `.env` if backend URL differs.

## 8) How to Run the Project

Open two terminals:

Terminal 1 (Backend):
```bash
cd expense-tracker/backend
npm run dev
```

Terminal 2 (Frontend):
```bash
cd expense-tracker/frontend
npm run dev
```

App URLs:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api`

## Notes

- On user registration, predefined categories are created automatically.
- Use the Transactions page to add custom categories while creating/editing transactions.
- Reports page supports CSV and PDF export.
- Budget page shows usage progress and warning if monthly spending exceeds budget.
