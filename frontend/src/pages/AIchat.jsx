import { useState, useEffect, useRef, useCallback } from "react";

const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&display=swap";
if (!document.head.querySelector("[href*='Playfair']")) document.head.appendChild(fontLink);

const S = {
  bg:       "#060a12",
  card:     "rgba(10,16,28,0.82)",
  border:   "rgba(255,255,255,0.08)",
  green:    "#10b981",
  greenDim: "rgba(16,185,129,0.12)",
  greenBdr: "rgba(16,185,129,0.28)",
  muted:    "rgba(255,255,255,0.45)",
  serif:    "'Playfair Display', serif",
  sans:     "'DM Sans', sans-serif",
};

const QUICK_PROMPTS = [
  { icon: "🌊", text: "Best waterfalls to visit?" },
  { icon: "🏕", text: "Plan a 3-day Jharkhand trip" },
  { icon: "🥁", text: "Tribal festivals & culture" },
  { icon: "🐯", text: "Wildlife sanctuaries nearby" },
  { icon: "🗓", text: "Best season to visit?" },
  { icon: "🏨", text: "Budget stay options in Ranchi" },
];

const BOT_REPLIES = {
  default: [
    "Jharkhand is a treasure trove of natural beauty! I can help you plan the perfect trip — just tell me your interests, budget, and dates. 🗺️",
    "Great question! Let me suggest the finest experiences Jharkhand has to offer based on what you're looking for. ✨",
    "Absolutely! Jharkhand's hidden gems are waiting for you. I'll craft a personalised recommendation right away. 🌿",
  ],
  waterfall: "Jharkhand has **40+ stunning waterfalls**! Top picks:\n\n• **Hundru Falls** (98m) — near Ranchi, best in monsoon\n• **Dassam Falls** — wide cascades, great for picnics\n• **Jonha Falls** (Buddha's Falls) — serene forest setting\n• **Hirni Falls** — off-beat gem in West Singhbhum\n\nBest visited July–October when water volume peaks! 💧",
  festival:  "Jharkhand's tribal festivals are unforgettable:\n\n• **Sarhul** — Spring festival of flowers & worship of Sal tree\n• **Karma** — Harvest festival with dance & music\n• **Sohrai** — Post-harvest cattle festival with folk art\n• **Tusu Parab** — Winter celebration with terracotta art\n\nEach festival is a living window into 32 tribal communities! 🥁",
  wildlife:  "Jharkhand's wildlife reserves are spectacular:\n\n• **Betla National Park** — Tigers, elephants, leopards\n• **Dalma Wildlife Sanctuary** — Wild elephant herds\n• **Hazaribagh Wildlife Sanctuary** — Leopards & deer\n• **Palamu Tiger Reserve** — India's oldest tiger reserve\n\nBest safari months: November to April. 🐯",
  season:    "Each season offers a completely different Jharkhand:\n\n🌿 **Monsoon (Jul–Sep)** — Waterfalls in full glory, lush forests\n❄️ **Winter (Oct–Feb)** — Perfect weather, festivals, tribal culture\n☀️ **Summer (Mar–Jun)** — Hot but ideal for caves & heritage sites\n\nI'd personally recommend **October–February** for first-timers! 🌤",
  budget:    "Budget guide for Jharkhand:\n\n💰 **Budget (₹1,500–2,500/day)** — Guesthouses, local dhabas, public transport\n🏨 **Mid-range (₹3,000–6,000/day)** — 3-star hotels, private taxi, curated tours\n✨ **Premium (₹8,000+/day)** — Resorts, guided eco-stays, exclusive experiences\n\nA 5-day trip typically costs ₹8,000–25,000 all-in. Want a detailed breakdown? 📊",
  plan:      "Here's a perfect **3-day Jharkhand itinerary**:\n\n**Day 1 — Ranchi & Waterfalls**\n• Hundru Falls in the morning\n• Jonha Falls after lunch\n• Tagore Hill at sunset 🌅\n\n**Day 2 — Tribal Culture**\n• Tribal Research Institute museum\n• Village homestay experience\n• Local festival if seasonal 🥁\n\n**Day 3 — Wildlife & Nature**\n• Betla National Park morning safari\n• Netarhat hills for sunset views 🌄\n\nShall I customise this for your travel dates?",
};

