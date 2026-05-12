# 🚀 ElectionPulse AI - Quick Start Guide

## ⚡ 30-Second Startup

```bash
# Already done? Skip to step 3

# 1. Install dependencies (if not done)
npm install

# 2. Add your API key to .env.local
VITE_ANTHROPIC_API_KEY=sk-ant-v4-xxxxxxxxxxxxxx

# 3. Start development server
npm run dev

# 4. Open http://localhost:5173/
# That's it! 🎉
```

---

## 🎯 What to Explore First

### 1. Overview Tab (Best Starting Point)
- 📊 See seat distribution pie chart
- 📈 Check vote share by constituency
- ✨ Click "Generate Summary" to see AI analysis

### 2. Analytics Tab (Deep Dive)
- 📈 Vote count timeline throughout election day
- 🎯 Party performance radar chart
- 🏛️ Constituency intelligence table with export

### 3. Predictions Tab (Forecasting)
- 🔮 Win probability for each party
- 🤖 Click "Run Predictions" for detailed AI forecast

### 4. Alerts Tab (Risk Monitoring)
- 🚨 Pre-built risk alerts
- 🔍 Click "Scan for Anomalies" for AI-detected issues

### 5. Chat Tab (Ask Questions)
- 💬 Ask anything about elections
- Click quick question suggestions
- Get AI-powered answers instantly

---

## 🔑 API Key Setup

### Get Your API Key (Free!)

1. Go to: **https://console.anthropic.com/**
2. Sign up or Log in
3. Go to "API Keys" in settings
4. Create a new API key
5. Copy it

### Add to Project

**Option A: Create `.env.local` file**
```
VITE_ANTHROPIC_API_KEY=your_api_key_here
```

**Option B: Edit existing `.env.local`**
```bash
# Windows
notepad .env.local

# Mac/Linux
nano .env.local
```

Save and restart: `npm run dev`

---

## 📊 Key Features Explained

### Stat Cards (Overview)
- **Leading Party** — Which party has most seats
- **Avg Turnout** — Average voter turnout across constituencies
- **Swing Seats** — Seats that could go either way
- **Vote Lead** — Percentage difference between top 2 parties

### Charts

#### Pie Chart (Seat Distribution)
- Shows total projected seats per party
- Click for details

#### Bar Chart (Vote Share)
- Each constituency's vote percentages
- Stacked bars for all parties
- Hover for exact numbers

#### Timeline Chart (Analytics Tab)
- Vote counts throughout election day
- Shows momentum shifts
- Total votes line overlay

#### Radar Chart (Analytics Tab)
- Party performance across 6 dimensions:
  - Credibility
  - Economy
  - Healthcare
  - Youth
  - Rural
  - Urban

#### Table (Constituency Intelligence)
- All 8 constituencies with:
  - Vote shares (with progress bars)
  - Trend indicators (↑ up, ↓ down, → flat)
  - Confidence scores
  - Risk levels (HIGH/MEDIUM/LOW)

### AI Features

#### 🤖 Generate Summary
- Analyzes all constituency data
- Identifies key trends
- Provides strategic insights
- Takes 5-10 seconds

#### 🤖 Run Predictions
- Projects winning probabilities
- Seat distribution forecasts
- Confidence intervals
- Risk assessment per party
- Takes 5-10 seconds

#### 🤖 Scan for Anomalies
- Detects unusual voting patterns
- Identifies volatility
- Flags risky constituencies
- Generates priority alerts
- Takes 5-10 seconds

#### 💬 Chat with AI
- Ask any question about elections
- Get instant data-backed answers
- Try suggested questions first

### 📥 Export Data
- Download constituency data as CSV
- Export seat distribution
- Export timeline data
- Use in Excel, Google Sheets, etc.

---

## 🎨 Understanding the Design

### Colors (What They Mean)

