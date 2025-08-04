
# Ailean Agents – **Frontend** (React + TypeScript)

Welcome to the client‑side of the *Ailean Agents* coding‑challenge.  
This application talks to the [FastAPI backend](https://github.com/iProgrammerDmytro/ailean-agents-api) and lets users **browse, filter and create AI agents** with zero friction.

---

## 🚀 Live Demo
| Environment | URL |
| ----------- | --- |
| Production  | `https://ailean-agents.vercel.app` |
| API         | `https://ailean-agents-api.onrender.com` |

---

## 🛠️ Prerequisites
| Tool | Version | Install hint |
|------|---------|--------------|
| **Node.js** | 20.19.4 (LTS) | `nvm install 20.19.4 && nvm use 20.19.4`<br>or download from nodejs.org |
| **npm** | ≥ 8 (ships with Node 20) | — |

---

## ⚡ Quick Start

### 1 · Clone & Install
```bash
git clone https://github.com/iProgrammerDmytro/ailean-agents-frontend.git
cd ailean-agents-frontend
npm install
```

### 2 · Environment Variables
Copy the template and adjust if required:

```bash
cp .env.example .env
```

The `.env` file already ships with the correct `VITE_API_BASE_URL` for local development,  
so **no additional editing is needed for local development**.

### 3 · Run the Dev Server
```bash
npm run dev        # http://localhost:5173
```
> **Note:** Make sure the FastAPI backend is up and running (see its [README](https://github.com/iProgrammerDmytro/ailean-agents-api?tab=readme-ov-file#%EF%B8%8F-quickstart-dockercompose)) so the frontend can successfully fetch data.

---

## 🔍 Application Structure
```
src/
├─ api/                # thin API client (axios instance + hooks)
│  └─ agents.ts        # GET /agents, POST /agents, etc.
├─ components/
│  ├─ AgentCard.tsx    # reusable presentational card
│  ├─ AgentForm.tsx    # create‑agent form
│  └─ …                # small, focused UI parts
├─ pages/
│  ├─ Home.tsx         # “Welcome” splash
│  ├─ AgentsList.tsx   # /agents route
│  ├─ AgentDetails.tsx # /agent/:id route
│  └─ NewAgent.tsx     # /agents/new route
├─ router.tsx          # route definitions
├─ types/              # shared enums & DTOs
└─ main.tsx            # app bootstrap
```

---

## ✨ Key Features
1. **Agents list with smart filters**
   * `q` (fuzzy search in name/description)  
   * `type` (`Sales` | `Support` | `Marketing`)  
   * `status` (`Active` | `Inactive`)
2. **Create agent**
3. **Agent details**
4. **Ask Hotel QA Bot**

---

## 📡 API Cheat‑Sheet
| Method | Endpoint | Usage from frontend |
| ------ | -------- | ------------------- |
| `GET`  | `/agents`           | `fetchAgents(filters)` |
| `GET`  | `/agents/:id`       | `fetchAgent(id)` |
| `POST` | `/agents`           | `createAgent(payload)` |
| `POST` | `/agents/:id/ask`   | `askAgent(id, question)` *(Hotel bot only)* |

### 🔗 Filters → Query Params
```ts
interface AgentFilters {
  q?: string;          // text search
  type?: "Sales" | "Support" | "Marketing";
  status?: "Active" | "Inactive";
}
// { q: "copilot", status: "Active" } → /agents?q=copilot&status=Active
```

---

## 🛎️ Hotel Q&A Bot – How to Test

1. **Open** the **Agents** list (`/agents`), search for **“Hotel Q&A Bot”**, and click the card to open the details page.  
2. A simple chat will appear below the agent description.
3. Type one of the supported questions (see table below) and hit **Enter** – the bot responds instantly.

| Ask the bot about… | Example phrasing |
| ------------------ | ---------------- |
| Check‑in time      | “What time is check‑in?” |
| Check‑out time     | “When do I have to check out?” |
| Parking            | “Is parking available?” |
| Breakfast          | “Do you serve breakfast?” |
| Pets               | “Are pets allowed?” |
| Coffee station     | “Do you have free coffee?” |
| Digital concierge  | “Is there a digital concierge?” |
| Extra services     | “Can I request extra services?” |
| Work hub           | “Do you have a workhub?” |
| Long‑stay offer    | “Do you have long‑stay pricing?” |
| Hotel location     | "What is the hotel location?” |

⚙️ **Logic behind the scenes** – The frontend forwards your question to  
`POST /agents/{id}/ask`; the backend executes a deterministic keyword‑plus‑fuzzy matcher (see backend README) and returns the answer.  

---

# 📉 Limitations, Trade‑offs & Future Improvements

## 1 Current Limitations

### 1.1 Architecture & Code Organisation
| Issue | Impact |
|-------|--------|
| UI & business logic mixed | Limited reusability, harder tests |
| No Higher‑Order Components / hooks abstractions | Code duplication |
| Component‑local state only | No global state for cross‑page flows |
| Basic error boundaries | UX degrades on runtime errors |

### 1.2 Testing & QA
| Gap | Consequence |
|-----|-------------|
| No automated tests | Regression risk during refactors |

### 1.3 Performance & UX
| Gap | Consequence |
|-----|-------------|
| Missing `React.memo` / memoisation | Unnecessary re‑renders |
| No lazy loading | Slower first paint |

### 1.4 Production Readiness
* No Docker container → environment drift  
* Env‑specific configs missing (staging, prod)  

---

## 2 Recommended Improvements – Prioritised

### 2.1 🚀 Testing Foundation
```bash
npm i -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```
| Layer | Priority | Target |
|-------|----------|--------|
| Unit | 🔥 Critical | Hooks & pure utils |
| Integration | 🔥 Critical | API client + React Query cache |
| Component | ⭐ High | Forms & user flows |

### 2.2 🏗️ Architecture Refactor
Introduce reusable HOCs / custom hooks:

```ts
// src/hoc/withErrorBoundary.tsx
export const withErrorBoundary = <P extends object>(
  Component: React.ComponentType<P>
) => (props: P) => (
  <ErrorBoundary fallback={<ErrorFallback />}>
    <Component {...props} />
  </ErrorBoundary>
);
```

### 2.3 🎨 Design System & Polish
```
src/design-system/
├─ tokens/        # colours, spacing, typography
├─ primitives/    # Button, Input, Card…
└─ patterns/      # DataTable, FormField, Skeletons
```

### 2.4 🔧 Performance Optimisation
* Route‑level lazy loading via `React.lazy` + `Suspense`.  
* Memoise expensive components; profile with React DevTools.  

### 2.5 🐳 Docker & Prod Setup
```dockerfile
# Dockerfile (multi‑stage)
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM nginx:1.25-alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Centralise runtime flags in `src/config/env.ts` for typed, environment‑driven config.

---

## 3 Trade‑offs Analysis

| Dimension | MVP (Simple) | Future (Robust) |
|-----------|--------------|-----------------|
| Dev Speed | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| Maintainability | ⭐⭐ | ⭐⭐⭐⭐⭐ |
| Performance | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Scalability | ⭐⭐ | ⭐⭐⭐⭐⭐ |
| Bundle Size | ⭐⭐⭐⭐ Small | ⭐⭐⭐ (slightly bigger but split) |

---

## 4 Tooling Upgrades (Parallel Track)

```jsonc
{
  "devDependencies": {
    "@storybook/react": "^7.6.0",
    "chromatic": "^10.0.0",
    "husky": "^8.0.0",
    "lint-staged": "^15.0.0",
    "@typescript-eslint/eslint-plugin": "^6.5.0"
  }
}
```

* Pre‑commit hooks with **husky + lint‑staged**  
* Visual regression via **Storybook + Chromatic**
