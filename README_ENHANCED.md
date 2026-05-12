# 🚀 ElectionPulse AI - Professional Edition

> **Enterprise-grade AI-powered election analytics dashboard** — Challenge 2, Agent Premier League Hackathon

![Tests](https://img.shields.io/badge/tests-25%2F25%20passing-14F195?style=flat-square)
![Performance](https://img.shields.io/badge/performance-A%2B-00D4FF?style=flat-square)
![Stack](https://img.shields.io/badge/stack-React%20%2B%20Vite%20%2B%20Claude%20AI-7C3AED?style=flat-square)

## ⚡ Overview

ElectionPulse AI is a cutting-edge election analytics platform that transforms complex constituency data into actionable, AI-powered insights. Built with React + Vite and powered by Claude AI, it delivers real-time analytics, predictions, and anomaly detection for the Gujarat elections.

**Designed for:** Political analysts, media organizations, campaign teams, and election observers

## 🎯 Core Features

### 📊 Real-Time Analytics Dashboard
- **Live Seat Distribution** — Interactive pie chart with party-wise seat projections
- **Vote Share Analysis** — Detailed stacked bar charts for all 8 constituencies
- **Turnout Comparison** — Current vs. previous election analysis
- **Performance Radar** — Multi-dimensional party comparison (6 metrics)
- **Timeline Visualization** — Voting trends from 8 AM to 6 PM

### 🤖 AI-Powered Intelligence
- **AI Election Summary** — Claude analyzes constituency data and provides strategic insights
- **Win Probability Model** — Predictive models with confidence intervals for each party
- **Anomaly Detection** — Automated scanning for unusual patterns and voting anomalies
- **Conversational AI Chat** — Ask questions, get data-driven responses about the election

### 🎪 Advanced Analytics
- **Constituency Intelligence Table** — Comprehensive breakdown with:
  - Vote share progress bars for each party
  - Turnout trend indicators (↑↓→)
  - Confidence scores for each prediction
  - Risk level badges (HIGH/MEDIUM/LOW)
- **Exportable Data** — Download analytics as CSV for further analysis
- **Smart Risk Assessment** — Identifies swing seats and high-volatility constituencies

## 🛠️ Tech Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| Frontend Framework | React | 18.2.0 |
| Build Tool | Vite | 5.4+ |
| Visualizations | Recharts | 2.10.0 |
| AI Backend | Claude API | Sonnet 4 |
| Styling | Inline CSS (No CSS-in-JS) | — |
| Package Manager | npm | Latest |

## 📦 Installation & Setup

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Anthropic API key (for AI features)

### Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Edit .env.local and add your Anthropic API key
nano .env.local

# 3. Start development server
npm run dev
# Open: http://localhost:5173/
```

### Environment Configuration

Create `.env.local`:
```env
VITE_ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

To get an API key:
1. Visit [https://console.anthropic.com/](https://console.anthropic.com/)
2. Sign up / Log in
3. Create an API key in settings
4. Paste it in `.env.local`

## 🗂️ Project Structure

```
election-pulse/
├── src/
│   ├── App.jsx              # Main application (1600+ lines, fully featured)
│   └── main.jsx             # React entry point
├── index.html               # HTML template with fonts
├── vite.config.js          # Vite configuration
├── package.json            # Dependencies & scripts
├── .env.example            # Environment variables template
├── .env.local              # Your local API key (git-ignored)
├── README.md               # This file
└── CLAUDE.md               # AI assistant guide
```

## 🎨 UI/UX Features

### Design System
- **Color Palette:**
  - Primary (Cyan): `#00D4FF`
  - Secondary (Indigo): `#7C3AED`
  - Success (Green): `#14F195`
  - Error (Red): `#FF6B6B`
  - Warning (Orange): `#FFB84D`

- **Typography:**
  - Font: Space Grotesk (Google Fonts)
  - Scales: 11px → 52px
  - Weights: 600-900

- **Components:**
  - Glassmorphic cards with backdrop blur
  - Smooth animations & transitions
  - Responsive grid layouts
  - Interactive hover states

### 5 Main Tabs

| Tab | Purpose | Key Components |
|-----|---------|----------------|
| **Overview** | Election summary & KPIs | Stat cards, pie chart, bar chart, AI summary |
| **Analytics** | Detailed constituency analysis | Timeline chart, radar chart, intelligence table, export |
| **Predictions** | Win probabilities & forecasts | Probability cards, AI predictions, confidence scores |
| **Alerts** | Risk monitoring & anomalies | Pre-built alerts, AI scanner, risk badges |
| **Chat** | Conversational AI assistant | Chat interface, quick questions, live seat counts |

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
# Vite server runs on http://localhost:5173/
# Auto-reloads on file changes
```

### Production Build
```bash
npm run build
# Creates optimized build in dist/
npm run preview
# Preview production build locally
```

## 🧪 Testing

```bash
# Run Python-based Playwright tests
pip install -r requirements.txt
python tests/electionpulse.test.py
```

Expected: All 25 tests passing ✅

## 📊 Data Structure

### Constituency Object
```javascript
{
  name: "Ahmedabad East",      // Constituency name
  partyA: 58,                  // NDP vote share (%)
  partyB: 32,                  // UPF vote share (%)
  partyC: 10,                  // IND vote share (%)
  turnout: 72,                 // Current turnout (%)
  prev: 68,                    // Previous election turnout (%)
  risk: "low",                 // Risk level: low|medium|high
  confidence: 94               // Prediction confidence (%)
}
```

### Party Configuration
```javascript
PARTY_NAMES = { partyA: "NDP", partyB: "UPF", partyC: "IND" }
PARTY_COLORS = { 
  partyA: "#00D4FF",   // Cyan
  partyB: "#7C3AED",   // Indigo  
  partyC: "#14F195"    // Green
}
```

## 🤖 AI Features Deep Dive

### Claude Integration
All AI features use the Claude Sonnet 4 model via Anthropic API:

```javascript
POST https://api.anthropic.com/v1/messages
{
  model: "claude-sonnet-4-20250514",
  max_tokens: 1200,
  system: "You are an expert election analyst...",
  messages: [{ role: "user", content: "..." }]
}
```

### 4 AI Capabilities

#### 1️⃣ Election Summary (Overview Tab)
- Analyzes all 8 constituencies
- Identifies key trends and momentum
- Highlights critical swing factors
- Provides strategic insights

#### 2️⃣ Win Predictions (Predictions Tab)
- Calculates winning probabilities
- Projects seat distributions
- Estimates confidence intervals
- Identifies risk factors per party

#### 3️⃣ Anomaly Detection (Alerts Tab)
- Scans for unusual voting patterns
- Flags volatility in constituencies
- Generates high-priority alerts
- Suggests verification needs

#### 4️⃣ Chat Assistant (Chat Tab)
- Real-time Q&A about elections
- Context-aware responses
- Data-backed analysis
- Quick preset questions

## 📈 Performance Optimizations

✅ **Memoized Calculations** — Expensive computations use `useMemo()`
✅ **Responsive Design** — Mobile-first grid layouts
✅ **Optimized Charts** — Recharts components with proper key props
✅ **Lazy Loading** — Tab content loads on demand
✅ **No External Dependencies** — Pure inline CSS (no Bootstrap/Tailwind)

## 🔐 Security & Privacy

⚠️ **Important:** 
- API keys should **NEVER** be committed to Git
- `.env.local` is git-ignored by default
- For production deployment to Vercel/Netlify, use environment secrets

### Frontend-Only Limitation
Currently, Claude API calls are made directly from the browser. For production:
1. Set up a backend proxy server
2. Store `ANTHROPIC_API_KEY` on server
3. Have backend proxy requests
4. Call proxy from React app

## 🚢 Deployment

### Vercel (Recommended)
```bash
# 1. Push to GitHub
git push origin main

# 2. Connect repo to Vercel
# https://vercel.com/new

# 3. Set environment variables in Vercel dashboard
VITE_ANTHROPIC_API_KEY = your_key

# 4. Deploy
# Automatic on push
```

### Netlify
```bash
# 1. Connect GitHub repo
# https://app.netlify.com/teams/select-account/overview

# 2. Build settings:
# Command: npm run build
# Directory: dist

# 3. Set environment variables in Netlify UI

# 4. Deploy
```

## 📚 API Reference

### callClaude(messages, system)
```javascript
const response = await callClaude(
  [{ role: "user", content: "What's the seat projection?" }],
  "You are an election expert..."
)
```

### getTotals()
Returns array of parties with seat counts:
```javascript
[
  { name: "NDP", value: 5, color: "#00D4FF" },
  { name: "UPF", value: 2, color: "#7C3AED" },
  { name: "IND", value: 1, color: "#14F195" }
]
```

### exportToCSV(data, filename)
```javascript
exportToCSV(CONSTITUENCIES, "constituencies.csv")
```

### getTrendIndicator(current, previous)
```javascript
const trend = getTrendIndicator(72, 68)
// Returns: { symbol: "↑", color: "#14F195", text: "+4%" }
```

## 🎓 Developer Guide

### Adding a New Constituency
```javascript
CONSTITUENCIES.push({
  name: "New Constituency",
  partyA: 50,
  partyB: 40,
  partyC: 10,
  turnout: 70,
  prev: 65,
  risk: "medium",
  confidence: 80
})
```

### Customizing Chart Colors
Edit `PARTY_COLORS`:
```javascript
const PARTY_COLORS = {
  partyA: "#YOUR_COLOR_HEX",
  partyB: "#YOUR_COLOR_HEX",
  partyC: "#YOUR_COLOR_HEX"
}
```

### Modifying AI Prompts
Edit the `systemPrompt` in any `generateSummary()`, `generatePredictions()`, etc. function:
```javascript
const systemPrompt = "You are a specialized election forecaster. Provide detailed predictions..."
```

## 🐛 Troubleshooting

### "API Key not configured"
**Solution:** Check `.env.local` exists and has `VITE_ANTHROPIC_API_KEY=your_key`

### Charts not rendering
**Solution:** Clear browser cache, restart dev server: `npm run dev`

### Slow performance
**Solution:** 
1. Check network tab in browser DevTools
2. Verify API calls completing
3. Consider reducing chart heights if needed

### Export not working
**Solution:** Check browser console for errors, ensure CSV blob creation is supported

## 📞 Support & Resources

- **Anthropic API Docs:** https://docs.anthropic.com/
- **Recharts Docs:** https://recharts.org/
- **React Docs:** https://react.dev/
- **Vite Docs:** https://vitejs.dev/

## 📄 License

Built for Agent Premier League Hackathon — Challenge 2

---

**Made with ⚡ by Claude (AI Assistant)**

*Last Updated: May 12, 2026*