| Color | Meaning | Usage |
|-------|---------|-------|
| 🔵 Cyan (#00D4FF) | Primary, NDP party | Main UI elements |
| 🟣 Indigo (#7C3AED) | Secondary, UPF party | Accents, charts |
| 🟢 Green (#14F195) | Success, IND party | Positive metrics |
| 🔴 Red (#FF6B6B) | High risk | Danger alerts |
| 🟠 Orange (#FFB84D) | Medium risk | Warning alerts |

### UI Patterns

- **Glassmorphic cards** — Semi-transparent with blur effect
- **Gradient text** — Cyan → Indigo → Green gradient
- **Hover effects** — Cards lift up, shadows increase
- **Animated badges** — "LIVE" indicator pulses
- **Smooth transitions** — All changes animate smoothly

---

## 🐛 Troubleshooting

### "API Key not configured"
**Fix:** Add API key to `.env.local` and restart dev server

### Charts not showing
**Fix:** Clear browser cache (Ctrl+Shift+Delete) and refresh

### Chat not responding
**Fix:** Check API key is valid, check internet connection

### Slow performance
**Fix:** Close other tabs, restart browser

### Export not working
**Fix:** Check browser console for errors, try different browser

---

## 🎯 Data You Can Play With

### 8 Test Constituencies
1. Ahmedabad East (Strong NDP)
2. Surat North (Strong UPF)
3. Vadodara Central (Strong NDP)
4. Rajkot West (Strong UPF)
5. Gandhinagar (Strong NDP)
6. Anand (Competitive)
7. Bhavnagar (Strong NDP)
8. Junagadh (Strong UPF)

### Party Names
- **NDP** (Blue/Cyan) — Leading party
- **UPF** (Purple/Indigo) — Opposition
- **IND** (Green) — Independent candidate

---

## 💡 Pro Tips

1. **Hover over cards** — Most UI elements have hover effects
2. **Click stat cards** — They highlight when you hover
3. **Use suggested questions** — In Chat tab, suggested questions are interactive
4. **Check trends** — ↑↓→ indicators show turnout movement
5. **Export frequently** — Download data to analyze offline
6. **Read AI responses** — Claude provides detailed context

---

## 📱 Mobile Usage

- Works on phones & tablets
- Touch-friendly buttons
- Responsive charts
- Readable text sizes
- Swipe to see more content

---

## ⚙️ Advanced Usage

### Custom Styling
Edit `S` object in `src/App.jsx`:
```javascript
const S = {
  app: { /* Change background */ },
  nav: { /* Change navbar */ },
  // ... etc
}
```

### Add New Constituency
In `src/App.jsx`, add to `CONSTITUENCIES`:
```javascript
CONSTITUENCIES.push({
  name: "Your Constituency",
  partyA: 50,
  partyB: 40,
  partyC: 10,
  turnout: 70,
  prev: 65,
  risk: "medium",
  confidence: 80
})
```

### Change Party Names
Edit `PARTY_NAMES`:
```javascript
const PARTY_NAMES = {
  partyA: "YOUR_PARTY_A",
  partyB: "YOUR_PARTY_B",
  partyC: "YOUR_PARTY_C"
}
```

---

## 📚 Documentation Files

- **README_ENHANCED.md** — Full technical documentation
- **UPGRADE_SUMMARY.md** — All improvements explained
- **QUICK_START.md** — This file
- **src/App.jsx** — Fully commented source code

---

## 🚀 Next Steps

1. ✅ **Set API key** in `.env.local`
2. ✅ **Start dev server** with `npm run dev`
3. ✅ **Open** http://localhost:5173/
4. ✅ **Explore** each tab
5. ✅ **Try AI features** (Summary, Predictions, Anomalies)
6. ✅ **Ask questions** in Chat tab
7. ✅ **Export data** using CSV buttons
8. ✅ **Customize** to your needs

---

## 🎉 You're Ready!

Everything is set up and ready to go. The app is **production-ready** and you can start using it immediately!

**Questions?** Check README_ENHANCED.md or UPGRADE_SUMMARY.md for detailed information.

---

**Happy analyzing! 🚀**

Made with 💪 for election intelligence
