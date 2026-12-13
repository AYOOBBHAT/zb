import EnquiryForm from "@/components/EnquiryForm";

const services = [
  {
    idx: "01",
    title: "Audit & Assurance",
    body: "Statutory and internal audits, stock audits, and financial statement attestation for firms, traders and societies.",
    tag: "Our specialisation",
  },
  {
    idx: "02",
    title: "Income Tax",
    body: "Return filing, tax planning, assessment representation and notice responses for individuals and businesses.",
    tag: "Individuals & firms",
  },
  {
    idx: "03",
    title: "GST",
    body: "Registration, monthly/quarterly return filing, reconciliation and GST audit support.",
    tag: "Ongoing compliance",
  },
  {
    idx: "04",
    title: "Financial Advisory",
    body: "Business structuring, loan documentation, project reports and financial planning for growing enterprises.",
    tag: "Growth-stage support",
  },
];

const steps = [
  {
    num: "01",
    title: "Consultation",
    body: "Call or visit the office to go over what needs filing, auditing, or reviewing.",
  },
  {
    num: "02",
    title: "Document collection",
    body: "Bank statements, invoices, and prior filings are gathered and organised.",
  },
  {
    num: "03",
    title: "Review & preparation",
    body: "Books are reconciled, computations prepared, and figures verified against source documents.",
  },
  {
    num: "04",
    title: "Filing & sign-off",
    body: "Returns are filed and audit reports are signed, with copies handed over for your records.",
  },
];

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <header className="site">
        <div className="wrap nav">
          <a className="brand" href="#top">
            <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="32" cy="32" r="30" fill="none" stroke="#ab8a4c" strokeWidth="2" />
              <circle cx="32" cy="32" r="24" fill="#12213a" />
              <text
                x="32"
                y="40"
                textAnchor="middle"
                fontFamily="var(--font-fraunces), serif"
                fontSize="22"
                fill="#f1efe8"
                fontWeight="600"
              >
                ZB
              </text>
            </svg>
            <span className="brand-text">
              <span className="name">Zahoor Bhat &amp; Associates</span>
              <span className="tag">Chartered Accountants</span>
            </span>
          </a>
          <nav className="links">
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#process">Process</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="nav-cta" href="tel:+916006273568">
            Call: +91 60062 73568
          </a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-bg" aria-hidden="true">
          <div className="glow glow-a" />
          <div className="glow glow-b" />
          <div className="grid-lines" />
          <svg className="ridge ridge-far" viewBox="0 0 1440 220" preserveAspectRatio="none">
            <path d="M0 220V150L90 110L160 140L270 60L350 110L470 15L560 85L630 60L760 145L860 85L980 155L1070 110L1180 165L1270 135L1350 160L1440 120V220Z" />
          </svg>
          <svg className="ridge ridge-near" viewBox="0 0 1440 220" preserveAspectRatio="none">
            <path d="M0 220V180L120 145L210 170L350 110L460 155L590 125L710 175L860 105L970 160L1100 135L1240 175L1340 150L1440 165V220Z" />
          </svg>
        </div>
        <div className="wrap">
          <div className="hero-copy">
            <span className="eyebrow">Handwara · Jammu &amp; Kashmir</span>
            <h1 aria-label="Financial clarity for every stage of your journey.">
              {["Financial", "clarity", "for", "every stage", "of", "your", "journey."].map(
                (w, i) => (
                  <span className="word" key={i} aria-hidden="true">
                    <span style={{ animationDelay: `${0.35 + i * 0.09}s` }}>
                      {w === "every stage" ? <em>{w}</em> : w}
                    </span>
                  </span>
                ),
              )}
            </h1>
            <p className="lede">
              Zahoor Bhat &amp; Associates is a Handwara-based chartered accountancy practice
              handling audit &amp; assurance, income tax, GST and financial advisory for
              individuals, traders and small businesses across Kashmir.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary" href="#contact">
                Book a consultation
              </a>
              <a className="btn btn-ghost" href="#services">
                See services
              </a>
            </div>
          </div>
          <div className="seal-frame">
            <div className="doc-tilt">
            <div className="doc">
              <div className="doc-head">
                <span>STATEMENT OF ACCOUNTS</span>
                <span>FY 2025–26</span>
              </div>
              <div className="doc-line" style={{ animationDelay: "1.1s" }}>
                <span>Statutory Audit</span>
                <span>Completed</span>
              </div>
              <div className="doc-line" style={{ animationDelay: "1.28s" }}>
                <span>GST Filing</span>
                <span>Filed</span>
              </div>
              <div className="doc-line" style={{ animationDelay: "1.46s" }}>
                <span>Income Tax Return</span>
                <span>Verified</span>
              </div>
              <div className="doc-line" style={{ animationDelay: "1.64s" }}>
                <span>Advisory Review</span>
                <span>Scheduled</span>
              </div>
            </div>
            <svg className="seal" viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="70" cy="70" r="65" fill="#12213a" />
              <circle cx="70" cy="70" r="64" fill="none" stroke="#ab8a4c" strokeWidth="3" />
              <circle cx="70" cy="70" r="54" fill="none" stroke="#ab8a4c" strokeWidth="1.5" />
              <path
                id="sealpath"
                d="M 70,70 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
                fill="none"
              />
              <text
                className="seal-ring"
                fontFamily="var(--font-ibm-plex-mono), monospace"
                fontSize="9.5"
                fill="#c9ab6d"
                letterSpacing="2"
              >
                <textPath href="#sealpath" startOffset="2%">
                  CERTIFIED &nbsp;•&nbsp; ATTESTED &nbsp;•&nbsp; HANDWARA &nbsp;•&nbsp;
                </textPath>
              </text>
              <text
                x="70"
                y="66"
                textAnchor="middle"
                fontFamily="var(--font-fraunces), serif"
                fontSize="20"
                fill="#f1efe8"
                fontWeight="600"
              >
                ZB
              </text>
              <text
                x="70"
                y="84"
                textAnchor="middle"
                fontFamily="var(--font-ibm-plex-mono), monospace"
                fontSize="8"
                fill="#cfd6de"
              >
                CHARTERED ACCT.
              </text>
            </svg>
            </div>
          </div>
        </div>
      </section>

      <section id="services">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <span className="kicker">What we handle</span>
            <h2>Four core services, done properly the first time.</h2>
            <p>
              Every engagement is documented and signed off — no verbal assurances, no loose ends
              at year end.
            </p>
          </div>
          <div className="ledger" data-reveal>
            {services.map((s) => (
              <div className="ledger-row" key={s.idx} style={{ ["--i" as string]: Number(s.idx) - 1 }}>
                <span className="idx">{s.idx}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
                <span className="stamp-tag">{s.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="bg-paper-2">
        <div className="wrap about-wrap">
          <div className="founder-card" data-reveal>
            <div className="founder-photo">ZB</div>
            <h3>CA Zahoor Nisar Bhat</h3>
            <div className="role">Founder &amp; Proprietor</div>
            <p>
              Solely responsible for every audit signed and every return filed under this practice
              — direct accountability, no hand-offs between departments.
            </p>
            <div className="credentials">
              <span>Chartered Accountant</span>
              <span>ICAI Member</span>
              <span>Based in Handwara</span>
            </div>
          </div>
          <div className="about-copy" data-reveal>
            <p>
              Zahoor Bhat &amp; Associates was built around a simple idea: clients in Handwara and
              North Kashmir shouldn&apos;t have to travel to Srinagar for reliable, properly-attested
              accounting work.
            </p>
            <p>
              As a solo practice, every file that comes through this office is reviewed personally
              by CA Zahoor Nisar Bhat — from the first bank statement reconciliation to the final
              signed audit report. That means fewer people touching your numbers, and one person
              accountable for all of them.
            </p>
            <p>
              The practice works with shopkeepers, transporters, contractors, small manufacturers
              and salaried individuals across Handwara and the surrounding areas — anyone who needs
              their books, taxes and filings handled correctly and on time.
            </p>
          </div>
        </div>
      </section>

      <section id="process">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <span className="kicker">How an engagement runs</span>
            <h2>From first call to filed return.</h2>
          </div>
          <div className="steps" data-reveal>
            {steps.map((step) => (
              <div className="step" key={step.num} style={{ ["--i" as string]: Number(step.num) - 1 }}>
                <span className="num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pt-0">
        <div className="wrap">
          <div className="statement" data-reveal>
            <div className="stat">
              <div className="label">Core focus</div>
              <div className="value">
                Audit <sub>&amp; assurance</sub>
              </div>
            </div>
            <div className="stat">
              <div className="label">Practice structure</div>
              <div className="value">
                Solo <sub>proprietorship</sub>
              </div>
            </div>
            <div className="stat">
              <div className="label">Coverage area</div>
              <div className="value">
                Handwara <sub>&amp; North Kashmir</sub>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-paper-2">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <span className="kicker">Get in touch</span>
            <h2>Visit the office, call, or send an enquiry.</h2>
          </div>
          <div className="contact-wrap">
            <div className="contact-card" data-reveal>
              <div className="contact-line">
                <svg
                  className="ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.4" />
                </svg>
                <div>
                  <strong>Office address</strong>
                  <br />
                  2nd Floor, Khaliq Building,
                  <br />
                  Near Zero Miles Cafe,
                  <br />
                  Handwara – 193221, J&amp;K
                </div>
              </div>
              <div className="contact-line">
                <svg
                  className="ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.6 2z" />
                </svg>
                <div>
                  <strong>Phone</strong>
                  <br />
                  <a href="tel:+916006273568">+91 60062 73568</a>
                </div>
              </div>
              <div className="contact-line">
                <svg
                  className="ic"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M2 6l10 7 10-7" />
                </svg>
                <div>
                  <strong>Email</strong>
                  <br />
                  <a href="mailto:cazahoornisar25@gmail.com">cazahoornisar25@gmail.com</a>
                </div>
              </div>
              <div className="mt-22">
                <table className="hours-table">
                  <tbody>
                    <tr>
                      <td>Monday – Saturday</td>
                      <td>10:00 AM – 6:00 PM</td>
                    </tr>
                    <tr>
                      <td>Sunday</td>
                      <td>Closed</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <EnquiryForm />
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div>
            <strong>Zahoor Bhat &amp; Associates</strong> — Chartered Accountants, Handwara
          </div>
          <div>&copy; {year} All rights reserved.</div>
        </div>
      </footer>
    </>
  );
}
