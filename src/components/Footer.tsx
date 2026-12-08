import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-info">
            <h3>AgentRx</h3>
            <p>
              A pharmacist-supervised workflow for Ontario minor-ailment care,
              from patient intake to documentation and follow-up.
            </p>
          </div>
          <div>
            <div className="footer-links-title">For Patients</div>
            <ul className="footer-links-list">
              <li>
                <Link href="/assessment">Start New Assessment</Link>
              </li>
              <li>
                <Link href="/#how-it-works">How It Works</Link>
              </li>
              <li>
                <Link href="/check">Private Self-Check</Link>
              </li>
            </ul>
          </div>
          <div>
            <div className="footer-links-title">For Providers</div>
            <ul className="footer-links-list">
              <li>
                <Link href="/demo">Guided Product Demo</Link>
              </li>
              <li>
                <Link href="/pharmacist">Pharmacist Portal</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-disclaimer">
          <p>
            <strong>Medical Disclaimer:</strong> AgentRx is a clinical decision-support and patient screening aid.
            It does not provide final diagnoses or replace professional medical advice. If you are experiencing
            severe symptoms—including chest pain, shortness of breath, severe bleeding, or sudden numbness—please
            contact emergency services immediately (999, 911, or 112).
          </p>
          <p style={{ marginTop: "1rem" }}>
            © {new Date().getFullYear()} AgentRx. Built for Minor Ailments Triaging. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
