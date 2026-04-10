import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const NAV_LINKS = ["Home","Destinations","Seasonal Highlights","Plans","AI Chat","Booking","About"];

const SEASONS = [
  {
    label: "Summer",
    icon: "☀",
    color: "#f59e0b",
    bg: "from-amber-900/40 to-orange-900/30",
    border: "#f59e0b",
    title: "Waterfall Wonders",
    desc: "Chase the roar of Hundru Falls and Dassam Falls as they thunder through sun-dappled gorges — summer's best-kept secret.",
    tags: ["Hundru Falls", "Dassam Falls", "Jonha Falls"],
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
  },
  {
    label: "Winter",
    icon: "❄",
    color: "#60a5fa",
    bg: "from-blue-900/40 to-indigo-900/30",
    border: "#60a5fa",
    title: "Festivals & Culture",
    desc: "Witness Sarhul, the festival of flowers, and tribal dances that trace back centuries — winter is Jharkhand's cultural heartbeat.",
    tags: ["Sarhul", "Karma Festival", "Tribal Dance"],
    img: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&q=80",
  },
  {
    label: "Monsoon",
    icon: "🌧",
    color: "#34d399",
    bg: "from-emerald-900/40 to-teal-900/30",
    border: "#34d399",
    title: "Forests & Misty Hills",
    desc: "The Betla forest turns electric green, and every hill wears a veil of mist. Monsoon is when Jharkhand becomes a painting.",
    tags: ["Betla Forest", "Netarhat Hills", "Palamu"],
    img: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80",
  },
];

