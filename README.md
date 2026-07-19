# GramaConnect AI 🇮🇳
### AI-Powered Rural Grievance Redressal & Secretariat Platform

GramaConnect AI is a premium, modern, government-grade digital portal engineered to connect village citizens directly with local secretariats, district divisions, and state administration departments. Designed with reference to Vercel, Linear, and Apple interface standards, the platform features a responsive design, glassmorphism card systems, dark/light theme switching, and real-time interactive dashboards.

---

## 🚀 Key Highlights & System Architecture

### 1. Multi-Dimensional Submission Channels
Citizens can file complaints using:
*   **Text Descriptions**: Standard input detailing the issue.
*   **Voice Recorder**: Speech-to-Text translation via Whisper API.
*   **Images & Documents**: Attachments processed through OCR reading and blur-detection filters.
*   **GPS Locations**: Map pins that overlay on village clusters to highlight regional hotspots.

### 2. Intelligent AI Pipelines
When a grievance is filed, GramaConnect triggers:
*   **Whisper Speech Translation**: Transcribes regional Indian languages (Hindi, Kannada, Telugu, Tamil, etc.) and auto-translates them to English.
*   **Natural Language Classification**: Matches complaint text keywords against official government department categories.
*   **Sentiment & Urgency Analyzer**: Ranks anger and emergency levels to score urgency (0 - 100%).
*   **Duplicate Vector Detection**: Prevents redundancy by checking for duplicate issues within the same village boundary.
*   **Smart Automated Routing**: Assigns cases directly to the correct department queues based on category matching.
*   **AI Chat Assistant**: A government virtual agent trained to answer scheme FAQs, office timings, and emergency numbers.

### 3. Role-Based Access Control (6 Dashboards)
1.  **Citizen**: Submit grievances, record speech, view timeline progress logs, download completion acknowledgements.
2.  **Village Officer**: Verify local entries, assign government departments, add audit logs.
3.  **Department Officer**: Filter by assigned category (e.g. Roads, Water), update status, upload visual resolution proof.
4.  **District Officer**: Monitor overall statistics, track delayed cases (older than 3 days), export spreadsheets.
5.  **State Admin**: View state trends, heatmaps, monthly submission frequencies, department resolution speeds.
6.  **Super Admin**: Toggle AI routing options, suspend/activate user roles, view live audit logs.

---

## 📁 Repository Directory Structure

```
gramaconnect-ai/
├── frontend/             # React + TypeScript + Tailwind + Recharts client
│   ├── src/
│   │   ├── App.tsx       # Unified orchestrator & dashboards
│   │   ├── main.tsx      # Mount entry point
│   │   └── index.css     # Global styles & glassmorphic classes
│   ├── package.json
│   └── vite.config.ts
├── backend/              # Node.js Express server + TS REST API
│   ├── prisma/           # Database migrations & seeds
│   │   ├── schema.prisma # PostgreSQL relational schema
│   │   └── seed.ts       # Mock database seeder script
│   ├── prisma.config.ts  # Prisma 7 central connection configuration
│   ├── src/
│   │   ├── index.ts      # Express boot, CORS, Static uploads route
│   │   ├── middleware/   # JWT verification & RBAC roles
│   │   └── routes/       # Auth, Complaints, AI chatbot, Notifications, Analytics
│   └── package.json
├── docker-compose.yml    # Root multi-container composer definition
└── .env.example          # Environment template
```

---

## 🛠️ Step-by-Step Installation

### Prerequisites
*   Node.js (v18+)
*   npm (v9+)
*   PostgreSQL Database instance (optional, fallback to mock database simulation is built into the client)

### Step 1: Clone and Configure Environment
Copy `.env.example` to `.env` in the root:
```bash
cp .env.example .env
```

### Step 2: Seed the Database
Navigate to the `backend` directory, run database migrations/pushes, and execute database seeds:
```bash
cd backend
# Set up prisma connection (ensure your DATABASE_URL in .env is correct)
npx prisma db push
npx prisma db seed
```

### Step 3: Run the Express REST API Backend
```bash
# From the backend directory:
npm run dev
```
The server will start on port `5000` with hot-reloading enabled.

### Step 4: Run the React Frontend Client
```bash
cd ../frontend
npm install
npm run dev
```
Open `http://localhost:3000` in your web browser.

---

## 🐳 Docker Deployment

To spin up the entire production bundle (PostgreSQL + Express Backend + React Frontend) automatically, run:
```bash
docker-compose up --build
```
*   **Frontend**: accessible at `http://localhost:3000`
*   **Backend REST API**: accessible at `http://localhost:5000`
*   **PostgreSQL Port**: `5432`

---

## 🔍 How to Test / Walkthrough Guide

To facilitate developer reviews without requiring external API tokens or a active PostgreSQL database:
1.  Open the web client in your browser.
2.  Click the **"Impersonate Role"** button in the top navigation bar.
3.  Select any of the 6 roles (e.g. *Village Officer*, *Department Officer*, *District Officer*).
4.  The entire dashboard will update instantly, loading the specific charts, queues, and functions mapped to that role.
5.  To test the **Voice Complaint AI workflow**: Go to the citizen workspace, select "Voice Complaint", click record, talk, and click stop. The system will simulate speech-to-text transcription, translation, and auto-populate the details for category routing.
