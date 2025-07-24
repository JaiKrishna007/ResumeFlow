# ResumeFlow 🚀

An AI-powered resume analyzer and optimization platform built with **React**, **TypeScript**, **Express**, **Google Gemini AI**, **Drizzle ORM**, and **PostgreSQL**.

![ResumeFlow Banner](https://img.shields.io/badge/ResumeFlow-AI%20Resume%20Analyzer-rose?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Google%20Gemini-8E75B2?style=for-the-badge&logo=google&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)

---

## ✨ Features

- 📄 **Instant Resume Parsing**: Upload PDF or text resumes for instant deep analysis.
- 🎯 **ATS Compatibility Scoring**: Check how well your resume scans through automated ATS filters.
- 💡 **AI Action Verb & Tone Enhancements**: Receive smart recommendations to upgrade weak language into high-impact bullet points.
- 🔍 **Job Description Match**: Compare your resume against targeted job descriptions to identify missing keywords.
- 📊 **Dashboard & History**: Track scores and view previous resume reports anytime.
- 🔒 **Secure Authentication**: Built-in Firebase Google Auth + local dev mock login support.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS + Motion + Lucide Icons
- **State & Notifications**: React Context API + Sonner

### Backend
- **Server**: Node.js + Express
- **AI Engine**: Google `@google/genai` (Gemini 3.1 Flash Lite)
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Firebase Admin SDK + JWT verification middleware

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- PostgreSQL database
- Google Gemini API Key

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/JaiKrishna007/ResumeFlow.git
   cd ResumeFlow
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy `.env.example` to `.env` and fill in your database and API credentials:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   SQL_HOST=localhost
   SQL_PORT=5432
   SQL_USER=postgres
   SQL_PASSWORD=your_postgres_password
   SQL_DB_NAME=resumeflow
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 👤 Author

Developed with ❤️ by **JK** ([@JaiKrishna007](https://github.com/JaiKrishna007)).
