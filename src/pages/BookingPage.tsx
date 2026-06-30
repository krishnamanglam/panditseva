import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { pandits, pujaTypes } from "../data/pandits";

export default function BookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const pandit = pandits.find((p) => p.id === Number(id));

  const [form, setForm] = useState({ name: "", phone: "", pujaType: "", date: "", address: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!pandit) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#fff8f0" }}>
        <div style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: "#92400e", marginBottom: 16 }}>Pandit not found</h2>
          <button onClick={() => navigate("/pandits")} style={{ background: "#ea580c", color: "#fff", border: "none", padding: "10px 28px", borderRadius: 50, fontWeight: 700, cursor: "pointer" }}>
            Go Back
          </button>
        </div>
      </div>
    );
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone)) e.phone = "Enter valid 10-digit phone";
    if (!form.pujaType) e.pujaType = "Please select a puja type";
    if (!form.date) e.date = "Please select a date";
    if (!form.address.trim()) e.address = "Address is required";
    return e;
  }

  function handleSubmit(e: { preventDefault: () => void }) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  }

  const inputStyle = {
    width: "100%", border: "1.5px solid #fed7aa", borderRadius: 12,
    padding: "12px 16px", fontSize: 14, outline: "none",
    fontFamily: "inherit", background: "#fffbf5", color: "#374151",
    transition: "border-color 0.2s",
  };

  if (submitted) {
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(160deg, #fff8f0, #fff3e0)", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
        <div style={{
          background: "#fff", borderRadius: 28, padding: "52px 44px",
          boxShadow: "0 8px 48px rgba(234,88,12,0.15)",
          border: "1.5px solid #fed7aa", maxWidth: 460, width: "100%", textAlign: "center",
        }}>
          <div className="animate-float" style={{ fontSize: 72, marginBottom: 16 }}>🙏</div>
          <h2 style={{ fontSize: 30, fontWeight: 900, color: "#92400e", marginBottom: 8 }}>Booking Confirmed!</h2>
          <p style={{ fontSize: 15, color: "#a16207", marginBottom: 28, lineHeight: 1.7 }}>
            Your booking with <strong style={{ color: "#c2410c" }}>{pandit.name}</strong> has been received.
            We will call you at <strong style={{ color: "#c2410c" }}>{form.phone}</strong> to confirm.
          </p>

          <div style={{ background: "#fff7ed", borderRadius: 16, padding: "20px 24px", textAlign: "left", marginBottom: 28 }}>
            {[
              { icon: "📛", label: form.name },
              { icon: "🪔", label: form.pujaType },
              { icon: "📅", label: form.date },
              { icon: "📍", label: form.address },
              { icon: "👤", label: pandit.name },
            ].map((row) => (
              <div key={row.icon} style={{ fontSize: 14, color: "#4b5563", marginBottom: 8, display: "flex", gap: 8 }}>
                <span>{row.icon}</span>
                <span style={{ fontWeight: 600 }}>{row.label}</span>
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate("/")}
            style={{
              width: "100%", background: "linear-gradient(135deg, #ea580c, #dc2626)",
              color: "#fff", border: "none", padding: "14px 0", borderRadius: 14,
              fontWeight: 800, fontSize: 16, cursor: "pointer",
              boxShadow: "0 4px 20px rgba(234,88,12,0.3)",
            }}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: "100%", minHeight: "100vh", background: "linear-gradient(160deg, #fff8f0 0%, #fff3e0 100%)" }}>

      {/* Navbar */}
      <nav style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "16px 40px", background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(12px)", boxShadow: "0 1px 20px rgba(0,0,0,0.07)",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => navigate("/")}>
          <span style={{ fontSize: 30 }}>🕉️</span>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#c2410c", letterSpacing: 1 }}>PanditSeva</span>
        </div>
        <button
          onClick={() => navigate(`/pandit/${pandit.id}`)}
          style={{
            background: "transparent", border: "2px solid #ea580c",
            color: "#ea580c", padding: "8px 22px", borderRadius: 50,
            fontWeight: 700, fontSize: 14, cursor: "pointer", transition: "all 0.2s",
          }}
          onMouseOver={e => { e.currentTarget.style.background = "#ea580c"; e.currentTarget.style.color = "#fff"; }}
          onMouseOut={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#ea580c"; }}
        >
          ← Back
        </button>
      </nav>

      <div style={{ maxWidth: 560, margin: "0 auto", padding: "48px 40px 80px" }}>

        {/* Pandit mini card */}
        <div style={{
          background: "#fff", borderRadius: 18, padding: "18px 22px",
          boxShadow: "0 2px 16px rgba(234,88,12,0.09)", border: "1.5px solid #fed7aa",
          display: "flex", alignItems: "center", gap: 16, marginBottom: 28,
        }}>
          <img src={pandit.photo} alt={pandit.name} style={{ width: 60, height: 60, borderRadius: "50%", objectFit: "cover", border: "2px solid #fed7aa" }} />
          <div>
            <div style={{ fontSize: 17, fontWeight: 800, color: "#92400e" }}>{pandit.name}</div>
            <div style={{ fontSize: 13, color: "#a16207" }}>{pandit.experience} • {pandit.location}</div>
            <div style={{ fontSize: 13, color: "#c2410c", fontWeight: 700 }}>{pandit.fee}</div>
          </div>
        </div>

        {/* Form Card */}
        <div style={{
          background: "#fff", borderRadius: 24, padding: "36px 36px",
          boxShadow: "0 4px 32px rgba(234,88,12,0.1)", border: "1.5px solid #fed7aa",
        }}>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: "#92400e", marginBottom: 28, textAlign: "center" }}>
            🪔 Book {pandit.name}
          </h1>

          <form onSubmit={handleSubmit}>

            {/* Name */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 6 }}>Your Full Name</label>
              <input
                type="text"
                placeholder="e.g. Ramesh Kumar"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                style={inputStyle}
                onFocus={e => (e.target.style.borderColor = "#ea580c")}
                onBlur={e => (e.target.style.borderColor = "#fed7aa")}
              />
              {errors.name && <p style={{ color: "#dc2626", fontSize: 12, marginTop: 4 }}>{errors.name}</p>}
            </div>

            {/* Phone */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 6 }}>Phone Number</label>
              <input
                type="tel"
                placeholder="10-digit mobile number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                style={inputStyle}
                onFocus={e => (e.target.style.borderColor = "#ea580c")}
                onBlur={e => (e.target.style.borderColor = "#fed7aa")}
              />
              {errors.phone && <p style={{ color: "#dc2626", fontSize: 12, marginTop: 4 }}>{errors.phone}</p>}
            </div>

            {/* Puja Type */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 6 }}>Puja Type</label>
              <select
                value={form.pujaType}
                onChange={(e) => setForm({ ...form, pujaType: e.target.value })}
                style={{ ...inputStyle, cursor: "pointer" }}
                onFocus={e => (e.target.style.borderColor = "#ea580c")}
                onBlur={e => (e.target.style.borderColor = "#fed7aa")}
              >
                <option value="">Select puja type</option>
                {pujaTypes.map((p) => (
                  <option key={p.name} value={p.name}>{p.icon} {p.name}</option>
                ))}
              </select>
              {errors.pujaType && <p style={{ color: "#dc2626", fontSize: 12, marginTop: 4 }}>{errors.pujaType}</p>}
            </div>

            {/* Date */}
            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 6 }}>Preferred Date</label>
              <input
                type="date"
                value={form.date}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                style={inputStyle}
                onFocus={e => (e.target.style.borderColor = "#ea580c")}
                onBlur={e => (e.target.style.borderColor = "#fed7aa")}
              />
              {errors.date && <p style={{ color: "#dc2626", fontSize: 12, marginTop: 4 }}>{errors.date}</p>}
            </div>

            {/* Address */}
            <div style={{ marginBottom: 28 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 6 }}>Your Address in Lucknow</label>
              <textarea
                placeholder="Full address where puja will be performed"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                rows={3}
                style={{ ...inputStyle, resize: "none" }}
                onFocus={e => (e.target.style.borderColor = "#ea580c")}
                onBlur={e => (e.target.style.borderColor = "#fed7aa")}
              />
              {errors.address && <p style={{ color: "#dc2626", fontSize: 12, marginTop: 4 }}>{errors.address}</p>}
            </div>

            <button
              type="submit"
              style={{
                width: "100%", background: "linear-gradient(135deg, #ea580c, #dc2626)",
                color: "#fff", border: "none", padding: "16px 0", borderRadius: 14,
                fontWeight: 800, fontSize: 17, cursor: "pointer",
                boxShadow: "0 6px 24px rgba(234,88,12,0.35)", transition: "all 0.2s",
              }}
              onMouseOver={e => (e.currentTarget.style.transform = "scale(1.02)")}
              onMouseOut={e => (e.currentTarget.style.transform = "scale(1)")}
            >
              🙏 Confirm Booking
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
