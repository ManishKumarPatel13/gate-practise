# GATE DA Practice — Local Setup

## Requirements

- Node.js 20 or newer
- pnpm 9 or newer

## Install

From the project root:

```bash
pnpm install
```

## Run the app

The app uses Vite and needs a port plus a base path. For a local root URL, run:

```bash
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/gate-da-practice run dev
```

Then open:

```text
http://localhost:5173/
```

On Windows PowerShell:

```powershell
$env:PORT="5173"
$env:BASE_PATH="/"
pnpm --filter @workspace/gate-da-practice run dev
```

## Check the code

```bash
pnpm --filter @workspace/gate-da-practice run typecheck
```

The app is self-contained: the GATE 2024–2026 questions, answer-key data, source-page images, timer, calculator, scoring, and result review are bundled locally. No database or API key is required to run the practice app.