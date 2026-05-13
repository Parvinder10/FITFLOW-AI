# FitFlow AI - Production AI Engagement Automation

FitFlow AI is a high-performance, startup-style platform designed to automate user engagement in the fitness industry through intelligent AI workflows, real-time communication, and deep analytics.

## 🚀 Features

- **Automated Workflow Engine**: Intelligent triggers that detect user behavior (e.g., inactivity) and execute AI-driven engagement actions.
- **AI Coaching Assistant**: Personalized fitness and nutrition advice powered by OpenAI's GPT-4o.
- **Real-Time Communication**: Live notifications and synchronized chat via Socket.IO.
- **Deep Analytics Dashboard**: Visualize engagement trends, AI performance, and workflow success rates.
- **Modern Tech Stack**: React, TypeScript, Tailwind CSS, Node.js, Express, and PostgreSQL.

## 🛠 Architecture

### Backend
- **Express.js & TypeScript**: Scalable API architecture.
- **Sequelize ORM**: Robust PostgreSQL database management.
- **OpenAI SDK**: Advanced AI generation services.
- **Socket.IO**: Bi-directional real-time communication.

### Frontend
- **Vite & React**: Lightning-fast development and optimized production builds.
- **Tailwind CSS**: Utility-first styling with a custom design system.
- **Framer Motion**: Smooth, cinematic animations for a premium feel.
- **Recharts**: Data-driven visualizations.

## 📦 Installation

1. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd fitflow-ai
   ```

2. **Backend Setup**:
   ```bash
   cd backend
   npm install
   # Create .env and add your variables
   npm run dev
   ```

3. **Frontend Setup**:
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

## 📄 API Documentation

- `POST /api/auth/register`: Register a new user.
- `POST /api/auth/login`: Authenticate and receive a JWT.
- `POST /api/ai/chat`: Interact with the AI Coach.
- `GET /api/analytics/dashboard`: Fetch platform metrics.
- `GET /api/workflows`: List active engagement workflows.

---
Built with ❤️ by Antigravity
