# ⚡ ElectionPulse AI

> AI-powered election analytics dashboard — Agent Premier League Hackathon, Challenge 2

![Tests](https://img.shields.io/badge/tests-25%2F25%20passing-14F195?style=flat-square)
![Score](https://img.shields.io/badge/playwright-100%25-00D4FF?style=flat-square)
![Stack](https://img.shields.io/badge/stack-React%20%2B%20Vite%20%2B%20Claude%20AI-7C3AED?style=flat-square)

## 🎯 What It Does

ElectionPulse AI transforms complex Gujarat election data into simple, intuitive insights
for citizens, journalists, and analysts — powered by Claude AI (Anthropic).

**Core Features:**
- Live seat distribution + vote share charts
- Constituency intelligence table with risk badges
- AI-generated win probability predictions
- Automated election risk alerts & anomaly detection
- Conversational AI chat assistant (Claude-powered)
- Timeline, radar, and turnout analytics

## 🚀 Quick Start

```bash
npm install
npm run dev
# Open http://localhost:5173
```

## 🏗️ Tech Stack

| Layer      | Technology              |
|------------|-------------------------|
| Frontend   | React 18 + Vite         |
| Charts     | Recharts                |
| AI         | Claude API (Anthropic)  |
| Testing    | Playwright (Python)     |
| Deployment | Vercel / Netlify        |

## 📁 Project Structure

```
electionpulse/
├── src/App.jsx                  # Main application
├── tests/electionpulse.test.py  # 25 Playwright tests
├── test-results.json            # Latest test output
├── test-screenshot.png          # Latest screenshot
├── CLAUDE.md                    # AI assistant guide
├── prompt.txt                   # Master build prompt
├── requirements.txt             # Python dependencies
└── README.md
```

## 🧪 Running Tests

```bash
pip install playwright
python -m playwright install chromium
npm run build && npm run preview &
python tests/electionpulse.test.py
```

**Latest Result: 25/25 PASSED — 100%**

## 🎨 Design Colors

```
Background:  #0B1020   Cards: #131A2B
Blue Accent: #00D4FF   Indigo: #7C3AED   Green: #14F195
Font: Space Grotesk
```

## 🌐 Deploy

```bash
npm install -g vercel && vercel --prod
```

**Built for Agent Premier League Hackathon — Challenge 2**
*Making election data understandable for common citizens using AI.*
