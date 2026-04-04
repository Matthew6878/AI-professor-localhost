# AI Professor — Local Version

An intelligent AI lecturer powered by Google Gemini, designed to explain complex concepts with clarity, structure, and patience. This is the **local development version** that runs directly on your machine.

## Features

- **Lecture Hall** — Socratic AI teaching assistant for any subject
- **Exam Center** — Generate mock exams from uploaded lecture notes/past papers
- **Concept Visualizer** — AI-powered explanations with Veo video generation
- **Admin Hub** — Draft emails, create schedules, and administrative tasks
- **Resource Manager** — Upload and organize lecture materials
- **Live Seminar** — Interactive quiz sessions on any topic
- **Long-term Memory** — Remembers your learning progress across sessions
- **Multi-Agent Research** — Deep research pipeline with Google Search grounding

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- A Google Gemini API key ([Get one here](https://aistudio.google.com/apikey))

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/AI-professor-local-version.git
cd AI-professor-local-version
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up your API key

Create a `.env.local` file with your Gemini API key. Run this command in your terminal (replace `your_actual_api_key_here` with your real key):

**macOS / Linux:**
```bash
echo "GEMINI_API_KEY=your_actual_api_key_here" > .env.local
```

**Windows (PowerShell):**
```powershell
"GEMINI_API_KEY=your_actual_api_key_here" | Out-File -FilePath .env.local -Encoding utf8
```

**Windows (Command Prompt):**
```cmd
echo GEMINI_API_KEY=your_actual_api_key_here > .env.local
```

> **Important:** Never commit your `.env.local` file to Git. It is already listed in `.gitignore`.

### 4. Start the development server

```bash
npm run dev
```

The app will be available at **http://localhost:3000**

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
AI-professor-local-version/
├── App.tsx                  # Main application component
├── index.html               # HTML entry point
├── index.tsx                # React entry point
├── constants.ts             # System prompts, model config, greeting messages
├── types.ts                 # TypeScript type definitions
├── vite.config.ts           # Vite build configuration
├── package.json             # Dependencies and scripts
├── .env.example             # Environment variable template
├── .env.local               # Your API key (git-ignored)
├── components/
│   ├── Button.tsx           # Reusable button component
│   ├── ChatInput.tsx        # Chat input with file upload & voice
│   ├── ChatMessage.tsx      # Chat message bubble renderer
│   ├── Header.tsx           # App header
│   └── Sidebar.tsx          # Navigation sidebar with history
├── services/
│   ├── geminiService.ts     # Gemini API client & multi-agent logic
│   ├── memoryService.ts     # Long-term student memory (IndexedDB)
│   └── storageService.ts    # Session & resource persistence (IndexedDB)
└── utils/
    └── markdownUtils.tsx    # Lightweight markdown renderer
```

## Differences from Cloud Version

This local version:
- Calls the Gemini API **directly** from the browser (no backend proxy)
- Does **not** include Docker, Cloud Run, or deployment files
- Does **not** require Express or any server-side code
- Is designed for **local development and testing**

## Tech Stack

- **Frontend:** React 19 + TypeScript + Tailwind CSS
- **AI:** Google Gemini 2.5 Flash (via `@google/genai` SDK)
- **Video:** Google Veo 3.1 (requires billing-enabled API key)
- **Build:** Vite 6
- **Storage:** IndexedDB (browser-local, no backend needed)

## License

This project is for educational purposes.
