import { useState, useEffect } from "react";

/* ─── Google Fonts injection (matches homepage) ─── */
const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=DM+Sans:wght@300;400;500;600&display=swap";
if (!document.head.querySelector("[href*='Playfair']")) document.head.appendChild(fontLink);

/* ─── Constants ─── */
const INTERESTS = [
  { id: "nature", label: "Nature", icon: "🌿", desc: "Waterfalls & forests" },
  { id: "culture", label: "Culture", icon: "🥁", desc: "Tribal arts & festivals" },
  { id: "adventure", label: "Adventure", icon: "⛰", desc: "Trekking & rapids" },
  { id: "wildlife", label: "Wildlife", icon: "🐯", desc: "Sanctuaries & safaris" },
  { id: "spiritual", label: "Spiritual", icon: "🕌", desc: "Temples & pilgrimages" },
  { id: "heritage", label: "Heritage", icon: "🏛", desc: "History & architecture" },
];

const TRAVEL_TYPES = ["Solo", "Couple", "Family", "Friends", "Group Tour"];
const SEASONS = [
  { id: "summer", label: "Summer", months: "Mar – Jun", color: "#f59e0b", desc: "Chasing waterfalls" },
  { id: "monsoon", label: "Monsoon", months: "Jul – Sep", color: "#34d399", desc: "Lush green hills" },
  { id: "winter", label: "Winter", months: "Oct – Feb", color: "#60a5fa", desc: "Festivals & culture" },
];

const STEPS = ["Basics", "Interests", "Season & Style", "Review"];

/* ─── Shared style tokens ─── */
const S = {
  bg: "#060a12",
  card: "rgba(13,18,32,0.85)",
  border: "rgba(255,255,255,0.08)",
  borderHov: "rgba(16,185,129,0.45)",
  green: "#10b981",
  greenDim: "rgba(16,185,129,0.12)",
  greenBdr: "rgba(16,185,129,0.3)",
  muted: "rgba(255,255,255,0.45)",
  mutedMore: "rgba(255,255,255,0.2)",
  white: "#fff",
  serif: "'Playfair Display', serif",
  sans: "'DM Sans', sans-serif",
};

/* ─── Sub-components ─── */

function FieldLabel({ children }) {
  return (
    <div style={{
      fontSize: 12, fontWeight: 500, letterSpacing: "0.08em",
      textTransform: "uppercase", color: S.muted, fontFamily: S.sans,
      marginBottom: 8,
    }}>{children}</div>
  );
}

function GlassInput({ type = "text", placeholder, value, onChange, icon, suffix, min }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{
      position: "relative", display: "flex", alignItems: "center",
      background: focused ? "rgba(16,185,129,0.06)" : "rgba(255,255,255,0.03)",
      border: `1px solid ${focused ? S.borderHov : S.border}`,
      borderRadius: 12, transition: "all 0.25s",
      boxShadow: focused ? "0 0 0 3px rgba(16,185,129,0.1)" : "none",
    }}>
      {icon && (
        <span style={{
          position: "absolute", left: 14, fontSize: 16,
          opacity: focused ? 1 : 0.45, transition: "opacity 0.2s",
        }}>{icon}</span>
      )}
      <input
        type={type} placeholder={placeholder} value={value}
        min={min} onChange={onChange}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{
          width: "100%", background: "transparent", border: "none", outline: "none",
          color: S.white, fontFamily: S.sans, fontSize: 15, fontWeight: 400,
          padding: `14px ${suffix ? "44px" : "16px"} 14px ${icon ? "42px" : "16px"}`,
        }}
      />
      {suffix && (
        <span style={{
          position: "absolute", right: 14, fontSize: 13,
          color: S.muted, fontFamily: S.sans, pointerEvents: "none",
        }}>{suffix}</span>
      )}
    </div>
  );
}

