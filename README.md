<div align="center">

# NIELIT-InfoTrack (INFONEXT)

### A modern full-stack learning & competition management platform for NIELIT Delhi

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb)](https://mongodb.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![JWT](https://img.shields.io/badge/Auth-JWT-000000?style=flat-square&logo=jsonwebtokens)](https://jwt.io)
[![Cloudinary](https://img.shields.io/badge/Storage-Cloudinary-3448C5?style=flat-square&logo=cloudinary)](https://cloudinary.com)

[Live Demo](https://github.com/avneeshku21/Nielit-InfoTrack) • [Report Bug](https://github.com/avneeshku21/Nielit-InfoTrack/issues) • [Request Feature](https://github.com/avneeshku21/Nielit-InfoTrack/issues)

</div>

---

## 📖 About

**NIELIT-InfoTrack** (branded as *INFONEXT*) is a comprehensive learning and competition management platform built for **NIELIT Delhi**. It enables admins to manage courses, students to track their learning, and everyone to access results, coding contests, and timetable schedules — all from a single modern interface.

> Built as an internship project by: **Avneesh, Dougoulen, Bhoomika, Aditya, Anjali, Esha, and Nikita**

---

## ✨ Features

### 🎓 Course Management
- Browse all available courses with category filters
- Detailed course pages with thumbnails and descriptions
- **Admin Dashboard** — create, update, and delete courses
- Cloudinary-powered image uploads (JPG/PNG/WebP, 10 MB max)
- Course schedule management with time slots

### 🏆 Coding Contests
- Live contest feed via [Contest Hive API](https://contest-hive.vercel.app/)
- Filter by platform (Codeforces, CodeChef, LeetCode, Atcoder, HackerRank, etc.)
- Real-time status: Live / Upcoming / Ended
- Search and filter by platform or status

### 📊 Results Management
- Student grades by course and batch
- Bar chart grade distribution with Recharts
- Average grade analytics per batch

### 🗓️ Course Schedule
- Create and view timetable entries per course
- Start time, end time, date, and description
- Admin-only creation; all authenticated users can view

### 👤 User Accounts
- Secure registration and login with JWT cookie authentication
- Role-based access: **Admin** (full CRUD) | **User** (read access)
- Profile editing — name, email, phone, education, college, CGPA, social links
- Avatar upload via Cloudinary

### 🛡️ Admin Dashboard
- Modern sidebar layout with dark/light mode toggle
- **Ctrl+K** command palette for quick navigation
- KPI cards — Total Courses, Students, Enrollments, Avg Rating
- Enrollment trends chart (Recharts AreaChart)
- Multi-step course creation wizard
- Grid/List course view with inline Edit, View, Delete actions

### 📬 Contact & Support
- Web3Forms-powered contact form
- Real-time success/error feedback

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Vite 6, React Router v7 |
| **Styling** | Tailwind CSS 3, Open Sans font |
| **State** | React Context API |
| **UI / Animation** | Lucide React, Framer Motion, GSAP |
| **Charts** | Recharts |
| **Forms** | React Hook Form, React Toastify, React Hot Toast |
| **Backend** | Node.js, Express.js (ES Modules) |
| **Database** | MongoDB via Mongoose 8 (Atlas) |
| **Authentication** | JWT (httpOnly cookies) + bcryptjs |
| **File Storage** | Cloudinary (via express-fileupload) |
| **Email / Forms** | Web3Forms |

---

## 📂 Project Structure

```
Nielit-InfoTrack/
│
├── backend/                        ← Node.js / Express REST API
│   ├── controller/
│   │   ├── course.controller.js    ← CRUD + Cloudinary upload
│   │   ├── courseSchedule.controller.js
│   │   └── user.controller.js      ← Register, Login, Profile
│   ├── jwt/
│   │   └── AuthToken.js            ← JWT sign + httpOnly cookie
│   ├── middleware/
│   │   └── authUser.js             ← isAuthenticated, isAdmin
│   ├── models/
│   │   ├── course.model.js         ← Course schema + createdBy
│   │   ├── courseSchedule.model.js
│   │   ├── Result.js
│   │   └── user.model.js           ← User schema + socialLinks
│   ├── routes/
│   │   ├── course.route.js
│   │   ├── courseSchedule.route.js
│   │   ├── result.route.js
│   │   └── user.route.js
│   ├── scripts/
│   │   └── createAdmin.js          ← Seed first Admin account
│   ├── .env.example                ← Environment variable template
│   ├── index.js                    ← Express app entrypoint
│   └── package.json
│
└── frontend/                       ← React SPA (Vite)
    ├── src/
    │   ├── Components/             ← Shared layout (Navbar, Footer, Home, Intro)
    │   ├── config/
    │   │   └── api.js              ← Central API_URL config
    │   ├── context/
    │   │   ├── AuthProvider.jsx    ← Auth global state
    │   │   └── ThemeContext.jsx    ← Dark/Light mode
    │   ├── Dashboard/
    │   │   ├── components/         ← Sidebar, TopBar, DashboardLayout, KPICard…
    │   │   ├── CreateCourse.jsx    ← 4-step course wizard
    │   │   ├── DashboardHome.jsx   ← KPIs + charts
    │   │   ├── MyCourses.jsx       ← Grid/List course management
    │   │   ├── MyProfile.jsx       ← Profile editor
    │   │   └── Update.jsx          ← Course edit with section nav
    │   ├── Home/                   ← Hero, Trending, TechCourse, Creator, Carousel
    │   └── pages/                  ← Route-level pages
    │       ├── About.jsx
    │       ├── AllContests.jsx
    │       ├── Contact.jsx
    │       ├── Courses.jsx
    │       ├── CourseSchedule.jsx
    │       ├── Dashboard.jsx
    │       ├── Details.jsx         ← Course detail page
    │       ├── EditProfile.jsx
    │       ├── Login.jsx
    │       ├── NotFound.jsx        ← 404 page
    │       ├── Register.jsx
    │       ├── Results.jsx
    │       └── UserProfile.jsx
    ├── .env.example                ← Environment variable template
    ├── tailwind.config.js
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- A **MongoDB Atlas** account (free tier works)
- A **Cloudinary** account (free tier works)

### 1. Clone the Repository

```bash
git clone https://github.com/avneeshku21/Nielit-InfoTrack.git
cd Nielit-InfoTrack
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create your environment file:

```bash
cp .env.example .env
```

Fill in your `.env` values:

```env
PORT=4002
MONGO_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/nielit-infotrack?retryWrites=true&w=majority
JWT_SECRET_KEY=your_secure_random_secret_here
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_SECRET_KEY=your_cloudinary_api_secret
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

Seed the first Admin account:

```bash
node scripts/createAdmin.js
```

This creates:
| Field | Value |
|---|---|
| Email | `admin@nielit.gov.in` |
| Password | `Admin@NIELIT123` |
| Role | `Admin` |

> ⚠️ **Change the password** immediately after first login via Edit Profile.

Start the backend:

```bash
node index.js
```

You should see:
```
╔══════════════════════════════════════════╗
║       NIELIT-InfoTrack  Backend          ║
╠══════════════════════════════════════════╣
║  PORT       : 4002                       ║
║  MONGO_URL  : mongodb+srv://...          ║
║  JWT_SECRET : [loaded from .env]         ║
╚══════════════════════════════════════════╝
Cloudinary configured  -> cloud_name: ...
Server running on http://localhost:4002
MongoDB Connected -> cluster0....
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create your environment file:

```bash
cp .env.example .env
```

Fill in your `.env` values:

```env
VITE_API_URL=http://localhost:4002
VITE_WEB3FORMS_KEY=your_web3forms_access_key
```

Start the frontend:

```bash
npm run dev
```

The app opens at **http://localhost:5173**

---

## 🔐 Authentication & Roles

| Role | Capabilities |
|---|---|
| **Admin** | Full CRUD on courses, schedules, results; access to dashboard |
| **User** | View courses, results, contests; edit own profile |

> **Admin accounts** can only be created via the seed script or by promoting a user directly in MongoDB. The public registration form always creates `User` accounts.

### Session Flow

1. Login → JWT signed with `JWT_SECRET_KEY` → stored as `httpOnly` cookie
2. Every protected API request reads the `jwt` cookie
3. Session expires after **7 days**
4. Logout clears the cookie server-side

---

## 🌐 API Endpoints

### Users (`/api/users`)

| Method | Route | Auth | Description |
|---|---|---|---|
| `POST` | `/register` | Public | Register new user (role forced to User) |
| `POST` | `/login` | Public | Login + set JWT cookie |
| `GET` | `/logout` | 🔒 Auth | Clear JWT cookie |
| `GET` | `/myProfile` | 🔒 Auth | Get own profile |
| `PUT` | `/myProfile` | 🔒 Auth | Update own profile + photo |
| `GET` | `/admins` | 🔒 Auth | List all Admin users |

### Courses (`/api/courses`)

| Method | Route | Auth | Description |
|---|---|---|---|
| `GET` | `/allcourses` | Public | List all courses |
| `GET` | `/singleCourse/:id` | Public | Get course by ID |
| `POST` | `/create` | 🔒 Admin | Create course + upload image |
| `PUT` | `/update/:id` | 🔒 Admin | Update course (+ optional new image) |
| `DELETE` | `/delete/:id` | 🔒 Admin | Delete course |
| `GET` | `/myCourse` | 🔒 Admin | List admin's own courses |

### Course Schedule (`/api/courseSchedule`)

| Method | Route | Auth | Description |
|---|---|---|---|
| `POST` | `/create` | 🔒 Admin | Create schedule entry |
| `GET` | `/course/:courseId` | 🔒 Auth | Get schedules for a course |

### Results (`/api/results`)

| Method | Route | Auth | Description |
|---|---|---|---|
| `GET` | `/?course=&batch=` | 🔒 Auth | Get results by course + batch |
| `POST` | `/` | 🔒 Admin | Insert result records |

---

## 🎨 Dashboard Features

The admin dashboard (`/dashboard`) includes:

- **Collapsible sidebar** with icon tooltips when collapsed
- **Dark / Light mode** toggle — persists across sessions
- **Ctrl + K** command palette for instant navigation
- **KPI cards** — Total Courses, Students, Enrollments, Avg Rating
- **Enrollment trends chart** (last 7 days)
- **Quick Actions grid** — Create Course, My Courses, My Profile, Website
- **My Courses** — grid/list view, search, inline Edit/View/Delete
- **Create Course wizard** — 4-step: Basic Info → Media → Details → Publish
- **My Profile editor** — personal info, academic info, social links, password change
- **Course Edit page** — section-nav sidebar, unsaved changes indicator
- **Course Detail page** — hero thumbnail, tabs, sticky summary card

---

## 📸 Screenshots

> Dashboard, Course Details, and Create Course wizard — open the app to explore!

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'feat: add my feature'`
4. Push to your branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 🛡️ Security Notes

- Never commit your `.env` file — it is gitignored
- Use `.env.example` as a template for collaborators
- JWT cookies are `httpOnly` — not accessible via JavaScript
-JWT cookies are `httpOnly` — not accessible via JavaScript

- Admin role cannot be self-assigned via the registration form
- All file uploads are validated for type (JPG/PNG/WebP) and size (10 MB max)

---

## 📄 License

This project is for educational purposes as part of an internship at NIELIT Delhi.

---

<div align="center">

Made with ❤️ by the NIELIT Delhi Internship Team — 2026

**Avneesh · Dougoulen · Bhoomika · Aditya · Anjali · Esha · Nikita**

</div>
