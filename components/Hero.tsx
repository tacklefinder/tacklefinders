export default function Hero() {
  return (
    <header>
      <div
        style={{
          border: "1px solid #e5e5e5",
          borderRadius: 16,
          padding: 28,
        }}
      >
        <p style={{ margin: 0, opacity: 0.75 }}>TackleFinders</p>
        <h1 style={{ fontSize: 44, margin: "10px 0 10px" }}>
          Find the best fishing tackle deals—fast.
        </h1>
        <p style={{ fontSize: 18, lineHeight: 1.6, maxWidth: 720, margin: 0 }}>
          Weekly deal alerts + a growing database of discounts across major
          retailers. Save money without searching 10 sites.
        </p>

        <div style={{ marginTop: 18, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a
            href="#subscribe"
            style={{
              display: "inline-block",
              padding: "10px 14px",
              borderRadius: 10,
              border: "1px solid #33a3ff",
              textDecoration: "none",
              color: "#33a3ff",
              fontWeight: 600,
            }}
          >
            Get weekly deal alerts
          </a>
          
          <a
            href="#deals"
            style={{
              display: "inline-block",
              padding: "10px 14px",
              borderRadius: 10,
              border: "1px solid #33a3ff",
              textDecoration: "none",
              color: "#33a3ff",
            }}
          >
            See current deals
          </a>

        </div>

        <p style={{ marginTop: 14, fontSize: 13, opacity: 0.75 }}>
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </header>
  );
}