function GlassSelect({ value, onChange, options, placeholder }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{
      position: "relative",
      background: focused ? "rgba(16,185,129,0.06)" : "rgba(255,255,255,0.03)",
      border: `1px solid ${focused ? S.borderHov : S.border}`,
      borderRadius: 12, transition: "all 0.25s",
      boxShadow: focused ? "0 0 0 3px rgba(16,185,129,0.1)" : "none",
    }}>
      <select
        value={value} onChange={onChange}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{
          width: "100%", background: "transparent", border: "none", outline: "none",
          color: value ? S.white : S.muted, fontFamily: S.sans, fontSize: 15,
          padding: "14px 40px 14px 16px", cursor: "pointer", appearance: "none",
        }}
      >
        <option value="" disabled style={{ background: "#0d1220" }}>{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o} style={{ background: "#0d1220", color: "#fff" }}>{o}</option>
        ))}
      </select>
      <span style={{
        position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)",
        color: S.muted, pointerEvents: "none", fontSize: 12,
      }}>▾</span>
    </div>
  );
}

function InterestChip({ item, selected, onToggle }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={() => onToggle(item.id)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
        padding: "14px 12px", borderRadius: 14, cursor: "pointer",
        background: selected
          ? "rgba(16,185,129,0.18)"
          : hov ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.02)",
        border: `1.5px solid ${selected ? S.green : hov ? S.mutedMore : S.border}`,
        transition: "all 0.22s", transform: selected || hov ? "translateY(-2px)" : "none",
        boxShadow: selected ? "0 6px 20px rgba(16,185,129,0.2)" : "none",
        minWidth: 100, flex: "1 1 calc(33% - 8px)",
      }}
    >
      <span style={{ fontSize: 22 }}>{item.icon}</span>
      <span style={{ fontSize: 13, fontWeight: 500, color: selected ? S.green : S.white, fontFamily: S.sans }}>{item.label}</span>
      <span style={{ fontSize: 11, color: S.muted, fontFamily: S.sans }}>{item.desc}</span>
      {selected && (
        <span style={{
          width: 18, height: 18, borderRadius: "50%", background: S.green,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 10, color: "#fff", fontWeight: 700,
        }}>✓</span>
      )}
    </button>
  );
}

function SeasonCard({ season, selected, onSelect }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={() => onSelect(season.id)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        flex: 1, padding: "18px 14px", borderRadius: 16, cursor: "pointer", textAlign: "center",
        background: selected
          ? `${season.color}18`
          : hov ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)",
        border: `1.5px solid ${selected ? season.color : hov ? S.mutedMore : S.border}`,
        transition: "all 0.22s",
        transform: selected || hov ? "translateY(-3px)" : "none",
        boxShadow: selected ? `0 8px 24px ${season.color}30` : "none",
      }}
    >
      <div style={{
        width: 36, height: 36, borderRadius: "50%", margin: "0 auto 10px",
        background: `${season.color}25`, border: `1px solid ${season.color}50`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 16, color: season.color,
      }}>
        {season.id === "summer" ? "☀" : season.id === "monsoon" ? "🌧" : "❄"}
      </div>
      <div style={{ fontSize: 14, fontWeight: 600, color: selected ? season.color : S.white, fontFamily: S.sans, marginBottom: 3 }}>{season.label}</div>
      <div style={{ fontSize: 11, color: season.color, fontFamily: S.sans, marginBottom: 4, opacity: 0.8 }}>{season.months}</div>
      <div style={{ fontSize: 11.5, color: S.muted, fontFamily: S.sans }}>{season.desc}</div>
    </button>
  );
}

