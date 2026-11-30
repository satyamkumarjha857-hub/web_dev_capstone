# ExpenseMate

### Track Smarter. Save Better.

ExpenseMate is a full-stack personal finance management application. It helps a registered user record income and expenses, organize transactions, set monthly category budgets, track savings goals, and review financial summaries and reports.

## Features

- **User authentication:** registration and login with hashed passwords and JWT-based authentication.
- **Dashboard:** overview of income, expenses, balance, and recent financial activity.
- **Transaction management:** create, view, update, and delete income or expense records; transaction listing supports filters such as type, category, search, month, and year.
- **Budget management:** create and view monthly category budgets, track spending, and delete budgets.
- **Savings goals:** create, view, update, and delete savings goals, including target amount, current amount, deadline, and status.
- **Reports:** monthly financial summary and month-wise report data.
- **Responsive application pages:** Login, Register, Dashboard, Transactions, Budgets, Goals, and Reports.

## Technology Stack

| Layer | Technology | Use |
|---|---|---|
| Frontend | React 18, Vite | User interface and development server |
| Routing | React Router | Page navigation and protected routes |
| HTTP client | Axios | Frontend-to-backend API requests |
| Charts | Recharts | Report visualizations |
| Backend | Node.js, Express | REST API and application logic |
| Database | MongoDB Atlas | Cloud data storage |
| ODM | Mongoose | MongoDB schemas and queries |
| Authentication | JSON Web Token (JWT) | Protected API access |
| Password security | bcryptjs | Password hashing |
| Styling/icons | CSS, Lucide React | Styling and interface icons |

## Project Structure

```text
ExpenseMate/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Budget.js
│   │   ├── SavingsGoal.js
│   │   ├── Transaction.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── budgetRoutes.js
│   │   ├── goalRoutes.js
│   │   ├── reportRoutes.js
│   │   └── transactionRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env                 # Create locally; do not commit
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── package.json
│   └── vite.config.js
├── screenshots/
├── .gitignore
└── README.md
```

## Requirements

- Node.js and npm
- A MongoDB Atlas account and database connection string
- Git (only if cloning the repository)

## Setup and Run Locally

### 1. Get the project

```bash
git clone YOUR_REPOSITORY_URL
cd ExpenseMate
```

If you already have the project ZIP, extract it and open a terminal in the `ExpenseMate` folder.

### 2. Configure the backend

Open a terminal:

```bash
cd backend
npm install
```

Create a file named `.env` inside the `backend` folder. Add your own values:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173
```

Do not use the example values literally. Use the MongoDB Atlas connection string for your own database and a private random JWT secret. Keep this file private.

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000` by default. To check that the server is responding, open:

```text
http://localhost:5000/api/health
```

A successful health response is:

```json
{
  "status": "ok",
  "app": "ExpenseMate API"
}
```

### 3. Configure and run the frontend

Open a **second terminal** in the project root:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. The Vite development server proxies `/api` requests to the backend at `http://localhost:5000`.

## Environment Variables

| Variable | Purpose |
|---|---|
| `PORT` | Backend port; defaults to `5000` |
| `MONGODB_URI` | MongoDB Atlas connection string; required |
| `JWT_SECRET` | Secret used to sign authentication tokens |
| `CLIENT_URL` | Allowed frontend origin for CORS; defaults to `http://localhost:5173` |

## Database Collections

The application uses MongoDB collections corresponding to these models:

| Collection | Purpose |
|---|---|
| `users` | Registered user account details |
| `transactions` | Income and expense entries |
| `budgets` | Monthly category budgets |
| `savingsgoals` | User savings goals and progress |

## API Documentation

Base URL for local API testing: `http://localhost:5000`.

Protected endpoints require a valid JWT. In Postman, choose **Authorization → Bearer Token** and paste the token returned by the login or registration endpoint.

### Authentication — `/api/auth`

| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | No | Register a user. JSON body: `name`, `email`, `password` (minimum 8 characters). |
| POST | `/api/auth/login` | No | Log in. JSON body: `email`, `password`. |
| GET | `/api/auth/me` | Yes | Get the currently authenticated user's details. |

### Transactions — `/api/transactions`

