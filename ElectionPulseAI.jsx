import { useState, useEffect, useRef } from "react";
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid, Legend, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis
} from "recharts";

// ─── ELECTION DATA ────────────────────────────────────────────────────────────
const CONSTITUENCIES = [
  { name: "Ahmedabad East",  partyA: 58, partyB: 32, partyC: 10, turnout: 72, prev: 68, risk: "low"    },
  { name: "Surat North",     partyA: 44, partyB: 47, partyC:  9, turnout: 65, prev: 63, risk: "high"   },
  { name: "Vadodara Central",partyA: 61, partyB: 28, partyC: 11, turnout: 78, prev: 71, risk: "low"    },
  { name: "Rajkot West",     partyA: 39, partyB: 51, partyC: 10, turnout: 61, prev: 67, risk: "medium" },
  { name: "Gandhinagar",     partyA: 55, partyB: 35, partyC: 10, turnout: 80, prev: 76, risk: "low"    },
  { name: "Anand",           partyA: 48, partyB: 42, partyC: 10, turnout: 69, prev: 65, risk: "medium" },
  { name: "Bhavnagar",       partyA: 52, partyB: 37, partyC: 11, turnout: 63, prev: 60, risk: "low"    },
  { name: "Junagadh",        partyA: 41, partyB: 49, partyC: 10, turnout: 58, prev: 62, risk: "high"   },
];

const PARTY_COLORS = { partyA: "#00D4FF", partyB: "#7C3AED", partyC: "#14F195" };
const PARTY_NAMES  = { partyA: "NDP",     partyB: "UPF",     partyC: "IND"     };

const TIMELINE_DATA = [
  { time: "8 AM",  partyA: 35, partyB: 28 },
  { time: "10 AM", partyA: 42, partyB: 33 },
  { time: "12 PM", partyA: 48, partyB: 38 },
  { time: "2 PM",  partyA: 51, partyB: 41 },
  { time: "4 PM",  partyA: 54, partyB: 43 },
  { time: "6 PM",  partyA: 58, partyB: 44 },
];

const SENTIMENT_DATA = [
  { subject: "Credibility", A: 82, B: 65 },
  { subject: "Economy",     A: 74, B: 58 },
  { subject: "Healthcare",  A: 61, B: 72 },
  { subject: "Youth",       A: 88, B: 54 },
  { subject: "Rural",       A: 55, B: 78 },
  { subject: "Urban",       A: 79, B: 61 },
];

// ─── TOTAL SEAT COUNTS ────────────────────────────────────────────────────────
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

