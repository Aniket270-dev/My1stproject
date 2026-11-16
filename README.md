# 🚀 AI Site Builder

> **Turn thoughts into websites instantly, with AI.**  
> Create, customize, revise, and publish complete responsive websites in seconds using natural language prompts.

---

## 🌟 Overview

**AI Site Builder** is a modern full-stack web application that transforms user prompts into fully-functional, standalone, responsive websites styled with Tailwind CSS. It leverages state-of-the-art LLMs via OpenRouter to expand prompts, generate clean code, support continuous AI chat revisions, and maintain full version history with instant rollback capabilities.

---

## ✨ Features

- 🤖 **Prompt Enhancement**: Automatically refines simple user ideas into detailed technical web development specifications.
- ⚡ **Instant Website Generation**: Produces complete, single-page, responsive HTML websites powered by modern Tailwind CSS and interactive JavaScript.
- 👁️ **Live Interactive Preview**: Real-time rendering with responsive device toggles (Desktop, Tablet, Mobile) and full-screen view.
- 💬 **Iterative AI Revisions**: Chat with the AI to refine elements, tweak styles, add components, or adjust layout on the fly.
- 🕒 **Version History & Rollback**: Automatic version snapshots for every change with one-click rollback to any previous version.
- 💻 **In-Browser Code Editor**: Direct access to view, edit, and manually save generated code.
- 🌐 **Community Showcase & Publishing**: Publish websites with a single click, explore community creations, and view live previews.
- 💳 **Credit & Billing System**: Integrated with **Stripe** for seamless credit purchases, webhook handling, and credit usage tracking.
- 🔐 **Authentication & Security**: Complete authentication powered by **Better Auth** with session management, credential login, password management, and safe account deletion with cascade cleanup.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/), [Shadcn UI](https://ui.shadcn.com/), [Lucide React](https://lucide.dev/)
- **Auth UI**: [@daveyplate/better-auth-ui](https://better-auth-ui.com/) + Better Auth React Client
- **State & Data Fetching**: [TanStack Query v5](https://tanstack.com/query/latest), Axios
- **Routing**: [React Router v7](https://reactrouter.com/)
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/) (ES Modules) + TypeScript ([tsx](https://github.com/privatenumber/tsx))
- **Framework**: [Express v5](https://expressjs.com/)
- **ORM & Database**: [Prisma ORM 7](https://www.prisma.io/) + PostgreSQL ([Neon Serverless](https://neon.tech/)) via `@prisma/adapter-pg`
- **Authentication**: [Better Auth](https://www.better-auth.com/) (with Prisma Adapter)
- **AI Integration**: [OpenAI SDK](https://github.com/openai/openai-node) connecting to [OpenRouter](https://openrouter.ai/)
- **Payments**: [Stripe](https://stripe.com/) (Checkout & Webhooks)

---

## 📁 Project Structure

```plaintext
Site Builder/
├── client/                     # Frontend React application
│   ├── src/
│   │   ├── assets/             # Static assets, templates & icons
│   │   ├── components/         # Reusable UI (EditorPanel, ProjectPreview, Navbar, Sidebar, etc.)
│   │   ├── configs/            # Axios and client configurations
│   │   ├── lib/                # Auth client & utility helpers
│   │   ├── pages/              # Views (Home, Projects, Preview, Pricing, Community, Settings, etc.)
│   │   ├── App.tsx             # Route definitions
│   │   ├── main.tsx            # App entry point
│   │   └── providers.tsx       # Auth & UI Providers
│   ├── .env.example            # Client environment template
│   └── package.json
│
├── server/                     # Backend Express application
│   ├── configs/                # OpenAI / OpenRouter client configuration
│   ├── controllers/            # Request handlers (projectController, userController, stripeWebhook)
│   ├── lib/                    # Prisma client & Better Auth server configuration
│   ├── middlewares/            # Authentication & route protection middleware
│   ├── prisma/                 # Prisma database schema
│   ├── routes/                 # API route definitions (projectRoutes, userRoutes)
│   ├── server.ts               # Express application entry point
│   ├── .env.example            # Server environment template
│   └── package.json
│
└── README.md                   # Project documentation
```

---

## ⚙️ Getting Started

### Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher recommended, tested on v20+)
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/)
- A PostgreSQL database instance (such as [Neon Postgres](https://neon.tech/))
- An [OpenRouter API Key](https://openrouter.ai/)
- A [Stripe Account](https://stripe.com/) (for payments & credits)

---

### 1. Clone the Repository

```bash
git clone <repository-url>
cd "Site Builder"
```

---

### 2. Configure Environment Variables

#### Backend (`server/.env`)
Create a `.env` file inside the `server/` directory:

```bash
cd server
cp .env.example .env
```

Fill in the required values:

```env
# Frontend origins allowed to make requests
TRUSTED_ORIGINS="http://localhost:5173"

# PostgreSQL connection string (Neon or local PostgreSQL)
DATABASE_URL="postgresql://user:password@host:5432/neondb?sslmode=require"

# Better Auth Configuration
BETTER_AUTH_SECRET="your_generated_random_secret_here"
BETTER_AUTH_URL="http://localhost:3000"

# Application Environment
NODE_ENV="development"

# OpenRouter AI Credentials & Model
AI_API_KEY="your_openrouter_api_key_here"
AI_MODEL="nvidia/nemotron-3-ultra-550b-a55b:free"

# Stripe Payments Configuration
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

#### Frontend (`client/.env`)
Create a `.env` file inside the `client/` directory:

```bash
cd ../client
cp .env.example .env
```

Set the backend server URL:

```env
VITE_BASEURL='http://localhost:3000'
```

---

### 3. Install Dependencies & Setup Database

#### Setup Server
```bash
cd server
npm install

# Push the Prisma schema to your PostgreSQL database
npx prisma db push
```

#### Setup Client
```bash
cd ../client
npm install
```

---

### 4. Running the Application

Open two terminal windows:

#### Terminal 1: Start Backend Server
```bash
cd server
npm run server
```
*The server will start at `http://localhost:3000`.*

#### Terminal 2: Start Frontend Client
```bash
cd client
npm run dev
```
*The client will start at `http://localhost:5173`.*

---

## 📡 API Endpoints Overview

### Authentication (`/api/auth/*`)
Handled by Better Auth:
- `POST /api/auth/sign-up/email` – Register new user
- `POST /api/auth/sign-in/email` – User sign in
- `POST /api/auth/sign-out` – User sign out
- `POST /api/auth/delete-user` – Account deletion (with cascade cleanup)

### User & Credits (`/api/user`)
- `GET /api/user/credits` – Retrieve current user credits
- `POST /api/user/project` – Initialize project & generate website
- `GET /api/user/projects` – List all projects owned by the user
- `GET /api/user/project/:projectId` – Fetch single project details
- `GET /api/user/publish-toggle/:projectId` – Toggle project visibility in community
- `POST /api/user/purchase-credits` – Create Stripe checkout session for credit purchase

### Projects & Revisions (`/api/project`)
- `POST /api/project/revision/:projectId` – Request an AI revision on current website code
- `PUT /api/project/save/:projectId` – Manually save modified code
- `GET /api/project/rollback/:projectId/:versionId` – Revert website to an earlier version
- `DELETE /api/project/:projectId` – Permanently delete a project
- `GET /api/project/preview/:projectId` – Get preview payload of a project
- `GET /api/project/published` – Fetch community published websites
- `GET /api/project/published/:projectId` – Fetch a specific published project

### Webhooks (`/api/stripe`)
- `POST /api/stripe` – Process Stripe webhooks for verified credit delivery upon successful payment

---

## 🗄️ Database Models

- **User**: Authentication details, credit balance, creation counters, and relations to sessions, accounts, projects, and transactions.
- **WebsiteProject**: Projects created by users, tracking current code, version index, and publication status.
- **Conversation**: Message thread history between the user and the AI assistant for each project.
- **Version**: Immutable historical code snapshots enabling rollback functionality.
- **Transaction**: Payment records linked to credit purchase packages.
- **Session / Account / Verification**: Better Auth session and credential tables with cascading deletes.

---

## 📜 Available Scripts

### Server (`server/package.json`)
- `npm start` – Run server with `tsx`
- `npm run server` – Run server in watch mode using `nodemon`
- `npm run build` – Compile TypeScript

### Client (`client/package.json`)
- `npm run dev` – Launch Vite development server
- `npm run build` – Typecheck and compile production bundle
- `npm run preview` – Locally preview production build
- `npm run lint` – Run ESLint checks

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues tab.

---

## 📄 License

This project is licensed under the [ISC License](LICENSE).