function getReply(text) {
  const t = text.toLowerCase();
  if (t.match(/waterfall|falls|hundru|dassam|jonha/)) return BOT_REPLIES.waterfall;
  if (t.match(/festival|culture|tribal|sarhul|karma|dance/)) return BOT_REPLIES.festival;
  if (t.match(/wildlife|tiger|elephant|safari|sanctuary|betla|dalma/)) return BOT_REPLIES.wildlife;
  if (t.match(/season|when|best time|monsoon|winter|summer/)) return BOT_REPLIES.season;
  if (t.match(/budget|cost|price|cheap|expensive|stay|hotel/)) return BOT_REPLIES.budget;
  if (t.match(/plan|itinerary|trip|days|schedule|3.day|5.day/)) return BOT_REPLIES.plan;
  return BOT_REPLIES.default[Math.floor(Math.random() * BOT_REPLIES.default.length)];
}

function parseMarkdown(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n\n/g, '<br/><br/>')
    .replace(/\n•/g, '<br/>•')
    .replace(/\n/g, '<br/>');
}

function Avatar({ type }) {
  return (
    <div style={{
      width: 34, height: 34, borderRadius: "50%", flexShrink: 0,
      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15,
      background: type === "bot"
        ? "linear-gradient(135deg, #10b981 0%, #059669 100%)"
        : "rgba(255,255,255,0.08)",
      border: type === "bot" ? "none" : "1px solid rgba(255,255,255,0.12)",
    }}>
      {type === "bot" ? "🗺" : "👤"}
    </div>
  );
}

function TypingDots() {
  return (
    <div style={{ display: "flex", gap: 5, alignItems: "center", padding: "4px 2px" }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          width: 7, height: 7, borderRadius: "50%", background: S.green,
          animation: "typingBounce 1.2s ease-in-out infinite",
          animationDelay: `${i * 0.18}s`, opacity: 0.8,
        }} />
      ))}
    </div>
  );
}

function Message({ msg, isNew }) {
  const isUser = msg.role === "user";
  const isTyping = msg.typing;

  return (
    <div style={{
      display: "flex", gap: 10, marginBottom: 18,
      flexDirection: isUser ? "row-reverse" : "row",
      alignItems: "flex-end",
      animation: isNew ? (isUser ? "slideInRight 0.32s cubic-bezier(.34,1.56,.64,1) both" : "slideInLeft 0.32s cubic-bezier(.34,1.56,.64,1) both") : "none",
    }}>
      <Avatar type={isUser ? "user" : "bot"} />
      <div style={{
        maxWidth: "72%",
        padding: isTyping ? "12px 16px" : "13px 17px",
        borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
        background: isUser
          ? "linear-gradient(135deg, #10b981 0%, #059669 100%)"
          : "rgba(255,255,255,0.055)",
        border: isUser ? "none" : "1px solid rgba(255,255,255,0.08)",
        backdropFilter: isUser ? "none" : "blur(12px)",
        fontSize: 14, lineHeight: 1.65, color: "#fff",
        fontFamily: S.sans, fontWeight: 400,
        boxShadow: isUser ? "0 4px 20px rgba(16,185,129,0.25)" : "none",
        wordBreak: "break-word",
      }}>
        {isTyping
          ? <TypingDots />
          : <span dangerouslySetInnerHTML={{ __html: parseMarkdown(msg.text) }} />
        }
        {!isTyping && (
          <div style={{
            fontSize: 10.5, color: isUser ? "rgba(255,255,255,0.55)" : S.muted,
            marginTop: 6, textAlign: isUser ? "right" : "left", fontFamily: S.sans,
          }}>
            {msg.time}
          </div>
        )}
      </div>
    </div>
  );
}

