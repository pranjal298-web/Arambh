# Arambh (आरंभ) — Military-to-Civilian Career Transition Platform

> **From Battlefield to Boardroom**: Empowering Indian Armed Forces veterans with AI-assisted military skill translation, civilian-ready executive resumes, corporate job matching, mentorship, and family transition support.

---

## 📌 Overview

**Arambh** is a full-stack platform purpose-built for veterans and service personnel transitioning from the Indian Armed Forces (Army, Navy, Air Force) into civilian corporate careers. Military careers build extraordinary operational excellence, strategic leadership, crisis management, and technical discipline — but translating military operational terminology (MOS/corps/ranks) into corporate competencies is often a major hurdle.

Arambh bridges this gap by translating defense experience into civilian skill graphs, generating professional resumes and STAR interview stories, connecting veterans with veteran-friendly corporate employers, and providing comprehensive family transition support.

---

## 🚀 Key Features

### 🎖️ 1. Military Skill Translator & Radar Analysis
- Converts military responsibilities (tactical communications, battalion operations, logistics, high-stress crisis management) into corporate equivalents.
- Interactive **5-dimension skill radar chart** visualizing technical, leadership, operational, crisis management, and logistics proficiencies.
- Quantifiable business-impact metrics derived from military command scope.

### 📄 2. Executive Resume & LinkedIn Generator
- Converts military service records into professional civilian resumes.
- Export civilian resumes directly as **PDF** (via jsPDF) or clean JSON.
- Generates polished corporate summaries, LinkedIn headlines, and "About" profiles.

### 🎯 3. Career Hub & Job Discovery
- Curated opportunities with veteran-friendly enterprise employers (e.g., Tata Group, Mahindra Logistics, Amazon India, Larsen & Toubro).
- Job application tracking, status updates, and alignment scoring against the veteran's profile.
- Career path roadmap generator with milestone checklists and completion tracking.

### 💼 4. STAR Story & Interview Simulator
- Formulate behavioral interview answers using the **STAR framework** (Situation, Task, Action, Result).
- Practice questions covering corporate transition, behavioral leadership, and operational scale.
- Transition readiness quizzes and confidence scoring.

### 🤝 5. Mentorship & Peer Community
- Connect with corporate leaders, veteran alumni (e.g., retired Colonels, Wing Commanders now in VP/Director roles), and industry specialists.
- Direct mentorship requests and scheduling.
- Peer-to-peer buddy system and community support groups.

### 🏡 6. Family Transition Hub
- Comprehensive resources supporting spouses and families through relocation, community integration, and lifestyle shifts.
- Built-in **privacy & consent controls** allowing veterans to selectively share profiles and transition data.

### 🏢 7. Employer Portal
- Dedicated corporate recruiter interface to discover pre-vetted, verified veteran talent.
- Filter candidates by rank, corps, years of service, target roles, and verified credentials.
- Post veteran-friendly job listings and manage candidate pipelines.

