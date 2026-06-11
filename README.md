# AllOfTech AI Chatbot Frontend

A premium, production-ready React frontend for the **AllOfTech AI Assistant** — powered by a FastAPI RAG chatbot backend.

---

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** — utility-first styling
- **Framer Motion** — smooth animations
- **react-markdown** + **remark-gfm** — rich markdown rendering

---

## Prerequisites

- Node.js 18+
- The AllOfTech RAG chatbot backend running locally

---

## 1. Install Dependencies

```bash
npm install
```

---

## 2. Configure Environment

Copy the example environment file and set your API URL:

```bash
cp .env.example .env
```

Open `.env` and verify:

```env
VITE_API_URL=http://localhost:7860
```

> **Note:** The `VITE_` prefix is required by Vite to expose the variable to the browser.

---

## 3. Run the Frontend

```bash
npm run dev
```

The app will be available at: [http://localhost:5173](http://localhost:5173)

---

## 4. Connect to the Backend

The frontend connects to the FastAPI backend via the `VITE_API_URL` environment variable.

| Variable        | Default                    | Description                        |
|-----------------|----------------------------|------------------------------------|
| `VITE_API_URL`  | `http://localhost:7860`    | Base URL of the RAG chatbot API    |

The frontend uses these endpoints:

| Endpoint                    | Method | Purpose                            |
|-----------------------------|--------|------------------------------------|
| `/health`                   | GET    | API health status check            |
| `/chat/stream`              | POST   | Streaming chat (primary)           |
| `/chat`                     | POST   | Non-streaming fallback             |
| `/sessions/{session_id}`    | DELETE | Clear session on "New Chat"        |

---

## 5. Backend Must Be Running

> The backend must be running on **port 7860** (or the port set in `VITE_API_URL`).

If the backend is offline, the frontend will show an error banner:
> "Cannot connect to the AllOfTech Assistant. Please make sure the API server is running."

To start the backend (example):

```bash
uvicorn main:app --host 0.0.0.0 --port 7860
```

---

## Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder. Serve with any static host (Nginx, Vercel, Netlify, etc.).

---

## Features

- Glassmorphism dark UI with animated background orbs
- Streaming chat with real-time token display
- Markdown rendering with syntax highlighting
- Source citation badges from RAG responses
- Session management with `sessionStorage`
- Rate limit handling with countdown timer
- Responsive for mobile, tablet, and desktop
- API health indicator with auto-polling
- New Chat with session cleanup

---

## Contact

- Website: [alloftech.site](https://www.alloftech.site)
- Email: [contact.alloftech@gmail.com](mailto:contact.alloftech@gmail.com)
- Facebook: [AllOfTech.official](https://www.facebook.com/AllOfTech.official)