function QuickChip({ prompt, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={() => onClick(prompt.text)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", gap: 7,
        background: hov ? "rgba(16,185,129,0.14)" : "rgba(255,255,255,0.04)",
        border: `1px solid ${hov ? S.greenBdr : S.border}`,
        borderRadius: 50, padding: "7px 14px", cursor: "pointer",
        fontSize: 12.5, color: hov ? S.green : "rgba(255,255,255,0.7)",
        fontFamily: S.sans, transition: "all 0.2s", whiteSpace: "nowrap",
        transform: hov ? "translateY(-1px)" : "none",
      }}
    >
      <span style={{ fontSize: 14 }}>{prompt.icon}</span>
      {prompt.text}
    </button>
  );
}

export default function AIChatbot() {
  const now = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const [messages, setMessages] = useState([
    { id: 1, role: "bot", text: "Hi! I'm your AI travel assistant for Jharkhand 👋\n\nI can help you discover waterfalls, plan itineraries, find tribal festivals, suggest wildlife safaris, and much more.\n\nWhat would you like to explore today?", time: now(), typing: false },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [newMsgId, setNewMsgId] = useState(null);
  const [hovSend, setHovSend] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const style = document.createElement("style");
    style.id = "chatbot-keyframes";
    style.textContent = `
      @keyframes slideInLeft  { from { opacity:0; transform:translateX(-18px) scale(0.96); } to { opacity:1; transform:translateX(0) scale(1); } }
      @keyframes slideInRight { from { opacity:0; transform:translateX(18px)  scale(0.96); } to { opacity:1; transform:translateX(0) scale(1); } }
      @keyframes typingBounce { 0%,60%,100% { transform:translateY(0); } 30% { transform:translateY(-5px); } }
      @keyframes fadeUp       { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
      @keyframes float        { 0%,100% { transform:translateY(0); }  50% { transform:translateY(-8px); } }
      @keyframes pulse        { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
      @keyframes gradShift    { 0%,100% { background-position:0% 50%; } 50% { background-position:100% 50%; } }
      ::-webkit-scrollbar       { width:4px; }
      ::-webkit-scrollbar-track { background:transparent; }
      ::-webkit-scrollbar-thumb { background:rgba(16,185,129,0.3); border-radius:4px; }
      textarea::placeholder, input::placeholder { color:rgba(255,255,255,0.22); }
    `;
    if (!document.getElementById("chatbot-keyframes")) document.head.appendChild(style);
    return () => { const el = document.getElementById("chatbot-keyframes"); if (el) el.remove(); };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = useCallback((text) => {
    const trimmed = (text || input).trim();
    if (!trimmed || isTyping) return;

    const userMsg = { id: Date.now(), role: "user", text: trimmed, time: now(), typing: false };
    setMessages(prev => [...prev, userMsg]);
    setNewMsgId(userMsg.id);
    setInput("");
    setIsTyping(true);

    const typingId = Date.now() + 1;
    setTimeout(() => {
      setMessages(prev => [...prev, { id: typingId, role: "bot", text: "", time: "", typing: true }]);
    }, 300);

    // CONNECT GEMINI API HERE
    const delay = 1400 + Math.random() * 800;
    setTimeout(() => {
      const reply = getReply(trimmed);
      const botMsg = { id: Date.now() + 2, role: "bot", text: reply, time: now(), typing: false };
      setMessages(prev => prev.filter(m => m.id !== typingId).concat(botMsg));
      setNewMsgId(botMsg.id);
      setIsTyping(false);
    }, delay);
  }, [input, isTyping]);

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  return (
    <section style={{
      background: S.bg, minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", padding: "5rem 1rem 2rem", position: "relative", overflow: "hidden",
      fontFamily: S.sans,
    }}>

      {/* Ambient orbs */}
      {[
        { w:380, h:380, top:"0%",   left:"-10%", c:"rgba(16,185,129,0.07)" },
        { w:280, h:280, top:"55%",  right:"-6%", c:"rgba(245,158,11,0.06)" },
        { w:200, h:200, bottom:"5%",left:"35%",  c:"rgba(96,165,250,0.05)" },
      ].map((o,i) => (
        <div key={i} style={{
          position:"absolute", width:o.w, height:o.h, borderRadius:"50%",
          background:o.c, top:o.top, left:o.left, right:o.right, bottom:o.bottom,
          filter:"blur(72px)", animation:`float ${5+i}s ease-in-out infinite`,
          animationDelay:`${i*1.4}s`, pointerEvents:"none",
        }}/>
      ))}

      {/* Subtle grid */}
      <div style={{
        position:"absolute", inset:0, pointerEvents:"none",
        backgroundImage:"linear-gradient(rgba(255,255,255,0.015) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.015) 1px,transparent 1px)",
        backgroundSize:"52px 52px",
        maskImage:"radial-gradient(ellipse at center,black 20%,transparent 72%)",
      }}/>

      {/* ── Header ── */}
      <div style={{ textAlign:"center", marginBottom:"1.8rem", animation:"fadeUp 0.7s ease both", position:"relative" }}>
        <div style={{
          display:"inline-flex", alignItems:"center", gap:8,
          background:S.greenDim, border:`1px solid ${S.greenBdr}`,
          borderRadius:50, padding:"6px 18px", marginBottom:16,
          fontSize:12.5, color:S.green, fontWeight:500, letterSpacing:"0.07em",
          textTransform:"uppercase",
        }}>
          <span style={{ width:7, height:7, borderRadius:"50%", background:S.green, animation:"pulse 1.5s ease-in-out infinite", display:"inline-block" }}/>
          Live AI Assistant
        </div>

        <h1 style={{
          fontFamily:S.serif, fontSize:"clamp(2rem,5vw,3.2rem)", fontWeight:900,
          color:"#fff", margin:"0 0 10px", lineHeight:1.1,
        }}>
          AI Travel{" "}
          <span style={{
            background:"linear-gradient(135deg,#10b981 0%,#f59e0b 55%,#06b6d4 100%)",
            backgroundSize:"200% 200%", animation:"gradShift 4s ease infinite",
            WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
          }}>Assistant</span>
        </h1>
        <p style={{ fontSize:15, color:S.muted, margin:0, fontFamily:S.sans, fontWeight:300 }}>
          Ask anything about Jharkhand travel — waterfalls, culture, wildlife, itineraries &amp; more.
        </p>
      </div>

      {/* ── Quick prompts ── */}
      <div style={{
        display:"flex", gap:8, flexWrap:"wrap", justifyContent:"center",
        maxWidth:740, marginBottom:"1.2rem", animation:"fadeUp 0.8s 0.1s ease both",
        position:"relative",
      }}>
        {QUICK_PROMPTS.map((p) => (
          <QuickChip key={p.text} prompt={p} onClick={(t) => !isTyping && sendMessage(t)} />
        ))}
      </div>

      {/* ── Chat card ── */}
      <div style={{
        width:"100%", maxWidth:740, display:"flex", flexDirection:"column",
        background:"rgba(10,16,28,0.80)",
        backdropFilter:"blur(32px) saturate(160%)",
        border:"1px solid rgba(255,255,255,0.09)",
        borderRadius:24, overflow:"hidden",
        boxShadow:"0 32px 80px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.06)",
        animation:"fadeUp 0.85s 0.15s ease both", position:"relative",
        height:"clamp(400px, 62vh, 640px)",
      }}>

        {/* Card header bar */}
        <div style={{
          padding:"14px 20px", borderBottom:"1px solid rgba(255,255,255,0.07)",
          display:"flex", alignItems:"center", justifyContent:"space-between",
          background:"rgba(255,255,255,0.025)", flexShrink:0,
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{
              width:38, height:38, borderRadius:"50%",
              background:"linear-gradient(135deg,#10b981,#059669)",
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:18,
            }}>🗺</div>
            <div>
              <div style={{ fontSize:14, fontWeight:600, color:"#fff", fontFamily:S.sans }}>SkillPath AI</div>
              <div style={{ display:"flex", alignItems:"center", gap:5, fontSize:11.5, color:S.green, fontFamily:S.sans }}>
                <span style={{ width:6, height:6, borderRadius:"50%", background:S.green, animation:"pulse 1.5s ease-in-out infinite", display:"inline-block" }}/>
                {isTyping ? "Typing…" : "Online"}
              </div>
            </div>
          </div>
          <div style={{ display:"flex", gap:6 }}>
            {["#ef4444","#f59e0b","#10b981"].map((c) => (
              <div key={c} style={{ width:11, height:11, borderRadius:"50%", background:c, opacity:0.7 }}/>
            ))}
          </div>
        </div>

        {/* Messages area */}
        <div ref={containerRef} style={{
          flex:1, overflowY:"auto", padding:"20px 20px 8px", display:"flex", flexDirection:"column",
        }}>
          {messages.map((msg) => (
            <Message key={msg.id} msg={msg} isNew={msg.id === newMsgId} />
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div style={{
          padding:"12px 16px 14px", borderTop:"1px solid rgba(255,255,255,0.07)",
          background:"rgba(255,255,255,0.02)", flexShrink:0,
        }}>
          <div style={{
            display:"flex", gap:10, alignItems:"flex-end",
            background:"rgba(255,255,255,0.04)",
            border:`1px solid ${input ? S.greenBdr : S.border}`,
            borderRadius:16, padding:"10px 12px",
            transition:"all 0.25s",
            boxShadow: input ? "0 0 0 3px rgba(16,185,129,0.08)" : "none",
          }}>
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                e.target.style.height = "auto";
                e.target.style.height = Math.min(e.target.scrollHeight, 100) + "px";
              }}
              onKeyDown={handleKey}
              placeholder="Ask about Jharkhand — waterfalls, culture, wildlife…"
              disabled={isTyping}
              style={{
                flex:1, background:"transparent", border:"none", outline:"none",
                color:"#fff", fontFamily:S.sans, fontSize:14.5, fontWeight:400,
                resize:"none", lineHeight:1.5, maxHeight:100,
                opacity: isTyping ? 0.5 : 1, transition:"opacity 0.2s",
              }}
            />
            <button
              onClick={() => sendMessage()}
              onMouseEnter={() => setHovSend(true)}
              onMouseLeave={() => setHovSend(false)}
              disabled={!input.trim() || isTyping}
              style={{
                width:40, height:40, borderRadius:12, border:"none", cursor: (!input.trim() || isTyping) ? "not-allowed" : "pointer",
                background: (!input.trim() || isTyping)
                  ? "rgba(16,185,129,0.18)"
                  : hovSend
                    ? "linear-gradient(135deg,#059669,#10b981)"
                    : "linear-gradient(135deg,#10b981,#059669)",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:17, transition:"all 0.22s", flexShrink:0,
                transform: hovSend && input.trim() ? "scale(1.08)" : "none",
                boxShadow: hovSend && input.trim() ? "0 4px 18px rgba(16,185,129,0.45)" : "none",
              }}
            >
              {isTyping ? (
                <div style={{ width:16, height:16, borderRadius:"50%", border:"2px solid rgba(255,255,255,0.3)", borderTopColor:"#fff", animation:"typingBounce 0.7s linear infinite" }}/>
              ) : (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              )}
            </button>
          </div>
          <div style={{ textAlign:"center", marginTop:8, fontSize:11.5, color:"rgba(255,255,255,0.2)", fontFamily:S.sans }}>
            Press <kbd style={{ background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:4, padding:"1px 5px", fontSize:10.5, color:"rgba(255,255,255,0.4)" }}>Enter</kbd> to send &nbsp;·&nbsp; <kbd style={{ background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:4, padding:"1px 5px", fontSize:10.5, color:"rgba(255,255,255,0.4)" }}>Shift+Enter</kbd> for new line
          </div>
        </div>
      </div>

      {/* Footer info strip */}
      <div style={{
        display:"flex", gap:24, marginTop:"1.4rem", flexWrap:"wrap", justifyContent:"center",
        animation:"fadeUp 0.9s 0.25s ease both", position:"relative",
      }}>
        {[["🔒","Secure conversation"],["⚡","Instant responses"],["🗺","24 districts covered"],["🌿","Eco-travel aware"]].map(([icon,label]) => (
          <div key={label} style={{ display:"flex", alignItems:"center", gap:6, fontSize:12.5, color:"rgba(255,255,255,0.3)", fontFamily:S.sans }}>
            <span style={{ fontSize:14 }}>{icon}</span>{label}
          </div>
        ))}
      </div>
    </section>
  );
}