### 🛡️ 8. Digital Credential Verification
- Simulated tamper-evident credential verification with unique verification codes and badges.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Routing**: [React Router v6](https://reactrouter.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Data Visualization**: [Recharts](https://recharts.org/) (Radar charts, analytics)
- **PDF Generation**: [jsPDF](https://github.com/parallax/jsPDF)
- **HTTP Client**: [Axios](https://axios-http.com/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/) (ES Modules)
- **Framework**: [Express 4](https://expressjs.com/)
- **Database & ORM**: [Prisma ORM](https://www.prisma.io/) with [SQLite](https://www.sqlite.org/)
- **Security**: [Helmet](https://helmetjs.github.io/), [CORS](https://github.com/expressjs/cors), [express-rate-limit](https://github.com/express-rate-limit/express-rate-limit)
- **Authentication**: [JSON Web Tokens (JWT)](https://jwt.io/) + [bcryptjs](https://github.com/dcodeIO/bcrypt.js)
- **Validation**: [Zod](https://zod.dev/)

---

## 📁 Project Structure

```text
Arambh/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma        # Database schema (User, VeteranProfile, Skill, Job, etc.)
│   │   ├── seed.js              # Comprehensive demo seed data
│   │   └── dev.db               # SQLite database file
│   ├── src/
│   │   ├── controllers/         # Request handling logic
│   │   ├── middleware/          # JWT auth, error handling, rate limiting
│   │   ├── routes/              # Express API route declarations
│   │   ├── services/            # Business & AI simulation services
│   │   ├── validators/          # Zod request validation schemas
│   │   ├── app.js               # Express application configuration
│   │   └── server.js            # Server entrypoint
│   ├── .env                     # Backend environment configuration
│   └── package.json
│
├── frontend/
│   ├── public/                  # Static assets and favicons
│   ├── src/
│   │   ├── components/          # Reusable UI widgets & protected route wrapper
│   │   ├── context/             # React Context (Auth, Notifications)
│   │   ├── layouts/             # App layout with responsive navigation
│   │   ├── pages/               # Views (Landing, Dashboard, Profile, Career, Family, Employer, Settings)
│   │   ├── services/            # Axios API clients
│   │   ├── utils/               # Formatting, helpers, and PDF exporter
│   │   ├── App.jsx              # Application route tree
│   │   └── main.jsx             # React DOM root entry
│   ├── .env                     # Frontend environment configuration
│   ├── vite.config.js           # Vite dev server & API proxy config
│   └── package.json
│
├── .env.example                 # Root environment template
├── package.json                 # Monorepo orchestration scripts
└── README.md                    # Project documentation
```

---

## 🚦 Getting Started

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### 1. Clone & Install Dependencies

From the project root:

```bash
npm install
```

*(This automatically installs root dependencies and sets up the workspaces).*

### 2. Configure Environment Variables

The project comes pre-configured with local defaults, but you can customize environment files if needed:

- **`backend/.env`**:
  ```env
  NODE_ENV=development
  PORT=5001
  DATABASE_URL="file:./dev.db"
  JWT_SECRET="arambh_super_secret_jwt_key_hackathon_2026_pune"
  CORS_ORIGIN="http://localhost:5173"
  AI_SIMULATION_MODE=true
  ```

- **`frontend/.env`**:
  ```env
  VITE_API_PROXY=http://localhost:5001
  ```

### 3. Database Migration & Seed

Initialize the SQLite database and populate realistic demo profiles, jobs, courses, and mentors:

```bash
cd backend
npx prisma generate
npm run db:seed
cd ..
```

### 4. Run Full Stack

Start both the Backend API and Frontend Vite dev server concurrently with one command:

```bash
npm run dev
```

Once started:
- 🌐 **Frontend Application**: [http://localhost:5173](http://localhost:5173)
- 📡 **Backend API**: [http://localhost:5001](http://localhost:5001)
- 🩺 **Health Check**: [http://localhost:5001/api/health](http://localhost:5001/api/health)

---

## 🔑 Demo Accounts

Use any of the pre-seeded accounts to explore the platform:

| Role | Email | Password | Name / Description |
| :--- | :--- | :--- | :--- |
| **Veteran** | `arjun@arambh.demo` | `Demo1234!` | Major Arjun Singh (Retd.), Corps of Signals |
| **Employer** | `recruiter@tatagroup.demo` | `Demo1234!` | Vikram Mehta (Tata Group Veteran Talent) |
| **Employer** | `careers@mahindralogistics.demo` | `Demo1234!` | Pooja Deshmukh (Mahindra Logistics HR) |
| **Employer** | `talent@amazonindia.demo` | `Demo1234!` | Ritika Sharma (Amazon India Talent) |
| **Admin** | `admin@arambh.demo` | `Demo1234!` | Arambh System Administrator |

---

## 📡 API Reference Overview

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/health` | `GET` | Health check and simulation mode status |
| `/api/auth/register` | `POST` | Create a new user account |
| `/api/auth/login` | `POST` | Authenticate and obtain JWT token |
| `/api/auth/me` | `GET` | Retrieve authenticated profile |
| `/api/veterans/me` | `GET` / `PUT` | Read and update veteran profile |
| `/api/skills` | `GET` / `POST` | Manage translated civilian competencies |
| `/api/resumes` | `GET` / `POST` | Manage generated civilian resumes |
| `/api/career/jobs` | `GET` | Discover veteran-friendly jobs |
| `/api/career/applications` | `GET` / `POST` | Track and submit job applications |
| `/api/career/roadmap` | `GET` / `POST` | Career roadmap milestones & progress |
| `/api/mentors` | `GET` | List available veteran & industry mentors |
| `/api/mentorship-requests`| `POST` | Submit mentorship inquiry |
| `/api/employers` | `GET` | List registered veteran-friendly employers |
| `/api/credentials` | `GET` / `POST` | Manage tamper-evident credentials |
| `/api/family` | `GET` / `PUT` | Family transition resources and consent controls |

---

## 📜 Available Scripts

| Script | Command | Purpose |
| :--- | :--- | :--- |
| `npm run dev` | `concurrently ...` | Runs both backend and frontend servers simultaneously |
| `npm install` | `npm install` | Installs dependencies across root and workspaces |
| `npm run install:all` | `npm install ...` | Recursively installs dependencies for root, backend, frontend |
| `npm run setup:backend`| `cd backend && npm run db:seed` | Seeds database with demo data |
| `cd backend && npx prisma studio` | `prisma studio` | Opens visual database explorer in browser |
| `cd frontend && npm run build` | `vite build` | Builds frontend for production |

---

## 📄 License

This project was developed for the Arambh Veteran Career Initiative. All demo profiles, companies, and listings in the demonstration database are fictional and simulated for illustration purposes.
