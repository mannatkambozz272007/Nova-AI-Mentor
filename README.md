# AI Guide — From AI User to AI Creator

**AI Guide** is a responsive, personalized AI literacy web application designed for students aged 13–18. The platform guides students from being passive AI consumers into empowered, critical thinkers, ethical stewards, and creative AI project builders under the guidance of an AI mentor named **Nova**.

---

## 1. Project Architecture & Folder Structure

```
Ai_mentor/
├── backend/
│   ├── app.py                      # Flask application factory, CORS, static server
│   ├── config.py                   # Environment configuration & LLM provider detection
│   ├── run.py                      # Dedicated runner
│   ├── requirements.txt            # Python dependencies (Flask, Flask-CORS, requests, pytest)
│   ├── .env.example                # Safe environment variable template
│   ├── models/
│   │   └── database.py             # SQLite schema (profiles, progress, quizzes, projects, logs)
│   ├── services/
│   │   ├── ai_service.py           # LLM provider adapter (Gemini, OpenAI, Claude, Demo) + Teen Safeguards
│   │   └── personalization.py      # Rule-based recommendation engine, streak, & badge logic
│   ├── data/
│   │   ├── curriculum.json         # 10 structured curriculum modules with real content
│   │   ├── quizzes.json            # Knowledge-check quizzes for all 10 modules
│   │   └── projects.json           # 5 practical AI project blueprints
│   ├── routes/
│   │   ├── api_profile.py          # Learner profile CRUD & demo seeder
│   │   ├── api_curriculum.py       # Modules, lesson progress toggling
│   │   ├── api_quizzes.py          # Quiz fetch, evaluation, scoring, history
│   │   ├── api_projects.py         # Step progress & project completion
│   │   ├── api_recommendations.py  # Personalized next steps & dashboard stats
│   │   ├── api_chat.py             # Nova AI Mentor chat endpoint
│   │   └── api_responsible_ai.py   # Ethics topics & interactive dilemmas
│   └── tests/
│       ├── test_backend.py         # Pytest test suite (all passing)
│       └── verify_live.py          # Live endpoint verification script
│
├── frontend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts              # Vite config with /api proxy to Flask port 5000
│   ├── tailwind.config.js          # Design system: Warm off-white, deep charcoal, lavender
│   ├── index.html                  # HTML entry with Plus Jakarta Sans typography
│   ├── src/
│   │   ├── main.tsx                # React 18 DOM root
│   │   ├── App.tsx                 # Responsive app shell & view router
│   │   ├── index.css               # Global Tailwind CSS and transitions
│   │   ├── types/
│   │   │   └── index.ts            # TypeScript definitions
│   │   ├── services/
│   │   │   ├── api.ts              # Full typed API client
│   │   │   └── avatar/
│   │   │       ├── avatarProvider.ts       # Extensible AvatarProvider abstraction interface
│   │   │       └── placeholderProvider.ts # Animated Nova avatar & speech synthesis
│   │   ├── components/
│   │   │   ├── common/Navbar.tsx   # Responsive nav with streak pill & profile badge
│   │   │   ├── common/Footer.tsx   # Informational footer with ethics & contact modals
│   │   │   ├── avatar/NovaAvatar.tsx # State-driven animated avatar (idle/listen/think/speak/error)
│   │   │   ├── onboarding/StudentProfileForm.tsx # 4-step personalization wizard
│   │   │   ├── quiz/QuizEngine.tsx # Interactive quiz runner with confetti & explanations
│   │   │   ├── chat/NovaChat.tsx   # Nova chat with suggested prompts, transcript, audio toggle
│   │   │   └── activities/         # Interactive mini-activities:
│   │   │       ├── ClassificationSimulator.tsx # Is it AI or Code? / ML Matcher
│   │   │       ├── TokenVisualizer.tsx         # Live Tokenizer & Neural Dial Tuning
│   │   │       ├── PromptSandbox.tsx           # CLEAR prompt builder & score meter
│   │   │       ├── HallucinationDetector.tsx   # Spot the hallucination challenge
│   │   │       ├── FactCheckChecklist.tsx      # SIFT verification checklist
│   │   │       └── BiasSpotter.tsx             # Bias detective dilemma lab
│   │   └── pages/
│   │       ├── LandingPage.tsx     # Hero, features, curriculum preview, CTAs
│   │       ├── DashboardPage.tsx   # Real student progress, streak, recommendations
│   │       ├── LearnPage.tsx       # 10 modules with lesson viewer, activity, & quiz
│   │       ├── NovaChatPage.tsx    # Dedicated Nova mentorship room
│   │       ├── QuizPage.tsx        # Standalone quiz hub with history table
│   │       ├── ProjectLabPage.tsx  # 5 guided hands-on projects with checkable tasks
│   │       ├── ResponsibleAIPage.tsx # Ethical AI dilemmas & principles
│   │       └── ProgressPage.tsx    # Badges, achievements, and statistics
│   └── dist/                       # Production frontend bundle served by Flask
│
├── run.py                          # Unified single-command launcher
├── .gitignore                      # Excludes .env, *.db, node_modules, dist
└── README.md
```

---

## 2. Installation & Quick Start

### Prerequisites
- **Python 3.10+** (Python 3.11 tested)
- **Node.js 18+** & **npm** (Node v24.20 tested)

### Step 1: Install Dependencies
```bash
# Backend dependencies
python -m pip install -r backend/requirements.txt

# Frontend dependencies
cd frontend
npm install
npm run build
cd ..
```

### Step 2: Run the Application
You can run the full-stack application with a single command:
```bash
python run.py
```
Then open your browser to:
**`http://localhost:5000`**