// ─── STYLES ───────────────────────────────────────────────────────────────────
const S = {
  app: {
    minHeight: "100vh",
    background: "#0B1020",
    color: "#E2E8F0",
    fontFamily: "'Space Grotesk', 'DM Mono', monospace",
    overflowX: "hidden",
  },
  nav: {
    background: "rgba(13,20,40,0.92)",
    backdropFilter: "blur(20px)",
    borderBottom: "1px solid rgba(0,212,255,0.15)",
    padding: "0 28px",
    height: 62,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  logo: {
    display: "flex", alignItems: "center", gap: 10,
    fontSize: 20, fontWeight: 800, letterSpacing: "-0.5px",
    background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
  },
  badge: {
    background: "rgba(0,212,255,0.12)",
    border: "1px solid rgba(0,212,255,0.3)",
    color: "#00D4FF",
    fontSize: 11, fontWeight: 600,
    padding: "3px 10px", borderRadius: 20,
    letterSpacing: "0.5px",
  },
  liveDot: {
    width: 8, height: 8, borderRadius: "50%",
    background: "#14F195",
    boxShadow: "0 0 8px #14F195",
    animation: "pulse 1.5s infinite",
    display: "inline-block", marginRight: 6,
  },
  main: { padding: "28px 28px 60px", maxWidth: 1400, margin: "0 auto" },
  hero: {
    background: "linear-gradient(135deg, rgba(0,212,255,0.08), rgba(124,58,237,0.08))",
    border: "1px solid rgba(0,212,255,0.12)",
    borderRadius: 20, padding: "28px 36px",
    marginBottom: 28,
    position: "relative", overflow: "hidden",
  },
  heroTitle: {
    fontSize: 34, fontWeight: 800, lineHeight: 1.2,
    marginBottom: 8,
    background: "linear-gradient(135deg, #FFFFFF 40%, #00D4FF)",
    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
  },
  heroSub: { color: "#94A3B8", fontSize: 15, maxWidth: 560 },
  grid4: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 18, marginBottom: 28 },
  grid3: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18, marginBottom: 28 },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 28 },
  card: {
    background: "rgba(19,26,43,0.85)",
    border: "1px solid rgba(0,212,255,0.08)",
    borderRadius: 16,
    padding: "22px 24px",
    backdropFilter: "blur(10px)",
    transition: "border-color 0.25s, transform 0.2s",
    cursor: "default",
  },
  cardHov: {
    borderColor: "rgba(0,212,255,0.3)",
    transform: "translateY(-2px)",
  },
  cardTitle: {
    fontSize: 12, fontWeight: 700, letterSpacing: "1px",
    color: "#64748B", textTransform: "uppercase", marginBottom: 10,
  },
  statNum: {
    fontSize: 38, fontWeight: 800,
    background: "linear-gradient(135deg, #00D4FF, #7C3AED)",
    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
    lineHeight: 1,
  },
  statSub: { fontSize: 13, color: "#64748B", marginTop: 4 },
  sectionTitle: {
    fontSize: 18, fontWeight: 700, color: "#E2E8F0",
    marginBottom: 16, display: "flex", alignItems: "center", gap: 8,
  },
  tag: {
    fontSize: 10, fontWeight: 700, letterSpacing: "0.5px",
    padding: "3px 8px", borderRadius: 8,
  },
  riskBadge: (risk) => ({
    ...{
      low:    { background: "rgba(20,241,149,0.12)", color: "#14F195", border: "1px solid rgba(20,241,149,0.25)" },
      medium: { background: "rgba(251,191,36,0.12)",  color: "#FBBf24", border: "1px solid rgba(251,191,36,0.25)"  },
      high:   { background: "rgba(239,68,68,0.12)",   color: "#EF4444", border: "1px solid rgba(239,68,68,0.25)"   },
    }[risk],
    fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 6,
  }),
  progressBar: (pct, color) => ({
    height: 6, borderRadius: 3, width: `${pct}%`,
    background: color, transition: "width 0.8s ease",
  }),
  progressTrack: {
    height: 6, borderRadius: 3, background: "rgba(255,255,255,0.06)",
    overflow: "hidden", marginBottom: 6,
  },
  btn: (active) => ({
    padding: "8px 18px", borderRadius: 10, fontSize: 13, fontWeight: 600,
    cursor: "pointer", border: "none", transition: "all 0.2s",
    background: active
      ? "linear-gradient(135deg, #00D4FF, #7C3AED)"
      : "rgba(255,255,255,0.05)",
    color: active ? "#0B1020" : "#94A3B8",
  }),
  chatBubble: (role) => ({
    maxWidth: "80%",
    alignSelf: role === "user" ? "flex-end" : "flex-start",
    background: role === "user"
      ? "linear-gradient(135deg, rgba(0,212,255,0.2), rgba(124,58,237,0.2))"
      : "rgba(19,26,43,0.9)",
    border: `1px solid ${role === "user" ? "rgba(0,212,255,0.3)" : "rgba(255,255,255,0.06)"}`,
    borderRadius: role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
    padding: "12px 16px",
    fontSize: 14, lineHeight: 1.6,
    color: "#E2E8F0",
  }),
  input: {
    flex: 1, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(0,212,255,0.15)",
    borderRadius: 12, padding: "12px 16px", color: "#E2E8F0", fontSize: 14,
    outline: "none",
  },
  sendBtn: {
    padding: "12px 20px", borderRadius: 12, background: "linear-gradient(135deg,#00D4FF,#7C3AED)",
    border: "none", color: "#0B1020", fontWeight: 700, cursor: "pointer", fontSize: 14,
  },
  alertCard: {
    background: "rgba(239,68,68,0.06)",
    border: "1px solid rgba(239,68,68,0.2)",
    borderRadius: 12, padding: "14px 18px",
    marginBottom: 12, display: "flex", alignItems: "flex-start", gap: 12,
  },
  glowOrb: (x, y, color) => ({
    position: "absolute", width: 300, height: 300, borderRadius: "50%",
    background: `radial-gradient(circle, ${color}18 0%, transparent 70%)`,
    top: y, left: x, pointerEvents: "none", zIndex: 0,
  }),
};

