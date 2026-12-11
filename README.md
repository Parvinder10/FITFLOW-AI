# FitFlow AI — Intelligent Fitness Engagement & Coaching Platform

[![TypeScript](https://img.shields.io/badge/TypeScript-Full--Stack-3178c6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-Vite-61dafb.svg?logo=react)](https://react.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Sequelize-336791.svg?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Socket.IO](https://img.shields.io/badge/Realtime-Socket.IO-010101.svg?logo=socket.io)](https://socket.io/)

> **Author:** Parvinder Kaur (`Parvinder10`) · **Repository:** [Parvinder10/FITFLOW-AI](https://github.com/Parvinder10/FITFLOW-AI)

**FitFlow AI** is a full-stack engagement and adaptive coaching platform combining automated user retention workflows, LLM-powered workout & nutrition guidance, real-time Socket.IO messaging, and retention analytics.

---

## Key Capabilities

- **Automated Retention Workflows:** Event-driven triggers detect inactivity patterns and launch targeted coaching check-ins.
- **AI Coaching Assistant:** Conversational fitness and nutrition guidance via OpenAI SDK with structured session context.
- **Real-Time Messaging:** Bi-directional WebSocket delivery for instant reminders and live coach updates using Socket.IO.
- **Engagement Analytics:** Interactive Recharts dashboards tracking cohort retention, workflow triggers, and daily adherence.

---

## Architecture & Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend (`frontend/`)** | React, TypeScript, Vite, Tailwind CSS, Framer Motion, Recharts |
| **Backend (`backend/`)** | Node.js, Express.js, TypeScript, Sequelize ORM, Socket.IO, OpenAI SDK |
| **Database & Auth** | PostgreSQL, JWT Authentication |

---

## Local Setup

```bash
git clone https://github.com/Parvinder10/FITFLOW-AI.git
cd FITFLOW-AI

# 1. Backend
cd backend && npm install
# Configure backend/.env (DATABASE_URL, JWT_SECRET, OPENAI_API_KEY)
npm run dev

# 2. Frontend
cd ../frontend && npm install
npm run dev
```

### Primary API Endpoints
- `POST /api/auth/register` — Account registration
- `POST /api/auth/login` — JWT authentication
- `POST /api/ai/chat` — Conversational AI Coach endpoint
- `GET /api/analytics/dashboard` — Platform engagement metrics
- `GET /api/workflows` — Active automation workflow definitions
