# Noir & Alibi — Murder Mystery Dinner Party Game Generator

<p align="center">
  <img src="./src/assets/images/noir_hero_banner_1796685571030.jpg" alt="Noir & Alibi candlelit murder mystery dinner party table" width="100%" />
</p>

<p align="center">
  <strong>Craft and host airtight, logic-puzzle-driven murder mystery dinner parties for 4–6 players.</strong>
</p>

<p align="center">
  <a href="https://vincentkovar.github.io/noir-and-alibi/">
    <img src="https://img.shields.io/badge/GitHub%20Pages-Live%20Static%20Site-d97706?style=for-the-badge&logo=github" alt="GitHub Pages" />
  </a>
  <a href="https://ais-pre-qs4qfvl4t6pxbw4ttx34yc-34532325946.us-west2.run.app">
    <img src="https://img.shields.io/badge/Production%20App-Full--Stack%20AI-059669?style=for-the-badge&logo=googlecloud" alt="Production Live App" />
  </a>
  <img src="https://img.shields.io/badge/Players-4--6%20Guests-18181b?style=for-the-badge" alt="4 to 6 Players" />
  <img src="https://img.shields.io/badge/React-19%20%7C%20TypeScript-3178c6?style=for-the-badge&logo=typescript" alt="React 19 & TypeScript" />
</p>

---

## Live Deployments

