# CLAUDE.md — ElectionPulse AI

This file tells Claude (the AI assistant) how to work with this codebase.

## Project Overview

ElectionPulse AI is a React + Vite single-page application that displays
election analytics for Gujarat constituencies, powered by the Claude API.

## Architecture

- **Single file app**: All logic lives in `src/App.jsx`
- **No backend**: Claude API is called directly from the browser
- **No auth**: Demo/hackathon app — no login required
- **Static data**: Election data is hardcoded in `CONSTITUENCIES` array

## Key Constants (top of App.jsx)

```js
CONSTITUENCIES  // Array of 8 Gujarat constituency objects
PARTY_COLORS    // { partyA: "#00D4FF", partyB: "#7C3AED", partyC: "#14F195" }
PARTY_NAMES     // { partyA: "NDP", partyB: "UPF", partyC: "IND" }
TIMELINE_DATA   // Hourly vote count data
SENTIMENT_DATA  // Radar chart data for party comparison
```

## AI Integration

The `callClaude()` function at line ~130 calls the Anthropic API:

```js
async function callClaude(messages, system = "") {
  // POST to https://api.anthropic.com/v1/messages
  // Model: claude-sonnet-4-20250514
  // Returns: string (assistant reply)
}
```

**Four AI features:**
1. `generateSummary()` — Overview tab AI summary
2. `generatePredictions()` — Predictions tab report
3. `generateAlerts()` — Alerts tab anomaly detection
4. `sendChat()` — Chat tab conversational AI

## Tab Structure

```
tab === "overview"    → Hero + stat cards + charts + AI summary
tab === "analytics"   → Timeline + radar + table + turnout chart
tab === "predictions" → Probability cards + AI report
tab === "alerts"      → Static alerts + AI scanner
tab === "chat"        → Full chatbot UI
```

## Styling Approach

All styles are inline using the `S` object (style dictionary).
No CSS modules, no Tailwind — pure inline React styles.
Design tokens live in the `S` object at the top of the file.

## When Modifying This Code

- To add a constituency: append to `CONSTITUENCIES` array
- To change party names/colors: update `PARTY_NAMES` / `PARTY_COLORS`
- To add a new tab: add to `TABS` array and add `{tab === "newtab" && ...}` block
- To change AI behavior: modify the system prompt in each `callClaude()` call
- To update chart data: modify `TIMELINE_DATA` or `SENTIMENT_DATA`

## Running Locally

```bash
npm install && npm run dev
```

## Testing

```bash
npm run build
npm run preview &
python tests/electionpulse.test.py
```

## Deployment Notes

For external deployment (Vercel/Netlify), the Claude API calls need
a backend proxy with `ANTHROPIC_API_KEY` set as an environment variable,
since the API key cannot be exposed in frontend code.
