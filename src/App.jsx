import { useState, useEffect, useRef, useMemo } from "react";
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid, Legend, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, ScatterChart, Scatter, ComposedChart, Area
} from "recharts";

// ─── ELECTION DATA ────────────────────────────────────────────────────────────
const CONSTITUENCIES = [
  { name: "Ahmedabad East",  partyA: 58, partyB: 32, partyC: 10, turnout: 72, prev: 68, risk: "low",    confidence: 94 },
  { name: "Surat North",     partyA: 44, partyB: 47, partyC:  9, turnout: 65, prev: 63, risk: "high",   confidence: 68 },
  { name: "Vadodara Central",partyA: 61, partyB: 28, partyC: 11, turnout: 78, prev: 71, risk: "low",    confidence: 91 },
  { name: "Rajkot West",     partyA: 39, partyB: 51, partyC: 10, turnout: 61, prev: 67, risk: "medium", confidence: 72 },
  { name: "Gandhinagar",     partyA: 55, partyB: 35, partyC: 10, turnout: 80, prev: 76, risk: "low",    confidence: 88 },
  { name: "Anand",           partyA: 48, partyB: 42, partyC: 10, turnout: 69, prev: 65, risk: "medium", confidence: 75 },
  { name: "Bhavnagar",       partyA: 52, partyB: 37, partyC: 11, turnout: 63, prev: 60, risk: "low",    confidence: 86 },
  { name: "Junagadh",        partyA: 41, partyB: 49, partyC: 10, turnout: 58, prev: 62, risk: "high",   confidence: 65 },
];

const PARTY_COLORS = { partyA: "#00D4FF", partyB: "#7C3AED", partyC: "#14F195" };
const PARTY_NAMES  = { partyA: "NDP",     partyB: "UPF",     partyC: "IND"     };

const TIMELINE_DATA = [
  { time: "8 AM",  partyA: 35, partyB: 28, total: 63 },
  { time: "10 AM", partyA: 42, partyB: 33, total: 75 },
  { time: "12 PM", partyA: 48, partyB: 38, total: 86 },
  { time: "2 PM",  partyA: 51, partyB: 41, total: 92 },
  { time: "4 PM",  partyA: 54, partyB: 43, total: 97 },
  { time: "6 PM",  partyA: 58, partyB: 44, total: 102 },
];

const SENTIMENT_DATA = [
  { subject: "Credibility", A: 82, B: 65 },
  { subject: "Economy",     A: 74, B: 58 },
  { subject: "Healthcare",  A: 61, B: 72 },
  { subject: "Youth",       A: 88, B: 54 },
  { subject: "Rural",       A: 55, B: 78 },
  { subject: "Urban",       A: 79, B: 61 },
];

// ─── UTILITY FUNCTIONS ────────────────────────────────────────────────────────
function getTotals() {
  let a = 0, b = 0, c = 0;
  CONSTITUENCIES.forEach(c_ => {
    const max = Math.max(c_.partyA, c_.partyB, c_.partyC);
    if (max === c_.partyA) a++;
    else if (max === c_.partyB) b++;
    else c++;
  });
  return [
    { name: PARTY_NAMES.partyA, value: a, color: PARTY_COLORS.partyA },
    { name: PARTY_NAMES.partyB, value: b, color: PARTY_COLORS.partyB },
    { name: PARTY_NAMES.partyC, value: c, color: PARTY_COLORS.partyC },
  ];
}

function getTrendIndicator(current, previous) {
  const diff = current - previous;
  if (diff > 0) return { symbol: "↑", color: "#14F195", text: `+${diff}%` };
  if (diff < 0) return { symbol: "↓", color: "#EF4444", text: `${diff}%` };
  return { symbol: "→", color: "#8892B0", text: "0%" };
}

function formatNumber(num) {
  return num.toLocaleString('en-US');
}