- **GitHub Pages (Static Edition):** [https://vincentkovar.github.io/noir-and-alibi/](https://vincentkovar.github.io/noir-and-alibi/)
- **Production Full-Stack App (with Server-Side Gemini AI):** [https://ais-pre-qs4qfvl4t6pxbw4ttx34yc-34532325946.us-west2.run.app](https://ais-pre-qs4qfvl4t6pxbw4ttx34yc-34532325946.us-west2.run.app)

> **Static vs. Full-Stack Note:** On GitHub Pages, the client bundle runs all three built-in mysteries, the instant procedural mystery generator, suspect dossiers, interactive logic grid, secret ballots, and printable party kits completely offline in the browser. Full-stack hosting (`server.ts`) additionally unlocks live narrative generation via the Gemini API.

---

## Overview

**Noir & Alibi** combines structured deductive logic puzzles with interactive dinner-party theater. Hosts configure a custom scenario, historical era, tone, suspect archetypes, and difficulty tier—or launch one of three pre-authored mysteries—to produce a complete party kit featuring airtight alibi timelines, hidden secrets, cipher clues, themed menus, and printable booklets.

### Included Ready-to-Play Mysteries

| Title | Era & Setting | Players | Difficulty | Signature Puzzle |
| :--- | :--- | :---: | :---: | :--- |
| **The Midnight Poison at Ravenscroft Hall** | Autumn 1926, Yorkshire Moors | 4 | Detective | Stopped Mantel Clock & Caesar Field-Medic Cipher |
| **Neon Shadows at Club Velvet** | August 1986, Miami Beach Penthouse | 5 | Master Sleuth | 440 Hz Acoustic Keypad Lock & Galaga High-Score Log |
| **Murder on the Alpine Express** | December 1934, Swiss Alps Train | 6 | Detective | Contract Bridge Alibis & Scorched `FALCON` Telegram |

---

## Key Features

### 1. Party Generator Studio
- **Customizable Worlds:** Define any setting, era, tone, victim profile, and plot twist—or load one of six curated presets (1920s Yorkshire Manor, 1980s Neon Penthouse, 1934 Alpine Express, 1924 Chicago Speakeasy, Modern Napa Vineyard Gala, 1780 Venetian Carnivale).
- **Dynamic 4–6 Player Casting:** Customize each suspect's archetype or shuffle balanced casts tailored to your exact guest count.
- **Three Deductive Difficulty Tiers:**
  - **Novice:** Direct timeline clues and clear primary motives.
  - **Detective:** Contradictory witness statements, false alibis, and cross-referenced timestamps.
  - **Master Sleuth:** Mutual-exclusivity elimination grids and embedded ciphers/riddles.
- **Dual Generation Engine:** Generates structured JSON mysteries server-side via Gemini (`gemini-3.8-flash` with strict `responseSchema`), with an automatic deterministic procedural mystery engine fallback for zero-downtime play.

### 2. Host Console & Atmospheric Controls
- **5-Phase Dinner Progression:** Guides the host from *Arrival & Briefing* through *Courses 1–3* to *The Grand Unmasking*, complete with copy-ready read-aloud scripts.
- **Synthesized Web Audio FX:** Built-in procedural parlor dinner bell chime, suspense sting, and verdict gavel with zero external audio dependencies.
- **Curated Menus & Staging:** Paired multi-course dinner and cocktail suggestions, decor/music tips, estate floor plans, and live clue reveal toggles.

### 3. Detective Notebook, Logic Matrix & Ciphers
<p align="center">
  <img src="./src/assets/images/logic_matrix_preview_1796685571142.jpg" alt="Detective investigation desk with deductive logic grid, magnifying glass, and cipher cards" width="100%" />
</p>

- **Interactive Elimination Grid:** Tap matrix cells to cycle between `✓` (Match), `✗` (Eliminated), and `?` (Suspicious) across suspects, rooms, and time slots—persisted automatically per game in `localStorage`.
- **Evening Timeline Tracker:** Separates corroborated witness sightings from unverified opportunity windows.
- **Embedded Puzzle Solver:** Interactive cipher and logic-riddle cards with progressive hints and unlockable forensic revelations.

### 4. Confidential Suspect Dossiers & Printable Party Kit
<p align="center">
  <img src="./src/assets/images/party_kit_showcase_1796685571727.jpg" alt="Printable murder mystery party kit with folded suspect dossiers, cut-out clue cards, secret ballots, and brass bell" width="100%" />
</p>

- **Pass-and-Play Privacy Curtain:** Players select their character and toggle a privacy shield before viewing their *Dark Secret*, *Claimed Alibi*, *Round 1–3 Playbook*, or *Murderer Confession Monologue*.
- **Secret Ballots & Unmasking:** Guests cast confidential accusations (culprit, weapon, and motive) before the host triggers the verdict, step-by-step deductive proof, and detective scoreboard.
- **Phone-Free Print Mode & JSON Portability:** Print-formatted character booklets (with fold-to-conceal secret lines), cut-out clue cards, and voting slips, plus full JSON export/import.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, TypeScript 7, Tailwind CSS v4, Lucide Icons, Motion |
| **Backend** | Node.js, Express 4, `tsx`, Vite 8 middleware |
| **AI Integration** | `@google/genai` (`gemini-3.8-flash` structured JSON generation) |
| **Audio & Storage** | Web Audio API (`AudioContext` FX) & `localStorage` persistence |

---

## Production Setup & Deployment

### Prerequisites
- **Node.js** `22.x` or later
- **Gemini API Key** (required only for server-side AI mystery generation)

### 1. Clone & Install
```bash
git clone https://github.com/vincentkovar/noir-and-alibi.git
cd noir-and-alibi
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and supply your production values:
```bash
cp .env.example .env
```

| Variable | Required | Description |
| :--- | :---: | :--- |
| `GEMINI_API_KEY` | For AI Mode | Google Gemini API key used exclusively on the server (`server.ts`). |
| `APP_URL` | Optional | Public URL where the full-stack app is hosted. |
| `PORT` | Optional | Server listen port (defaults to `3000`). |
| `NODE_ENV` | Production | Set to `production` to serve the built `dist/` bundle via Express. |

### 3. Run Locally & Verify
```bash
# Start full-stack dev server (Express + Vite middleware on port 3000)
npm run dev

# Type-check codebase
npm run lint

# Build production client bundle into dist/
npm run build

# Start production server
NODE_ENV=production npm run start
```

### 4. API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Returns `{ status: "ok", hasApiKey: boolean }`. |
| `POST` | `/api/generate-mystery` | Accepts `{ scenario, era, tone, difficulty, playerCount, archetypes, customVictim, specialTwist }` and returns a structured `MysteryGame` JSON payload (with automatic procedural fallback). |

### 5. Deploying to GitHub Pages
To publish the static edition to `https://vincentkovar.github.io/noir-and-alibi/`:
1. Run `npm run build` to generate the static bundle in `dist/`.
2. Deploy `dist/` to the `gh-pages` branch (or configure **Settings → Pages** in GitHub to publish via GitHub Actions).
3. If hosting under a repository subpath (`/noir-and-alibi/`), build with `--base=/noir-and-alibi/` (`npx vite build --base=/noir-and-alibi/`).

---

## Project Structure

```text
├── server.ts                        # Express server, Gemini AI endpoint & Vite integration
├── index.html                       # Document metadata & SPA entry
├── metadata.json                    # App manifest & server-side Gemini capability
├── package.json                     # Build, lint, dev, and start scripts
├── .env.example                     # Environment variable template
└── src/
    ├── App.tsx                      # Root layout, tab routing, and game state
    ├── types.ts                     # TypeScript interfaces for mysteries, logic grids & clues
    ├── assets/images/               # Production artwork for documentation & media
    ├── data/defaultMysteries.ts     # 3 complete, ready-to-play mystery dinner kits
    ├── utils/
    │   ├── audio.ts                 # Web Audio API dinner bell, sting & gavel synthesizer
    │   ├── proceduralGenerator.ts   # Deterministic local mystery & logic-grid generator
    │   └── storage.ts               # localStorage persistence for saved games & grid marks
    └── components/
        ├── Navbar.tsx               # Game switcher, difficulty badges & navigation tabs
        ├── GeneratorView.tsx        # Custom scenario, archetype & difficulty studio
        ├── HostConsole.tsx          # 5-phase host scripts, menus, floor plan & clue toggles
        ├── PlayerPortal.tsx         # Pass-and-play suspect dossiers with privacy shield
        ├── LogicNotebook.tsx        # Elimination matrix, timeline & cipher solver
        ├── BallotAndVerdict.tsx     # Secret voting booth, unmasking & scoreboard
        └── PrintKit.tsx             # Print-formatted booklets, cards & JSON import/export
```

---

<p align="center">
  <em>"Everyone at the table has a secret. Only one of them is a murderer."</em>
</p>