*(Alternatively, for frontend hot-reload development: run `python run.py` in one terminal and `cd frontend && npm run dev` in another terminal at `http://localhost:5173`)*.

---

## 3. Environment Variables Configuration

Copy `.env.example` in the `backend/` folder to create your `.env`:
```ini
# backend/.env
PORT=5000
DEBUG=True
SECRET_KEY=dev-secret-key-change-in-production

# AI Provider: 'gemini', 'demo', 'openai', or 'anthropic'
AI_PROVIDER=gemini
GEMINI_MODEL=gemini-2.5-flash

# Optional LLM API keys (keep private, never commit to git)
GEMINI_API_KEY=
OPENAI_API_KEY=
ANTHROPIC_API_KEY=

# SQLite Database file
DATABASE_PATH=ai_guide.db
```

> **Security Note:** Real API keys remain exclusively on the server. The frontend never receives or exposes API keys.
>
> For Gemini, add your key privately to `backend/.env` as `GEMINI_API_KEY=...` and restart Flask. When Gemini is selected but the key is missing or the API request fails, chat shows an explicit error instead of returning a simulated answer. Set `AI_PROVIDER=demo` only when you intentionally want simulator responses.

---

## 4. Tested Features & Test Commands

### Run Automated Backend Unit Tests
```bash
python -m pytest backend/tests/test_backend.py -v
```
The suite covers backend endpoints, learner profiles, curriculum, quizzes, project progress, safety guardrails, and multilingual chat. Gemini SDK calls are mocked in automated tests to validate message history, student context, provider errors, and the no-fallback behavior; these tests do not require or verify a live API key.

### Run Live Server Verification
```bash
python backend/tests/verify_live.py
```
Verifies live HTTP responses and data payload integrity. When `AI_PROVIDER=gemini`, it sends a real chat request and requires a non-demo Gemini response; run it only after configuring `backend/.env` and starting the backend.

---

## 5. Working Features vs. Future Integrations

### Working Features Now:
- **Responsive Theme**: Warm off-white (`#FAF9F5`), deep charcoal typography (`#1F2421`), lavender accents (`#7C5CFC`), clean cards with subtle borders.
- **Student Onboarding**: 4-step wizard validating age, prior knowledge, tool experience, interests, learning goals, and style, with instant "Sample Student Demo" loading.
- **Student Dashboard**: Live progress tracking, streak counter, average quiz grade, recommended next lesson, recent activity feed, and empty states.
- **10 Complete Curriculum Modules**: Real content, objectives, short explanations, worked examples, interactive mini-activities, and knowledge-check quizzes.
- **Interactive Mini-Activities**:
  - *Classification Simulator*: Is it AI or Traditional Code? & ML Matcher.
  - *Token Visualizer*: Interactive Token Inspector & Neural Dial Tuning.
  - *Prompt Sandbox*: Live CLEAR framework prompt optimizer with score meter (0-100%).
  - *Hallucination Detector*: Clickable paragraph audit identifying fabricated citations.
  - *Fact-Check Checklist*: SIFT verification protocol with lateral search guidance.
  - *Bias Detective*: Interactive algorithmic fairness dilemma.
- **Interactive Quiz Engine**: Multiple-choice evaluation, explanations for every choice, pass celebration confetti, retries, and history logging.
- **Project Lab**: 5 guided practical builds (Prompt Builder, Fact-Checking Assistant, Study Planner, Environment Awareness Assistant, Classification Project) with checkable steps.
- **Responsible AI Centre**: 6 educational topics with interactive ethical scenarios and debriefs.
- **Personalization Engine**: Transparent rule-based recommendation logic prioritizing revision for scores <70% and tailoring projects to student interests.
- **Nova AI Mentor Chat**: Socratic, encouraging, age-adaptive mentor with teen safety guardrails, suggested questions, conversation clearing, and demo mode.
- **Achievement Badges**: 8 real badges calculated from stored application state.

---

## 6. Future Talking Avatar Integration Guide

The application was purposefully architected with a decoupled `AvatarProvider` abstraction interface in [`frontend/src/services/avatar/avatarProvider.ts`](file:///c:/Users/Admin/Downloads/Ai_mentor/frontend/src/services/avatar/avatarProvider.ts):

```typescript
export interface AvatarProvider {
  initialize(config?: AvatarConfig): Promise<boolean>;
  speak(text: string, audioUrl?: string): Promise<void>;
  stopSpeaking(): void;
  setState(state: AvatarState, metadata?: Record<string, any>): void;
  getState(): AvatarState;
  onStateChange(callback: AvatarStateCallback): () => void;
  startSession?(): Promise<void>;
  endSession?(): Promise<void>;
  destroy(): void;
}
```

### Steps to integrate a talking avatar service (such as D-ID or HeyGen) later:
1. **Create the Provider Class**:
   Create `frontend/src/services/avatar/dIdAvatarProvider.ts` implementing `AvatarProvider`.
2. **Handle WebRTC / Streaming Video**:
   In `initialize()`, request a streaming session token from your backend endpoint (keeping D-ID API keys on the server).
   In `startSession()`, bind the remote WebRTC video/audio stream to an HTML `<video>` element.
3. **Connect the `speak()` Method**:
   When Nova generates a response in `NovaChat.tsx`, it calls `avatarProvider.speak(text)`. The provider sends the text payload to the streaming avatar API (`/talks/streams/...`).
4. **Synchronize State**:
   Trigger `setState('speaking')` during audio playback, `setState('thinking')` while waiting for stream packets, and `setState('idle')` when speech finishes.
5. **Switch the Provider**:
   In `NovaChat.tsx` or `main.tsx`, swap `defaultAvatarProvider = new DIdAvatarProvider(...)`. **No other UI components or curriculum lessons need to be modified.**