All transaction endpoints below require authentication.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/transactions` | List the current user's transactions. Optional query filters: `type`, `category`, `search`, `month`, `year`. |
| POST | `/api/transactions` | Create a transaction. JSON body supports `title`, `type`, `category`, `amount`, `description`, and optional `date`. |
| PUT | `/api/transactions/:id` | Update the transaction identified by its MongoDB ID. Send the fields to update as JSON. |
| DELETE | `/api/transactions/:id` | Delete the transaction identified by its MongoDB ID. |

### Budgets — `/api/budgets`

All budget endpoints below require authentication.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/budgets` | List budgets. Optional query parameters: `month` and `year` (default to current month/year). |
| POST | `/api/budgets` | Create or update a category budget. JSON body: `category`, `monthlyLimit`, `month`, `year`. |
| DELETE | `/api/budgets/:id` | Delete a budget by its MongoDB ID. |

### Savings Goals — `/api/goals`

All goal endpoints below require authentication.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/goals` | List the current user's savings goals. |
| POST | `/api/goals` | Create a savings goal. Fields include `title`, `targetAmount`, `currentAmount`, `deadline`, and `status`. |
| PUT | `/api/goals/:id` | Update a goal by its MongoDB ID. |
| DELETE | `/api/goals/:id` | Delete a goal by its MongoDB ID. |

### Reports — `/api/reports`

All report endpoints below require authentication.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/reports/summary` | Get income, expense, balance, and category summary. Optional query parameters: `month`, `year`. |
| GET | `/api/reports/monthly` | Get month-wise report data. Optional query parameter: `year`. |

### Health Check

| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| GET | `/api/health` | No | Check API/server status. |

## Screenshots

The screenshots below are embedded directly so they can be viewed on the GitHub README page. Make sure the image files are committed in the repository at the exact paths shown.

### Application Pages

**Login Page**

![ExpenseMate Login Page](screenshots/Login_page.png)

**Sign Up Page**

![ExpenseMate Sign Up Page](screenshots/SignUp_Page.png)

**Dashboard**

![ExpenseMate Dashboard](screenshots/MainDashboard.png)

**Transactions Page**

![ExpenseMate Transactions Page](screenshots/Transaction_page.png)

**Budgets Page**

![ExpenseMate Budgets Page](screenshots/Budgets_page.png)

**Savings Goals Page**

![ExpenseMate Goals Page](screenshots/Goals_page.png)

**Reports Page**

![ExpenseMate Reports Page](screenshots/Report_Page.png)

### Backend, Database, and API Testing

**Backend Terminal**

![Backend Terminal](screenshots/Backend.png)

**Frontend Terminal**

![Frontend Terminal](screenshots/Frontend.png)

**MongoDB Atlas**

![MongoDB Atlas](screenshots/MongoDB.png)

**Register API**

![Register API](screenshots/POST.png)

**Current User API**

![Current User API](screenshots/Current_user(postman).png)

**Add Transaction API**

![Add Transaction API](screenshots/transaction(Postman).png)

**Transactions List API**

![Transactions List API](screenshots/transaction_list(postman).png)

**Add Budget API**

![Add Budget API](screenshots/Budget(postman).png)

**Budgets List API**

![Budgets List API](screenshots/budget%20list(postman).png)

**Add Savings Goal API**

![Add Savings Goal API](screenshots/add_goal(postman).png)

**Report Summary API**

![Report Summary API](screenshots/report(postman).png)

**Update Transaction API**

![Update Transaction API](screenshots/update_tranaction(postman).png)

**Delete Transaction API**

![Delete Transaction API](screenshots/delete_Transaction(postman).png)

## Security Notes

- Passwords are hashed using bcryptjs before being stored.
- JWT authentication protects user-specific API routes.
- Database credentials and JWT secrets belong in `backend/.env` only.
- Never commit `.env`, access tokens, or database credentials to a public repository.

## Project Information

| Item | Details |
|---|---|
| Project | ExpenseMate |
| Type | Full-stack web application |
| Domain | Personal finance management |
| Frontend | React + Vite |
| Backend | Node.js + Express |
| Database | MongoDB Atlas |

---

**ExpenseMate — Track Smarter. Save Better.**