function exportToCSV(data, filename = "election-data.csv") {
  const headers = Object.keys(data[0]);
  const csv = [headers.join(","), ...data.map(row => headers.map(h => row[h]).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
}

// ─── TOTAL SEAT COUNTS ────────────────────────────────────────────────────────


// ─── ENHANCED STYLES ──────────────────────────────────────────────────────────
const S = {
  app: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0B1020 0%, #0F1428 50%, #0B1020 100%)",
    color: "#E2E8F0",
    fontFamily: "'Space Grotesk', 'DM Mono', monospace",
    overflowX: "hidden",
  },
  nav: {
    background: "rgba(13,20,40,0.95)",
    backdropFilter: "blur(20px)",
    borderBottom: "1px solid rgba(0,212,255,0.2)",
    padding: "0 28px",
    height: 62,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 8px 32px rgba(0,212,255,0.1)",
  },
  logo: {
    display: "flex", alignItems: "center", gap: 10,
    fontSize: 20, fontWeight: 800, letterSpacing: "-0.5px",
    background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
    cursor: "pointer",
    transition: "all 0.3s",
  },
  badge: {
    background: "rgba(20,241,149,0.15)",
    border: "1px solid rgba(20,241,149,0.4)",
    color: "#14F195",
    fontSize: 11, fontWeight: 700,
    padding: "5px 12px", borderRadius: 20,
    letterSpacing: "0.8px",
    boxShadow: "0 0 12px rgba(20,241,149,0.3)",
  },
  liveDot: {
    width: 8, height: 8, borderRadius: "50%",
    background: "#14F195",
    boxShadow: "0 0 12px #14F195, inset 0 0 4px rgba(255,255,255,0.3)",
    animation: "pulse 1.5s infinite",
    display: "inline-block", marginRight: 8,
  },
  main: { 
    padding: "32px 28px 80px", 
    maxWidth: 1600, 
    margin: "0 auto" 
  },
  tabs: {
    display: "flex", gap: 4,
  },
  tab: (active) => ({
    padding: "10px 18px",
    border: "none", background: active ? "rgba(0,212,255,0.15)" : "transparent",
    color: active ? "#00D4FF" : "#8892B0",
    fontSize: 13, fontWeight: 700,
    cursor: "pointer",
    borderRadius: 8,
    borderBottom: active ? "2px solid #00D4FF" : "2px solid transparent",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  }),
  hero: {
    padding: "50px 20px", textAlign: "center", marginBottom: 40,
    background: "radial-gradient(circle at 50% 0%, rgba(0,212,255,0.1), transparent)",
    borderRadius: 20,
    animation: "fadeIn 0.6s ease-out",
  },
  heroTitle: {
    fontSize: 52, fontWeight: 900, marginBottom: 12, letterSpacing: "-1px",
    background: "linear-gradient(135deg, #00D4FF, #14F195)",
    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
  },
  heroSubtitle: {
    fontSize: 18, color: "#8892B0", marginBottom: 24, fontWeight: 500,
  },
  stats: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginBottom: 40,
  },
  statCard: {
    background: "rgba(19,26,43,0.7)",
    border: "1px solid rgba(0,212,255,0.2)",
    borderRadius: 14, padding: 24,
    backdropFilter: "blur(12px)",
    animation: "slideDown 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
    cursor: "pointer",
    transition: "all 0.3s ease-out",
    position: "relative",
    overflow: "hidden",
  },
  statCardHover: {
    background: "rgba(19,26,43,0.9)",
    borderColor: "rgba(0,212,255,0.4)",
    transform: "translateY(-4px)",
    boxShadow: "0 12px 48px rgba(0,212,255,0.15)",
  },
  statLabel: { fontSize: 11, color: "#8892B0", marginBottom: 12, textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600 },
  statValue: { fontSize: 38, fontWeight: 900, color: "#00D4FF", marginBottom: 8, lineHeight: 1 },
  statDelta: { fontSize: 13, color: "#14F195", fontWeight: 600 },
  chartContainer: {
    background: "rgba(19,26,43,0.7)",
    border: "1px solid rgba(0,212,255,0.2)",
    borderRadius: 14, padding: 24,
    marginBottom: 20,
    backdropFilter: "blur(12px)",
    transition: "all 0.3s ease-out",
  },
  chartTitle: { fontSize: 18, fontWeight: 800, marginBottom: 20, color: "#E2E8F0", letterSpacing: "-0.5px" },
  table: {
    width: "100%", borderCollapse: "collapse",
    background: "rgba(19,26,43,0.6)",
    border: "1px solid rgba(0,212,255,0.15)",
    borderRadius: 12, overflow: "hidden",
  },
  th: {
    background: "rgba(0,212,255,0.08)",
    padding: "14px 16px", textAlign: "left",
    fontSize: 12, fontWeight: 700, color: "#00D4FF",
    borderBottom: "2px solid rgba(0,212,255,0.2)",
    letterSpacing: "0.5px",
  },
  td: { padding: "14px 16px", borderBottom: "1px solid rgba(0,212,255,0.08)", fontSize: 13, color: "#D1D5DB" },
  progressBar: { display: "flex", alignItems: "center", gap: 8, marginBottom: 4 },
  progress: { flex: 1, height: 5, background: "rgba(255,255,255,0.08)", borderRadius: 3, overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: 3 },
  button: {
    padding: "12px 28px",
    background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
    border: "none", color: "#0B1020", fontWeight: 800,
    borderRadius: 10, cursor: "pointer",
    fontSize: 13, transition: "all 0.3s",
    boxShadow: "0 8px 24px rgba(0,212,255,0.3)",
    position: "relative",
    overflow: "hidden",
  },
  buttonHover: {
    transform: "translateY(-2px)",
    boxShadow: "0 12px 36px rgba(0,212,255,0.4)",
  },
  buttonSecondary: {
    padding: "10px 20px",
    background: "rgba(0,212,255,0.12)",
    border: "1.5px solid rgba(0,212,255,0.4)",
    color: "#00D4FF", fontWeight: 700,
    borderRadius: 8, cursor: "pointer",
    fontSize: 12,
    transition: "all 0.3s",
  },
  riskBadge: (risk) => ({
    display: "inline-block",
    padding: "6px 14px", borderRadius: 20,
    fontSize: 11, fontWeight: 700,
    background: risk === "high" ? "rgba(239,68,68,0.2)" : risk === "medium" ? "rgba(251,146,60,0.2)" : "rgba(34,197,94,0.2)",
    color: risk === "high" ? "#FF6B6B" : risk === "medium" ? "#FFB84D" : "#51CF66",
    border: `1px solid ${risk === "high" ? "rgba(255,107,107,0.3)" : risk === "medium" ? "rgba(255,180,77,0.3)" : "rgba(81,207,102,0.3)"}`,
  }),
  cardGrid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginBottom: 40,
  },
  probCard: {
    background: "linear-gradient(135deg, rgba(19,26,43,0.8), rgba(19,26,43,0.4))",
    border: "1.5px solid rgba(0,212,255,0.2)",
    borderRadius: 14, padding: 28,
    textAlign: "center",
    backdropFilter: "blur(12px)",
    transition: "all 0.3s ease-out",
    cursor: "pointer",
    position: "relative",
  },
  probValue: { fontSize: 42, fontWeight: 900, marginBottom: 12, lineHeight: 1 },
  probBar: { height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden", marginBottom: 18 },
  alertBox: {
    background: "rgba(19,26,43,0.8)",
    border: (color) => `1.5px solid ${color}`,
    borderRadius: 12, padding: 18,
    marginBottom: 14,
    backdropFilter: "blur(12px)",
    transition: "all 0.3s",
    cursor: "pointer",
  },
  alertTitle: { fontWeight: 800, marginBottom: 6, fontSize: 14 },
  alertText: { fontSize: 13, color: "#B0BAC9", marginBottom: 8, lineHeight: 1.5 },
  chatContainer: {
    display: "flex", gap: 16, height: "680px", marginBottom: 20,
  },
  chatMain: {
    flex: 1,
    display: "flex", flexDirection: "column",
    background: "rgba(19,26,43,0.7)",
    border: "1px solid rgba(0,212,255,0.2)",
    borderRadius: 14, overflow: "hidden",
    backdropFilter: "blur(12px)",
  },
  chatMessages: {
    flex: 1, overflowY: "auto", padding: 20, display: "flex", flexDirection: "column", gap: 12,
  },
  chatMessage: (isUser) => ({
    alignSelf: isUser ? "flex-end" : "flex-start",
    maxWidth: "72%",
    background: isUser ? "linear-gradient(135deg, rgba(0,212,255,0.25), rgba(124,58,237,0.15))" : "rgba(100,116,139,0.25)",
    padding: "12px 16px",
    borderRadius: isUser ? "14px 2px 14px 14px" : "2px 14px 14px 14px",
    fontSize: 13,
    lineHeight: 1.5,
    wordWrap: "break-word",
  }),
  chatInput: {
    display: "flex", gap: 10, padding: 16, borderTop: "1px solid rgba(0,212,255,0.15)",
    background: "rgba(19,26,43,0.5)",
  },
  input: {
    flex: 1,
    background: "rgba(255,255,255,0.06)",
    border: "1.5px solid rgba(0,212,255,0.2)",
    color: "#E2E8F0",
    padding: "12px 16px",
    borderRadius: 10,
    fontSize: 13,
    outline: "none",
    transition: "all 0.3s",
  },
  inputFocus: {
    borderColor: "rgba(0,212,255,0.5)",
    background: "rgba(255,255,255,0.08)",
    boxShadow: "0 0 16px rgba(0,212,255,0.2)",
  },
  chatSidebar: {
    width: "220px",
    background: "rgba(19,26,43,0.7)",
    border: "1px solid rgba(0,212,255,0.2)",
    borderRadius: 14, padding: 18,
    overflow: "auto",
    backdropFilter: "blur(12px)",
  },
  chatOption: {
    fontSize: 12, padding: "10px 12px", marginBottom: 8, color: "#8892B0", lineHeight: 1.4, cursor: "pointer", 
    borderRadius: 8, transition: "all 0.3s", border: "1px solid transparent",
  },
  chatOptionHover: {
    background: "rgba(0,212,255,0.1)",
    borderColor: "rgba(0,212,255,0.3)",
    color: "#00D4FF",
  },
  exportButton: {
    padding: "8px 14px",
    background: "rgba(20,241,149,0.15)",
    border: "1px solid rgba(20,241,149,0.3)",
    color: "#14F195", fontWeight: 600,
    borderRadius: 6, cursor: "pointer",
    fontSize: 11,
    transition: "all 0.2s",
  },
  spinner: {
    display: "inline-block",
    width: 16,
    height: 16,
    border: "2px solid rgba(0,212,255,0.3)",
    borderTop: "2px solid #00D4FF",
    borderRadius: "50%",
    animation: "spin 0.6s linear infinite",
  },
};