const DESTINATIONS = [
  { title: "Waterfalls", sub: "Nature's Spectacle", color: "#06b6d4", img: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=600&q=80", desc: "Over 40 stunning waterfalls cascade through ancient rock formations." },
  { title: "Dense Forests", sub: "Wildlife Sanctuaries", color: "#22c55e", img: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80", desc: "Betla and Palamu harboring tigers, elephants and rare flora." },
  { title: "Tribal Culture", sub: "Living Heritage", color: "#f97316", img: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&q=80", desc: "32 tribes keeping ancient traditions, music and art alive." },
  { title: "Misty Hills", sub: "Scenic Escapes", color: "#a855f7", img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80", desc: "Netarhat and Parasnath peaks shrouded in serene morning fog." },
];

const FEATURES = [
  { icon: "🧭", title: "Smart Travel Guide", desc: "AI-curated routes that adapt to your pace, interests, and energy level.", color: "#f59e0b" },
  { icon: "🤖", title: "AI Personalized Planning", desc: "Tell us what excites you — we'll craft your perfect Jharkhand itinerary.", color: "#60a5fa" },
  { icon: "🌿", title: "Eco-Friendly Suggestions", desc: "Responsible tourism paths that protect forests and tribal communities.", color: "#34d399" },
  { icon: "🥁", title: "Cultural Showcase", desc: "Immersive experiences with local festivals, art, and tribal traditions.", color: "#f97316" },
  { icon: "🎫", title: "Booking System", desc: "One-click reservations for stays, guides, and unique tribal experiences.", color: "#a855f7" },
  { icon: "📍", title: "Live Trail Maps", desc: "Real-time trails with offline capability for remote forest treks.", color: "#ec4899" },
];

const DISTRICTS = [
  { id: "ranchi", name: "Ranchi", x: 42, y: 48, w: 12, h: 10 },
  { id: "dhanbad", name: "Dhanbad", x: 68, y: 28, w: 10, h: 8 },
  { id: "bokaro", name: "Bokaro", x: 56, y: 30, w: 11, h: 9 },
  { id: "giridih", name: "Giridih", x: 55, y: 18, w: 11, h: 9 },
  { id: "deoghar", name: "Deoghar", x: 68, y: 14, w: 10, h: 8 },
  { id: "palamu", name: "Palamu", x: 18, y: 42, w: 13, h: 11 },
  { id: "garhwa", name: "Garhwa", x: 10, y: 30, w: 11, h: 10 },
  { id: "chatra", name: "Chatra", x: 30, y: 36, w: 10, h: 9 },
  { id: "hazaribagh", name: "Hazaribagh", x: 42, y: 26, w: 11, h: 10 },
  { id: "koderma", name: "Koderma", x: 46, y: 16, w: 9, h: 8 },
  { id: "lohardaga", name: "Lohardaga", x: 28, y: 52, w: 10, h: 8 },
  { id: "gumla", name: "Gumla", x: 22, y: 60, w: 12, h: 10 },
  { id: "simdega", name: "Simdega", x: 16, y: 68, w: 10, h: 9 },
  { id: "west-singhbhum", name: "W. Singhbhum", x: 18, y: 78, w: 16, h: 12 },
  { id: "east-singhbhum", name: "E. Singhbhum", x: 56, y: 68, w: 14, h: 12 },
  { id: "seraikela", name: "Seraikela", x: 48, y: 64, w: 11, h: 9 },
  { id: "ramgarh", name: "Ramgarh", x: 54, y: 42, w: 9, h: 7 },
  { id: "khunti", name: "Khunti", x: 36, y: 58, w: 10, h: 8 },
  { id: "pakur", name: "Pakur", x: 78, y: 12, w: 9, h: 7 },
  { id: "godda", name: "Godda", x: 76, y: 20, w: 9, h: 8 },
  { id: "sahibganj", name: "Sahibganj", x: 80, y: 8, w: 8, h: 7 },
  { id: "jamtara", name: "Jamtara", x: 70, y: 30, w: 9, h: 7 },
  { id: "dumka", name: "Dumka", x: 74, y: 38, w: 10, h: 8 },
  { id: "latehar", name: "Latehar", x: 24, y: 46, w: 10, h: 9 },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? "rgba(6,10,18,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "none",
      transition: "all 0.4s ease",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 1.5rem", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: "linear-gradient(135deg, #10b981, #f59e0b)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18,
          }}>🗺</div>
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 20, fontWeight: 700,
            background: "linear-gradient(90deg, #10b981, #f59e0b)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>SkillPath AI</span>
        </div>

        {/* Desktop nav */}
        <div style={{ display: "flex", alignItems: "center", gap: 4 }} className="desktop-nav">
          {NAV_LINKS.map(link => (
            <button key={link} onClick={() => setActive(link)} style={{
              background: active === link ? "rgba(16,185,129,0.12)" : "transparent",
              border: "none", color: active === link ? "#10b981" : "rgba(255,255,255,0.7)",
              padding: "7px 14px", borderRadius: 8, cursor: "pointer",
              fontSize: 13.5, fontFamily: "inherit",
              transition: "all 0.2s",
              borderBottom: active === link ? "2px solid #10b981" : "2px solid transparent",
            }}
            onMouseEnter={e => { if (active !== link) { e.target.style.color = "#fff"; e.target.style.background = "rgba(255,255,255,0.06)"; }}}
            onMouseLeave={e => { if (active !== link) { e.target.style.color = "rgba(255,255,255,0.7)"; e.target.style.background = "transparent"; }}}
            >{link}</button>
          ))}
        </div>

        {/* CTA + Hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Link to="/plan">
          
          <button style={{
            background: "linear-gradient(135deg, #10b981, #059669)",
            border: "none", color: "#fff",
            padding: "9px 20px", borderRadius: 50,
            fontSize: 13.5, fontWeight: 600, cursor: "pointer",
            fontFamily: "inherit",
            boxShadow: "0 4px 20px rgba(16,185,129,0.35)",
            transition: "all 0.2s",
          }}
          onMouseEnter={e => { e.target.style.transform = "translateY(-1px)"; e.target.style.boxShadow = "0 6px 28px rgba(16,185,129,0.5)"; }}
          onMouseLeave={e => { e.target.style.transform = "none"; e.target.style.boxShadow = "0 4px 20px rgba(16,185,129,0.35)"; }}
          >Plan Your Trip</button>

          <button
            onClick={() => setOpen(!open)}
            style={{ background: "transparent", border: "none", color: "#fff", cursor: "pointer", fontSize: 22, display: "none", padding: 4 }}
            className="hamburger"
          >{open ? "✕" : "☰"}</button>
          </Link>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          background: "rgba(6,10,18,0.98)", borderTop: "1px solid rgba(255,255,255,0.07)",
          padding: "1rem 1.5rem 1.5rem",
          animation: "slideDown 0.2s ease",
        }}>
          {NAV_LINKS.map(link => (
            <button key={link} onClick={() => { setActive(link); setOpen(false); }} style={{
              display: "block", width: "100%", textAlign: "left",
              background: active === link ? "rgba(16,185,129,0.1)" : "transparent",
              border: "none", color: active === link ? "#10b981" : "rgba(255,255,255,0.8)",
              padding: "12px 14px", borderRadius: 8, cursor: "pointer",
              fontSize: 15, fontFamily: "inherit", marginBottom: 4,
            }}>{link}</button>
          ))}
        </div>
      )}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&display=swap');
        @keyframes slideDown { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:translateY(0); } }
        @keyframes fadeUp { from { opacity:0; transform:translateY(32px); } to { opacity:1; transform:translateY(0); } }
        @keyframes float { 0%,100% { transform:translateY(0px); } 50% { transform:translateY(-10px); } }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        @media (max-width: 900px) { .desktop-nav { display: none !important; } .hamburger { display: block !important; } }
      `}</style>
    </nav>
  );
}

function Hero() {
  return (
    <section style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse at 20% 50%, rgba(16,185,129,0.12) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(245,158,11,0.08) 0%, transparent 50%), #060a12",
      display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden", padding: "7rem 1.5rem 4rem",
    }}>
      {/* Decorative orbs */}
      {[
        { w:320, h:320, top:"10%", left:"5%", color:"rgba(16,185,129,0.07)" },
        { w:200, h:200, top:"60%", right:"8%", color:"rgba(245,158,11,0.07)" },
        { w:150, h:150, bottom:"15%", left:"30%", color:"rgba(96,165,250,0.06)" },
      ].map((o,i) => (
        <div key={i} style={{
          position:"absolute", width:o.w, height:o.h, borderRadius:"50%",
          background:o.color, top:o.top, left:o.left, right:o.right, bottom:o.bottom,
          filter:"blur(60px)", animation:`float ${4+i}s ease-in-out infinite`,
          animationDelay:`${i*1.2}s`,
        }} />
      ))}

      {/* Grid lines */}
      <div style={{
        position:"absolute", inset:0,
        backgroundImage:"linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
        backgroundSize:"60px 60px",
        maskImage:"radial-gradient(ellipse at center, black 30%, transparent 80%)",
      }} />

      <div style={{ textAlign:"center", position:"relative", maxWidth:760, animation:"fadeUp 0.9s ease both" }}>
        <div style={{
          display:"inline-flex", alignItems:"center", gap:8,
          background:"rgba(16,185,129,0.1)", border:"1px solid rgba(16,185,129,0.25)",
          borderRadius:50, padding:"6px 18px", marginBottom:28, fontSize:13.5,
          color:"#10b981", fontFamily:"'DM Sans', sans-serif",
        }}>
          <span style={{ animation:"float 2s ease-in-out infinite", display:"inline-block" }}>✦</span>
          AI-Powered Tourism Platform for Jharkhand
        </div>

        <h1 style={{
          fontFamily:"'Playfair Display', serif",
          fontSize:"clamp(2.8rem, 7vw, 5.2rem)",
          fontWeight:900, lineHeight:1.1, margin:"0 0 1.2rem",
          color:"#fff",
        }}>
          Explore Jharkhand{" "}
          <span style={{
            background:"linear-gradient(135deg, #10b981 0%, #f59e0b 60%, #06b6d4 100%)",
            WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
          }}>with AI</span>
        </h1>

        <p style={{
          fontSize:"clamp(1rem, 2.5vw, 1.25rem)", color:"rgba(255,255,255,0.65)",
          margin:"0 0 2.4rem", lineHeight:1.7, fontFamily:"'DM Sans', sans-serif",
          fontWeight:300,
        }}>
          Discover hidden waterfalls, ancient forests, and the rich tribal culture of India's mineral heart — guided by intelligent, personalised AI travel experiences.
        </p>

        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
          <button style={{
            background:"linear-gradient(135deg, #10b981, #059669)",
            border:"none", color:"#fff", padding:"14px 36px",
            borderRadius:50, fontSize:16, fontWeight:600, cursor:"pointer",
            fontFamily:"'DM Sans', sans-serif",
            boxShadow:"0 8px 32px rgba(16,185,129,0.4)",
            transition:"all 0.25s",
          }}
          onMouseEnter={e=>{ e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.boxShadow="0 12px 40px rgba(16,185,129,0.55)"; }}
          onMouseLeave={e=>{ e.currentTarget.style.transform="none"; e.currentTarget.style.boxShadow="0 8px 32px rgba(16,185,129,0.4)"; }}
          >Start Exploring →</button>
          <button style={{
            background:"transparent", border:"1px solid rgba(255,255,255,0.2)",
            color:"rgba(255,255,255,0.85)", padding:"14px 36px",
            borderRadius:50, fontSize:16, fontWeight:500, cursor:"pointer",
            fontFamily:"'DM Sans', sans-serif", transition:"all 0.25s",
          }}
          onMouseEnter={e=>{ e.currentTarget.style.borderColor="rgba(255,255,255,0.5)"; e.currentTarget.style.background="rgba(255,255,255,0.05)"; }}
          onMouseLeave={e=>{ e.currentTarget.style.borderColor="rgba(255,255,255,0.2)"; e.currentTarget.style.background="transparent"; }}
          >Watch Story ▶</button>
        </div>

        {/* Stats bar */}
        <div style={{
          display:"flex", gap:32, justifyContent:"center", marginTop:"3.5rem",
          flexWrap:"wrap",
        }}>
          {[["40+","Waterfalls"],["32","Tribal Groups"],["2","Tiger Reserves"],["1000+","AI Routes"]].map(([n,l]) => (
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontFamily:"'Playfair Display', serif", fontSize:"2rem", fontWeight:700, color:"#fff" }}>{n}</div>
              <div style={{ fontSize:12, color:"rgba(255,255,255,0.45)", fontFamily:"'DM Sans', sans-serif", marginTop:2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SeasonalHighlights() {
  const [hovered, setHovered] = useState(null);
  return (
    <section style={{ background:"#080c16", padding:"5rem 1.5rem" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <SectionHeader label="Seasonal Highlights" title="Every Season, A New Jharkhand" sub="The land transforms through the year — each season revealing a completely different face." />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:24 }}>
          {SEASONS.map((s,i) => (
            <div key={s.label}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                borderRadius:20, overflow:"hidden", position:"relative",
                border:`1px solid ${hovered===i ? s.color+"60" : "rgba(255,255,255,0.06)"}`,
                transition:"all 0.35s ease",
                transform: hovered===i ? "translateY(-6px)" : "none",
                boxShadow: hovered===i ? `0 20px 48px ${s.color}22` : "none",
                cursor:"pointer",
              }}>
              <div style={{ position:"relative", height:200, overflow:"hidden" }}>
                <img src={s.img} alt={s.title} style={{
                  width:"100%", height:"100%", objectFit:"cover",
                  transform: hovered===i ? "scale(1.08)" : "scale(1)",
                  transition:"transform 0.5s ease",
                }} />
                <div style={{ position:"absolute", inset:0, background:`linear-gradient(to bottom, transparent 30%, #0d1220 100%)` }} />
                <div style={{
                  position:"absolute", top:14, left:14,
                  background:`${s.color}22`, border:`1px solid ${s.color}55`,
                  borderRadius:50, padding:"5px 14px", fontSize:13,
                  color:s.color, fontFamily:"'DM Sans', sans-serif", fontWeight:500,
                  display:"flex", alignItems:"center", gap:6,
                }}>
                  <span>{s.icon}</span> {s.label}
                </div>
              </div>
              <div style={{ background:"#0d1220", padding:"1.4rem 1.5rem 1.6rem" }}>
                <h3 style={{ fontFamily:"'Playfair Display', serif", fontSize:"1.3rem", color:"#fff", margin:"0 0 0.6rem" }}>{s.title}</h3>
                <p style={{ fontSize:14, color:"rgba(255,255,255,0.55)", margin:"0 0 1rem", lineHeight:1.7, fontFamily:"'DM Sans', sans-serif" }}>{s.desc}</p>
                <div style={{ display:"flex", gap:7, flexWrap:"wrap" }}>
                  {s.tags.map(t => (
                    <span key={t} style={{
                      background:`${s.color}14`, border:`1px solid ${s.color}30`,
                      color:s.color, borderRadius:50, padding:"3px 11px", fontSize:11.5,
                      fontFamily:"'DM Sans', sans-serif",
                    }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function JharkhandMap() {
  const [hovered, setHovered] = useState(null);
  const [tooltip, setTooltip] = useState({ x:0, y:0, name:"" });

  const handleHover = (d, e) => {
    const rect = e.currentTarget.closest("svg").getBoundingClientRect();
    setHovered(d.id);
    setTooltip({ x: e.clientX - rect.left, y: e.clientY - rect.top - 20, name: d.name });
  };

  return (
    <section style={{ background:"#060a12", padding:"5rem 1.5rem" }}>
      <div style={{ maxWidth:1000, margin:"0 auto" }}>
        <SectionHeader label="Explore the Map" title="Districts of Jharkhand" sub="Hover over any district to discover its unique character and attractions." />
        <div style={{
          background:"#0a1020", border:"1px solid rgba(255,255,255,0.07)",
          borderRadius:24, padding:"2rem", position:"relative",
        }}>
          <svg viewBox="0 0 100 100" style={{ width:"100%", maxWidth:700, display:"block", margin:"0 auto", overflow:"visible" }}>
            {/* Decorative border shape of Jharkhand region */}
            <ellipse cx="50" cy="52" rx="44" ry="44" fill="rgba(16,185,129,0.03)" stroke="rgba(16,185,129,0.15)" strokeWidth="0.3" />

            {DISTRICTS.map(d => {
              const isHov = hovered === d.id;
              return (
                <g key={d.id}
                  onMouseEnter={e => handleHover(d, e)}
                  onMouseLeave={() => setHovered(null)}
                  style={{ cursor:"pointer" }}>
                  <rect
                    x={d.x} y={d.y} width={d.w} height={d.h}
                    rx="2"
                    fill={isHov ? "#10b981" : "rgba(16,185,129,0.12)"}
                    stroke={isHov ? "#10b981" : "rgba(16,185,129,0.35)"}
                    strokeWidth={isHov ? "0.8" : "0.4"}
                    style={{ transition:"all 0.2s ease" }}
                  />
                  <text
                    x={d.x + d.w/2} y={d.y + d.h/2 + 0.5}
                    textAnchor="middle" dominantBaseline="middle"
                    fontSize="2.2" fontFamily="'DM Sans', sans-serif"
                    fill={isHov ? "#fff" : "rgba(255,255,255,0.55)"}
                    style={{ transition:"all 0.2s", pointerEvents:"none", userSelect:"none" }}
                  >{d.name}</text>
                </g>
              );
            })}

            {/* Capital marker */}
            <circle cx="48" cy="53" r="1.8" fill="#f59e0b" opacity="0.9" />
            <circle cx="48" cy="53" r="3.5" fill="none" stroke="#f59e0b" strokeWidth="0.4" opacity="0.5" />
            <text x="52" y="51" fontSize="2" fill="#f59e0b" fontFamily="'DM Sans', sans-serif" opacity="0.8">Capital</text>

            {/* Tooltip */}
            {hovered && (
              <g>
                <rect x={tooltip.x/7 - 5} y={tooltip.y/7 - 4} width={16} height={5} rx="1" fill="#10b981" opacity="0.95" />
                <text x={tooltip.x/7 + 3} y={tooltip.y/7 - 1} textAnchor="middle" fontSize="2.5" fill="#fff" fontFamily="'DM Sans', sans-serif" fontWeight="500">{tooltip.name}</text>
              </g>
            )}
          </svg>

          <div style={{ display:"flex", gap:20, justifyContent:"center", marginTop:"1.5rem", flexWrap:"wrap" }}>
            {[["#10b981","District",""],["#f59e0b","State Capital",""]].map(([c,l]) => (
              <div key={l} style={{ display:"flex", alignItems:"center", gap:8, fontSize:13, color:"rgba(255,255,255,0.55)", fontFamily:"'DM Sans', sans-serif" }}>
                <div style={{ width:10, height:10, borderRadius:2, background:c }} />
                {l}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const [hovered, setHov] = useState(null);
  return (
    <section style={{ background:"#080c16", padding:"5rem 1.5rem" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <SectionHeader label="Platform Features" title="Everything You Need to Explore" sub="Our AI doesn't just plan trips — it creates meaningful journeys." />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:20 }}>
          {FEATURES.map((f,i) => (
            <div key={f.title}
              onMouseEnter={() => setHov(i)}
              onMouseLeave={() => setHov(null)}
              style={{
                background: hovered===i ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)",
                border:`1px solid ${hovered===i ? f.color+"50" : "rgba(255,255,255,0.06)"}`,
                borderRadius:16, padding:"1.6rem",
                transition:"all 0.3s ease",
                transform: hovered===i ? "translateY(-4px)" : "none",
                cursor:"default",
              }}>
              <div style={{
                width:48, height:48, borderRadius:12,
                background:`${f.color}18`, border:`1px solid ${f.color}30`,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:22, marginBottom:"1rem",
              }}>{f.icon}</div>
              <h3 style={{ fontFamily:"'Playfair Display', serif", fontSize:"1.05rem", color:"#fff", margin:"0 0 0.5rem" }}>{f.title}</h3>
              <p style={{ fontSize:13.5, color:"rgba(255,255,255,0.5)", margin:0, lineHeight:1.7, fontFamily:"'DM Sans', sans-serif" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Destinations() {
  const [hov, setHov] = useState(null);
  return (
    <section style={{ background:"#060a12", padding:"5rem 1.5rem" }}>
      <div style={{ maxWidth:1200, margin:"0 auto" }}>
        <SectionHeader label="Top Destinations" title="Where Will You Go?" sub="Four worlds, one state. Each destination a universe of its own." />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:24 }}>
          {DESTINATIONS.map((d,i) => (
            <div key={d.title}
              onMouseEnter={() => setHov(i)}
              onMouseLeave={() => setHov(null)}
              style={{
                borderRadius:20, overflow:"hidden", position:"relative",
                border:`1px solid ${hov===i ? d.color+"50" : "rgba(255,255,255,0.06)"}`,
                cursor:"pointer", transition:"all 0.35s ease",
                transform: hov===i ? "translateY(-8px)" : "none",
                boxShadow: hov===i ? `0 24px 52px ${d.color}22` : "none",
              }}>
              <div style={{ position:"relative", height:220, overflow:"hidden" }}>
                <img src={d.img} alt={d.title} style={{
                  width:"100%", height:"100%", objectFit:"cover",
                  transform: hov===i ? "scale(1.1)" : "scale(1)",
                  transition:"transform 0.6s ease",
                }} />
                <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, #0d1220 20%, rgba(13,18,32,0.3) 100%)" }} />
                <div style={{
                  position:"absolute", bottom:14, left:14,
                  fontFamily:"'Playfair Display', serif", fontSize:"1.35rem", fontWeight:700, color:"#fff",
                }}>{d.title}</div>
                <div style={{
                  position:"absolute", bottom:14, right:14,
                  background:`${d.color}25`, border:`1px solid ${d.color}50`,
                  color:d.color, borderRadius:50, padding:"3px 12px", fontSize:11.5,
                  fontFamily:"'DM Sans', sans-serif",
                }}>{d.sub}</div>
              </div>
              <div style={{ background:"#0d1220", padding:"1rem 1.25rem 1.4rem" }}>
                <p style={{ fontSize:13.5, color:"rgba(255,255,255,0.5)", margin:"0 0 1rem", lineHeight:1.7, fontFamily:"'DM Sans', sans-serif" }}>{d.desc}</p>
                <button style={{
                  background:`${d.color}18`, border:`1px solid ${d.color}40`,
                  color:d.color, borderRadius:50, padding:"7px 18px", fontSize:13,
                  cursor:"pointer", fontFamily:"'DM Sans', sans-serif", fontWeight:500,
                  transition:"all 0.2s",
                }}
                onMouseEnter={e=>{ e.currentTarget.style.background=`${d.color}30`; }}
                onMouseLeave={e=>{ e.currentTarget.style.background=`${d.color}18`; }}
                >Explore →</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{
      background:"#040710", borderTop:"1px solid rgba(255,255,255,0.06)",
      padding:"3rem 1.5rem",
    }}>
      <div style={{ maxWidth:1200, margin:"0 auto", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16 }}>
        <div>
          <div style={{
            fontFamily:"'Playfair Display', serif", fontSize:"1.3rem", fontWeight:700,
            background:"linear-gradient(90deg, #10b981, #f59e0b)",
            WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
            marginBottom:6,
          }}>SkillPath AI</div>
          <div style={{ fontSize:13, color:"rgba(255,255,255,0.35)", fontFamily:"'DM Sans', sans-serif" }}>Discover Jharkhand with Intelligence</div>
        </div>
        <div style={{ fontSize:13, color:"rgba(255,255,255,0.25)", fontFamily:"'DM Sans', sans-serif" }}>
          © 2025 SkillPath AI. Crafted for explorers.
        </div>
      </div>
    </footer>
  );
}

function SectionHeader({ label, title, sub }) {
  return (
    <div style={{ textAlign:"center", marginBottom:"3rem" }}>
      <div style={{
        display:"inline-block",
        background:"rgba(16,185,129,0.1)", border:"1px solid rgba(16,185,129,0.25)",
        color:"#10b981", borderRadius:50, padding:"5px 16px",
        fontSize:12.5, fontFamily:"'DM Sans', sans-serif", fontWeight:500,
        letterSpacing:"0.06em", textTransform:"uppercase", marginBottom:14,
      }}>{label}</div>
      <h2 style={{
        fontFamily:"'Playfair Display', serif",
        fontSize:"clamp(1.8rem, 4vw, 2.8rem)", fontWeight:700,
        color:"#fff", margin:"0 0 0.8rem",
      }}>{title}</h2>
      {sub && <p style={{
        fontSize:15.5, color:"rgba(255,255,255,0.45)", margin:0,
        fontFamily:"'DM Sans', sans-serif", maxWidth:560, marginInline:"auto", lineHeight:1.7,
      }}>{sub}</p>}
    </div>
  );
}

export default function SkillPathAI() {
  return (
    <div style={{ fontFamily:"'DM Sans', sans-serif", background:"#060a12", minHeight:"100vh", color:"#fff" }}>
      <Navbar />
      <Hero />
      <SeasonalHighlights />
      <JharkhandMap />
      <Features />
      <Destinations />
      <Footer />
    </div>
  );
}