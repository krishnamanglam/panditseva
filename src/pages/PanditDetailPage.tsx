import { useNavigate, useParams } from "react-router-dom";
import { pandits } from "../data/pandits";
import { useBreakpoint } from "../hooks/useBreakpoint";

function Stars({ rating }: { rating: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} style={{ color: s <= Math.round(rating) ? "#f59e0b" : "#d1d5db", fontSize: 22 }}>★</span>
      ))}
      <span style={{ fontSize: 15, color: "#6b7280", marginLeft: 6, fontWeight: 600 }}>{rating} / 5</span>
    </div>
  );
}

function InfoRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "10px 0", borderBottom: "1px solid #fff7ed" }}>
      <span style={{ fontSize: 22, marginTop: 2 }}>{icon}</span>
      <div>
        <div style={{ fontSize: 11, color: "#a16207", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 15, color: "#374151", fontWeight: 600 }}>{value}</div>
      </div>
    </div>
  );
}

export default function PanditDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isMobile } = useBreakpoint();
  const pandit = pandits.find((p) => p.id === Number(id));

  if (!pandit) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#fff8f0" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 64, marginBottom: 16 }}>😔</div>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: "#92400e", marginBottom: 16 }}>Pandit not found</h2>
          <button onClick={() => navigate("/pandits")} style={{
            background: "#ea580c", color: "#fff", border: "none",
            padding: "10px 28px", borderRadius: 50, fontWeight: 700, cursor: "pointer",
          }}>Go Back</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: "100%", minHeight: "100vh", background: "linear-gradient(160deg, #fff8f0 0%, #fff3e0 100%)" }}>

      {/* Navbar */}
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: isMobile ? "12px 20px" : "14px 60px",
        background: "rgba(255,255,255,0.97)",
        boxShadow: "0 2px 24px rgba(0,0,0,0.07)", position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => navigate("/")}>
          <div style={{ width: 38, height: 38, borderRadius: "50%", background: "linear-gradient(135deg,#ea580c,#dc2626)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🕉️</div>
          <span style={{ fontSize: isMobile ? 16 : 20, fontWeight: 900, color: "#92400e" }}>PanditSeva</span>
        </div>
        <button
          onClick={() => navigate("/pandits")}
          style={{
            background: "transparent", border: "2px solid #ea580c",
            color: "#ea580c", padding: isMobile ? "7px 14px" : "8px 22px", borderRadius: 50,
            fontWeight: 700, fontSize: isMobile ? 12 : 14, cursor: "pointer", transition: "all 0.2s",
          }}
          onMouseOver={e => { e.currentTarget.style.background = "#ea580c"; e.currentTarget.style.color = "#fff"; }}
          onMouseOut={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#ea580c"; }}
        >
          ← All Pandits
        </button>
      </nav>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: isMobile ? "24px 16px 60px" : "44px 40px 80px" }}>

        {/* ── Main Profile Card ── */}
        <div style={{
          background: "#fff", borderRadius: 24,
          boxShadow: "0 4px 40px rgba(234,88,12,0.12)",
          border: "1.5px solid #fed7aa", overflow: "hidden", marginBottom: 24,
          display: "flex", flexDirection: isMobile ? "column" : "row",
        }}>
          {/* Photo column */}
          <div style={{ width: isMobile ? "100%" : 280, flexShrink: 0, position: "relative" }}>
            <img
              src={pandit.photo}
              alt={pandit.name}
              style={{ width: "100%", height: isMobile ? 260 : "100%", objectFit: "cover", objectPosition: "top", minHeight: isMobile ? "auto" : 360, display: "block" }}
              onError={e => { e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(pandit.name)}&size=400&background=92400e&color=fff&font-size=0.35`; }}
            />
            {/* Availability badge */}
            <span style={{
              position: "absolute", top: 16, left: 16,
              background: pandit.available ? "#dcfce7" : "#fee2e2",
              color: pandit.available ? "#15803d" : "#dc2626",
              fontSize: 12, fontWeight: 700, padding: "5px 14px", borderRadius: 50,
            }}>
              {pandit.available ? "✅ Available" : "❌ Busy"}
            </span>
          </div>

          {/* Info column */}
          <div style={{ flex: 1, padding: isMobile ? "22px 20px" : "32px 32px" }}>
            <h1 style={{ fontSize: isMobile ? 24 : 30, fontWeight: 900, color: "#92400e", marginBottom: 10 }}>{pandit.name}</h1>

            <Stars rating={pandit.rating} />
            <p style={{ fontSize: 13, color: "#9ca3af", marginTop: 4, marginBottom: 28 }}>
              ({pandit.reviews} verified reviews)
            </p>

            <InfoRow icon="🎓" label="Education" value={pandit.education} />
            <InfoRow icon="⏳" label="Experience" value={pandit.experience} />
            <InfoRow icon="📍" label="Location" value={pandit.location} />

            <div style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "10px 0", marginBottom: 28 }}>
              <span style={{ fontSize: 22, marginTop: 2 }}>💰</span>
              <div>
                <div style={{ fontSize: 11, color: "#a16207", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 2 }}>Fee</div>
                <div style={{ fontSize: 22, color: "#c2410c", fontWeight: 900 }}>{pandit.fee}</div>
              </div>
            </div>

            <button
              onClick={() => pandit.available && navigate(`/book/${pandit.id}`)}
              disabled={!pandit.available}
              style={{
                width: "100%", padding: "16px 0", borderRadius: 14, border: "none",
                background: pandit.available
                  ? "linear-gradient(135deg, #ea580c, #dc2626)"
                  : "#e5e7eb",
                color: pandit.available ? "#fff" : "#9ca3af",
                fontWeight: 800, fontSize: 18,
                cursor: pandit.available ? "pointer" : "not-allowed",
                boxShadow: pandit.available ? "0 6px 24px rgba(234,88,12,0.35)" : "none",
                transition: "all 0.2s",
              }}
              onMouseOver={e => { if (pandit.available) e.currentTarget.style.transform = "scale(1.02)"; }}
              onMouseOut={e => { e.currentTarget.style.transform = "scale(1)"; }}
            >
              {pandit.available ? "🪔 Book This Pandit" : "Currently Unavailable"}
            </button>
          </div>
        </div>

        {/* ── About ── */}
        <div style={{
          background: "#fff", borderRadius: 22, padding: "28px 32px",
          boxShadow: "0 2px 16px rgba(234,88,12,0.08)", border: "1.5px solid #fed7aa", marginBottom: 20,
        }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, color: "#92400e", marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
            📖 About Panditji
          </h2>
          <p style={{ fontSize: 15, color: "#4b5563", lineHeight: 1.8 }}>{pandit.about}</p>
        </div>

        {/* ── Specializations ── */}
        <div style={{
          background: "#fff", borderRadius: 22, padding: "28px 32px",
          boxShadow: "0 2px 16px rgba(234,88,12,0.08)", border: "1.5px solid #fed7aa", marginBottom: 20,
        }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, color: "#92400e", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
            🪔 Puja Specializations
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {pandit.specializations.map((s) => (
              <span key={s} style={{
                background: "#fff7ed", color: "#c2410c",
                border: "1.5px solid #fed7aa", padding: "8px 18px",
                borderRadius: 50, fontWeight: 600, fontSize: 14,
              }}>
                🪔 {s}
              </span>
            ))}
          </div>
        </div>

        {/* ── Languages ── */}
        <div style={{
          background: "#fff", borderRadius: 22, padding: "28px 32px",
          boxShadow: "0 2px 16px rgba(234,88,12,0.08)", border: "1.5px solid #fed7aa", marginBottom: 36,
        }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, color: "#92400e", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
            🗣️ Languages
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {pandit.languages.map((lang) => (
              <span key={lang} style={{
                background: "#fffbeb", color: "#92400e",
                border: "1.5px solid #fde68a", padding: "8px 18px",
                borderRadius: 50, fontWeight: 600, fontSize: 14,
              }}>
                🗣️ {lang}
              </span>
            ))}
          </div>
        </div>

        {/* ── Bottom CTA ── */}
        {pandit.available && (
          <div style={{ textAlign: "center" }}>
            <button
              onClick={() => navigate(`/book/${pandit.id}`)}
              className="animate-pulse-glow"
              style={{
                background: "linear-gradient(135deg, #ea580c, #dc2626)",
                color: "#fff", border: "none",
                padding: "18px 56px", borderRadius: 50,
                fontWeight: 800, fontSize: 20, cursor: "pointer",
                boxShadow: "0 6px 28px rgba(234,88,12,0.4)",
                transition: "all 0.2s",
              }}
              onMouseOver={e => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseOut={e => (e.currentTarget.style.transform = "scale(1)")}
            >
              🪔 Book {pandit.name}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
