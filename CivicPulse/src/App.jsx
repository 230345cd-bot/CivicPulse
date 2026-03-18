import { useState, useEffect, useRef } from "react";

// ─── Theme & Global Styles ──────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --ink: #0d1117;
      --ink2: #1a2332;
      --slate: #2d3748;
      --muted: #64748b;
      --line: #e2e8f0;
      --bg: #f7f9fc;
      --white: #ffffff;

      --civic: #1a56db;
      --civic-light: #ebf2ff;
      --civic-dark: #1241a8;

      --amber: #f59e0b;
      --amber-light: #fef3c7;
      --green: #10b981;
      --green-light: #d1fae5;
      --red: #ef4444;
      --red-light: #fee2e2;
      --purple: #8b5cf6;
      --purple-light: #ede9fe;
      --orange: #f97316;
      --orange-light: #ffedd5;

      --radius: 12px;
      --radius-lg: 20px;
      --shadow: 0 1px 3px rgba(0,0,0,.08), 0 4px 12px rgba(0,0,0,.05);
      --shadow-lg: 0 8px 30px rgba(0,0,0,.10);
      --shadow-xl: 0 20px 60px rgba(0,0,0,.14);

      --font-display: 'Syne', sans-serif;
      --font-body: 'DM Sans', sans-serif;
    }

    html, body, #root { height: 100%; font-family: var(--font-body); background: var(--bg); color: var(--ink); }
    button { cursor: pointer; border: none; font-family: var(--font-body); }
    input, select, textarea { font-family: var(--font-body); }
    a { text-decoration: none; color: inherit; }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--line); }
    ::-webkit-scrollbar-thumb { background: var(--muted); border-radius: 3px; }

    /* Animations */
    @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:.5;} }
    @keyframes shimmer { 0%{background-position:-200% 0;} 100%{background-position:200% 0;} }
    @keyframes slideDown { from{opacity:0;transform:translateY(-10px);} to{opacity:1;transform:translateY(0);} }
    @keyframes bounce { 0%,100%{transform:scale(1);} 50%{transform:scale(1.12);} }

    .fade-up { animation: fadeUp .45s cubic-bezier(.22,.68,0,1.2) both; }
    .fade-in { animation: fadeIn .35s ease both; }
    .slide-down { animation: slideDown .3s ease both; }
  `}</style>
);

// ─── Mock Data ──────────────────────────────────────────────────────
const USERS = [
  { id: 1, name: "Arjun Mehta", email: "citizen@demo.com", password: "pass", role: "citizen", zone: "North" },
  { id: 2, name: "Priya Sharma", email: "admin@demo.com", password: "pass", role: "admin" },
  { id: 3, name: "Ravi Kumar", email: "officer@demo.com", password: "pass", role: "officer", dept: "Water & Sanitation" },
];

const CATEGORIES = ["Water Supply", "Street Lights", "Roads & Potholes", "Sanitation", "Parks & Gardens", "Electricity", "Noise Pollution", "Other"];
const ZONES = ["North", "South", "East", "West", "Central"];
const DEPTS = ["Water & Sanitation", "Electrical", "Roads & Infrastructure", "Parks & Recreation", "General"];

const MOCK_GRIEVANCES = [
  { id: "GRV-001", title: "Broken street light near park", category: "Street Lights", zone: "North", status: "Resolved", priority: "High", citizenId: 1, citizenName: "Arjun Mehta", assignedTo: 3, assignedName: "Ravi Kumar", dept: "Electrical", submittedDate: "2024-01-10", resolvedDate: "2024-01-14", desc: "The street light at Block 4 has been non-functional for 2 weeks.", rating: 4, feedback: "Fixed quickly, good work!", sla: 7, daysToResolve: 4 },
  { id: "GRV-002", title: "Water pipe leakage on main road", category: "Water Supply", zone: "South", status: "In Progress", priority: "Critical", citizenId: 1, citizenName: "Arjun Mehta", assignedTo: 3, assignedName: "Ravi Kumar", dept: "Water & Sanitation", submittedDate: "2024-01-15", resolvedDate: null, desc: "Large water leakage causing road damage.", rating: null, feedback: null, sla: 3, daysToResolve: null },
  { id: "GRV-003", title: "Pothole on Ring Road", category: "Roads & Potholes", zone: "East", status: "Pending", priority: "Medium", citizenId: 1, citizenName: "Arjun Mehta", assignedTo: null, assignedName: null, dept: null, submittedDate: "2024-01-18", resolvedDate: null, desc: "Deep pothole causing accidents.", rating: null, feedback: null, sla: 10, daysToResolve: null },
  { id: "GRV-004", title: "Garbage not collected for 5 days", category: "Sanitation", zone: "West", status: "Resolved", priority: "High", citizenId: 1, citizenName: "Arjun Mehta", assignedTo: 3, assignedName: "Ravi Kumar", dept: "Water & Sanitation", submittedDate: "2024-01-05", resolvedDate: "2024-01-08", desc: "Garbage bins overflowing in Block 7.", rating: 5, feedback: "Excellent response!", sla: 5, daysToResolve: 3 },
  { id: "GRV-005", title: "Park lights not working", category: "Parks & Gardens", zone: "North", status: "In Progress", priority: "Low", citizenId: 2, citizenName: "Priya Sharma", assignedTo: 3, assignedName: "Ravi Kumar", dept: "Electrical", submittedDate: "2024-01-20", resolvedDate: null, desc: "Central park entry lights are off.", rating: null, feedback: null, sla: 7, daysToResolve: null },
  { id: "GRV-006", title: "Noise from construction at night", category: "Noise Pollution", zone: "Central", status: "Resolved", priority: "Medium", citizenId: 2, citizenName: "Priya Sharma", assignedTo: null, assignedName: null, dept: "General", submittedDate: "2024-01-12", resolvedDate: "2024-01-16", desc: "Construction work past 10 PM.", rating: 3, feedback: "Took too long.", sla: 5, daysToResolve: 4 },
];

// ─── Utility Components ─────────────────────────────────────────────
const Badge = ({ label, color = "civic" }) => {
  const colors = {
    civic: { bg: "var(--civic-light)", text: "var(--civic)" },
    green: { bg: "var(--green-light)", text: "var(--green)" },
    amber: { bg: "var(--amber-light)", text: "#b45309" },
    red: { bg: "var(--red-light)", text: "var(--red)" },
    purple: { bg: "var(--purple-light)", text: "var(--purple)" },
    orange: { bg: "var(--orange-light)", text: "var(--orange)" },
    slate: { bg: "var(--line)", text: "var(--slate)" },
  };
  const c = colors[color] || colors.slate;
  return (
    <span style={{ background: c.bg, color: c.text, fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: 99, letterSpacing: .3 }}>
      {label}
    </span>
  );
};

const statusColor = s => ({ "Resolved": "green", "In Progress": "amber", "Pending": "slate", "Closed": "civic" }[s] || "slate");
const priorityColor = p => ({ Critical: "red", High: "orange", Medium: "amber", Low: "civic" }[p] || "slate");

const Card = ({ children, style = {}, className = "" }) => (
  <div className={className} style={{ background: "var(--white)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow)", padding: 24, ...style }}>{children}</div>
);

const StatCard = ({ icon, label, value, color = "var(--civic)", change }) => (
  <Card style={{ display: "flex", alignItems: "center", gap: 18 }}>
    <div style={{ width: 52, height: 52, borderRadius: 14, background: color + "18", display: "grid", placeItems: "center", fontSize: 24, flexShrink: 0 }}>{icon}</div>
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 13, color: "var(--muted)", fontWeight: 500 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 800, fontFamily: "var(--font-display)", color: "var(--ink)", lineHeight: 1.1 }}>{value}</div>
      {change && <div style={{ fontSize: 12, color: change > 0 ? "var(--green)" : "var(--red)", marginTop: 2 }}>{change > 0 ? "▲" : "▼"} {Math.abs(change)}% this month</div>}
    </div>
  </Card>
);

const Input = ({ label, ...props }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    {label && <label style={{ fontSize: 13, fontWeight: 600, color: "var(--slate)" }}>{label}</label>}
    <input {...props} style={{ border: "1.5px solid var(--line)", borderRadius: 10, padding: "10px 14px", fontSize: 14, outline: "none", transition: "border .2s", background: "var(--white)", ...props.style }} onFocus={e => e.target.style.borderColor = "var(--civic)"} onBlur={e => e.target.style.borderColor = "var(--line)"} />
  </div>
);

const Select = ({ label, children, ...props }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
    {label && <label style={{ fontSize: 13, fontWeight: 600, color: "var(--slate)" }}>{label}</label>}
    <select {...props} style={{ border: "1.5px solid var(--line)", borderRadius: 10, padding: "10px 14px", fontSize: 14, outline: "none", background: "var(--white)", ...props.style }} onFocus={e => e.target.style.borderColor = "var(--civic)"} onBlur={e => e.target.style.borderColor = "var(--line)"}>
      {children}
    </select>
  </div>
);

const Btn = ({ children, variant = "primary", size = "md", icon, style = {}, ...props }) => {
  const base = { display: "inline-flex", alignItems: "center", gap: 7, fontWeight: 600, borderRadius: 10, border: "none", cursor: "pointer", transition: "all .2s", fontFamily: "var(--font-body)", ...style };
  const sizes = { sm: { padding: "7px 14px", fontSize: 13 }, md: { padding: "10px 20px", fontSize: 14 }, lg: { padding: "13px 28px", fontSize: 15 } };
  const variants = {
    primary: { background: "var(--civic)", color: "#fff" },
    secondary: { background: "var(--bg)", color: "var(--slate)", border: "1.5px solid var(--line)" },
    danger: { background: "var(--red)", color: "#fff" },
    ghost: { background: "transparent", color: "var(--civic)" },
    success: { background: "var(--green)", color: "#fff" },
    warning: { background: "var(--amber)", color: "#fff" },
  };
  return <button {...props} style={{ ...base, ...sizes[size], ...variants[variant] }}>{icon && <span>{icon}</span>}{children}</button>;
};

const Modal = ({ open, onClose, title, children, width = 560 }) => {
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(13,17,23,.55)", display: "grid", placeItems: "center", zIndex: 1000, backdropFilter: "blur(3px)" }} onClick={onClose}>
      <div className="fade-up" style={{ background: "var(--white)", borderRadius: "var(--radius-lg)", width: "min(95vw," + width + "px)", maxHeight: "90vh", overflowY: "auto", boxShadow: "var(--shadow-xl)" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px 16px", borderBottom: "1px solid var(--line)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700 }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "var(--muted)", lineHeight: 1 }}>✕</button>
        </div>
        <div style={{ padding: 24 }}>{children}</div>
      </div>
    </div>
  );
};

const StarRating = ({ value, onChange, readonly = false }) => (
  <div style={{ display: "flex", gap: 4 }}>
    {[1, 2, 3, 4, 5].map(s => (
      <span key={s} onClick={() => !readonly && onChange && onChange(s)} style={{ fontSize: readonly ? 18 : 24, cursor: readonly ? "default" : "pointer", color: s <= (value || 0) ? "#f59e0b" : "#d1d5db", transition: "color .15s" }}>★</span>
    ))}
  </div>
);

// ─── Mini Bar Chart ─────────────────────────────────────────────────
const BarChart = ({ data, color = "var(--civic)" }) => {
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 120 }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "var(--muted)" }}>{d.value}</div>
          <div style={{ width: "100%", height: `${(d.value / max) * 80}px`, background: color, borderRadius: "6px 6px 0 0", minHeight: 4, transition: "height .6s cubic-bezier(.22,.68,0,1.2)" }} />
          <div style={{ fontSize: 10, color: "var(--muted)", textAlign: "center" }}>{d.label}</div>
        </div>
      ))}
    </div>
  );
};

// Mini Donut Chart
const DonutChart = ({ segments, size = 120 }) => {
  const total = segments.reduce((a, b) => a + b.value, 0);
  let cumulative = 0;
  const r = 45; const cx = 60; const cy = 60; const circumference = 2 * Math.PI * r;
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg viewBox="0 0 120 120" style={{ transform: "rotate(-90deg)", width: "100%", height: "100%" }}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--line)" strokeWidth={18} />
        {segments.map((seg, i) => {
          const pct = seg.value / total;
          const dash = pct * circumference;
          const offset = circumference - cumulative * circumference / total;
          cumulative += seg.value;
          return <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={seg.color} strokeWidth={18} strokeDasharray={`${dash} ${circumference - dash}`} strokeDashoffset={offset} strokeLinecap="round" />;
        })}
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontSize: 22, fontWeight: 800, fontFamily: "var(--font-display)" }}>{total}</div>
        <div style={{ fontSize: 10, color: "var(--muted)" }}>Total</div>
      </div>
    </div>
  );
};

// ─── Login Screen ───────────────────────────────────────────────────
const LoginScreen = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true); setErr("");
    setTimeout(() => {
      const user = USERS.find(u => u.email === email && u.password === pass);
      if (user) onLogin(user);
      else setErr("Invalid credentials. Try citizen@demo.com / admin@demo.com / officer@demo.com with password: pass");
      setLoading(false);
    }, 700);
  };

  const demoLogin = (role) => {
    const u = USERS.find(u => u.role === role);
    setEmail(u.email); setPass(u.password);
    setTimeout(() => onLogin(u), 200);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", fontFamily: "var(--font-body)" }}>
      {/* Left panel */}
      <div style={{ flex: "0 0 480px", background: "linear-gradient(145deg,#0d1117 0%,#1a2332 50%,#0f1f3d 100%)", display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px 56px", position: "relative", overflow: "hidden" }}>
        {/* Decorative circles */}
        {[["-80px","-80px","360px","360px","rgba(26,86,219,.12)"],["auto","-60px","200px","200px","rgba(139,92,246,.08)"],["auto","40px","120px","120px","rgba(16,185,129,.06)"]].map(([t,r,w,h,bg],i)=>
          <div key={i} style={{ position:"absolute", top:t!=="auto"?t:undefined, right:r!=="auto"?r:undefined, bottom:t==="auto"?r:undefined, left:r==="auto"?"auto":undefined, width:w, height:h, borderRadius:"50%", background:bg }} />
        )}
        <div className="fade-up" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 48 }}>
            <div style={{ width: 44, height: 44, background: "var(--civic)", borderRadius: 12, display: "grid", placeItems: "center", fontSize: 22 }}>🏛️</div>
            <span style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 800, color: "#fff" }}>CivicPulse</span>
          </div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 40, fontWeight: 800, color: "#fff", lineHeight: 1.15, marginBottom: 20 }}>
            Your City.<br />Your Voice.<br /><span style={{ color: "#60a5fa" }}>Your Solution.</span>
          </h1>
          <p style={{ color: "#94a3b8", fontSize: 15, lineHeight: 1.7, marginBottom: 48 }}>
            A smart civic platform connecting citizens with municipal authorities for faster grievance resolution and transparent governance.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[["🏘️","Citizens","Report issues, track status, rate resolutions"],["⚙️","Administrators","Manage complaints, assign officers, monitor SLAs"],["👷","Dept. Officers","Receive assignments, resolve issues, upload proof"]].map(([icon,role,desc])=>
              <div key={role} style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
                <span style={{ fontSize:20, marginTop:2 }}>{icon}</span>
                <div>
                  <div style={{ color:"#e2e8f0", fontWeight:600, fontSize:14 }}>{role}</div>
                  <div style={{ color:"#64748b", fontSize:13 }}>{desc}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 40, background: "var(--bg)" }}>
        <div className="fade-up" style={{ width: "min(100%,420px)" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Sign in to your account</h2>
          <p style={{ color: "var(--muted)", marginBottom: 32, fontSize: 14 }}>Use the demo credentials below or enter yours</p>

          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24 }}>
            <Input label="Email address" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
            <Input label="Password" type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="••••••••" />
          </div>

          {err && <div style={{ background: "var(--red-light)", color: "var(--red)", borderRadius: 10, padding: "10px 14px", fontSize: 13, marginBottom: 16 }}>{err}</div>}

          <Btn size="lg" onClick={handleLogin} style={{ width: "100%", justifyContent: "center", marginBottom: 24 }} disabled={loading}>
            {loading ? "Signing in…" : "Sign in →"}
          </Btn>

          <div style={{ display: "flex", gap: 8, flexDirection: "column" }}>
            <p style={{ fontSize: 12, color: "var(--muted)", textAlign: "center", marginBottom: 4 }}>Quick demo access</p>
            {[["citizen", "🏘️ Citizen Demo", "var(--green)"],["admin","⚙️ Admin Demo","var(--civic)"],["officer","👷 Officer Demo","var(--purple)"]].map(([role,label,color])=>
              <button key={role} onClick={()=>demoLogin(role)} style={{ padding:"10px 16px", borderRadius:10, border:"1.5px solid var(--line)", background:"var(--white)", cursor:"pointer", fontSize:13, fontWeight:600, color:color, fontFamily:"var(--font-body)", transition:"all .2s" }}>{label}</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Sidebar ────────────────────────────────────────────────────────
const Sidebar = ({ user, page, setPage, onLogout }) => {
  const menus = {
    citizen: [
      { id: "dashboard", icon: "🏠", label: "Dashboard" },
      { id: "submit", icon: "📝", label: "Submit Grievance" },
      { id: "my-grievances", icon: "📋", label: "My Grievances" },
      { id: "feedback", icon: "⭐", label: "Feedback & Ratings" },
      { id: "reports", icon: "📊", label: "Reports" },
    ],
    admin: [
      { id: "dashboard", icon: "🏠", label: "Dashboard" },
      { id: "all-grievances", icon: "📋", label: "All Grievances" },
      { id: "assign", icon: "👷", label: "Assign Officers" },
      { id: "analytics", icon: "📊", label: "Analytics" },
      { id: "users", icon: "👥", label: "Users" },
      { id: "sla", icon: "⏱️", label: "SLA Monitor" },
    ],
    officer: [
      { id: "dashboard", icon: "🏠", label: "Dashboard" },
      { id: "assigned", icon: "📋", label: "Assigned Tasks" },
      { id: "resolve", icon: "✅", label: "Resolve Issues" },
      { id: "history", icon: "🗂️", label: "History" },
    ],
  };

  const roleColors = { citizen: "var(--green)", admin: "var(--civic)", officer: "var(--purple)" };
  const roleLabels = { citizen: "Citizen", admin: "Administrator", officer: "Dept. Officer" };

  return (
    <div style={{ width: 240, background: "var(--ink)", display: "flex", flexDirection: "column", height: "100vh", position: "fixed", top: 0, left: 0, zIndex: 10 }}>
      {/* Logo */}
      <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 38, height: 38, background: "var(--civic)", borderRadius: 10, display: "grid", placeItems: "center", fontSize: 18 }}>🏛️</div>
          <span style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 800, color: "#fff" }}>CivicPulse</span>
        </div>
      </div>

      {/* User info */}
      <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,.07)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: roleColors[user.role], display: "grid", placeItems: "center", fontSize: 15, fontWeight: 700, color: "#fff" }}>{user.name[0]}</div>
          <div>
            <div style={{ color: "#e2e8f0", fontSize: 13, fontWeight: 600, maxWidth: 140, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.name}</div>
            <div style={{ color: roleColors[user.role], fontSize: 11, fontWeight: 600 }}>{roleLabels[user.role]}</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 10px", overflowY: "auto" }}>
        {(menus[user.role] || []).map(item => (
          <button key={item.id} onClick={() => setPage(item.id)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, background: page === item.id ? "rgba(26,86,219,.25)" : "transparent", color: page === item.id ? "#60a5fa" : "#94a3b8", fontWeight: page === item.id ? 600 : 400, fontSize: 14, marginBottom: 2, transition: "all .2s", border: page === item.id ? "1px solid rgba(96,165,250,.2)" : "1px solid transparent", textAlign: "left", fontFamily: "var(--font-body)" }}>
            <span style={{ fontSize: 16 }}>{item.icon}</span>{item.label}
          </button>
        ))}
      </nav>

      <div style={{ padding: "12px 10px", borderTop: "1px solid rgba(255,255,255,.07)" }}>
        <button onClick={onLogout} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 10, background: "transparent", color: "#64748b", fontSize: 14, border: "none", cursor: "pointer", fontFamily: "var(--font-body)", transition: "color .2s" }} onMouseEnter={e => e.target.style.color = "#ef4444"} onMouseLeave={e => e.target.style.color = "#64748b"}>
          <span>🚪</span> Sign out
        </button>
      </div>
    </div>
  );
};

// ─── Topbar ─────────────────────────────────────────────────────────
const Topbar = ({ title, subtitle, actions }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
    <div>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 800, color: "var(--ink)", lineHeight: 1.1 }}>{title}</h1>
      {subtitle && <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 3 }}>{subtitle}</p>}
    </div>
    {actions && <div style={{ display: "flex", gap: 10 }}>{actions}</div>}
  </div>
);

// ─── Grievance Table Row ─────────────────────────────────────────────
const GrievanceRow = ({ g, onView, compact }) => (
  <tr style={{ borderBottom: "1px solid var(--line)", transition: "background .15s" }} onMouseEnter={e => e.currentTarget.style.background = "var(--bg)"} onMouseLeave={e => e.currentTarget.style.background = ""}>
    <td style={{ padding: "13px 16px", fontSize: 13, fontWeight: 600, color: "var(--civic)" }}>{g.id}</td>
    <td style={{ padding: "13px 8px", fontSize: 13, maxWidth: 200 }}>
      <div style={{ fontWeight: 500 }}>{g.title}</div>
      {!compact && <div style={{ color: "var(--muted)", fontSize: 12 }}>{g.category}</div>}
    </td>
    {!compact && <td style={{ padding: "13px 8px" }}><Badge label={g.zone} color="slate" /></td>}
    <td style={{ padding: "13px 8px" }}><Badge label={g.status} color={statusColor(g.status)} /></td>
    <td style={{ padding: "13px 8px" }}><Badge label={g.priority} color={priorityColor(g.priority)} /></td>
    <td style={{ padding: "13px 8px", fontSize: 12, color: "var(--muted)" }}>{g.submittedDate}</td>
    <td style={{ padding: "13px 16px" }}>
      <Btn size="sm" variant="secondary" onClick={() => onView(g)}>View</Btn>
    </td>
  </tr>
);

// ─── CITIZEN PAGES ───────────────────────────────────────────────────
const CitizenDashboard = ({ user, grievances, setPage }) => {
  const mine = grievances.filter(g => g.citizenId === user.id);
  const stats = [
    { icon: "📋", label: "Total Submitted", value: mine.length, color: "var(--civic)", change: 12 },
    { icon: "✅", label: "Resolved", value: mine.filter(g => g.status === "Resolved").length, color: "var(--green)", change: 25 },
    { icon: "🔄", label: "In Progress", value: mine.filter(g => g.status === "In Progress").length, color: "var(--amber)", change: -5 },
    { icon: "⏳", label: "Pending", value: mine.filter(g => g.status === "Pending").length, color: "var(--red)", change: -10 },
  ];
  return (
    <div className="fade-in">
      <Topbar title={`Welcome back, ${user.name.split(" ")[0]}! 👋`} subtitle="Track your civic reports and stay updated" actions={<Btn onClick={() => setPage("submit")} icon="+"  >New Grievance</Btn>} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 28 }}>
        {stats.map(s => <StatCard key={s.label} {...s} />)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 20 }}>
        <Card>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16 }}>Recent Grievances</h3>
            <Btn size="sm" variant="ghost" onClick={() => setPage("my-grievances")}>View all →</Btn>
          </div>
          {mine.slice(0, 4).map(g => (
            <div key={g.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid var(--line)" }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{g.title}</div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>{g.id} · {g.submittedDate}</div>
              </div>
              <Badge label={g.status} color={statusColor(g.status)} />
            </div>
          ))}
        </Card>
        <Card>
          <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Status Overview</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[["Resolved", "var(--green)", mine.filter(g=>g.status==="Resolved").length],["In Progress","var(--amber)",mine.filter(g=>g.status==="In Progress").length],["Pending","var(--red-light)",mine.filter(g=>g.status==="Pending").length]].map(([label,color,val])=>(
              <div key={label}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                  <span style={{ fontSize:13, fontWeight:500 }}>{label}</span>
                  <span style={{ fontSize:13, color:"var(--muted)" }}>{val}/{mine.length}</span>
                </div>
                <div style={{ height:8, background:"var(--line)", borderRadius:99, overflow:"hidden" }}>
                  <div style={{ height:"100%", width:mine.length?`${(val/mine.length)*100}%`:"0%", background:color, borderRadius:99, transition:"width .6s cubic-bezier(.22,.68,0,1.2)" }} />
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop:20, padding:"14px", background:"var(--civic-light)", borderRadius:12 }}>
            <div style={{ fontSize:13, color:"var(--civic)", fontWeight:600 }}>💡 Tip</div>
            <div style={{ fontSize:12, color:"var(--slate)", marginTop:4 }}>Rate your resolved complaints to help improve city services!</div>
            <Btn size="sm" style={{ marginTop:10 }} onClick={() => setPage("feedback")}>Give Feedback</Btn>
          </div>
        </Card>
      </div>
    </div>
  );
};

const SubmitGrievance = ({ user, onSubmit }) => {
  const [form, setForm] = useState({ title: "", category: "", zone: user.zone || "North", desc: "", priority: "Medium", location: "" });
  const [submitted, setSubmitted] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const handleSubmit = () => {
    if (!form.title || !form.category || !form.desc) { alert("Please fill all required fields"); return; }
    onSubmit({ ...form, citizenId: user.id, citizenName: user.name });
    setSubmitted(true);
  };
  if (submitted) return (
    <div className="fade-in" style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:400, gap:16 }}>
      <div style={{ fontSize:64 }}>✅</div>
      <h2 style={{ fontFamily:"var(--font-display)", fontSize:24, fontWeight:800 }}>Grievance Submitted!</h2>
      <p style={{ color:"var(--muted)", fontSize:15 }}>Your complaint has been registered. You'll be notified on status updates.</p>
      <Btn onClick={() => setSubmitted(false)}>Submit Another</Btn>
    </div>
  );
  return (
    <div className="fade-in">
      <Topbar title="Submit a Grievance" subtitle="Report a civic issue and we'll get it resolved" />
      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:20 }}>
        <Card>
          <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
            <Input label="Issue Title *" value={form.title} onChange={e=>set("title",e.target.value)} placeholder="Brief description of the issue" />
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              <Select label="Category *" value={form.category} onChange={e=>set("category",e.target.value)}>
                <option value="">Select category</option>
                {CATEGORIES.map(c=><option key={c}>{c}</option>)}
              </Select>
              <Select label="Zone" value={form.zone} onChange={e=>set("zone",e.target.value)}>
                {ZONES.map(z=><option key={z}>{z}</option>)}
              </Select>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              <Select label="Priority" value={form.priority} onChange={e=>set("priority",e.target.value)}>
                {["Low","Medium","High","Critical"].map(p=><option key={p}>{p}</option>)}
              </Select>
              <Input label="Location / Landmark" value={form.location} onChange={e=>set("location",e.target.value)} placeholder="e.g. Near Block 5 Park" />
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
              <label style={{ fontSize:13, fontWeight:600, color:"var(--slate)" }}>Detailed Description *</label>
              <textarea value={form.desc} onChange={e=>set("desc",e.target.value)} placeholder="Explain the issue in detail..." rows={5} style={{ border:"1.5px solid var(--line)", borderRadius:10, padding:"10px 14px", fontSize:14, resize:"vertical", fontFamily:"var(--font-body)", outline:"none" }} onFocus={e=>e.target.style.borderColor="var(--civic)"} onBlur={e=>e.target.style.borderColor="var(--line)"} />
            </div>
            <div style={{ border:"2px dashed var(--line)", borderRadius:12, padding:"24px", textAlign:"center", cursor:"pointer", color:"var(--muted)", fontSize:13 }}>
              📎 Click to upload images / evidence (optional)
            </div>
            <div style={{ display:"flex", gap:12 }}>
              <Btn size="lg" onClick={handleSubmit} icon="📝">Submit Grievance</Btn>
              <Btn size="lg" variant="secondary" onClick={()=>setForm({title:"",category:"",zone:"North",desc:"",priority:"Medium",location:""})}>Clear Form</Btn>
            </div>
          </div>
        </Card>
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <Card style={{ background:"var(--civic-light)", boxShadow:"none" }}>
            <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:15, marginBottom:12, color:"var(--civic-dark)" }}>📌 Guidelines</h3>
            {["Be specific about the location","Attach photos if available","Choose the correct category","Avoid duplicate submissions"].map(t=>(
              <div key={t} style={{ display:"flex", gap:8, marginBottom:8, fontSize:13, color:"var(--slate)" }}><span>✓</span>{t}</div>
            ))}
          </Card>
          <Card>
            <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:15, marginBottom:12 }}>🕐 Expected SLAs</h3>
            {[["Critical","1-2 days","var(--red)"],["High","3-5 days","var(--orange)"],["Medium","5-10 days","var(--amber)"],["Low","10-15 days","var(--green)"]].map(([p,t,c])=>(
              <div key={p} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid var(--line)", fontSize:13 }}>
                <Badge label={p} color={priorityColor(p)} />
                <span style={{ color:c, fontWeight:600 }}>{t}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
};

const MyGrievances = ({ user, grievances }) => {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const mine = grievances.filter(g => g.citizenId === user.id);
  const filtered = filter === "All" ? mine : mine.filter(g => g.status === filter);
  return (
    <div className="fade-in">
      <Topbar title="My Grievances" subtitle={`${mine.length} total complaints submitted`} />
      <Card style={{ marginBottom:16, padding:"12px 16px" }}>
        <div style={{ display:"flex", gap:8 }}>
          {["All","Pending","In Progress","Resolved"].map(s=>(
            <button key={s} onClick={()=>setFilter(s)} style={{ padding:"7px 16px", borderRadius:99, fontSize:13, fontWeight:600, border:"none", cursor:"pointer", background:filter===s?"var(--civic)":"var(--line)", color:filter===s?"#fff":"var(--slate)", fontFamily:"var(--font-body)", transition:"all .2s" }}>{s}</button>
          ))}
        </div>
      </Card>
      <Card style={{ padding:0, overflow:"hidden" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead>
            <tr style={{ background:"var(--bg)", borderBottom:"1.5px solid var(--line)" }}>
              {["ID","Title","Zone","Status","Priority","Date","Action"].map(h=><th key={h} style={{ padding:"12px 16px", textAlign:"left", fontSize:12, fontWeight:700, color:"var(--muted)", letterSpacing:.5 }}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {filtered.map(g=><GrievanceRow key={g.id} g={g} onView={setSelected} />)}
          </tbody>
        </table>
        {filtered.length===0 && <div style={{ padding:48, textAlign:"center", color:"var(--muted)" }}>No grievances found for this filter.</div>}
      </Card>
      <Modal open={!!selected} onClose={()=>setSelected(null)} title={selected?.id + " – " + selected?.title}>
        {selected && (
          <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
            <div style={{ display:"flex", gap:8 }}><Badge label={selected.status} color={statusColor(selected.status)} /><Badge label={selected.priority} color={priorityColor(selected.priority)} /><Badge label={selected.category} color="slate" /></div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              {[["Zone",selected.zone],["Submitted",selected.submittedDate],["Assigned To",selected.assignedName||"Unassigned"],["Dept",selected.dept||"-"]].map(([k,v])=>(
                <div key={k} style={{ background:"var(--bg)", borderRadius:10, padding:"10px 14px" }}>
                  <div style={{ fontSize:11, color:"var(--muted)", fontWeight:600 }}>{k}</div>
                  <div style={{ fontSize:14, fontWeight:500, marginTop:2 }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ background:"var(--bg)", borderRadius:10, padding:14 }}>
              <div style={{ fontSize:12, color:"var(--muted)", marginBottom:4 }}>DESCRIPTION</div>
              <div style={{ fontSize:14 }}>{selected.desc}</div>
            </div>
            {selected.status==="Resolved" && selected.rating && (
              <div style={{ background:"var(--amber-light)", borderRadius:10, padding:14 }}>
                <div style={{ fontSize:12, fontWeight:600, color:"#b45309", marginBottom:6 }}>YOUR FEEDBACK</div>
                <StarRating value={selected.rating} readonly />
                <div style={{ fontSize:13, marginTop:6 }}>{selected.feedback}</div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

const FeedbackPage = ({ user, grievances, onRate }) => {
  const resolved = grievances.filter(g => g.citizenId===user.id && g.status==="Resolved");
  const [ratings, setRatings] = useState({});
  const [comments, setComments] = useState({});
  const [submitted, setSubmitted] = useState({});
  return (
    <div className="fade-in">
      <Topbar title="Feedback & Ratings" subtitle="Rate your resolved grievances to help improve city services" />
      {resolved.length===0 && <Card><div style={{ textAlign:"center", padding:32, color:"var(--muted)" }}>No resolved grievances to rate yet.</div></Card>}
      <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
        {resolved.map(g=>(
          <Card key={g.id}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12 }}>
              <div>
                <div style={{ display:"flex", gap:8, marginBottom:6 }}><Badge label={g.id} color="civic" /><Badge label={g.category} color="slate" /></div>
                <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16 }}>{g.title}</h3>
                <div style={{ fontSize:13, color:"var(--muted)", marginTop:4 }}>Resolved on {g.resolvedDate} · Officer: {g.assignedName||"System"}</div>
              </div>
              <Badge label="Resolved" color="green" />
            </div>
            {submitted[g.id] || g.rating ? (
              <div style={{ marginTop:16, padding:14, background:"var(--green-light)", borderRadius:10 }}>
                <div style={{ fontSize:13, fontWeight:600, color:"var(--green)" }}>✅ Feedback submitted</div>
                <StarRating value={g.rating||ratings[g.id]} readonly />
                <div style={{ fontSize:13, marginTop:4 }}>{g.feedback||comments[g.id]||"No comment"}</div>
              </div>
            ):(
              <div style={{ marginTop:16, padding:14, background:"var(--bg)", borderRadius:10 }}>
                <div style={{ fontSize:13, fontWeight:600, marginBottom:10 }}>How satisfied are you with the resolution?</div>
                <StarRating value={ratings[g.id]||0} onChange={v=>setRatings(r=>({...r,[g.id]:v}))} />
                <textarea value={comments[g.id]||""} onChange={e=>setComments(c=>({...c,[g.id]:e.target.value}))} placeholder="Optional comments..." rows={2} style={{ width:"100%", marginTop:12, border:"1.5px solid var(--line)", borderRadius:8, padding:"8px 12px", fontSize:13, fontFamily:"var(--font-body)", resize:"none", outline:"none" }} />
                <div style={{ display:"flex", gap:10, marginTop:10 }}>
                  <Btn size="sm" onClick={()=>{onRate(g.id,ratings[g.id]||3,comments[g.id]||"");setSubmitted(s=>({...s,[g.id]:true}));}}>Submit Feedback</Btn>
                  <Btn size="sm" variant="secondary">Reopen Issue</Btn>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

const CitizenReports = ({ grievances, user }) => {
  const mine = grievances.filter(g => g.citizenId===user.id);
  const byCat = CATEGORIES.map(c=>({label:c.split(" ")[0], value:mine.filter(g=>g.category===c).length})).filter(d=>d.value>0);
  const byStatus = [
    {label:"Resolved",value:mine.filter(g=>g.status==="Resolved").length,color:"var(--green)"},
    {label:"In Progress",value:mine.filter(g=>g.status==="In Progress").length,color:"var(--amber)"},
    {label:"Pending",value:mine.filter(g=>g.status==="Pending").length,color:"var(--red)"},
  ];
  return (
    <div className="fade-in">
      <Topbar title="My Reports" subtitle="Visual overview of your civic reports" />
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
        <Card>
          <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, marginBottom:16 }}>Grievances by Category</h3>
          <BarChart data={byCat.length?byCat:[{label:"None",value:0}]} color="var(--civic)" />
        </Card>
        <Card>
          <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, marginBottom:16 }}>Status Distribution</h3>
          <div style={{ display:"flex", alignItems:"center", gap:24 }}>
            <DonutChart segments={byStatus.filter(s=>s.value>0)} size={140} />
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {byStatus.map(s=>(
                <div key={s.label} style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <div style={{ width:12, height:12, borderRadius:3, background:s.color, flexShrink:0 }} />
                  <span style={{ fontSize:13 }}>{s.label}: <strong>{s.value}</strong></span>
                </div>
              ))}
            </div>
          </div>
        </Card>
        <Card style={{ gridColumn:"1/-1" }}>
          <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, marginBottom:16 }}>Resolution Performance</h3>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
            {[
              {label:"Avg Resolution Time", value: mine.filter(g=>g.daysToResolve).reduce((a,b)=>a+b.daysToResolve,0)/Math.max(mine.filter(g=>g.daysToResolve).length,1)+" days", icon:"⏱️"},
              {label:"SLA Compliance", value: mine.filter(g=>g.daysToResolve&&g.daysToResolve<=g.sla).length+"/"+mine.filter(g=>g.daysToResolve).length+" met", icon:"✅"},
              {label:"Avg Rating Given", value: (mine.filter(g=>g.rating).reduce((a,b)=>a+b.rating,0)/Math.max(mine.filter(g=>g.rating).length,1)).toFixed(1)+" ★", icon:"⭐"},
            ].map(m=>(
              <div key={m.label} style={{ background:"var(--bg)", borderRadius:12, padding:16 }}>
                <div style={{ fontSize:24, marginBottom:8 }}>{m.icon}</div>
                <div style={{ fontSize:22, fontWeight:800, fontFamily:"var(--font-display)" }}>{m.value}</div>
                <div style={{ fontSize:13, color:"var(--muted)", marginTop:2 }}>{m.label}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

// ─── ADMIN PAGES ─────────────────────────────────────────────────────
const AdminDashboard = ({ grievances }) => {
  const stats = [
    { icon:"📋", label:"Total Grievances", value:grievances.length, color:"var(--civic)", change:8 },
    { icon:"✅", label:"Resolved", value:grievances.filter(g=>g.status==="Resolved").length, color:"var(--green)", change:15 },
    { icon:"🔄", label:"In Progress", value:grievances.filter(g=>g.status==="In Progress").length, color:"var(--amber)", change:-3 },
    { icon:"⏳", label:"Pending", value:grievances.filter(g=>g.status==="Pending").length, color:"var(--red)", change:-22 },
  ];
  const byCat = CATEGORIES.map(c=>({label:c.split(" ")[0],value:grievances.filter(g=>g.category===c).length}));
  const byZone = ZONES.map(z=>({label:z,value:grievances.filter(g=>g.zone===z).length}));
  return (
    <div className="fade-in">
      <Topbar title="Admin Dashboard" subtitle="City-wide grievance management overview" />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:24 }}>
        {stats.map(s=><StatCard key={s.label} {...s} />)}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:20, marginBottom:20 }}>
        <Card>
          <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:15, marginBottom:14 }}>By Category</h3>
          <BarChart data={byCat.filter(d=>d.value>0)} color="var(--civic)" />
        </Card>
        <Card>
          <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:15, marginBottom:14 }}>By Zone</h3>
          <BarChart data={byZone.filter(d=>d.value>0)} color="var(--purple)" />
        </Card>
        <Card>
          <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:15, marginBottom:14 }}>Status Distribution</h3>
          <div style={{ display:"flex", alignItems:"center", gap:16, flexWrap:"wrap" }}>
            <DonutChart segments={[{label:"Resolved",value:grievances.filter(g=>g.status==="Resolved").length,color:"var(--green)"},{label:"In Progress",value:grievances.filter(g=>g.status==="In Progress").length,color:"var(--amber)"},{label:"Pending",value:grievances.filter(g=>g.status==="Pending").length,color:"var(--red)"}]} size={110} />
            <div style={{ fontSize:12, display:"flex", flexDirection:"column", gap:8 }}>
              {[["var(--green)","Resolved"],["var(--amber)","In Progress"],["var(--red)","Pending"]].map(([c,l])=>(<div key={l} style={{ display:"flex",alignItems:"center",gap:6 }}><div style={{ width:10,height:10,background:c,borderRadius:3 }}/><span>{l}</span></div>))}
            </div>
          </div>
        </Card>
      </div>
      <Card>
        <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, marginBottom:14 }}>Recent Grievances</h3>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead><tr style={{ borderBottom:"1.5px solid var(--line)", background:"var(--bg)" }}>
            {["ID","Title","Zone","Status","Priority","Submitted","Assigned"].map(h=><th key={h} style={{ padding:"10px 14px", textAlign:"left", fontSize:12, fontWeight:700, color:"var(--muted)" }}>{h}</th>)}
          </tr></thead>
          <tbody>{grievances.slice(0,5).map(g=>(
            <tr key={g.id} style={{ borderBottom:"1px solid var(--line)" }}>
              <td style={{ padding:"12px 14px", fontSize:13, fontWeight:600, color:"var(--civic)" }}>{g.id}</td>
              <td style={{ padding:"12px 8px", fontSize:13 }}>{g.title}</td>
              <td style={{ padding:"12px 8px" }}><Badge label={g.zone} color="slate" /></td>
              <td style={{ padding:"12px 8px" }}><Badge label={g.status} color={statusColor(g.status)} /></td>
              <td style={{ padding:"12px 8px" }}><Badge label={g.priority} color={priorityColor(g.priority)} /></td>
              <td style={{ padding:"12px 8px", fontSize:12, color:"var(--muted)" }}>{g.submittedDate}</td>
              <td style={{ padding:"12px 14px", fontSize:13 }}>{g.assignedName||<span style={{ color:"var(--red)", fontSize:12 }}>⚠️ Unassigned</span>}</td>
            </tr>
          ))}</tbody>
        </table>
      </Card>
    </div>
  );
};

const AllGrievances = ({ grievances }) => {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const filtered = grievances.filter(g=>{
    const matchStatus = filter==="All"||g.status===filter;
    const matchSearch = !search||g.title.toLowerCase().includes(search.toLowerCase())||g.id.includes(search);
    return matchStatus&&matchSearch;
  });
  return (
    <div className="fade-in">
      <Topbar title="All Grievances" subtitle={`${grievances.length} total city-wide complaints`} />
      <Card style={{ marginBottom:16, padding:"14px 16px" }}>
        <div style={{ display:"flex", gap:12, alignItems:"center", flexWrap:"wrap" }}>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Search by ID or title..." style={{ flex:1, minWidth:200, border:"1.5px solid var(--line)", borderRadius:10, padding:"8px 14px", fontSize:14, outline:"none", fontFamily:"var(--font-body)" }} />
          <div style={{ display:"flex", gap:6 }}>
            {["All","Pending","In Progress","Resolved"].map(s=>(
              <button key={s} onClick={()=>setFilter(s)} style={{ padding:"7px 14px", borderRadius:99, fontSize:13, fontWeight:600, border:"none", cursor:"pointer", background:filter===s?"var(--civic)":"var(--line)", color:filter===s?"#fff":"var(--slate)", fontFamily:"var(--font-body)", transition:"all .2s" }}>{s}</button>
            ))}
          </div>
        </div>
      </Card>
      <Card style={{ padding:0, overflow:"hidden" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead><tr style={{ background:"var(--bg)", borderBottom:"1.5px solid var(--line)" }}>
            {["ID","Title","Zone","Status","Priority","Date","Action"].map(h=><th key={h} style={{ padding:"12px 16px", textAlign:"left", fontSize:12, fontWeight:700, color:"var(--muted)" }}>{h}</th>)}
          </tr></thead>
          <tbody>{filtered.map(g=><GrievanceRow key={g.id} g={g} onView={setSelected} />)}</tbody>
        </table>
        {filtered.length===0&&<div style={{ padding:48, textAlign:"center", color:"var(--muted)" }}>No results found.</div>}
      </Card>
      <Modal open={!!selected} onClose={()=>setSelected(null)} title={selected?.id}>
        {selected&&(<div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:17 }}>{selected.title}</h3>
          <div style={{ display:"flex", gap:8 }}><Badge label={selected.status} color={statusColor(selected.status)} /><Badge label={selected.priority} color={priorityColor(selected.priority)} /></div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            {[["Citizen",selected.citizenName],["Category",selected.category],["Zone",selected.zone],["Department",selected.dept||"-"],["Submitted",selected.submittedDate],["Assigned To",selected.assignedName||"Unassigned"]].map(([k,v])=>(
              <div key={k} style={{ background:"var(--bg)", borderRadius:10, padding:"10px 14px" }}>
                <div style={{ fontSize:11, color:"var(--muted)", fontWeight:600 }}>{k}</div>
                <div style={{ fontSize:14, fontWeight:500, marginTop:2 }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ background:"var(--bg)", borderRadius:10, padding:14, fontSize:14 }}>{selected.desc}</div>
          {selected.rating&&<div style={{ background:"var(--amber-light)", borderRadius:10, padding:12 }}><div style={{ fontSize:12, fontWeight:700, color:"#b45309", marginBottom:6 }}>CITIZEN RATING</div><StarRating value={selected.rating} readonly /><div style={{ fontSize:13, marginTop:4 }}>{selected.feedback}</div></div>}
        </div>)}
      </Modal>
    </div>
  );
};

const AssignOfficers = ({ grievances, onAssign }) => {
  const unassigned = grievances.filter(g=>!g.assignedTo&&g.status!=="Resolved");
  const [assignModal, setAssignModal] = useState(null);
  const [selOfficer, setSelOfficer] = useState("");
  const [selDept, setSelDept] = useState("");
  const officers = USERS.filter(u=>u.role==="officer");
  return (
    <div className="fade-in">
      <Topbar title="Assign Officers" subtitle={`${unassigned.length} grievances awaiting assignment`} />
      <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
        {unassigned.length===0&&<Card><div style={{ textAlign:"center", padding:32, color:"var(--green)", fontWeight:600 }}>✅ All grievances are assigned!</div></Card>}
        {unassigned.map(g=>(
          <Card key={g.id} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:16, flexWrap:"wrap" }}>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", gap:8, marginBottom:6 }}><Badge label={g.id} color="civic" /><Badge label={g.priority} color={priorityColor(g.priority)} /><Badge label={g.category} color="slate" /></div>
              <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:15 }}>{g.title}</h3>
              <div style={{ fontSize:13, color:"var(--muted)", marginTop:4 }}>Zone: {g.zone} · Submitted: {g.submittedDate}</div>
            </div>
            <div style={{ display:"flex", gap:8 }}>
              <Badge label="Unassigned" color="red" />
              <Btn size="sm" icon="👷" onClick={()=>{setAssignModal(g);setSelOfficer("");setSelDept("");}}>Assign</Btn>
            </div>
          </Card>
        ))}
      </div>
      <Modal open={!!assignModal} onClose={()=>setAssignModal(null)} title="Assign Officer" width={440}>
        {assignModal&&(<div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div style={{ background:"var(--bg)", borderRadius:10, padding:12 }}>
            <div style={{ fontWeight:600, fontSize:14 }}>{assignModal.title}</div>
            <div style={{ fontSize:13, color:"var(--muted)" }}>{assignModal.id} · {assignModal.category}</div>
          </div>
          <Select label="Select Department" value={selDept} onChange={e=>setSelDept(e.target.value)}>
            <option value="">Choose department...</option>
            {DEPTS.map(d=><option key={d}>{d}</option>)}
          </Select>
          <Select label="Select Officer" value={selOfficer} onChange={e=>setSelOfficer(e.target.value)}>
            <option value="">Choose officer...</option>
            {officers.map(o=><option key={o.id} value={o.id}>{o.name} – {o.dept}</option>)}
          </Select>
          <Btn onClick={()=>{if(!selOfficer||!selDept)return;const o=officers.find(o=>o.id===parseInt(selOfficer));onAssign(assignModal.id,parseInt(selOfficer),o.name,selDept);setAssignModal(null);}}>Confirm Assignment</Btn>
        </div>)}
      </Modal>
    </div>
  );
};

const Analytics = ({ grievances }) => {
  const byCat = CATEGORIES.map(c=>({label:c.split(" ")[0],value:grievances.filter(g=>g.category===c).length})).filter(d=>d.value>0);
  const byZone = ZONES.map(z=>({label:z,value:grievances.filter(g=>g.zone===z).length}));
  const avgRating = (grievances.filter(g=>g.rating).reduce((a,b)=>a+b.rating,0)/Math.max(grievances.filter(g=>g.rating).length,1)).toFixed(1);
  const slaHit = grievances.filter(g=>g.daysToResolve&&g.daysToResolve<=g.sla).length;
  return (
    <div className="fade-in">
      <Topbar title="Analytics & Reports" subtitle="City-wide performance metrics and insights" />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16, marginBottom:20 }}>
        {[{icon:"⭐",label:"Avg Citizen Rating",value:avgRating+" / 5",color:"var(--amber)"},{icon:"✅",label:"SLA Compliance",value:`${slaHit}/${grievances.filter(g=>g.daysToResolve).length}`,color:"var(--green)"},{icon:"⏱️",label:"Avg Resolution",value:"4.2 days",color:"var(--civic)"}].map(s=><StatCard key={s.label} {...s} />)}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:20 }}>
        <Card>
          <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, marginBottom:16 }}>Complaints by Category</h3>
          <BarChart data={byCat} color="var(--civic)" />
        </Card>
        <Card>
          <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, marginBottom:16 }}>Zone-wise Distribution</h3>
          <BarChart data={byZone} color="var(--purple)" />
        </Card>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
        <Card>
          <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, marginBottom:14 }}>🔴 Red Zones (Repeated Issues)</h3>
          {ZONES.map(z=>{
            const cnt=grievances.filter(g=>g.zone===z).length;
            const isRed=cnt>=2;
            return(
              <div key={z} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 0", borderBottom:"1px solid var(--line)" }}>
                <div style={{ display:"flex", gap:10, alignItems:"center" }}><span style={{ fontSize:18 }}>{isRed?"🔴":"🟢"}</span><span style={{ fontSize:14, fontWeight:500 }}>{z} Zone</span></div>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <span style={{ fontSize:13, color:"var(--muted)" }}>{cnt} complaints</span>
                  {isRed&&<Badge label="High Alert" color="red" />}
                </div>
              </div>
            );
          })}
        </Card>
        <Card>
          <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, marginBottom:14 }}>Citizen Satisfaction</h3>
          <div style={{ display:"flex", alignItems:"center", gap:20, marginBottom:16 }}>
            <div style={{ textAlign:"center" }}>
              <div style={{ fontSize:48, fontWeight:800, fontFamily:"var(--font-display)", color:"var(--amber)" }}>{avgRating}</div>
              <StarRating value={Math.round(parseFloat(avgRating))} readonly />
              <div style={{ fontSize:12, color:"var(--muted)", marginTop:4 }}>Overall Rating</div>
            </div>
            <div style={{ flex:1 }}>
              {[5,4,3,2,1].map(s=>{
                const cnt=grievances.filter(g=>g.rating===s).length;
                const pct=grievances.filter(g=>g.rating).length?cnt/grievances.filter(g=>g.rating).length*100:0;
                return(
                  <div key={s} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6 }}>
                    <span style={{ fontSize:12, width:8 }}>{s}</span>
                    <div style={{ flex:1, height:8, background:"var(--line)", borderRadius:99, overflow:"hidden" }}>
                      <div style={{ height:"100%", width:`${pct}%`, background:"var(--amber)", borderRadius:99 }} />
                    </div>
                    <span style={{ fontSize:12, color:"var(--muted)", width:20 }}>{cnt}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

const SLAMonitor = ({ grievances }) => {
  return (
    <div className="fade-in">
      <Topbar title="SLA Monitor" subtitle="Service level agreement tracking" />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16, marginBottom:20 }}>
        {[{label:"Met SLA",value:grievances.filter(g=>g.daysToResolve&&g.daysToResolve<=g.sla).length,color:"var(--green)",icon:"✅"},{label:"Breached SLA",value:grievances.filter(g=>g.daysToResolve&&g.daysToResolve>g.sla).length,color:"var(--red)",icon:"⚠️"},{label:"At Risk",value:grievances.filter(g=>g.status!=="Resolved"&&g.priority==="Critical").length,color:"var(--amber)",icon:"⏱️"}].map(s=><StatCard key={s.label} {...s} />)}
      </div>
      <Card style={{ padding:0, overflow:"hidden" }}>
        <div style={{ padding:"16px 20px", borderBottom:"1px solid var(--line)" }}>
          <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16 }}>Grievance SLA Status</h3>
        </div>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead><tr style={{ background:"var(--bg)", borderBottom:"1.5px solid var(--line)" }}>
            {["ID","Title","Priority","SLA Days","Days Taken","Status","SLA Result"].map(h=><th key={h} style={{ padding:"10px 14px", textAlign:"left", fontSize:12, fontWeight:700, color:"var(--muted)" }}>{h}</th>)}
          </tr></thead>
          <tbody>{grievances.map(g=>(
            <tr key={g.id} style={{ borderBottom:"1px solid var(--line)" }}>
              <td style={{ padding:"12px 14px", fontSize:13, fontWeight:600, color:"var(--civic)" }}>{g.id}</td>
              <td style={{ padding:"12px 8px", fontSize:13 }}>{g.title.slice(0,30)}…</td>
              <td style={{ padding:"12px 8px" }}><Badge label={g.priority} color={priorityColor(g.priority)} /></td>
              <td style={{ padding:"12px 8px", fontSize:13 }}>{g.sla}d</td>
              <td style={{ padding:"12px 8px", fontSize:13 }}>{g.daysToResolve?g.daysToResolve+"d":"Active"}</td>
              <td style={{ padding:"12px 8px" }}><Badge label={g.status} color={statusColor(g.status)} /></td>
              <td style={{ padding:"12px 14px" }}>
                {g.daysToResolve==null?<Badge label="Active" color="slate" />:g.daysToResolve<=g.sla?<Badge label="✓ Met" color="green" />:<Badge label="✗ Breached" color="red" />}
              </td>
            </tr>
          ))}</tbody>
        </table>
      </Card>
    </div>
  );
};

const UsersPage = () => (
  <div className="fade-in">
    <Topbar title="User Management" subtitle="System users and access control" />
    <Card style={{ padding:0, overflow:"hidden" }}>
      <table style={{ width:"100%", borderCollapse:"collapse" }}>
        <thead><tr style={{ background:"var(--bg)", borderBottom:"1.5px solid var(--line)" }}>
          {["#","Name","Email","Role","Department","Status"].map(h=><th key={h} style={{ padding:"12px 16px", textAlign:"left", fontSize:12, fontWeight:700, color:"var(--muted)" }}>{h}</th>)}
        </tr></thead>
        <tbody>{USERS.map((u,i)=>(
          <tr key={u.id} style={{ borderBottom:"1px solid var(--line)" }}>
            <td style={{ padding:"14px 16px", fontSize:13, color:"var(--muted)" }}>{i+1}</td>
            <td style={{ padding:"14px 8px" }}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:32, height:32, borderRadius:"50%", background:u.role==="admin"?"var(--civic)":u.role==="officer"?"var(--purple)":"var(--green)", display:"grid", placeItems:"center", color:"#fff", fontWeight:700, fontSize:13 }}>{u.name[0]}</div>
                <span style={{ fontSize:14, fontWeight:500 }}>{u.name}</span>
              </div>
            </td>
            <td style={{ padding:"14px 8px", fontSize:13, color:"var(--muted)" }}>{u.email}</td>
            <td style={{ padding:"14px 8px" }}><Badge label={u.role} color={u.role==="admin"?"civic":u.role==="officer"?"purple":"green"} /></td>
            <td style={{ padding:"14px 8px", fontSize:13 }}>{u.dept||"-"}</td>
            <td style={{ padding:"14px 16px" }}><Badge label="Active" color="green" /></td>
          </tr>
        ))}</tbody>
      </table>
    </Card>
  </div>
);

// ─── OFFICER PAGES ────────────────────────────────────────────────────
const OfficerDashboard = ({ user, grievances }) => {
  const mine = grievances.filter(g=>g.assignedTo===user.id);
  const stats = [
    {icon:"📋",label:"Assigned to Me",value:mine.length,color:"var(--civic)"},
    {icon:"✅",label:"Resolved",value:mine.filter(g=>g.status==="Resolved").length,color:"var(--green)"},
    {icon:"🔄",label:"In Progress",value:mine.filter(g=>g.status==="In Progress").length,color:"var(--amber)"},
    {icon:"⭐",label:"Avg Rating",value:(mine.filter(g=>g.rating).reduce((a,b)=>a+b.rating,0)/Math.max(mine.filter(g=>g.rating).length,1)).toFixed(1),color:"var(--amber)"},
  ];
  return (
    <div className="fade-in">
      <Topbar title={`Welcome, ${user.name.split(" ")[0]}! 👷`} subtitle={`Department: ${user.dept}`} />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:24 }}>
        {stats.map(s=><StatCard key={s.label} {...s} />)}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:20 }}>
        <Card>
          <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, marginBottom:16 }}>Active Assignments</h3>
          {mine.filter(g=>g.status!=="Resolved").map(g=>(
            <div key={g.id} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"12px 0", borderBottom:"1px solid var(--line)" }}>
              <div>
                <div style={{ fontSize:14, fontWeight:500 }}>{g.title}</div>
                <div style={{ fontSize:12, color:"var(--muted)", marginTop:2 }}>{g.id} · {g.category} · {g.zone}</div>
              </div>
              <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                <Badge label={g.priority} color={priorityColor(g.priority)} />
                <Badge label={g.status} color={statusColor(g.status)} />
              </div>
            </div>
          ))}
          {mine.filter(g=>g.status!=="Resolved").length===0&&<div style={{ textAlign:"center", padding:24, color:"var(--green)" }}>🎉 All tasks resolved!</div>}
        </Card>
        <Card>
          <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, marginBottom:14 }}>My Performance</h3>
          {[["Total Assigned",mine.length],["Resolved",mine.filter(g=>g.status==="Resolved").length],["In Progress",mine.filter(g=>g.status==="In Progress").length]].map(([l,v])=>(
            <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:"1px solid var(--line)", fontSize:14 }}>
              <span style={{ color:"var(--muted)" }}>{l}</span><strong>{v}</strong>
            </div>
          ))}
          <div style={{ marginTop:16, textAlign:"center" }}>
            <div style={{ fontSize:36, fontWeight:800, fontFamily:"var(--font-display)", color:"var(--amber)" }}>{(mine.filter(g=>g.rating).reduce((a,b)=>a+b.rating,0)/Math.max(mine.filter(g=>g.rating).length,1)).toFixed(1)}</div>
            <StarRating value={Math.round(mine.filter(g=>g.rating).reduce((a,b)=>a+b.rating,0)/Math.max(mine.filter(g=>g.rating).length,1))} readonly />
            <div style={{ fontSize:12, color:"var(--muted)", marginTop:4 }}>Avg Citizen Rating</div>
          </div>
        </Card>
      </div>
    </div>
  );
};

const AssignedTasks = ({ user, grievances, onUpdateStatus }) => {
  const mine = grievances.filter(g=>g.assignedTo===user.id&&g.status!=="Resolved");
  const [selected, setSelected] = useState(null);
  const [note, setNote] = useState("");
  const [newStatus, setNewStatus] = useState("");
  return (
    <div className="fade-in">
      <Topbar title="Assigned Tasks" subtitle={`${mine.length} active assignments`} />
      <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
        {mine.length===0&&<Card><div style={{ textAlign:"center", padding:32, color:"var(--green)", fontWeight:600 }}>🎉 No pending tasks. Well done!</div></Card>}
        {mine.map(g=>(
          <Card key={g.id}>
            <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:12, flexWrap:"wrap" }}>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", gap:8, marginBottom:8 }}><Badge label={g.id} color="civic" /><Badge label={g.priority} color={priorityColor(g.priority)} /><Badge label={g.status} color={statusColor(g.status)} /></div>
                <h3 style={{ fontFamily:"var(--font-display)", fontWeight:700, fontSize:16, marginBottom:4 }}>{g.title}</h3>
                <p style={{ fontSize:13, color:"var(--muted)", marginBottom:8 }}>{g.desc}</p>
                <div style={{ display:"flex", gap:16, fontSize:13 }}>
                  <span>📍 {g.zone}</span><span>🏷️ {g.category}</span><span>📅 {g.submittedDate}</span>
                </div>
              </div>
              <Btn size="sm" icon="⚙️" onClick={()=>{setSelected(g);setNote("");setNewStatus("");}}>Update Status</Btn>
            </div>
          </Card>
        ))}
      </div>
      <Modal open={!!selected} onClose={()=>setSelected(null)} title="Update Grievance Status" width={480}>
        {selected&&(<div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          <div style={{ background:"var(--bg)", borderRadius:10, padding:12 }}>
            <div style={{ fontWeight:600, fontSize:14 }}>{selected.title}</div>
            <div style={{ fontSize:13, color:"var(--muted)" }}>{selected.id}</div>
          </div>
          <Select label="Update Status To" value={newStatus} onChange={e=>setNewStatus(e.target.value)}>
            <option value="">Select new status...</option>
            <option>In Progress</option><option>Resolved</option>
          </Select>
          <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
            <label style={{ fontSize:13, fontWeight:600, color:"var(--slate)" }}>Resolution Notes</label>
            <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Describe actions taken..." rows={4} style={{ border:"1.5px solid var(--line)", borderRadius:10, padding:"10px 14px", fontSize:14, fontFamily:"var(--font-body)", resize:"none", outline:"none" }} />
          </div>
          <div style={{ border:"2px dashed var(--line)", borderRadius:10, padding:16, textAlign:"center", color:"var(--muted)", fontSize:13 }}>📷 Upload proof of resolution (optional)</div>
          <div style={{ display:"flex", gap:10 }}>
            <Btn variant="success" onClick={()=>{if(!newStatus)return;onUpdateStatus(selected.id,newStatus,note);setSelected(null);}}>Save Update</Btn>
            <Btn variant="secondary" onClick={()=>setSelected(null)}>Cancel</Btn>
          </div>
        </div>)}
      </Modal>
    </div>
  );
};

const OfficerHistory = ({ user, grievances }) => {
  const resolved = grievances.filter(g=>g.assignedTo===user.id&&g.status==="Resolved");
  return (
    <div className="fade-in">
      <Topbar title="Resolution History" subtitle={`${resolved.length} issues resolved`} />
      <Card style={{ padding:0, overflow:"hidden" }}>
        <table style={{ width:"100%", borderCollapse:"collapse" }}>
          <thead><tr style={{ background:"var(--bg)", borderBottom:"1.5px solid var(--line)" }}>
            {["ID","Title","Category","Resolved On","Citizen Rating","SLA"].map(h=><th key={h} style={{ padding:"12px 16px", textAlign:"left", fontSize:12, fontWeight:700, color:"var(--muted)" }}>{h}</th>)}
          </tr></thead>
          <tbody>{resolved.map(g=>(
            <tr key={g.id} style={{ borderBottom:"1px solid var(--line)" }}>
              <td style={{ padding:"12px 16px", fontSize:13, fontWeight:600, color:"var(--civic)" }}>{g.id}</td>
              <td style={{ padding:"12px 8px", fontSize:13 }}>{g.title}</td>
              <td style={{ padding:"12px 8px" }}><Badge label={g.category} color="slate" /></td>
              <td style={{ padding:"12px 8px", fontSize:13, color:"var(--muted)" }}>{g.resolvedDate}</td>
              <td style={{ padding:"12px 8px" }}>{g.rating?<StarRating value={g.rating} readonly />:<span style={{ color:"var(--muted)", fontSize:12 }}>Not rated</span>}</td>
              <td style={{ padding:"12px 16px" }}>{g.daysToResolve<=g.sla?<Badge label="✓ Met" color="green" />:<Badge label="✗ Breached" color="red" />}</td>
            </tr>
          ))}
          {resolved.length===0&&<tr><td colSpan={6} style={{ padding:48, textAlign:"center", color:"var(--muted)" }}>No resolved issues yet.</td></tr>}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

// ─── Main App ────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [grievances, setGrievances] = useState(MOCK_GRIEVANCES);

  const handleLogin = (u) => { setUser(u); setPage("dashboard"); };
  const handleLogout = () => { setUser(null); setPage("dashboard"); };

  const addGrievance = (form) => {
    const newG = {
      id: `GRV-00${grievances.length+1}`,
      ...form,
      status: "Pending",
      assignedTo: null,
      assignedName: null,
      dept: null,
      submittedDate: new Date().toISOString().split("T")[0],
      resolvedDate: null,
      rating: null,
      feedback: null,
      sla: { Critical:2, High:5, Medium:10, Low:15 }[form.priority]||10,
      daysToResolve: null,
    };
    setGrievances(g => [newG, ...g]);
  };

  const assignOfficer = (gId, officerId, officerName, dept) => {
    setGrievances(gs => gs.map(g => g.id===gId ? { ...g, assignedTo:officerId, assignedName:officerName, dept, status:"In Progress" } : g));
  };

  const updateStatus = (gId, status, note) => {
    setGrievances(gs => gs.map(g => g.id===gId ? { ...g, status, resolvedDate: status==="Resolved"?new Date().toISOString().split("T")[0]:null, daysToResolve: status==="Resolved"?3:null } : g));
  };

  const rateGrievance = (gId, rating, feedback) => {
    setGrievances(gs => gs.map(g => g.id===gId ? { ...g, rating, feedback } : g));
  };

  if (!user) return (<><GlobalStyle /><LoginScreen onLogin={handleLogin} /></>);

  const renderPage = () => {
    if (user.role === "citizen") {
      switch(page) {
        case "dashboard": return <CitizenDashboard user={user} grievances={grievances} setPage={setPage} />;
        case "submit": return <SubmitGrievance user={user} onSubmit={addGrievance} />;
        case "my-grievances": return <MyGrievances user={user} grievances={grievances} />;
        case "feedback": return <FeedbackPage user={user} grievances={grievances} onRate={rateGrievance} />;
        case "reports": return <CitizenReports grievances={grievances} user={user} />;
        default: return null;
      }
    }
    if (user.role === "admin") {
      switch(page) {
        case "dashboard": return <AdminDashboard grievances={grievances} />;
        case "all-grievances": return <AllGrievances grievances={grievances} />;
        case "assign": return <AssignOfficers grievances={grievances} onAssign={assignOfficer} />;
        case "analytics": return <Analytics grievances={grievances} />;
        case "users": return <UsersPage />;
        case "sla": return <SLAMonitor grievances={grievances} />;
        default: return null;
      }
    }
    if (user.role === "officer") {
      switch(page) {
        case "dashboard": return <OfficerDashboard user={user} grievances={grievances} />;
        case "assigned": return <AssignedTasks user={user} grievances={grievances} onUpdateStatus={updateStatus} />;
        case "resolve": return <AssignedTasks user={user} grievances={grievances} onUpdateStatus={updateStatus} />;
        case "history": return <OfficerHistory user={user} grievances={grievances} />;
        default: return null;
      }
    }
  };

  return (
    <>
      <GlobalStyle />
      <div style={{ display:"flex", minHeight:"100vh" }}>
        <Sidebar user={user} page={page} setPage={setPage} onLogout={handleLogout} />
        <main style={{ marginLeft:240, flex:1, padding:"36px 36px 48px", minHeight:"100vh", background:"var(--bg)" }}>
          {renderPage()}
        </main>
      </div>
    </>
  );
}
