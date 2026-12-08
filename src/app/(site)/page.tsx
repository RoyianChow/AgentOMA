import Link from "next/link";

export default function Home() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-tag">
              <span className="pulse-glow-element" style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: "var(--accent)",
                display: "inline-block"
              }}></span>
              Pharmacist-led care · Ontario
            </div>
            <h1 className="hero-title">
              More time for care.<br /><span>AgentRx.</span>
            </h1>
            <p className="hero-description">
              One connected workflow for minor-ailment care — from private
              patient intake to pharmacist review, documentation, and follow-up.
              Built to support the pharmacy team at every step.
            </p>
            <div className="hero-actions">
              <Link href="/demo" className="btn btn-accent btn-lg">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m8 5 11 7-11 7V5Z" />
                </svg>
                Explore the 3-minute demo
              </Link>
              <Link href="/sign-in" className="btn btn-secondary btn-lg">
                Pharmacist Sign In
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <p className="hero-demo-note">
              Pilot preview · Synthetic demo · No sign-in required
            </p>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-bg"></div>
            <div className="hero-card">
              <div className="hero-card-header">
                <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                  <span style={{
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    backgroundColor: "var(--accent)",
                    display: "inline-block"
                  }}></span>
                  <span style={{ fontWeight: 700, fontSize: "0.9rem" }}>One visit, connected</span>
                </div>
                <div className="hero-card-ai-indicator">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                  AgentRx · Demo
                </div>
              </div>

              <div className="hero-card-item">
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase" }}>01 · Patient intake</div>
                <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>A short handoff code. No identifying details.</div>
              </div>

              <div className="hero-card-item">
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase" }}>02 · Pharmacist review</div>
                <div style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--primary)" }}>Consent, findings, and a care plan in one record.</div>
              </div>

              <div style={{
                padding: "1rem",
                borderRadius: "var(--radius-md)",
                backgroundColor: "var(--accent-light)",
                border: "1px solid rgba(99, 102, 241, 0.2)",
                fontSize: "0.85rem",
                lineHeight: "1.4",
                color: "var(--text-primary)"
              }}>
                <div style={{ fontWeight: 800, color: "var(--accent-hover)", marginBottom: "0.25rem", display: "flex", alignItems: "center", gap: "0.25rem" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="m9 12 2 2 4-4"/>
                  </svg>
                  03 · FOLLOW THROUGH
                </div>
                A claim draft for hand-entry, a visible follow-up plan, and a
                reviewable history. The pharmacist stays in control.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="how-it-works" className="features">
        <div className="container">
          <div className="section-header">
            <h2>From the first question to the follow-up.</h2>
            <p>
              AgentRx connects the work around the consultation, so the pharmacy
              team can keep the patient at the centre.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <line x1="10" y1="9" x2="8" y2="9" />
                </svg>
              </div>
              <h3>1. Prepare the visit</h3>
              <p>
                Patients answer guided questions on their own phone and bring a
                short code to the counter. The intake asks for no name, birth
                date, or health card.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <h3>2. Support the pharmacist</h3>
              <p>
                The pharmacist reviews the intake, performs the assessment, and
                documents consent, findings, and the care plan in a structured
                workspace.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </div>
              <h3>3. Keep care connected</h3>
              <p>
                Claim drafts, follow-up plans, and record history stay connected
                to the visit. Claims are handed off to dispensing software for
                manual entry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>See the whole visit in three minutes.</h2>
            <p>
              Explore five guided stages with a made-up visit. AgentRx is a
              pilot build; this preview does not provide clinical care or
              submit claims.
            </p>
            <div className="hero-actions" style={{ display: "inline-flex" }}>
              <Link href="/demo" className="btn btn-primary btn-lg">
                Explore AgentRx
              </Link>
              <Link href="/sign-in" className="btn btn-secondary btn-lg">
                Pharmacist Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
