<div align="center">
  <h1>📄 ResumeFlow</h1>
  <p><strong>AI-Powered Resume Optimization & ATS Evaluation Platform</strong></p>

  [![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Express.js](https://img.shields.io/badge/Express-5.2-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
  [![Google Gemini](https://img.shields.io/badge/Google%20Gemini-3.1-8E75B2?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
  [![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15+-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
  [![Drizzle ORM](https://img.shields.io/badge/Drizzle_ORM-0.45-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black)](https://orm.drizzle.team/)
</div>

<br />

---

## 📌 Overview

**ResumeFlow** is an intelligent, full-stack resume analysis platform designed to help job seekers maximize interview callbacks. Powered by **Google Gemini 3.1 AI**, ResumeFlow scans resumes against Applicant Tracking System (ATS) parsing rules, checks keyword alignment against target job descriptions, and provides actionable recommendations to elevate action verbs, structure, and tone.

---

## 📋 Table of Contents

- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [System Architecture & API Endpoints](#-system-architecture--api-endpoints)
- [Project Directory Structure](#-project-directory-structure)
- [Getting Started](#-getting-started)
- [Author & Acknowledgments](#-author--acknowledgments)

---

## ✨ Key Features

- 🎯 **ATS Compatibility Scoring**: Instant evaluation of font readability, section formatting, and parsing errors.
- 🔍 **Targeted Job Matching**: Paste job descriptions to extract missing skills, key phrases, and hard requirements.
- 💡 **AI Action Language Recommendations**: Automatically identifies weak phrasing and converts them into high-impact, quantified bullet points.
- 📊 **Comprehensive Score Breakdown**: Interactive visual radar across 7 metrics: ATS Score, Keywords, Structure, Readability, Tone, Sentiment, and Quantification.
- 📁 **Report History & Dashboard**: Save, review, and manage previous analysis reports with PostgreSQL persistence.
- 🔒 **Dual Authentication Engine**: Seamless Firebase Google OAuth authentication coupled with an instant local development mock login bypass.

---

## 🛠️ Tech Stack

| Domain | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Core** | React 19, TypeScript, Vite | Fast, type-safe SPA client application |
| **UI & Animations** | Vanilla CSS, Motion, Lucide Icons | Premium glassmorphism design system & micro-interactions |
| **Backend API** | Node.js, Express 5 | REST API server & middleware routing |
| **AI Processing** | `@google/genai` (Gemini 3.1 Flash Lite) | Automated resume parsing & JSON analytics generation |
| **Database & ORM** | PostgreSQL, Drizzle ORM | Type-safe schema definition & relational report storage |
| **Auth & Security** | Firebase Auth / Admin SDK, JWT | Secure identity verification & token decoding |

---

## 🔌 System Architecture & API Endpoints

```
[ Client App (React) ] ──(REST API + JWT)──> [ Express Server ] ──> [ Google Gemini AI ]
                                                    │
                                                    └──> [ PostgreSQL Database ]
```

### Core API Endpoints

| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/auth/sync` | Synchronize authenticated user with backend database | Yes |
| `POST` | `/api/analyze` | Send base64 PDF resume + job description for Gemini analysis | Yes |
| `GET` | `/api/reports` | Retrieve user's saved resume analysis history | Yes |
| `POST` | `/api/reports` | Save a new resume analysis report | Yes |
| `DELETE` | `/api/reports/:id` | Delete a specific analysis report | Yes |

---

## 📁 Project Directory Structure

```text
ResumeFlow/
├── components/            # React UI components & view pages
│   ├── AboutUsPage.tsx
│   ├── AnalysisReportPage.tsx
│   ├── AuthPage.tsx
│   ├── Dashboard.tsx
│   ├── HelpCenterPage.tsx
│   ├── HowItWorksPage.tsx
│   ├── LandingPage.tsx
│   ├── Navbar.tsx
│   ├── ProfilePage.tsx
│   └── UploadPage.tsx
├── src/
│   ├── components/        # Global React Contexts (AuthContext)
│   ├── db/                # Drizzle ORM schema & Postgres database pool
│   ├── lib/               # Firebase Client & Admin SDK initializers
│   └── middleware/        # Express JWT authentication middleware
├── firebase-applet-config.json
├── server.ts              # Express API server entry point
├── App.tsx                # Main SPA application router
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed locally:
- **Node.js**: `v18.0.0` or higher
- **PostgreSQL**: `v14.0` or higher
- **Google Gemini API Key**: [Get your API Key from Google AI Studio](https://aistudio.google.com/)

---

### Installation & Environment Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/JaiKrishna007/ResumeFlow.git
   cd ResumeFlow
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the root directory (based on `.env.example`):
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here

   SQL_HOST=localhost
   SQL_PORT=5432
   SQL_USER=postgres
   SQL_PASSWORD=your_postgres_password
   SQL_DB_NAME=resumeflow
   ```

4. **Run Database Migrations** (if using Drizzle Kit)
   ```bash
   npx drizzle-kit push
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```
   Access the web interface at **`http://localhost:3000`**.

---

## 👤 Author & Acknowledgments

Engineered and maintained by **JK** ([@JaiKrishna007](https://github.com/JaiKrishna007)).

Distributed under the **MIT License**.