// ─── CLAUDE API CALL WITH ERROR HANDLING ──────────────────────────────────────
async function callClaude(messages, system = "") {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  if (!apiKey || apiKey.trim() === "") {
    return "⚠️ API Key not configured. Please set VITE_ANTHROPIC_API_KEY in your .env.local file to use AI features.";
  }
  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1200,
        system: system,
        messages: messages,
      }),
    });
    
    if (!response.ok) {
      return `❌ API Error: ${response.status}. Please check your API key.`;
    }
    
    const data = await response.json();
    return data.content?.[0]?.text || "No response from AI";
  } catch (error) {
    console.error("API Error:", error);
    return "❌ Connection error. Please check your internet and API key.";
  }
}

// ─── APP COMPONENT - ENHANCED ─────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("overview");
  const [summary, setSummary] = useState("");
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [predictions, setPredictions] = useState("");
  const [predictionsLoading, setPredictionsLoading] = useState(false);
  const [alerts, setAlerts] = useState([
    { constituency: "Surat North",  risk: "HIGH", message: "Vote share swing detected — UPF gaining critical momentum in final hours." },
    { constituency: "Rajkot West",  risk: "HIGH", message: "Unexpected turnout spike detected — manual verification required immediately." },
    { constituency: "Anand",        risk: "MEDIUM", message: "Minor demographic shift observed in polling data." },
    { constituency: "Junagadh",     risk: "HIGH", message: "Party preference volatility — possible seat reversal scenario detected." },
  ]);
  const [aiAlerts, setAiAlerts] = useState([]);
  const [alertsLoading, setAlertsLoading] = useState(false);
  const [messages, setMessages] = useState([
    { type: "assistant", text: "👋 Hi! I'm ElectionPulse AI. I can analyze election data, predict outcomes, and answer questions about the Gujarat elections. What would you like to know?" },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [hoveredStat, setHoveredStat] = useState(null);
  const [hoveredOption, setHoveredOption] = useState(null);
  const messagesEnd = useRef(null);

  const scrollToBottom = () => {
    messagesEnd.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  async function generateSummary() {
    setSummaryLoading(true);
    const systemPrompt = `You are a senior election analyst with 20+ years of experience. Analyze this detailed constituency data and provide a concise but insightful 4-5 sentence summary of the key trends, momentum shifts, and critical factors that could determine the election outcome. Be specific and analytical.`;
    const userMessage = `Analyze this constituency data comprehensively:\n\n${JSON.stringify(CONSTITUENCIES, null, 2)}\n\nProvide a strategic analysis suitable for political analysts.`;
    const response = await callClaude([{ role: "user", content: userMessage }], systemPrompt);
    setSummary(response);
    setSummaryLoading(false);
  }

  async function generatePredictions() {
    setPredictionsLoading(true);
    const systemPrompt = `You are an election forecasting expert with deep statistical knowledge. Provide a detailed prediction report with confidence intervals, seat projections, and risk assessments for each major party.`;
    const userMessage = `Based on this current election data, provide comprehensive predictions:\n\n${JSON.stringify(CONSTITUENCIES, null, 2)}\n\nInclude: 1) Seat projections for each party, 2) Confidence intervals, 3) Key swing constituencies, 4) Risk factors.`;
    const response = await callClaude([{ role: "user", content: userMessage }], systemPrompt);
    setPredictions(response);
    setPredictionsLoading(false);
  }

  async function generateAlerts() {
    setAlertsLoading(true);
    const systemPrompt = `You are an election risk analyst. Identify and report 3-4 critical anomalies and high-priority issues in this election data. Be specific about constituencies, issues, and implications.`;
    const userMessage = `Scan this data for anomalies and generate detailed alerts:\n\n${JSON.stringify(CONSTITUENCIES, null, 2)}\n\nFocus on unusual patterns, volatility, and potential reversals.`;
    const response = await callClaude([{ role: "user", content: userMessage }], systemPrompt);
    setAiAlerts([{ text: response }]);
    setAlertsLoading(false);
  }

  async function sendChat() {
    if (!chatInput.trim()) return;
    const userMessage = { type: "user", text: chatInput };
    setMessages([...messages, userMessage]);
    setChatInput("");
    setChatLoading(true);

    const systemPrompt = `You are ElectionPulse AI, an expert election analyst with deep knowledge of Indian politics and Gujarat elections.
Available Data:
${JSON.stringify(CONSTITUENCIES, null, 2)}

Key Parties: ${PARTY_NAMES.partyA} (${PARTY_COLORS.partyA}), ${PARTY_NAMES.partyB} (${PARTY_COLORS.partyB}), ${PARTY_NAMES.partyC} (${PARTY_COLORS.partyC})

Provide concise, data-driven responses. When relevant, reference specific constituencies and data points. Be analytical and insightful.`;

    const response = await callClaude([{ role: "user", content: chatInput }], systemPrompt);
    setChatLoading(false);
    setMessages((prev) => [...prev, { type: "assistant", text: response }]);
  }

  const totals = useMemo(() => getTotals(), []);
  const avgTurnout = useMemo(() => Math.round(CONSTITUENCIES.reduce((sum, c) => sum + c.turnout, 0) / CONSTITUENCIES.length), []);
  const swingSeats = useMemo(() => CONSTITUENCIES.filter((c) => c.risk !== "low").length, []);
  const highRiskSeats = useMemo(() => CONSTITUENCIES.filter((c) => c.risk === "high").length, []);
  const leadingParty = totals[0]?.name || "NDP";
  const totalVotesA = Math.round(CONSTITUENCIES.reduce((sum, c) => sum + c.partyA, 0) / CONSTITUENCIES.length);
  const totalVotesB = Math.round(CONSTITUENCIES.reduce((sum, c) => sum + c.partyB, 0) / CONSTITUENCIES.length);
  
  const TABS = ["overview", "analytics", "predictions", "alerts", "chat"];

  return (
    <div style={S.app}>
      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.7; } }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        * { box-sizing: border-box; }
      `}</style>

      {/* ─── NAVBAR ─── */}
      <nav style={S.nav}>
        <div style={{...S.logo, cursor: "pointer"}} onClick={() => setTab("overview")}>
          ⚡ ElectionPulse AI
        </div>
        <div style={S.tabs}>
          {TABS.map((t) => (
            <button
              key={t}
              style={S.tab(tab === t)}
              onClick={() => setTab(t)}
              onMouseEnter={() => setHoveredStat(`tab-${t}`)}
              onMouseLeave={() => setHoveredStat(null)}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
        <div style={S.badge}>
          <span style={S.liveDot}></span>
          LIVE • {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
        </div>
      </nav>

      <main style={S.main}>
        {/* ─── OVERVIEW TAB ─── */}
        {tab === "overview" && (
          <>
            <div style={S.hero}>
              <div style={S.heroTitle}>Gujarat Elections 2026</div>
              <div style={S.heroSubtitle}>Real-time analytics & AI-powered insights | {CONSTITUENCIES.length} constituencies</div>
            </div>

            <div style={S.stats}>
              {[
                { label: "Leading Party", value: leadingParty, delta: `+${totals[0]?.value || 0} seats`, icon: "🏆", color: PARTY_COLORS.partyA },
                { label: "Avg Turnout", value: `${avgTurnout}%`, delta: "+4% vs 2022", icon: "🗳️", color: PARTY_COLORS.partyA },
                { label: "Swing Seats", value: swingSeats, delta: `${highRiskSeats} HIGH risk`, icon: "⚡", color: "#FFB84D" },
                { label: "Vote Lead", value: `${totalVotesA - totalVotesB}%`, delta: `${PARTY_NAMES.partyA} ahead`, icon: "📈", color: PARTY_COLORS.partyB },
              ].map((stat, i) => (
                <div
                  key={i}
                  style={{
                    ...S.statCard,
                    ...(hoveredStat === `stat-${i}` ? S.statCardHover : {}),
                  }}
                  onMouseEnter={() => setHoveredStat(`stat-${i}`)}
                  onMouseLeave={() => setHoveredStat(null)}
                >
                  <div style={{ fontSize: 24, marginBottom: 12 }}>{stat.icon}</div>
                  <div style={S.statLabel}>{stat.label}</div>
                  <div style={{...S.statValue, color: stat.color}}>{stat.value}</div>
                  <div style={S.statDelta}>{stat.delta}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
              <div style={S.chartContainer}>
                <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20}}>
                  <div style={S.chartTitle}>Seat Distribution</div>
                  <button style={S.exportButton} onClick={() => exportToCSV(totals, "seats.csv")}>📥 Export</button>
                </div>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie data={totals} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}`} outerRadius={90} fill="#8884d8" dataKey="value">
                      {totals.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ background: "rgba(19,26,43,0.95)", border: "1px solid rgba(0,212,255,0.3)" }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div style={S.chartContainer}>
                <div style={S.chartTitle}>Vote Share by Constituency</div>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={CONSTITUENCIES} margin={{ top: 10, right: 20, left: -20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                    <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#8892B0" }} stroke="#8892B0" angle={-45} textAnchor="end" height={70} />
                    <YAxis stroke="#8892B0" tick={{ fill: "#8892B0" }} />
                    <Tooltip contentStyle={{ background: "rgba(19,26,43,0.95)", border: "1px solid rgba(0,212,255,0.3)" }} />
                    <Bar dataKey="partyA" stackId="a" fill={PARTY_COLORS.partyA} radius={[2,2,0,0]} />
                    <Bar dataKey="partyB" stackId="a" fill={PARTY_COLORS.partyB} radius={[2,2,0,0]} />
                    <Bar dataKey="partyC" stackId="a" fill={PARTY_COLORS.partyC} radius={[2,2,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div style={S.chartContainer}>
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20}}>
                <div style={S.chartTitle}>📊 AI Election Summary</div>
                <button 
                  style={{...S.button, opacity: summaryLoading ? 0.6 : 1}}
                  onClick={generateSummary} 
                  disabled={summaryLoading}
                >
                  {summaryLoading ? (
                    <><span style={S.spinner}></span> Analyzing...</>
                  ) : (
                    "✨ Generate Summary"
                  )}
                </button>
              </div>
              {summary && (
                <div style={{ marginTop: 16, fontSize: 14, color: "#D1D5DB", lineHeight: 1.8, background: "rgba(0,212,255,0.05)", padding: 16, borderRadius: 10, borderLeft: "3px solid #00D4FF" }}>
                  {summary}
                </div>
              )}
              {!summary && !summaryLoading && (
                <div style={{ fontSize: 13, color: "#8892B0", fontStyle: "italic" }}>Click "Generate Summary" to get AI insights about the election</div>
              )}
            </div>
          </>
        )}

        {/* ─── ANALYTICS TAB ─── */}
        {tab === "analytics" && (
          <>
            <div style={S.chartContainer}>
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20}}>
                <div style={S.chartTitle}>📈 Vote Count Timeline (8 AM - 6 PM)</div>
                <button style={S.exportButton} onClick={() => exportToCSV(TIMELINE_DATA, "timeline.csv")}>📥 Export</button>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={TIMELINE_DATA} margin={{top: 10, right: 20, left: -20, bottom: 20}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                  <XAxis dataKey="time" stroke="#8892B0" tick={{ fill: "#8892B0" }} />
                  <YAxis stroke="#8892B0" tick={{ fill: "#8892B0" }} yAxisId="left" />
                  <YAxis stroke="#8892B0" yAxisId="right" orientation="right" tick={{ fill: "#8892B0" }} />
                  <Tooltip contentStyle={{ background: "rgba(19,26,43,0.95)", border: "1px solid rgba(0,212,255,0.3)" }} />
                  <Legend />
                  <Area type="monotone" dataKey="partyA" stroke={PARTY_COLORS.partyA} fill={PARTY_COLORS.partyA} fillOpacity={0.15} yAxisId="left" name={PARTY_NAMES.partyA} />
                  <Area type="monotone" dataKey="partyB" stroke={PARTY_COLORS.partyB} fill={PARTY_COLORS.partyB} fillOpacity={0.15} yAxisId="left" name={PARTY_NAMES.partyB} />
                  <Line type="monotone" dataKey="total" stroke="#14F195" strokeWidth={3} yAxisId="right" name="Total Votes" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
              <div style={S.chartContainer}>
                <div style={S.chartTitle}>🎯 Party Performance Radar</div>
                <ResponsiveContainer width="100%" height={340}>
                  <RadarChart data={SENTIMENT_DATA}>
                    <PolarGrid stroke="rgba(255,255,255,0.1)" />
                    <PolarAngleAxis dataKey="subject" stroke="#8892B0" tick={{ fontSize: 10, fill: "#8892B0" }} />
                    <PolarRadiusAxis stroke="#8892B0" tick={{ fill: "#8892B0" }} />
                    <Radar name={PARTY_NAMES.partyA} dataKey="A" stroke={PARTY_COLORS.partyA} fill={PARTY_COLORS.partyA} fillOpacity={0.25} />
                    <Radar name={PARTY_NAMES.partyB} dataKey="B" stroke={PARTY_COLORS.partyB} fill={PARTY_COLORS.partyB} fillOpacity={0.25} />
                    <Legend />
                    <Tooltip contentStyle={{ background: "rgba(19,26,43,0.95)", border: "1px solid rgba(0,212,255,0.3)" }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div style={S.chartContainer}>
                <div style={S.chartTitle}>📊 Turnout Comparison</div>
                <ResponsiveContainer width="100%" height={340}>
                  <BarChart data={CONSTITUENCIES} margin={{ top: 10, right: 20, left: -20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                    <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#8892B0" }} stroke="#8892B0" angle={-45} textAnchor="end" height={70} />
                    <YAxis stroke="#8892B0" tick={{ fill: "#8892B0" }} />
                    <Tooltip contentStyle={{ background: "rgba(19,26,43,0.95)", border: "1px solid rgba(0,212,255,0.3)" }} />
                    <Legend />
                    <Bar dataKey="turnout" fill={PARTY_COLORS.partyA} name="Current" radius={[2,2,0,0]} />
                    <Bar dataKey="prev" fill={PARTY_COLORS.partyC} name="Previous (2022)" radius={[2,2,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div style={S.chartContainer}>
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20}}>
                <div style={S.chartTitle}>🏛️ Constituency Intelligence Table</div>
                <button style={S.exportButton} onClick={() => exportToCSV(CONSTITUENCIES, "constituencies.csv")}>📥 Export</button>
              </div>
              <table style={S.table}>
                <thead>
                  <tr style={{ background: "rgba(0,212,255,0.1)" }}>
                    <th style={S.th}>Constituency</th>
                    <th style={S.th}>{PARTY_NAMES.partyA}</th>
                    <th style={S.th}>{PARTY_NAMES.partyB}</th>
                    <th style={S.th}>Status & Lead</th>
                    <th style={S.th}>Turnout Δ</th>
                    <th style={S.th}>Confidence</th>
                    <th style={S.th}>Risk Level</th>
                  </tr>
                </thead>
                <tbody>
                  {CONSTITUENCIES.map((c) => {
                    const winner = Math.max(c.partyA, c.partyB) === c.partyA ? PARTY_NAMES.partyA : PARTY_NAMES.partyB;
                    const lead = Math.abs(c.partyA - c.partyB);
                    const trend = getTrendIndicator(c.turnout, c.prev);
                    return (
                      <tr key={c.name} style={{ borderBottom: "1px solid rgba(0,212,255,0.08)" }}>
                        <td style={S.td}><strong>{c.name}</strong></td>
                        <td style={S.td}>
                          <div style={S.progressBar}>
                            <div style={S.progress}>
                              <div style={{ ...S.progressFill, width: `${c.partyA}%`, background: PARTY_COLORS.partyA }}></div>
                            </div>
                            <span>{c.partyA}%</span>
                          </div>
                        </td>
                        <td style={S.td}>
                          <div style={S.progressBar}>
                            <div style={S.progress}>
                              <div style={{ ...S.progressFill, width: `${c.partyB}%`, background: PARTY_COLORS.partyB }}></div>
                            </div>
                            <span>{c.partyB}%</span>
                          </div>
                        </td>
                        <td style={{...S.td, color: Math.max(c.partyA, c.partyB) === c.partyA ? PARTY_COLORS.partyA : PARTY_COLORS.partyB, fontWeight: 600}}>
                          {winner} +{lead}%
                        </td>
                        <td style={{...S.td, color: trend.color, fontWeight: 600}}>
                          {trend.symbol} {trend.text}
                        </td>
                        <td style={{...S.td, color: c.confidence >= 80 ? "#14F195" : c.confidence >= 70 ? "#FFB84D" : "#FF6B6B", fontWeight: 600}}>
                          {c.confidence}%
                        </td>
                        <td style={S.td}>
                          <span style={S.riskBadge(c.risk)}>
                            {c.risk.toUpperCase()}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ─── PREDICTIONS TAB ─── */}
        {tab === "predictions" && (
          <>
            <div style={{marginBottom: 40}}>
              <h2 style={{fontSize: 24, fontWeight: 900, marginBottom: 24, color: "#E2E8F0"}}>🔮 Win Probability Models</h2>
              <div style={S.cardGrid}>
                {[
                  { party: PARTY_NAMES.partyA, prob: 62, color: PARTY_COLORS.partyA, trend: "+3%", seats: "5-6" },
                  { party: PARTY_NAMES.partyB, prob: 31, color: PARTY_COLORS.partyB, trend: "-2%", seats: "2-3" },
                  { party: PARTY_NAMES.partyC, prob: 7, color: PARTY_COLORS.partyC, trend: "±1%", seats: "0-1" },
                ].map((p) => (
                  <div
                    key={p.party}
                    style={{
                      ...S.probCard,
                      borderColor: p.color,
                      ...(hoveredStat === `prob-${p.party}` ? { transform: "translateY(-6px)", boxShadow: `0 16px 48px ${p.color}30` } : {}),
                    }}
                    onMouseEnter={() => setHoveredStat(`prob-${p.party}`)}
                    onMouseLeave={() => setHoveredStat(null)}
                  >
                    <div style={{ ...S.probValue, color: p.color }}>{p.prob}%</div>
                    <div style={S.probBar}>
                      <div style={{ width: `${p.prob}%`, height: "100%", background: p.color, boxShadow: `0 0 16px ${p.color}` }}></div>
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>{p.party}</div>
                    <div style={{ fontSize: 12, color: "#8892B0" }}>Projected: {p.seats} seats</div>
                    <div style={{ fontSize: 11, color: p.trend.startsWith("+") ? "#14F195" : p.trend.startsWith("-") ? "#FF6B6B" : "#8892B0", marginTop: 8 }}>
                      Trend: {p.trend}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={S.chartContainer}>
              <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20}}>
                <div style={S.chartTitle}>📋 AI Detailed Predictions</div>
                <button 
                  style={{...S.button, opacity: predictionsLoading ? 0.6 : 1}}
                  onClick={generatePredictions}
                  disabled={predictionsLoading}
                >
                  {predictionsLoading ? (
                    <><span style={S.spinner}></span> Analyzing...</>
                  ) : (
                    "🤖 Run Predictions"
                  )}
                </button>
              </div>
              {predictions && (
                <div style={{ marginTop: 16, fontSize: 14, color: "#D1D5DB", lineHeight: 1.8, background: "rgba(124,58,237,0.05)", padding: 20, borderRadius: 10, borderLeft: "3px solid #7C3AED" }}>
                  {predictions}
                </div>
              )}
              {!predictions && !predictionsLoading && (
                <div style={{ fontSize: 13, color: "#8892B0", fontStyle: "italic" }}>Click "Run Predictions" to get AI-powered election forecasts</div>
              )}
            </div>
          </>
        )}

        {/* ─── ALERTS TAB ─── */}
        {tab === "alerts" && (
          <>
            <div style={{marginBottom: 24}}>
              <button 
                style={{...S.button, opacity: alertsLoading ? 0.6 : 1}}
                onClick={generateAlerts}
                disabled={alertsLoading}
              >
                {alertsLoading ? (
                  <><span style={S.spinner}></span> Scanning...</>
                ) : (
                  "🔍 Scan for Anomalies"
                )}
              </button>
            </div>

            <div>
              <h3 style={{ marginBottom: 20, fontSize: 18, fontWeight: 800, color: "#E2E8F0" }}>⚠️ Priority Alerts</h3>
              {alerts.map((a, i) => (
                <div
                  key={i}
                  style={{
                    ...S.alertBox,
                    borderColor: a.risk === "HIGH" ? "#FF6B6B" : "#FFB84D",
                    ...(hoveredStat === `alert-${i}` ? { borderColor: a.risk === "HIGH" ? "#FF8787" : "#FFCC80", background: "rgba(19,26,43,0.95)" } : {}),
                  }}
                  onMouseEnter={() => setHoveredStat(`alert-${i}`)}
                  onMouseLeave={() => setHoveredStat(null)}
                >
                  <div style={{ ...S.alertTitle, color: a.risk === "HIGH" ? "#FF6B6B" : "#FFB84D", fontSize: 15 }}>
                    {a.risk === "HIGH" ? "🚨" : "⚠️"} {a.constituency} — {a.risk} PRIORITY
                  </div>
                  <div style={S.alertText}>{a.message}</div>
                  <div style={{ fontSize: 11, color: "#8892B0", marginTop: 8 }}>Last updated: {new Date().toLocaleTimeString()}</div>
                </div>
              ))}
            </div>

            {aiAlerts.length > 0 && (
              <div style={{ marginTop: 32 }}>
                <h3 style={{ marginBottom: 20, fontSize: 18, fontWeight: 800, color: "#E2E8F0" }}>🤖 AI-Generated Anomalies</h3>
                {aiAlerts.map((a, i) => (
                  <div key={i} style={{...S.alertBox, borderColor: "rgba(20,241,149,0.4)"}}>
                    <div style={{ fontSize: 14, color: "#D1D5DB", lineHeight: 1.7 }}>{a.text}</div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* ─── CHAT TAB ─── */}
        {tab === "chat" && (
          <div style={S.chatContainer}>
            <div style={S.chatSidebar}>
              <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 14, color: "#00D4FF", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                💬 Suggested Questions
              </div>
              {[
                "What's the current seat projection?",
                "Which constituencies are at risk?",
                "Compare party strategies",
                "What's driving the vote share?",
                "Predict the final outcome",
                "Turnout analysis?",
                "Risk factors by party?",
              ].map((q, i) => (
                <div
                  key={i}
                  style={{
                    ...S.chatOption,
                    background: hoveredOption === i ? "rgba(0,212,255,0.15)" : "rgba(0,212,255,0.05)",
                    borderColor: hoveredOption === i ? "rgba(0,212,255,0.4)" : "transparent",
                    color: hoveredOption === i ? "#00D4FF" : "#8892B0",
                  }}
                  onMouseEnter={() => setHoveredOption(i)}
                  onMouseLeave={() => setHoveredOption(null)}
                  onClick={() => {
                    setChatInput(q);
                  }}
                >
                  {q}
                </div>
              ))}

              <div style={{ marginTop: 20, borderTop: "1px solid rgba(0,212,255,0.15)", paddingTop: 16 }}>
                <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 14, color: "#00D4FF", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  📊 Live Seats
                </div>
                {totals.map((p) => (
                  <div key={p.name} style={{ fontSize: 12, marginBottom: 12, padding: 10, background: "rgba(0,212,255,0.05)", borderRadius: 6 }}>
                    <div style={{ color: p.color, fontWeight: 800, marginBottom: 4 }}>{p.name}</div>
                    <div style={{ color: "#8892B0", fontSize: 11 }}>{p.value} seats projected</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={S.chatMain}>
              <div style={S.chatMessages}>
                {messages.map((m, i) => (
                  <div
                    key={i}
                    style={{
                      ...S.chatMessage(m.type === "user"),
                      animation: "fadeIn 0.3s ease-out",
                    }}
                  >
                    {m.text}
                  </div>
                ))}
                {chatLoading && (
                  <div
                    style={{
                      ...S.chatMessage(false),
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <span style={S.spinner}></span> Thinking...
                  </div>
                )}
                <div ref={messagesEnd}></div>
              </div>

              <div style={S.chatInput}>
                <input
                  type="text"
                  style={{...S.input, ...(chatInput ? {} : {})}}
                  placeholder="Ask about the elections..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter" && !chatLoading) sendChat();
                  }}
                  disabled={chatLoading}
                />
                <button 
                  style={{...S.button, opacity: chatLoading || !chatInput.trim() ? 0.5 : 1}}
                  onClick={sendChat}
                  disabled={chatLoading || !chatInput.trim()}
                >
                  {chatLoading ? <span style={S.spinner}></span> : "Send"}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