// ─── TOOLTIP ─────────────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:"#131A2B", border:"1px solid rgba(0,212,255,0.2)", borderRadius:10, padding:"10px 14px" }}>
      <p style={{ color:"#94A3B8", fontSize:12, marginBottom:6 }}>{label}</p>
      {payload.map((p,i) => (
        <p key={i} style={{ color: p.color, fontSize:13, fontWeight:600 }}>{p.name}: {p.value}%</p>
      ))}
    </div>
  );
};

// ─── STAT CARD ────────────────────────────────────────────────────────────────
function StatCard({ title, value, sub, icon, color }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      style={{ ...S.card, ...(hov ? S.cardHov : {}), borderColor: hov ? color+"44" : "rgba(0,212,255,0.08)" }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
    >
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
        <div>
          <div style={S.cardTitle}>{title}</div>
          <div style={{ ...S.statNum, background:`linear-gradient(135deg,${color},${color}99)`,
            WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>{value}</div>
          <div style={S.statSub}>{sub}</div>
        </div>
        <div style={{ fontSize:28, opacity:0.6 }}>{icon}</div>
      </div>
    </div>
  );
}

// ─── AI CALL ──────────────────────────────────────────────────────────────────
async function callClaude(messages, system = "") {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: system || "You are ElectionPulse AI, an expert election analyst. Give concise, insightful answers about election data. Use bullet points and clear structure. Keep responses under 200 words.",
      messages,
    }),
  });
  const data = await res.json();
  return data.content?.[0]?.text || "Unable to generate response.";
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function ElectionPulseAI() {
  const [tab, setTab] = useState("overview");
  const [aiSummary, setAiSummary] = useState("");
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: "assistant", content: "👋 Hello! I'm ElectionPulse AI. Ask me anything about the current election data — leading parties, constituency trends, turnout analysis, or predictions." }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [predictLoading, setPredictLoading] = useState(false);
  const [predictions, setPredictions] = useState("");
  const [alerts, setAlerts] = useState([]);
  const [alertLoading, setAlertLoading] = useState(false);
  const chatEndRef = useRef(null);
  const totals = getTotals();

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const generateSummary = async () => {
    setSummaryLoading(true);
    const dataStr = CONSTITUENCIES.map(c =>
      `${c.name}: NDP ${c.partyA}%, UPF ${c.partyB}%, IND ${c.partyC}%, Turnout ${c.turnout}%`
    ).join("\n");
    const text = await callClaude([{
      role: "user",
      content: `Analyze this Gujarat election data and provide a compelling 5-point AI insight summary with emojis:\n\n${dataStr}`
    }]);
    setAiSummary(text);
    setSummaryLoading(false);
  };

  const generatePredictions = async () => {
    setPredictLoading(true);
    const dataStr = CONSTITUENCIES.map(c =>
      `${c.name}: NDP ${c.partyA}%, UPF ${c.partyB}%, risk=${c.risk}, prev turnout=${c.prev}%`
    ).join("\n");
    const text = await callClaude([{
      role: "user",
      content: `Based on this election data, give AI-powered predictions for final seat count, swing constituencies, and overall winner probability:\n\n${dataStr}`
    }], "You are an expert election prediction AI. Give bold, data-driven predictions with percentages and confidence levels. Use structured format with emojis.");
    setPredictions(text);
    setPredictLoading(false);
  };

  const generateAlerts = async () => {
    setAlertLoading(true);
    const highRisk = CONSTITUENCIES.filter(c => c.risk === "high" || c.risk === "medium");
    const dataStr = highRisk.map(c =>
      `${c.name}: current turnout ${c.turnout}% vs previous ${c.prev}%, risk=${c.risk}`
    ).join("\n");
    const text = await callClaude([{
      role: "user",
      content: `Generate 3 specific election risk alerts for these constituencies. Each alert should be one sentence describing the anomaly:\n\n${dataStr}`
    }], "You are an election monitoring AI. Generate specific, actionable risk alerts. Format as numbered list. Be concise and specific.");
    const lines = text.split("\n").filter(l => l.trim().length > 10 && (l.match(/^\d/) || l.includes("•")));
    setAlerts(lines.slice(0, 3));
    setAlertLoading(false);
  };

  const sendChat = async () => {
    if (!chatInput.trim() || chatLoading) return;
    const userMsg = { role: "user", content: chatInput };
    const newMsgs = [...chatMessages.filter(m => m.role !== "assistant" || chatMessages.indexOf(m) > 0), userMsg];
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput("");
    setChatLoading(true);
    const context = `Current election data: ${CONSTITUENCIES.map(c =>
      `${c.name}: NDP ${c.partyA}%, UPF ${c.partyB}%, Turnout ${c.turnout}%`
    ).join("; ")}`;
    const apiMessages = newMsgs.map(m => ({ role: m.role, content: m.content }));
    apiMessages[0] = { role: "user", content: `${context}\n\nUser question: ${chatInput}` };
    const reply = await callClaude(apiMessages);
    setChatMessages(prev => [...prev, { role: "assistant", content: reply }]);
    setChatLoading(false);
  };

  const TABS = ["overview", "analytics", "predictions", "alerts", "chat"];

  return (
    <div style={S.app}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(1.3)} }
        @keyframes fadeIn { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        .tab-btn:hover { background: rgba(0,212,255,0.1) !important; color: #00D4FF !important; }
        .con-row:hover { background: rgba(0,212,255,0.04) !important; }
        textarea:focus, input:focus { border-color: rgba(0,212,255,0.4) !important; box-shadow: 0 0 0 3px rgba(0,212,255,0.08); }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(0,212,255,0.2); border-radius: 2px; }
      `}</style>

      {/* NAV */}
      <nav style={S.nav}>
        <div style={S.logo}>
          <span style={{ fontSize:22 }}>⚡</span> ElectionPulse AI
        </div>
        <div style={{ display:"flex", gap:8 }}>
          {TABS.map(t => (
            <button key={t} className="tab-btn"
              style={{ ...S.btn(tab === t), textTransform:"capitalize" }}
              onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <span><span style={S.liveDot}/>Live</span>
          <span style={S.badge}>Gujarat 2024</span>
        </div>
      </nav>

      <main style={S.main}>

        {/* ── OVERVIEW TAB ── */}
        {tab === "overview" && (
          <div style={{ animation:"fadeIn 0.4s ease" }}>
            {/* Hero */}
            <div style={S.hero}>
              <div style={S.glowOrb("60%", "-80px", "#00D4FF")} />
              <div style={S.glowOrb("-5%", "20px", "#7C3AED")} />
              <div style={{ position:"relative", zIndex:1 }}>
                <div style={S.heroTitle}>Gujarat Election Intelligence</div>
                <p style={S.heroSub}>Real-time AI-powered election monitoring across 8 constituencies. Live sentiment, predictions, and citizen-friendly insights.</p>
                <div style={{ display:"flex", gap:10, marginTop:16 }}>
                  <button style={S.btn(true)} onClick={() => { setTab("predictions"); generatePredictions(); }}>
                    🤖 AI Predictions
                  </button>
                  <button style={{ ...S.btn(false), border:"1px solid rgba(0,212,255,0.2)" }}
                    onClick={() => { setTab("alerts"); generateAlerts(); }}>
                    ⚠️ Risk Alerts
                  </button>
                </div>
              </div>
            </div>

            {/* Stat Cards */}
            <div style={S.grid4}>
              <StatCard title="Leading Party" value="NDP" sub="5 of 8 constituencies" icon="🏆" color="#00D4FF" />
              <StatCard title="Avg Turnout" value="68.3%" sub="+4.1% vs last election" icon="🗳️" color="#14F195" />
              <StatCard title="Swing Seats" value="2" sub="Surat North, Junagadh" icon="⚡" color="#FBBf24" />
              <StatCard title="Risk Alerts" value="4" sub="2 high, 2 medium" icon="🚨" color="#EF4444" />
            </div>

            {/* Charts Row */}
            <div style={S.grid2}>
              <div style={S.card}>
                <div style={S.sectionTitle}>
                  🥧 Seat Distribution
                  <span style={{ ...S.tag, background:"rgba(0,212,255,0.1)", color:"#00D4FF" }}>LIVE</span>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={totals} cx="50%" cy="50%" outerRadius={85} innerRadius={45}
                      dataKey="value" label={({ name, value }) => `${name}: ${value}`}
                      labelLine={{ stroke:"rgba(255,255,255,0.2)" }}>
                      {totals.map((e, i) => <Cell key={i} fill={e.color} stroke="transparent" />)}
                    </Pie>
                    <Tooltip contentStyle={{ background:"#131A2B", border:"1px solid rgba(0,212,255,0.2)", borderRadius:10 }} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ display:"flex", justifyContent:"center", gap:20, marginTop:8 }}>
                  {totals.map(t => (
                    <span key={t.name} style={{ fontSize:13, color: t.color, fontWeight:700 }}>
                      ● {t.name} ({t.value})
                    </span>
                  ))}
                </div>
              </div>

              <div style={S.card}>
                <div style={S.sectionTitle}>📊 Vote Share by Constituency</div>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={CONSTITUENCIES.slice(0,6)} margin={{ top:5, right:10, left:-20, bottom:20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="name" tick={{ fill:"#64748B", fontSize:10 }}
                      interval={0} angle={-30} textAnchor="end" />
                    <YAxis tick={{ fill:"#64748B", fontSize:11 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="partyA" name="NDP" fill="#00D4FF" radius={[4,4,0,0]} />
                    <Bar dataKey="partyB" name="UPF" fill="#7C3AED" radius={[4,4,0,0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* AI Summary */}
            <div style={S.card}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
                <div style={S.sectionTitle}>🤖 AI Election Summary</div>
                <button style={S.btn(true)} onClick={generateSummary} disabled={summaryLoading}>
                  {summaryLoading ? "⏳ Analyzing..." : "✨ Generate AI Summary"}
                </button>
              </div>
              {aiSummary ? (
                <div style={{ lineHeight:1.8, color:"#CBD5E1", fontSize:14,
                  background:"rgba(0,212,255,0.04)", borderRadius:12, padding:"16px 20px",
                  borderLeft:"3px solid #00D4FF", whiteSpace:"pre-wrap" }}>
                  {aiSummary}
                </div>
              ) : (
                <div style={{ color:"#64748B", fontSize:14, fontStyle:"italic", textAlign:"center", padding:"24px 0" }}>
                  Click "Generate AI Summary" to get real-time AI analysis of the election data ✨
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── ANALYTICS TAB ── */}
        {tab === "analytics" && (
          <div style={{ animation:"fadeIn 0.4s ease" }}>
            <div style={S.sectionTitle}>📈 Deep Analytics Dashboard</div>

            <div style={S.grid2}>
              {/* Turnout Timeline */}
              <div style={S.card}>
                <div style={S.sectionTitle}>⏱️ Vote Count Timeline</div>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={TIMELINE_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="time" tick={{ fill:"#64748B", fontSize:12 }} />
                    <YAxis tick={{ fill:"#64748B", fontSize:12 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ color:"#94A3B8", fontSize:12 }} />
                    <Line type="monotone" dataKey="partyA" name="NDP" stroke="#00D4FF" strokeWidth={2.5} dot={{ fill:"#00D4FF", r:4 }} />
                    <Line type="monotone" dataKey="partyB" name="UPF" stroke="#7C3AED" strokeWidth={2.5} dot={{ fill:"#7C3AED", r:4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Sentiment Radar */}
              <div style={S.card}>
                <div style={S.sectionTitle}>🕸️ Party Performance Radar</div>
                <ResponsiveContainer width="100%" height={220}>
                  <RadarChart data={SENTIMENT_DATA}>
                    <PolarGrid stroke="rgba(255,255,255,0.06)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill:"#64748B", fontSize:11 }} />
                    <PolarRadiusAxis tick={{ fill:"#64748B", fontSize:9 }} />
                    <Radar name="NDP" dataKey="A" stroke="#00D4FF" fill="#00D4FF" fillOpacity={0.15} strokeWidth={2} />
                    <Radar name="UPF" dataKey="B" stroke="#7C3AED" fill="#7C3AED" fillOpacity={0.15} strokeWidth={2} />
                    <Legend wrapperStyle={{ color:"#94A3B8", fontSize:12 }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Constituency Table */}
            <div style={S.card}>
              <div style={S.sectionTitle}>🗺️ Constituency Intelligence Board</div>
              <div style={{ overflowX:"auto" }}>
                <table style={{ width:"100%", borderCollapse:"collapse" }}>
                  <thead>
                    <tr style={{ borderBottom:"1px solid rgba(255,255,255,0.06)" }}>
                      {["Constituency","NDP","UPF","IND","Turnout","vs Prev","Status","Risk"].map(h => (
                        <th key={h} style={{ textAlign:"left", padding:"10px 12px",
                          fontSize:11, color:"#64748B", fontWeight:700, letterSpacing:"0.5px" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {CONSTITUENCIES.map((c, i) => {
                      const leader = c.partyA > c.partyB ? "NDP" : "UPF";
                      const margin = Math.abs(c.partyA - c.partyB);
                      const turnoutDiff = c.turnout - c.prev;
                      return (
                        <tr key={i} className="con-row" style={{ borderBottom:"1px solid rgba(255,255,255,0.04)",
                          transition:"background 0.2s" }}>
                          <td style={{ padding:"12px", fontSize:14, fontWeight:600 }}>{c.name}</td>
                          <td style={{ padding:"12px" }}>
                            <div style={S.progressTrack}>
                              <div style={S.progressBar(c.partyA, "#00D4FF")} />
                            </div>
                            <span style={{ color:"#00D4FF", fontSize:13, fontWeight:700 }}>{c.partyA}%</span>
                          </td>
                          <td style={{ padding:"12px" }}>
                            <div style={S.progressTrack}>
                              <div style={S.progressBar(c.partyB, "#7C3AED")} />
                            </div>
                            <span style={{ color:"#7C3AED", fontSize:13, fontWeight:700 }}>{c.partyB}%</span>
                          </td>
                          <td style={{ padding:"12px", color:"#14F195", fontSize:13 }}>{c.partyC}%</td>
                          <td style={{ padding:"12px", color:"#E2E8F0", fontSize:13 }}>{c.turnout}%</td>
                          <td style={{ padding:"12px", color: turnoutDiff >= 0 ? "#14F195" : "#EF4444", fontSize:13, fontWeight:600 }}>
                            {turnoutDiff >= 0 ? "▲" : "▼"} {Math.abs(turnoutDiff)}%
                          </td>
                          <td style={{ padding:"12px" }}>
                            <span style={{ fontSize:12, fontWeight:700,
                              color: margin < 8 ? "#FBBf24" : leader === "NDP" ? "#00D4FF" : "#7C3AED" }}>
                              {margin < 8 ? "🔥 SWING" : `${leader} +${margin}`}
                            </span>
                          </td>
                          <td style={{ padding:"12px" }}>
                            <span style={S.riskBadge(c.risk)}>{c.risk.toUpperCase()}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Turnout Bar */}
            <div style={S.card}>
              <div style={S.sectionTitle}>🗳️ Voter Turnout Analysis</div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={CONSTITUENCIES} margin={{ top:5, right:10, left:-20, bottom:20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="name" tick={{ fill:"#64748B", fontSize:10 }} angle={-25} textAnchor="end" interval={0} />
                  <YAxis tick={{ fill:"#64748B", fontSize:11 }} domain={[50,90]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="turnout" name="Current" fill="#14F195" radius={[4,4,0,0]} />
                  <Bar dataKey="prev" name="Previous" fill="rgba(20,241,149,0.3)" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ── PREDICTIONS TAB ── */}
        {tab === "predictions" && (
          <div style={{ animation:"fadeIn 0.4s ease" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
              <div style={S.sectionTitle}>🔮 AI Predictive Analytics</div>
              <button style={S.btn(true)} onClick={generatePredictions} disabled={predictLoading}>
                {predictLoading ? "⏳ Computing..." : "🤖 Run AI Predictions"}
              </button>
            </div>

            <div style={S.grid3}>
              {[
                { party:"NDP", prob:62, color:"#00D4FF", seats:"5", desc:"Strong urban showing" },
                { party:"UPF", prob:31, color:"#7C3AED", seats:"2-3", desc:"Rural strongholds" },
                { party:"IND", prob:7,  color:"#14F195", seats:"0-1", desc:"Spoiler potential" },
              ].map(p => (
                <div key={p.party} style={{ ...S.card, textAlign:"center" }}>
                  <div style={{ fontSize:40, fontWeight:800, color:p.color, marginBottom:4 }}>{p.prob}%</div>
                  <div style={{ fontSize:16, fontWeight:700, marginBottom:4 }}>{p.party} Win Probability</div>
                  <div style={{ color:"#64748B", fontSize:13, marginBottom:12 }}>{p.desc}</div>
                  <div style={S.progressTrack}>
                    <div style={{ ...S.progressBar(p.prob, p.color), height:8, borderRadius:4 }} />
                  </div>
                  <div style={{ marginTop:10, color:"#94A3B8", fontSize:12 }}>Projected: {p.seats} seats</div>
                </div>
              ))}
            </div>

            {predictions ? (
              <div style={{ ...S.card, marginTop:8 }}>
                <div style={S.sectionTitle}>🧠 Full AI Prediction Report</div>
                <div style={{ lineHeight:1.8, color:"#CBD5E1", fontSize:14,
                  background:"rgba(124,58,237,0.05)", borderRadius:12, padding:"16px 20px",
                  borderLeft:"3px solid #7C3AED", whiteSpace:"pre-wrap" }}>
                  {predictions}
                </div>
              </div>
            ) : (
              <div style={{ ...S.card, textAlign:"center", padding:"40px 24px" }}>
                <div style={{ fontSize:48, marginBottom:12 }}>🔮</div>
                <div style={{ color:"#64748B", fontSize:15 }}>Click "Run AI Predictions" for deep analysis powered by Claude AI</div>
              </div>
            )}
          </div>
        )}

        {/* ── ALERTS TAB ── */}
        {tab === "alerts" && (
          <div style={{ animation:"fadeIn 0.4s ease" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
              <div style={S.sectionTitle}>⚠️ AI Election Risk Monitor</div>
              <button style={{ ...S.btn(true), background:"linear-gradient(135deg,#EF4444,#DC2626)" }}
                onClick={generateAlerts} disabled={alertLoading}>
                {alertLoading ? "⏳ Scanning..." : "🚨 Scan for Anomalies"}
              </button>
            </div>

            {/* Static alerts */}
            {[
              { title:"Surat North — Abnormal Swing", desc:"UPF leads by 3% in a historically NDP-dominant constituency. Swing indicator active.", level:"HIGH" },
              { title:"Rajkot West — Turnout Drop",  desc:"Voter turnout at 61% vs 67% historical average. Possible suppression pattern.", level:"HIGH" },
              { title:"Junagadh — Late Surge",        desc:"UPF gaining 8 points in final reporting period. Unusual momentum spike.", level:"MEDIUM" },
              { title:"Anand — Competitive Margin",   desc:"Only 6% difference between top parties. Recount probability elevated.", level:"MEDIUM" },
            ].map((a, i) => (
              <div key={i} style={S.alertCard}>
                <div style={{ fontSize:22 }}>
                  {a.level === "HIGH" ? "🔴" : "🟡"}
                </div>
                <div>
                  <div style={{ fontWeight:700, color:"#E2E8F0", fontSize:14, marginBottom:4 }}>
                    {a.title}
                    <span style={{ ...S.riskBadge(a.level === "HIGH" ? "high" : "medium"), marginLeft:10, verticalAlign:"middle" }}>
                      {a.level}
                    </span>
                  </div>
                  <div style={{ color:"#94A3B8", fontSize:13 }}>{a.desc}</div>
                </div>
              </div>
            ))}

            {/* AI Generated Alerts */}
            {alerts.length > 0 && (
              <div style={{ ...S.card, marginTop:8 }}>
                <div style={S.sectionTitle}>🤖 AI-Generated Risk Alerts</div>
                {alerts.map((a, i) => (
                  <div key={i} style={{ ...S.alertCard, background:"rgba(124,58,237,0.06)", borderColor:"rgba(124,58,237,0.2)" }}>
                    <div style={{ fontSize:20 }}>🤖</div>
                    <div style={{ color:"#CBD5E1", fontSize:14 }}>{a}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Risk Distribution */}
            <div style={{ ...S.card, marginTop:8 }}>
              <div style={S.sectionTitle}>📊 Constituency Risk Distribution</div>
              <div style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
                {CONSTITUENCIES.map((c, i) => (
                  <div key={i} style={{ background:"rgba(255,255,255,0.02)", border:`1px solid ${
                    c.risk==="high" ? "rgba(239,68,68,0.3)" : c.risk==="medium" ? "rgba(251,191,36,0.3)" : "rgba(20,241,149,0.2)"
                  }`, borderRadius:10, padding:"12px 16px", minWidth:160 }}>
                    <div style={{ fontSize:12, color:"#64748B", marginBottom:4 }}>{c.name}</div>
                    <span style={S.riskBadge(c.risk)}>{c.risk.toUpperCase()}</span>
                    <div style={{ fontSize:12, color:"#94A3B8", marginTop:6 }}>Turnout: {c.turnout}%</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── CHAT TAB ── */}
        {tab === "chat" && (
          <div style={{ animation:"fadeIn 0.4s ease" }}>
            <div style={S.sectionTitle}>💬 AI Election Assistant</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 280px", gap:18, height:"calc(100vh - 200px)", minHeight:500 }}>
              {/* Chat Window */}
              <div style={{ ...S.card, display:"flex", flexDirection:"column", padding:0, overflow:"hidden" }}>
                {/* Messages */}
                <div style={{ flex:1, overflowY:"auto", padding:"20px", display:"flex",
                  flexDirection:"column", gap:14 }}>
                  {chatMessages.map((m, i) => (
                    <div key={i} style={{ ...S.chatBubble(m.role), animation:"fadeIn 0.3s ease" }}>
                      {m.role === "assistant" && (
                        <div style={{ fontSize:11, color:"#00D4FF", fontWeight:700, marginBottom:6, letterSpacing:"0.5px" }}>
                          ⚡ ELECTIONPULSE AI
                        </div>
                      )}
                      <div style={{ whiteSpace:"pre-wrap" }}>{m.content}</div>
                    </div>
                  ))}
                  {chatLoading && (
                    <div style={{ ...S.chatBubble("assistant") }}>
                      <div style={{ fontSize:11, color:"#00D4FF", fontWeight:700, marginBottom:6 }}>⚡ ELECTIONPULSE AI</div>
                      <div style={{ color:"#64748B" }}>Analyzing election data<span style={{ animation:"pulse 1s infinite" }}>...</span></div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>
                {/* Input */}
                <div style={{ padding:"16px", borderTop:"1px solid rgba(255,255,255,0.06)",
                  display:"flex", gap:10 }}>
                  <input
                    style={S.input}
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendChat()}
                    placeholder="Ask about election trends, predictions, constituencies..."
                  />
                  <button style={S.sendBtn} onClick={sendChat} disabled={chatLoading}>
                    {chatLoading ? "⏳" : "Send ➤"}
                  </button>
                </div>
              </div>

              {/* Suggestions */}
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                <div style={{ ...S.card, flex:0 }}>
                  <div style={{ fontSize:12, color:"#64748B", fontWeight:700, letterSpacing:"0.5px", marginBottom:12 }}>QUICK QUESTIONS</div>
                  {[
                    "Who is leading overall?",
                    "Which seats are swing constituencies?",
                    "Analyze Gujarat urban vs rural trends",
                    "What are the biggest risk areas?",
                    "Predict the final seat count",
                    "Which party has better turnout?",
                    "Summarize Surat North situation",
                  ].map((q, i) => (
                    <button key={i}
                      style={{ display:"block", width:"100%", textAlign:"left",
                        background:"rgba(0,212,255,0.04)", border:"1px solid rgba(0,212,255,0.1)",
                        borderRadius:8, padding:"9px 12px", color:"#94A3B8",
                        fontSize:12, cursor:"pointer", marginBottom:6, transition:"all 0.2s" }}
                      onMouseEnter={e => { e.target.style.background="rgba(0,212,255,0.1)"; e.target.style.color="#00D4FF"; }}
                      onMouseLeave={e => { e.target.style.background="rgba(0,212,255,0.04)"; e.target.style.color="#94A3B8"; }}
                      onClick={() => { setChatInput(q); }}>
                      {q}
                    </button>
                  ))}
                </div>
                <div style={S.card}>
                  <div style={{ fontSize:12, color:"#64748B", fontWeight:700, letterSpacing:"0.5px", marginBottom:10 }}>LIVE STATS</div>
                  {totals.map(t => (
                    <div key={t.name} style={{ marginBottom:10 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                        <span style={{ color:t.color, fontSize:13, fontWeight:700 }}>{t.name}</span>
                        <span style={{ color:"#E2E8F0", fontSize:13 }}>{t.value} seats</span>
                      </div>
                      <div style={S.progressTrack}>
                        <div style={S.progressBar((t.value/8)*100, t.color)} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
