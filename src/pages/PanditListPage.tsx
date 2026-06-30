import { useNavigate } from "react-router-dom";
import { pandits } from "../data/pandits";
import { useBreakpoint } from "../hooks/useBreakpoint";

function Stars({ rating }: { rating: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} style={{ color: s <= Math.round(rating) ? "#f59e0b" : "#d1d5db", fontSize: 14 }}>★</span>
      ))}
      <span style={{ fontSize: 13, color: "#374151", marginLeft: 4, fontWeight: 700 }}>{rating}</span>
    </div>
  );
}

export default function PanditListPage() {
  const navigate = useNavigate();
  const { isMobile, isTablet } = useBreakpoint();

  return (
    <div style={{ width: "100%", minHeight: "100vh", background: "#f9fafb", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>

      {/* Navbar */}
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: isMobile ? "12px 20px" : "14px 60px",
        background: "rgba(255,255,255,0.97)",
        boxShadow: "0 2px 24px rgba(0,0,0,0.07)", position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => navigate("/")}>
          <div style={{
            width: 38, height: 38, borderRadius: "50%",
            background: "linear-gradient(135deg, #ea580c, #dc2626)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
          }}>🕉️</div>
          <div>
            <div style={{ fontSize: isMobile ? 16 : 20, fontWeight: 900, color: "#92400e" }}>PanditSeva</div>
          </div>
        </div>
        <button
          onClick={() => navigate("/")}
          style={{
            background: "transparent", border: "2px solid #ea580c",
            color: "#ea580c", padding: isMobile ? "7px 16px" : "9px 22px",
            borderRadius: 50, fontWeight: 700, fontSize: isMobile ? 12 : 14,
            cursor: "pointer", transition: "all 0.2s",
          }}
          onMouseOver={e => { e.currentTarget.style.background = "#ea580c"; e.currentTarget.style.color = "#fff"; }}
          onMouseOut={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#ea580c"; }}
        >
          ← Home
        </button>
      </nav>

      {/* Page header */}
      <div style={{
        backgroundImage: "linear-gradient(135deg, rgba(67,20,7,0.92), rgba(124,45,18,0.88)), url('https://images.pexels.com/photos/8818748/pexels-photo-8818748.jpeg?cs=tinysrgb&w=1400')",
        backgroundSize: "cover", backgroundPosition: "center",
        padding: isMobile ? "44px 20px 48px" : "52px 60px 56px",
        textAlign: "center", position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", fontSize: 180, opacity: 0.04, userSelect: "none" }}>ॐ</div>
        <div style={{ fontSize: 12, color: "#fbbf24", fontWeight: 800, letterSpacing: 2, marginBottom: 8, textTransform: "uppercase" }}>Lucknow</div>
        <h1 style={{ fontSize: isMobile ? 32 : 40, fontWeight: 900, color: "#fff", marginBottom: 10 }}>Our Verified Pandits</h1>
        <p style={{ fontSize: isMobile ? 13 : 15, color: "rgba(255,255,255,0.6)", maxWidth: 440, margin: "0 auto" }}>
          All pandits are background-verified, qualified, and ready to serve you
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: isMobile ? 28 : 48, marginTop: 28, flexWrap: "wrap" }}>
          {[{ num: "6", label: "Pandits" }, { num: "4.8★", label: "Avg Rating" }, { num: "500+", label: "Pujas Done" }].map(s => (
            <div key={s.label}>
              <div style={{ fontSize: isMobile ? 20 : 24, fontWeight: 900, color: "#fbbf24" }}>{s.num}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: isMobile ? "32px 16px 60px" : "44px 60px 80px" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
          gap: isMobile ? 20 : 26,
        }}>
          {pandits.map((pandit, idx) => (
            <div
              key={pandit.id}
              className="animate-fadeInUp"
              style={{
                background: "#fff", borderRadius: 20,
                boxShadow: "0 2px 20px rgba(0,0,0,0.07)",
                border: "1px solid #f3f4f6",
                overflow: "hidden", transition: "all 0.25s",
                animationDelay: `${idx * 0.07}s`,
              }}
              onMouseOver={e => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "0 18px 44px rgba(234,88,12,0.15)";
                e.currentTarget.style.borderColor = "#fed7aa";
              }}
              onMouseOut={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 2px 20px rgba(0,0,0,0.07)";
                e.currentTarget.style.borderColor = "#f3f4f6";
              }}
            >
              {/* Photo */}
              <div style={{ position: "relative" }}>
                <img
                  src={pandit.photo}
                  alt={pandit.name}
                  style={{ width: "100%", height: isMobile ? 200 : 230, objectFit: "cover", objectPosition: "top", display: "block" }}
                  onError={e => {
                    e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(pandit.name)}&size=400&background=92400e&color=fff&font-size=0.35`;
                  }}
                />
                <div style={{
                  position: "absolute", bottom: 0, left: 0, right: 0, height: 72,
                  background: "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
                }} />
                <span style={{
                  position: "absolute", top: 12, right: 12,
                  background: pandit.available ? "rgba(22,163,74,0.9)" : "rgba(220,38,38,0.88)",
                  color: "#fff", fontSize: 11, fontWeight: 800,
                  padding: "4px 11px", borderRadius: 50,
                }}>
                  {pandit.available ? "✓ Available" : "✗ Busy"}
                </span>
                <span style={{
                  position: "absolute", bottom: 10, left: 12,
                  color: "#fff", fontSize: 12, fontWeight: 600,
                  textShadow: "0 1px 4px rgba(0,0,0,0.6)",
                }}>
                  📍 {pandit.location}
                </span>
              </div>

              {/* Body */}
              <div style={{ padding: "18px 20px 20px" }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 6 }}>
                  <h2 style={{ fontSize: 17, fontWeight: 800, color: "#1a1a1a", lineHeight: 1.3 }}>{pandit.name}</h2>
                  <span style={{ fontSize: 14, fontWeight: 900, color: "#ea580c", flexShrink: 0, marginLeft: 8 }}>{pandit.fee}</span>
                </div>

                <Stars rating={pandit.rating} />
                <p style={{ fontSize: 12, color: "#9ca3af", marginTop: 3, marginBottom: 12 }}>{pandit.reviews} reviews</p>

                <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 14 }}>
                  <div style={{ fontSize: 13, color: "#4b5563", display: "flex", gap: 6 }}>
                    <span>🎓</span><span style={{ fontWeight: 600 }}>{pandit.education}</span>
                  </div>
                  <div style={{ fontSize: 13, color: "#4b5563", display: "flex", gap: 6 }}>
                    <span>⏳</span><span style={{ fontWeight: 600 }}>{pandit.experience}</span>
                  </div>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 18 }}>
                  {pandit.specializations.slice(0, 2).map((s) => (
                    <span key={s} style={{
                      fontSize: 11, background: "#fff7ed", color: "#c2410c",
                      border: "1px solid #fed7aa", padding: "3px 10px", borderRadius: 50, fontWeight: 600,
                    }}>
                      {s}
                    </span>
                  ))}
                  {pandit.specializations.length > 2 && (
                    <span style={{ fontSize: 11, color: "#9ca3af", fontWeight: 600, display: "flex", alignItems: "center" }}>
                      +{pandit.specializations.length - 2} more
                    </span>
                  )}
                </div>

                <div style={{ display: "flex", gap: 10 }}>
                  <button
                    onClick={() => navigate(`/pandit/${pandit.id}`)}
                    style={{
                      flex: 1, padding: "11px 0", borderRadius: 12,
                      border: "2px solid #ea580c", background: "#fff",
                      color: "#ea580c", fontWeight: 700, fontSize: 14,
                      cursor: "pointer", transition: "background 0.2s",
                    }}
                    onMouseOver={e => { e.currentTarget.style.background = "#fff7ed"; }}
                    onMouseOut={e => { e.currentTarget.style.background = "#fff"; }}
                  >
                    View Profile
                  </button>
                  <button
                    onClick={() => pandit.available && navigate(`/book/${pandit.id}`)}
                    disabled={!pandit.available}
                    style={{
                      flex: 1, padding: "11px 0", borderRadius: 12, border: "none",
                      background: pandit.available ? "linear-gradient(135deg, #ea580c, #dc2626)" : "#f3f4f6",
                      color: pandit.available ? "#fff" : "#9ca3af",
                      fontWeight: 700, fontSize: 14,
                      cursor: pandit.available ? "pointer" : "not-allowed",
                      boxShadow: pandit.available ? "0 4px 14px rgba(234,88,12,0.3)" : "none",
                    }}
                  >
                    {pandit.available ? "Book Now" : "Unavailable"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
