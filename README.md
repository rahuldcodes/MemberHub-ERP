# MemberHub ERP — Membership Management & ERP System

A full-stack **Enterprise Resource Planning (ERP) and Membership Management** web application built with **Node.js, Express.js, PostgreSQL (Neon DB), Vite, and Tailwind CSS**. MemberHub ERP streamlines user authentication, member records, and organizational workflows through a secure REST API backend and a responsive modern frontend.

---

## Key Features

- **Secure JWT Authentication:** User registration, login, password hashing (`bcrypt`), and protected routes powered by JSON Web Tokens (`authMiddleware.js`).
- **Cloud PostgreSQL Persistence:** Connected to **Neon Serverless PostgreSQL** using the `pg` driver with SSL verification (`sslmode=verify-full`).
- **Modular REST API Architecture:** Clean separation of server entry point (`index.js`), route handlers (`routes/`), and middleware.
- **Responsive Modern Frontend:** Fast Vite-powered UI styled with Tailwind CSS for seamless desktop and mobile usage.
- **Environment-Based Secret Management:** Sensitive database URLs and JWT secrets are externalized via `.env` (gitignored) with a public `.env.example` template.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Backend** | Node.js (ES Modules), Express.js, JWT (`jsonwebtoken`), `bcrypt` / `bcryptjs`, CORS, `dotenv` |
| **Database** | PostgreSQL (Neon Cloud DB) via `pg` |
| **Frontend** | HTML5, JavaScript (ES6+), Vite, Tailwind CSS, PostCSS, ESLint |
| **Tooling** | npm, IntelliJ IDEA, Git & GitHub |

---

## Project Structure

```text
memberHub/
├── .gitignore
├── README.md
├── backend/
│   ├── routes/
│   │   └── authRoutes.js        # Authentication & protected endpoints
│   ├── .env.example             # Sample environment variables template
│   ├── index.js                 # Express server entry point (Port 5000)
│   └── package.json
└── frontend/
    ├── public/
    ├── src/                     # Frontend application source code
    ├── index.html
    ├── tailwind.config.js
    ├── vite.config.js
    └── package.json