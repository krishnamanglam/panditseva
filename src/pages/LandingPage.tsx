import { useNavigate } from "react-router-dom";
import { pujaTypes } from "../data/pandits";
import { useBreakpoint } from "../hooks/useBreakpoint";

const STEPS = [
  { num: "01", icon: "🔍", title: "Choose Puja", desc: "Select from 50+ types of Hindu rituals" },
  { num: "02", icon: "👤", title: "Select Pandit", desc: "Browse verified pandits by rating" },
  { num: "03", icon: "📅", title: "Pick Date", desc: "Choose a muhurat that suits you" },
  { num: "04", icon: "🏠", title: "We Come to You", desc: "Panditji arrives at your home" },
];

const TESTIMONIALS = [
  { name: "Priya Agarwal", location: "Gomti Nagar", text: "Pt. Ramesh Sharma did our Griha Pravesh puja beautifully. Very knowledgeable and calm. Highly recommend!", stars: 5 },
  { name: "Rajesh Verma", location: "Hazratganj", text: "Booked for Satyanarayan Katha — panditji arrived on time, explained every step. Family loved it.", stars: 5 },
  { name: "Sunita Mishra", location: "Aliganj", text: "Very professional service. The pandit was well versed and performed the Vivah ceremony perfectly.", stars: 5 },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const { isMobile, isTablet } = useBreakpoint();
  const isSmall = isMobile || isTablet;

  return (
    <div style={{ width: "100%", minHeight: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#fffbf5" }}>

      {/* ── TOPBAR ── */}
      {!isMobile && (
        <div style={{ background: "#fff3e0", color: "#92400e", fontSize: 12, textAlign: "center", padding: "7px 20px", fontWeight: 600, borderBottom: "1px solid #fed7aa" }}>
          🕉️ India's Most Trusted Pandit Booking Platform &nbsp;|&nbsp; 📞 +91 98765 43210 &nbsp;|&nbsp; 🌟 4.9/5 Rating
        </div>
      )}

      {/* ── NAVBAR ── */}
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: isMobile ? "12px 20px" : "14px 60px",
        background: "rgba(255,255,255,0.97)",
        boxShadow: "0 2px 24px rgba(0,0,0,0.08)", position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 40, height: 40, borderRadius: "50%",
            background: "linear-gradient(135deg, #ea580c, #dc2626)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
            boxShadow: "0 4px 12px rgba(234,88,12,0.3)",
          }}>🕉️</div>
          <div>
            <div style={{ fontSize: isMobile ? 18 : 22, fontWeight: 900, color: "#92400e", lineHeight: 1.1 }}>PanditSeva</div>
            {!isMobile && <div style={{ fontSize: 10, color: "#a16207", fontWeight: 600, letterSpacing: 1 }}>LUCKNOW</div>}
          </div>
        </div>

        {!isSmall && (
          <div style={{ display: "flex", gap: 28, fontSize: 15, fontWeight: 600, color: "#374151" }}>
            <span style={{ color: "#ea580c", cursor: "pointer" }}>Home</span>
            <span style={{ cursor: "pointer" }} onClick={() => navigate("/pandits")}>Our Pandits</span>
            <span style={{ cursor: "pointer" }}>Services</span>
          </div>
        )}

        <button
          onClick={() => navigate("/pandits")}
          style={{
            background: "linear-gradient(135deg, #ea580c, #dc2626)",
            color: "#fff", border: "none",
            padding: isMobile ? "9px 18px" : "11px 28px",
            borderRadius: 50, fontWeight: 800,
            fontSize: isMobile ? 13 : 15,
            cursor: "pointer", boxShadow: "0 4px 16px rgba(234,88,12,0.35)",
          }}
        >
          🪔 Book Pandit
        </button>
      </nav>

      {/* ── HERO ── */}
      <section style={{
        backgroundImage: "linear-gradient(135deg, rgba(255,248,240,0.92) 0%, rgba(255,243,224,0.88) 50%, rgba(254,249,236,0.85) 100%), url('https://images.pexels.com/photos/8818755/pexels-photo-8818755.jpeg?cs=tinysrgb&w=1400')",
        backgroundSize: "cover", backgroundPosition: "center",
        padding: isMobile ? "48px 20px 56px" : isTablet ? "60px 32px" : "80px 60px",
        position: "relative", overflow: "hidden",
        borderBottom: "1px solid #fed7aa",
      }}>
        <div style={{ position: "absolute", top: "20%", right: isMobile ? "2%" : "8%", fontSize: isMobile ? 80 : 160, opacity: 0.06, userSelect: "none", color: "#ea580c", fontWeight: 900 }}>ॐ</div>

        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", gap: 48, flexDirection: isSmall ? "column" : "row", position: "relative" }}>

          {/* Left */}
          <div style={{ flex: 1, textAlign: isMobile ? "center" : "left" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "#fff3e0", border: "1px solid #fcd9aa",
              borderRadius: 50, padding: "6px 16px", marginBottom: 22,
            }}>
              <span style={{ fontSize: 12 }}>⭐</span>
              <span style={{ fontSize: 12, color: "#92400e", fontWeight: 700 }}>Trusted by 10,000+ Families in Lucknow</span>
            </div>

            <h1 style={{
              fontSize: isMobile ? 34 : isTablet ? 42 : 52,
              fontWeight: 900, color: "#1a1a1a", lineHeight: 1.2, marginBottom: 18,
            }}>
              Book Trusted<br />
              <span style={{ color: "#ea580c" }}>Pandits Online</span><br />
              in Lucknow
            </h1>

            <p style={{
              fontSize: isMobile ? 14 : 16, color: "#6b7280",
              lineHeight: 1.8,
              maxWidth: isMobile ? "100%" : 460,
              margin: isMobile ? "0 auto 32px" : "0 0 32px",
            }}>
              From Griha Pravesh to Vivah Sanskar — connect with verified, experienced pandits who bring devotion to your doorstep.
            </p>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: isMobile ? "center" : "flex-start" }}>
              <button
                onClick={() => navigate("/pandits")}
                style={{
                  background: "linear-gradient(135deg, #ea580c, #dc2626)",
                  color: "#fff", border: "none",
                  padding: isMobile ? "13px 28px" : "15px 38px",
                  borderRadius: 50, fontWeight: 900,
                  fontSize: isMobile ? 15 : 17, cursor: "pointer",
                  boxShadow: "0 6px 24px rgba(234,88,12,0.35)",
                }}
              >
                🪔 Book a Pandit Now
              </button>
              {!isMobile && (
                <button
                  onClick={() => navigate("/pandits")}
                  style={{
                    background: "#fff", color: "#ea580c",
                    border: "2px solid #ea580c",
                    padding: "15px 28px", borderRadius: 50,
                    fontWeight: 700, fontSize: 16, cursor: "pointer",
                  }}
                >
                  View All Pandits →
                </button>
              )}
            </div>

            {/* Stats */}
            <div style={{ display: "flex", gap: isMobile ? 20 : 36, marginTop: 44, flexWrap: "wrap", justifyContent: isMobile ? "center" : "flex-start" }}>
              {[
                { num: "200+", label: "Verified Pandits" },
                { num: "5000+", label: "Pujas Done" },
                { num: "4.9★", label: "Rating" },
                { num: "10k+", label: "Families" },
              ].map((s) => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: isMobile ? 20 : 26, fontWeight: 900, color: "#ea580c" }}>{s.num}</div>
                  <div style={{ fontSize: 11, color: "#9ca3af", fontWeight: 600 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right card — hide on mobile */}
          {!isSmall && (
            <div style={{ flexShrink: 0, width: 320 }}>
              <div style={{
                background: "#fff",
                border: "1.5px solid #fed7aa",
                borderRadius: 26, padding: "30px 26px",
                boxShadow: "0 12px 48px rgba(234,88,12,0.12)",
              }}>
                <div style={{ textAlign: "center", marginBottom: 20 }}>
                  <div style={{ fontSize: 52 }} className="animate-float">🪔</div>
                  <div style={{ color: "#92400e", fontWeight: 800, fontSize: 17, marginTop: 8 }}>Book in 3 Easy Steps</div>
                </div>
                {[
                  { icon: "🔍", text: "Select your puja type" },
                  { icon: "👤", text: "Choose your pandit" },
                  { icon: "📅", text: "Pick date & confirm" },
                ].map((step, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "center", gap: 14,
                    padding: "12px 0", borderBottom: i < 2 ? "1px solid #fff3e0" : "none",
                  }}>
                    <div style={{
                      width: 34, height: 34, borderRadius: "50%",
                      background: "#fff7ed", border: "1px solid #fed7aa",
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, flexShrink: 0,
                    }}>{step.icon}</div>
                    <span style={{ color: "#374151", fontSize: 14, fontWeight: 500 }}>{step.text}</span>
                  </div>
                ))}
                <button
                  onClick={() => navigate("/pandits")}
                  style={{
                    width: "100%", marginTop: 22,
                    background: "linear-gradient(135deg, #ea580c, #dc2626)",
                    color: "#fff", border: "none",
                    padding: "12px 0", borderRadius: 12,
                    fontWeight: 800, fontSize: 15, cursor: "pointer",
                    boxShadow: "0 4px 16px rgba(234,88,12,0.3)",
                  }}
                >
                  Get Started →
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── PUJA SERVICES ── */}
      <section style={{ padding: isMobile ? "52px 20px" : isTablet ? "60px 32px" : "72px 60px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <div style={{ fontSize: 12, color: "#ea580c", fontWeight: 800, letterSpacing: 2, marginBottom: 8, textTransform: "uppercase" }}>Our Services</div>
            <h2 style={{ fontSize: isMobile ? 28 : 36, fontWeight: 900, color: "#1a1a1a", marginBottom: 10 }}>Choose Your Puja</h2>
            <p style={{ fontSize: 15, color: "#6b7280", maxWidth: 480, margin: "0 auto", lineHeight: 1.7 }}>
              We cover all major Hindu rituals performed by experienced verified pandits
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
            gap: 18,
          }}>
            {pujaTypes.map((puja, idx) => (
              <div
                key={puja.name}
                className="animate-fadeInUp"
                onClick={() => navigate("/pandits")}
                style={{
                  background: "#fff", borderRadius: 18,
                  padding: "22px 22px", boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
                  border: "1.5px solid #f3f4f6", cursor: "pointer",
                  transition: "all 0.25s", animationDelay: `${idx * 0.08}s`,
                  display: "flex", alignItems: "center", gap: 18,
                }}
                onMouseOver={e => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 12px 32px rgba(234,88,12,0.14)";
                  e.currentTarget.style.borderColor = "#fed7aa";
                }}
                onMouseOut={e => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.05)";
                  e.currentTarget.style.borderColor = "#f3f4f6";
                }}
              >
                <div style={{
                  width: 54, height: 54, borderRadius: 14,
                  background: puja.color, display: "flex",
                  alignItems: "center", justifyContent: "center",
                  fontSize: 26, flexShrink: 0, border: "1px solid rgba(0,0,0,0.05)",
                }}>
                  {puja.icon}
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#1a1a1a", marginBottom: 4 }}>{puja.name}</div>
                  <div style={{ fontSize: 13, color: "#6b7280" }}>{puja.desc}</div>
                  <div style={{ marginTop: 6, fontSize: 12, color: "#ea580c", fontWeight: 700 }}>Book Now →</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ background: "#fff7ed", padding: isMobile ? "52px 20px" : isTablet ? "60px 32px" : "72px 60px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 50 }}>
            <div style={{ fontSize: 12, color: "#ea580c", fontWeight: 800, letterSpacing: 2, marginBottom: 8, textTransform: "uppercase" }}>Simple Process</div>
            <h2 style={{ fontSize: isMobile ? 28 : 36, fontWeight: 900, color: "#1a1a1a", marginBottom: 10 }}>How It Works</h2>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(4, 1fr)",
            gap: 20,
          }}>
            {STEPS.map((step) => (
              <div key={step.num} style={{ textAlign: "center" }}>
                <div style={{
                  width: 64, height: 64, borderRadius: "50%",
                  background: "linear-gradient(135deg, #ea580c, #dc2626)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 26, margin: "0 auto 16px",
                  boxShadow: "0 6px 20px rgba(234,88,12,0.35)",
                  border: "4px solid #fff",
                }}>
                  {step.icon}
                </div>
                <div style={{ fontSize: 10, color: "#ea580c", fontWeight: 800, letterSpacing: 2, marginBottom: 5 }}>STEP {step.num}</div>
                <div style={{ fontSize: 15, fontWeight: 800, color: "#1a1a1a", marginBottom: 6 }}>{step.title}</div>
                <div style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.6 }}>{step.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section style={{ padding: isMobile ? "52px 20px" : isTablet ? "60px 32px" : "72px 60px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <div style={{ fontSize: 12, color: "#ea580c", fontWeight: 800, letterSpacing: 2, marginBottom: 8, textTransform: "uppercase" }}>Why Us</div>
            <h2 style={{ fontSize: isMobile ? 28 : 36, fontWeight: 900, color: "#1a1a1a" }}>Why Choose PanditSeva?</h2>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
            gap: 20,
          }}>
            {[
              { icon: "🛡️", title: "100% Verified Pandits", desc: "Every pandit is background-verified and approved before listing.", color: "#fff7ed" },
              { icon: "⭐", title: "Top Rated Service", desc: "4.9/5 average rating from 10,000+ families across Lucknow.", color: "#fef9c3" },
              { icon: "📍", title: "Doorstep Service", desc: "Panditji comes to your home anywhere in Lucknow.", color: "#f0fdf4" },
              { icon: "📞", title: "24/7 Support", desc: "Our team is available round the clock for any help.", color: "#fdf2f8" },
              { icon: "💰", title: "Transparent Pricing", desc: "No hidden charges. Clear fee structure shown upfront.", color: "#f0f9ff" },
              { icon: "🕉️", title: "Sanskrit Expertise", desc: "All pandits trained in Vedic Sanskrit with full authenticity.", color: "#fff0f3" },
            ].map((item) => (
              <div key={item.title} style={{
                background: "#fff", borderRadius: 18,
                padding: "24px 22px", boxShadow: "0 2px 16px rgba(0,0,0,0.05)",
                border: "1.5px solid #f3f4f6",
              }}>
                <div style={{
                  width: 50, height: 50, borderRadius: 14, background: item.color,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 24, marginBottom: 14,
                }}>
                  {item.icon}
                </div>
                <div style={{ fontSize: 16, fontWeight: 800, color: "#1a1a1a", marginBottom: 7 }}>{item.title}</div>
                <div style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.7 }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{
        background: "#fff8f0",
        borderTop: "1px solid #fed7aa",
        borderBottom: "1px solid #fed7aa",
        padding: isMobile ? "52px 20px" : isTablet ? "60px 32px" : "72px 60px",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 44 }}>
            <div style={{ fontSize: 12, color: "#ea580c", fontWeight: 800, letterSpacing: 2, marginBottom: 8, textTransform: "uppercase" }}>Testimonials</div>
            <h2 style={{ fontSize: isMobile ? 28 : 36, fontWeight: 900, color: "#1a1a1a", marginBottom: 10 }}>What Families Say</h2>
            <p style={{ fontSize: 15, color: "#6b7280", maxWidth: 400, margin: "0 auto" }}>
              Real experiences from families we've served across Lucknow
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : isTablet ? "repeat(2, 1fr)" : "repeat(3, 1fr)",
            gap: 20,
          }}>
            {TESTIMONIALS.map((t) => (
              <div key={t.name} style={{
                background: "#fff",
                border: "1.5px solid #fed7aa",
                borderRadius: 20, padding: "26px 24px",
                boxShadow: "0 2px 16px rgba(234,88,12,0.07)",
              }}>
                <div style={{ display: "flex", gap: 2, marginBottom: 14 }}>
                  {[...Array(t.stars)].map((_, i) => <span key={i} style={{ color: "#f59e0b", fontSize: 18 }}>★</span>)}
                </div>
                <p style={{ fontSize: 14, color: "#4b5563", lineHeight: 1.8, marginBottom: 18, fontStyle: "italic" }}>
                  "{t.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: "50%",
                    background: "linear-gradient(135deg, #ea580c, #dc2626)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 17, fontWeight: 900, color: "#fff",
                  }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a1a" }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: "#9ca3af" }}>{t.location}, Lucknow</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: isMobile ? "40px 20px" : isTablet ? "60px 32px" : "72px 60px" }}>
        <div style={{
          maxWidth: 1100, margin: "0 auto",
          background: "linear-gradient(135deg, #fff7ed, #fef3c7)",
          border: "2px solid #fed7aa", borderRadius: 26,
          padding: isMobile ? "44px 24px" : "60px 52px",
          textAlign: "center", position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: -10, right: -10, fontSize: 130, opacity: 0.06 }}>ॐ</div>
          <div className="animate-float" style={{ fontSize: 48, marginBottom: 14 }}>🪔</div>
          <h2 style={{ fontSize: isMobile ? 26 : 36, fontWeight: 900, color: "#92400e", marginBottom: 12 }}>
            Ready to Book Your Pandit?
          </h2>
          <p style={{ fontSize: isMobile ? 14 : 16, color: "#a16207", marginBottom: 32, maxWidth: 460, margin: "0 auto 32px", lineHeight: 1.7 }}>
            Let us help you plan the perfect puja — sacred, traditional, at your doorstep.
          </p>
          <button
            onClick={() => navigate("/pandits")}
            style={{
              background: "linear-gradient(135deg, #ea580c, #dc2626)",
              color: "#fff", border: "none",
              padding: isMobile ? "14px 36px" : "17px 48px",
              borderRadius: 50, fontWeight: 900,
              fontSize: isMobile ? 15 : 18, cursor: "pointer",
              boxShadow: "0 8px 28px rgba(234,88,12,0.4)",
            }}
          >
            🙏 View All Pandits
          </button>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: "#fff3e0", borderTop: "1px solid #fed7aa", padding: isMobile ? "36px 20px 20px" : "44px 60px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "flex-start",
            marginBottom: 28, flexWrap: "wrap", gap: 28,
            flexDirection: isMobile ? "column" : "row",
          }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <span style={{ fontSize: 26 }}>🕉️</span>
                <span style={{ fontSize: 18, fontWeight: 900, color: "#92400e" }}>PanditSeva</span>
              </div>
              <p style={{ fontSize: 13, color: "#a16207", maxWidth: 240, lineHeight: 1.7 }}>
                Connecting families with trusted pandits across Lucknow.
              </p>
            </div>
            {!isMobile && (
              <>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: "#92400e", marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>Services</div>
                  {["Satyanarayan Katha", "Griha Pravesh", "Vivah Sanskar", "Navratri Puja"].map(s => (
                    <div key={s} style={{ fontSize: 13, color: "#a16207", marginBottom: 7, cursor: "pointer" }}>{s}</div>
                  ))}
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: "#92400e", marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>Contact</div>
                  <div style={{ fontSize: 13, color: "#a16207", marginBottom: 7 }}>📞 +91 98765 43210</div>
                  <div style={{ fontSize: 13, color: "#a16207", marginBottom: 7 }}>📧 info@panditseva.com</div>
                  <div style={{ fontSize: 13, color: "#a16207" }}>📍 Lucknow, Uttar Pradesh</div>
                </div>
              </>
            )}
          </div>
          <div style={{ borderTop: "1px solid #fcd9aa", paddingTop: 18, textAlign: "center", fontSize: 12, color: "#a16207" }}>
            © 2024 PanditSeva. All rights reserved. | Serving Lucknow with devotion 🙏
          </div>
        </div>
      </footer>
    </div>
  );
}