function StepDot({ index, current, label }) {
  const done = index < current;
  const active = index === current;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{
        width: 32, height: 32, borderRadius: "50%",
        background: done ? S.green : active ? "rgba(16,185,129,0.2)" : "rgba(255,255,255,0.05)",
        border: `2px solid ${done || active ? S.green : S.border}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: done ? 13 : 13, fontWeight: 600,
        color: done ? "#fff" : active ? S.green : S.muted,
        transition: "all 0.3s",
        fontFamily: S.sans,
      }}>
        {done ? "✓" : index + 1}
      </div>
      <span style={{ fontSize: 11, color: active ? S.green : S.muted, fontFamily: S.sans, whiteSpace: "nowrap" }}>{label}</span>
    </div>
  );
}

function ReviewRow({ label, value }) {
  return (
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "11px 0", borderBottom: "1px solid rgba(255,255,255,0.05)",
      fontFamily: S.sans,
    }}>
      <span style={{ fontSize: 13, color: S.muted }}>{label}</span>
      <span style={{ fontSize: 13, color: S.white, fontWeight: 500, textAlign: "right", maxWidth: "55%" }}>{value || "—"}</span>
    </div>
  );
}

/* ─── Main component ─── */
export default function PlanYourTrip() {
  const [step, setStep] = useState(0);
  const [animDir, setAnimDir] = useState("forward");
  const [submitted, setSubmitted] = useState(false);
  const [hovBtn, setHovBtn] = useState(false);

  const [form, setForm] = useState({
    budget: "",
    days: "",
    interests: [],
    travelType: "",
    season: "",
    name: "",
    email: "",
  });
  const [plan, setPlan] = useState("");

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const toggleInterest = (id) =>
    set("interests", form.interests.includes(id)
      ? form.interests.filter((i) => i !== id)
      : [...form.interests, id]);

  const canNext = () => {
    if (step === 0) return form.budget && form.days && form.name;
    if (step === 1) return form.interests.length > 0;
    if (step === 2) return form.season && form.travelType;
    return true;
  };

  const go = (dir) => {
    setAnimDir(dir > 0 ? "forward" : "back");
    setStep((s) => s + dir);
  };

  const handleSubmit = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/add-trip", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form), // ✅ correct
      });

      const data = await res.json();

      setPlan(data.plan);   // ✅ Gemini response store
      setSubmitted(true);   // success screen
    } catch (err) {
      console.log(err);
      alert("Error saving trip");
    }
  };

  /* Keyframe injection */
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @keyframes fadeSlideIn {
        from { opacity: 0; transform: translateX(${animDir === "forward" ? "28px" : "-28px"}); }
        to   { opacity: 1; transform: translateX(0); }
      }
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(24px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      @keyframes pulse-ring {
        0%   { transform: scale(1);    opacity: 0.6; }
        100% { transform: scale(1.9);  opacity: 0; }
      }
      @keyframes float {
        0%,100% { transform: translateY(0); }
        50%     { transform: translateY(-8px); }
      }
      @keyframes checkPop {
        0%   { transform: scale(0); opacity: 0; }
        60%  { transform: scale(1.2); }
        100% { transform: scale(1); opacity: 1; }
      }
      input::placeholder { color: rgba(255,255,255,0.22); }
      select option       { background: #0d1220; color: #fff; }
      *::-webkit-scrollbar { width: 4px; }
      *::-webkit-scrollbar-track { background: transparent; }
      *::-webkit-scrollbar-thumb { background: rgba(16,185,129,0.3); border-radius: 4px; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, [animDir]);

  /* ── Success screen ── */
  if (submitted) {
    return (
      <section style={{ background: S.bg, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 1.5rem", fontFamily: S.sans }}>
        <div style={{ textAlign: "center", animation: "fadeUp 0.6s ease both", maxWidth: 480 }}>
          <div style={{ position: "relative", width: 80, height: 80, margin: "0 auto 28px" }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "rgba(16,185,129,0.2)", animation: "pulse-ring 1.4s ease-out infinite" }} />
            <div style={{
              width: 80, height: 80, borderRadius: "50%",
              background: "linear-gradient(135deg,#10b981,#059669)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 32, animation: "checkPop 0.5s cubic-bezier(.34,1.56,.64,1) both",
            }}>✓</div>
          </div>
          <h2 style={{ fontFamily: S.serif, fontSize: "2rem", color: S.white, margin: "0 0 12px" }}>Your itinerary is being crafted!</h2>
          <p style={{
            color: S.muted,
            fontSize: 15,
            lineHeight: 1.7,
            marginBottom: "20px"
          }}>
            Your personalized plan is ready 👇
          </p>

          <div style={{
            background: "White",
            padding: "20px",
            borderRadius: "10px",
            textAlign: "left",
            whiteSpace: "pre-line",
            maxHeight: "300px",
            overflowY: "auto"
          }}>
            {plan}
          </div>
          <button
            onClick={() => { setSubmitted(false); setStep(0); setForm({ budget: "", days: "", interests: [], travelType: "", season: "", name: "", email: "" }); }}
            style={{
              background: "linear-gradient(135deg,#10b981,#059669)", border: "none",
              color: "#fff", padding: "13px 32px", borderRadius: 50,
              fontSize: 15, fontWeight: 600, cursor: "pointer", fontFamily: S.sans,
            }}
          >Plan Another Trip</button>
        </div>
      </section>
    );
  }

  return (
    <section style={{
      background: S.bg, minHeight: "100vh",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "5rem 1.5rem 3rem", fontFamily: S.sans, position: "relative", overflow: "hidden",
    }}>

      {/* Ambient orbs */}
      {[
        { w: 360, h: 360, top: "5%", left: "-8%", c: "rgba(16,185,129,0.07)" },
        { w: 260, h: 260, top: "60%", right: "-5%", c: "rgba(245,158,11,0.06)" },
        { w: 180, h: 180, bottom: "8%", left: "40%", c: "rgba(96,165,250,0.05)" },
      ].map((o, i) => (
        <div key={i} style={{
          position: "absolute", width: o.w, height: o.h, borderRadius: "50%",
          background: o.c, top: o.top, left: o.left, right: o.right, bottom: o.bottom,
          filter: "blur(70px)", animation: `float ${5 + i}s ease-in-out infinite`,
          animationDelay: `${i * 1.5}s`, pointerEvents: "none",
        }} />
      ))}

      {/* Grid overlay */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(255,255,255,0.015) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.015) 1px,transparent 1px)",
        backgroundSize: "52px 52px",
        maskImage: "radial-gradient(ellipse at center,black 20%,transparent 75%)",
      }} />

      <div style={{ width: "100%", maxWidth: 680, position: "relative", animation: "fadeUp 0.7s ease both" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2.4rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: S.greenDim, border: `1px solid ${S.greenBdr}`,
            borderRadius: 50, padding: "6px 18px", marginBottom: 18,
            fontSize: 12.5, color: S.green, fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase",
          }}>
            <span style={{ animation: "float 2s ease-in-out infinite", display: "inline-block" }}>✦</span>
            AI-Powered Trip Planner
          </div>
          <h1 style={{
            fontFamily: S.serif, fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 900,
            color: S.white, margin: "0 0 12px", lineHeight: 1.15,
          }}>
            Plan Your Journey{" "}
            <span style={{
              background: "linear-gradient(135deg,#10b981 0%,#f59e0b 60%,#06b6d4 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>with AI</span>
          </h1>
          <p style={{ fontSize: 15, color: S.muted, margin: 0, lineHeight: 1.7, maxWidth: 480, marginInline: "auto" }}>
            Tell us your preferences and get a personalised Jharkhand itinerary crafted just for you.
          </p>
        </div>

        {/* Step indicator */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0, marginBottom: "2rem" }}>
          {STEPS.map((label, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center" }}>
              <StepDot index={i} current={step} label={label} />
              {i < STEPS.length - 1 && (
                <div style={{
                  width: "clamp(32px,8vw,72px)", height: 1.5, marginBottom: 22,
                  background: i < step
                    ? "linear-gradient(90deg,#10b981,#10b981)"
                    : "rgba(255,255,255,0.08)",
                  transition: "background 0.4s",
                }} />
              )}
            </div>
          ))}
        </div>

        {/* Card */}
        <div style={{
          background: "rgba(10,16,28,0.78)",
          backdropFilter: "blur(28px) saturate(150%)",
          border: "1px solid rgba(255,255,255,0.09)",
          borderRadius: 24, padding: "clamp(1.5rem,5vw,2.5rem)",
          boxShadow: "0 32px 80px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)",
        }}>

          {/* ── STEP 0 – Basics ── */}
          {step === 0 && (
            <div key="s0" style={{ animation: "fadeSlideIn 0.35s ease both" }}>
              <StepTitle icon="👤" title="The basics" sub="Tell us who's travelling and what you have in mind." />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={{ gridColumn: "1/-1" }}>
                  <FieldLabel>Your name</FieldLabel>
                  <GlassInput placeholder="e.g. Arjun Sharma" value={form.name} onChange={(e) => set("name", e.target.value)} icon="👤" />
                </div>
                <div style={{ gridColumn: "1/-1" }}>
                  <FieldLabel>Email (optional)</FieldLabel>
                  <GlassInput type="email" placeholder="you@example.com" value={form.email} onChange={(e) => set("email", e.target.value)} icon="✉" />
                </div>
                <div>
                  <FieldLabel>Total budget</FieldLabel>
                  <GlassInput type="number" min="0" placeholder="15000" value={form.budget} onChange={(e) => set("budget", e.target.value)} icon="₹" suffix="INR" />
                </div>
                <div>
                  <FieldLabel>Number of days</FieldLabel>
                  <GlassInput type="number" min="1" placeholder="5" value={form.days} onChange={(e) => set("days", e.target.value)} icon="📅" suffix="days" />
                </div>
              </div>
              {/* Budget preview */}
              {form.budget && form.days && (
                <div style={{
                  marginTop: 16, background: S.greenDim, border: `1px solid ${S.greenBdr}`,
                  borderRadius: 10, padding: "10px 16px", display: "flex", justifyContent: "space-between",
                  alignItems: "center", fontFamily: S.sans,
                  animation: "fadeUp 0.3s ease both",
                }}>
                  <span style={{ fontSize: 13, color: S.muted }}>Daily budget estimate</span>
                  <span style={{ fontSize: 15, fontWeight: 600, color: S.green }}>
                    ₹{Math.round(form.budget / form.days).toLocaleString()} / day
                  </span>
                </div>
              )}
            </div>
          )}

          {/* ── STEP 1 – Interests ── */}
          {step === 1 && (
            <div key="s1" style={{ animation: "fadeSlideIn 0.35s ease both" }}>
              <StepTitle icon="🗺" title="What excites you?" sub="Pick at least one interest — the AI will tailor every recommendation." />
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {INTERESTS.map((item) => (
                  <InterestChip
                    key={item.id} item={item}
                    selected={form.interests.includes(item.id)}
                    onToggle={toggleInterest}
                  />
                ))}
              </div>
              {form.interests.length > 0 && (
                <div style={{
                  marginTop: 16, background: S.greenDim, border: `1px solid ${S.greenBdr}`,
                  borderRadius: 10, padding: "10px 16px", fontFamily: S.sans,
                  animation: "fadeUp 0.25s ease both", fontSize: 13, color: S.muted,
                }}>
                  Selected: <span style={{ color: S.green, fontWeight: 500 }}>{form.interests.join(", ")}</span>
                </div>
              )}
            </div>
          )}

          {/* ── STEP 2 – Season & Style ── */}
          {step === 2 && (
            <div key="s2" style={{ animation: "fadeSlideIn 0.35s ease both" }}>
              <StepTitle icon="🌤" title="Season & travel style" sub="When are you going, and who's coming along?" />
              <FieldLabel>Preferred season</FieldLabel>
              <div style={{ display: "flex", gap: 10, marginBottom: 22, flexWrap: "wrap" }}>
                {SEASONS.map((s) => (
                  <SeasonCard key={s.id} season={s} selected={form.season === s.id} onSelect={(id) => set("season", id)} />
                ))}
              </div>
              <FieldLabel>Travel type</FieldLabel>
              <GlassSelect
                value={form.travelType}
                onChange={(e) => set("travelType", e.target.value)}
                options={TRAVEL_TYPES}
                placeholder="Who's travelling?"
              />
            </div>
          )}

          {/* ── STEP 3 – Review ── */}
          {step === 3 && (
            <div key="s3" style={{ animation: "fadeSlideIn 0.35s ease both" }}>
              <StepTitle icon="✨" title="Review your preferences" sub="Everything looks good? Let our AI build your perfect itinerary." />
              <div style={{
                background: "rgba(16,185,129,0.05)", border: "1px solid rgba(16,185,129,0.18)",
                borderRadius: 14, padding: "4px 16px 8px",
              }}>
                <ReviewRow label="Name" value={form.name} />
                <ReviewRow label="Email" value={form.email || "Not provided"} />
                <ReviewRow label="Budget" value={`₹${Number(form.budget).toLocaleString()} INR`} />
                <ReviewRow label="Duration" value={`${form.days} day${form.days > 1 ? "s" : ""}`} />
                <ReviewRow label="Daily budget" value={`₹${Math.round(form.budget / form.days).toLocaleString()} / day`} />
                <ReviewRow label="Interests" value={form.interests.join(", ")} />
                <ReviewRow label="Travel type" value={form.travelType} />
                <ReviewRow label="Season" value={SEASONS.find((s) => s.id === form.season)?.label} />
              </div>
              <div style={{
                marginTop: 14, background: S.greenDim, border: `1px solid ${S.greenBdr}`,
                borderRadius: 10, padding: "12px 16px", fontFamily: S.sans, fontSize: 13.5,
                color: "rgba(255,255,255,0.6)", lineHeight: 1.6,
              }}>
                Our AI will craft a{" "}
                <span style={{ color: S.green, fontWeight: 500 }}>{form.days}-day</span>,{" "}
                <span style={{ color: S.green, fontWeight: 500 }}>{SEASONS.find(s => s.id === form.season)?.label}</span>{" "}
                Jharkhand itinerary focused on{" "}
                <span style={{ color: S.green, fontWeight: 500 }}>{form.interests.join(", ")}</span>{" "}
                for a <span style={{ color: S.green, fontWeight: 500 }}>{form.travelType}</span> trip within ₹{Number(form.budget).toLocaleString()}.
              </div>
            </div>
          )}

          {/* Navigation buttons */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 28, gap: 12 }}>
            {step > 0 ? (
              <button
                onClick={() => go(-1)}
                style={{
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)",
                  color: "rgba(255,255,255,0.7)", padding: "12px 24px", borderRadius: 12,
                  fontSize: 14, cursor: "pointer", fontFamily: S.sans, fontWeight: 500,
                  transition: "all 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
              >← Back</button>
            ) : <div />}

            {step < STEPS.length - 1 ? (
              <button
                onClick={() => canNext() && go(1)}
                style={{
                  background: canNext()
                    ? "linear-gradient(135deg,#10b981,#059669)"
                    : "rgba(16,185,129,0.15)",
                  border: "none", color: canNext() ? "#fff" : "rgba(255,255,255,0.3)",
                  padding: "12px 28px", borderRadius: 12,
                  fontSize: 14, cursor: canNext() ? "pointer" : "not-allowed",
                  fontFamily: S.sans, fontWeight: 600,
                  transition: "all 0.25s",
                  boxShadow: canNext() ? "0 6px 24px rgba(16,185,129,0.3)" : "none",
                }}
                onMouseEnter={e => { if (canNext()) { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 8px 28px rgba(16,185,129,0.45)"; } }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = canNext() ? "0 6px 24px rgba(16,185,129,0.3)" : "none"; }}
              >
                Continue →
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                onMouseEnter={() => setHovBtn(true)}
                onMouseLeave={() => setHovBtn(false)}
                style={{
                  background: "linear-gradient(135deg,#10b981,#f59e0b 80%,#06b6d4)",
                  backgroundSize: hovBtn ? "200% 100%" : "100% 100%",
                  border: "none", color: "#fff",
                  padding: "14px 36px", borderRadius: 50,
                  fontSize: 15, cursor: "pointer", fontFamily: S.sans, fontWeight: 700,
                  transition: "all 0.3s",
                  transform: hovBtn ? "translateY(-2px) scale(1.02)" : "none",
                  boxShadow: hovBtn
                    ? "0 12px 40px rgba(16,185,129,0.5)"
                    : "0 6px 24px rgba(16,185,129,0.3)",
                  letterSpacing: "0.01em",
                }}
              >
                Generate Itinerary →
              </button>
            )}
          </div>

          {/* Progress bar */}
          <div style={{ marginTop: 22, height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 3 }}>
            <div style={{
              height: "100%", borderRadius: 3,
              background: "linear-gradient(90deg,#10b981,#f59e0b)",
              width: `${((step + 1) / STEPS.length) * 100}%`,
              transition: "width 0.4s cubic-bezier(.4,0,.2,1)",
            }} />
          </div>
          <div style={{ textAlign: "right", marginTop: 6, fontSize: 11.5, color: S.muted, fontFamily: S.sans }}>
            Step {step + 1} of {STEPS.length}
          </div>
        </div>

        {/* Trust badges */}
        <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 24, flexWrap: "wrap" }}>
          {[["🔒", "Secure & private"], ["⚡", "Instant AI results"], ["🗺", "24 districts covered"]].map(([icon, label]) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: S.muted, fontFamily: S.sans }}>
              <span style={{ fontSize: 14 }}>{icon}</span> {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Step title helper ─── */
function StepTitle({ icon, title, sub }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
        <span style={{ fontSize: 20 }}>{icon}</span>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.35rem", fontWeight: 700, color: "#fff", margin: 0 }}>{title}</h3>
      </div>
      <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.45)", margin: 0, fontFamily: "'DM Sans', sans-serif", paddingLeft: 30 }}>{sub}</p>
    </div>
  );
}
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:5000/api/add-trip", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    console.log(data);
    alert("Trip saved successfully!");
  } catch (err) {
    console.log(err);
  }
};