const services = [
  {
    number: "01",
    title: "Business websites",
    description: "Fast, mobile-friendly websites that explain what you do, build trust and make it easy for customers to contact you.",
    points: ["Business and service websites", "Landing pages and online catalogues", "Contact, enquiry and booking journeys"]
  },
  {
    number: "02",
    title: "AI assistants",
    description: "Practical assistants that answer common questions, guide customers and help your team handle enquiries consistently.",
    points: ["Website FAQ assistants", "Product and service information", "Lead qualification and handover"]
  },
  {
    number: "03",
    title: "Business automation",
    description: "Connect repetitive steps into simpler workflows so fewer enquiries, follow-ups and routine tasks fall through the cracks.",
    points: ["Enquiry capture and routing", "Follow-up workflows", "Forms, reports and internal tools"]
  }
];

const packages = [
  {
    name: "Launch",
    price: "$100",
    note: "One-time starting price",
    description: "A clean digital starting point for a small business.",
    features: ["Single-page website", "Mobile-responsive layout", "Services and contact sections", "Basic search metadata", "One revision round"],
    featured: false
  },
  {
    name: "Growth",
    price: "$200",
    note: "One-time starting price",
    description: "A fuller website designed to turn visits into enquiries.",
    features: ["Up to 5 core pages", "Mobile-first design", "Enquiry / WhatsApp call-to-action setup", "Basic analytics readiness", "Two revision rounds"],
    featured: true
  },
  {
    name: "Automation",
    price: "From $100",
    note: "Setup fee; scope confirmed first",
    description: "Add a focused AI assistant or workflow to an existing business.",
    features: ["One agreed use case", "Knowledge and response setup", "Human handover design", "Testing and launch support", "Usage and provider costs quoted separately"],
    featured: false
  }
];

const process = [
  ["Discover", "We understand your business, customers and the problem to solve."],
  ["Plan", "You receive a clear scope, timeline, deliverables and fixed quotation."],
  ["Build", "We develop, test on mobile and desktop, and collect your feedback."],
  ["Launch", "We publish after approval and show you how to manage the result."]
];

export default function Home() {
  return (
    <main>
      <div className="announcement"><span className="pulse" /> Zimbabwe-focused digital services · Taking on new projects</div>
      <header className="nav wrap">
        <a className="brand" href="#" aria-label="ChengetAi Digital home">
          <span className="brand-mark">C<span>AI</span></span>
          <span>ChengetAi <b>Digital</b></span>
        </a>
        <nav>
          <a href="#services">Services</a>
          <a href="#pricing">Packages</a>
          <a href="#work">Our work</a>
          <a className="nav-cta" href="#contact">Get a quote <span>↗</span></a>
        </nav>
      </header>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span /> DIGITAL THAT DOES THE WORK</div>
          <h1>Your business deserves more than <em>just a website.</em></h1>
          <p className="hero-lede">We build clear, modern websites and practical AI automation that help Zimbabwean businesses get discovered, respond faster and grow with confidence.</p>
          <div className="hero-actions">
            <a className="button primary" href="#contact">Start a project <span>↗</span></a>
            <a className="text-link" href="#services">Explore services <span>↓</span></a>
          </div>
          <div className="hero-proof"><span className="proof-icon">✳</span><span>Built for local businesses</span><i /> <span>Mobile-first</span><i /> <span>Practical AI</span></div>
        </div>
        <div className="hero-art" aria-label="Illustration of a business dashboard">
          <div className="orb orb-one" /><div className="orb orb-two" />
          <div className="dashboard">
            <div className="dash-top"><div className="dash-dots"><i/><i/><i/></div><span>YOUR BUSINESS / ONLINE</span><b>•••</b></div>
            <div className="dash-content">
              <div className="dash-sidebar"><b>CAI</b><i className="active"/><i/><i/><i/></div>
              <div className="dash-main">
                <div className="dash-label">BUSINESS OVERVIEW</div>
                <div className="dash-title">Good morning<span>.</span></div>
                <div className="dash-sub">Your digital front door is open.</div>
                <div className="metric-row"><div><small>ENQUIRIES</small><strong>24</strong><span>↗ Active leads</span></div><div><small>RESPONSE</small><strong>Fast</strong><span>✳ AI-assisted</span></div></div>
                <div className="activity"><div className="activity-head">Recent activity <span>View all</span></div><div className="activity-line"><b className="activity-dot green"/><span>New customer enquiry</span><small>Just now</small></div><div className="activity-line"><b className="activity-dot gold"/><span>Assistant answered a question</span><small>2 min</small></div><div className="activity-line"><b className="activity-dot blue"/><span>Website visit recorded</span><small>5 min</small></div></div>
              </div>
            </div>
          </div>
          <div className="floating-card"><span className="float-icon">✦</span><div><b>Less busywork.</b><small>More time for business.</small></div><span className="float-check">✓</span></div>
          <div className="hero-caption">WEB · AI · AUTOMATION</div>
        </div>
      </section>

      <section className="trust-strip"><div className="wrap trust-inner"><span>ONE PARTNER FOR YOUR DIGITAL GROWTH</span><b>WEBSITES</b><i/><b>AI ASSISTANTS</b><i/><b>WORKFLOW AUTOMATION</b><i/><b>BUSINESS TOOLS</b></div></section>

      <section className="section wrap" id="services">
        <div className="section-heading"><div><div className="eyebrow">WHAT WE DO</div><h2>Technology that solves<br/><em>real business problems.</em></h2></div><p>No unnecessary complexity. Just useful digital tools designed around the way your business works.</p></div>
        <div className="service-grid">{services.map((s) => <article className="service-card" key={s.number}><div className="service-number">{s.number}</div><div className="service-icon">{s.number === "01" ? "▣" : s.number === "02" ? "✳" : "↗"}</div><h3>{s.title}</h3><p>{s.description}</p><ul>{s.points.map((p) => <li key={p}><span>✓</span>{p}</li>)}</ul></article>)}</div>
      </section>

      <section className="pricing-section" id="pricing"><div className="wrap section"><div className="section-heading"><div><div className="eyebrow">SIMPLE STARTING PACKAGES</div><h2>Clear prices.<br/><em>Clear deliverables.</em></h2></div><p>Every project starts with a short discovery conversation and a written scope. No surprise extras.</p></div>
        <div className="pricing-grid">{packages.map((p) => <article className={p.featured ? "price-card featured" : "price-card"} key={p.name}>{p.featured && <div className="popular">MOST POPULAR</div>}<div className="price-name">{p.name}</div><div className="price">{p.price}</div><div className="price-note">{p.note}</div><p>{p.description}</p><div className="price-rule"/><ul>{p.features.map((f) => <li key={f}><span>✓</span>{f}</li>)}</ul><a className={p.featured ? "button primary full" : "button outline full"} href="#contact">Discuss this package <span>↗</span></a></article>)}</div>
        <p className="pricing-footnote">Prices are introductory USD estimates for defined starter scopes. Domain registration, paid hosting, third-party software, messaging, AI usage and ongoing maintenance are quoted separately where applicable. Final scope and price are confirmed in writing before work begins.</p>
      </div></section>

      <section className="section wrap" id="work"><div className="section-heading"><div><div className="eyebrow">BUILT FROM REAL PROJECT EXPERIENCE</div><h2>We build products,<br/><em>not just presentations.</em></h2></div><p>Our in-house work gives us practical experience with marketplaces, agricultural intelligence, AI assistants and digital learning.</p></div>
        <div className="work-grid">
          <article className="work-card work-market"><div className="work-art market-art"><div className="market-pin">⌖</div><div className="market-lines"/><div className="market-tag">LOCAL DISCOVERY</div></div><div className="work-copy"><span>MARKETPLACE TECHNOLOGY</span><h3>ChengetAi Market</h3><p>Local business discovery and digital visibility concepts for Zimbabwean merchants.</p><small>In-house product · Demonstration subject to availability</small></div></article>
          <article className="work-card work-agro"><div className="work-art agro-art"><div className="agro-sun"/><div className="agro-field">AGRO<span>SAVE</span></div><div className="agro-stats"><b>HARVEST</b><b>STORAGE</b><b>QUALITY</b></div></div><div className="work-copy"><span>AGRICULTURAL INTELLIGENCE</span><h3>ChengetAi AgroSave</h3><p>Post-harvest loss prevention and food intelligence across the produce lifecycle.</p><small>In-house product · Development and verification ongoing</small></div></article>
          <article className="work-card work-ai"><div className="work-art ai-art"><div className="ai-window"><div/><div/><div/><b>AI</b></div><div className="ai-spark">✳</div></div><div className="work-copy"><span>AI ASSISTANTS & LEARNING</span><h3>Bernice & DARE</h3><p>Conversational assistance and digital learning experiences for education.</p><small>In-house products · Features and availability vary</small></div></article>
        </div>
      </section>

      <section className="process-section"><div className="wrap section"><div className="eyebrow">HOW WE WORK</div><h2>From idea to <em>live.</em></h2><div className="process-grid">{process.map((p,i)=><div className="process-step" key={p[0]}><div className="process-count">0{i+1}</div><h3>{p[0]}</h3><p>{p[1]}</p></div>)}</div></div></section>

      <section className="cta-section wrap" id="contact"><div className="cta-panel"><div className="cta-orb"/><div className="eyebrow">LET'S BUILD SOMETHING USEFUL</div><h2>Ready to make your<br/>business work <em>smarter?</em></h2><p>Tell us what your business needs. We'll help you choose a practical starting point and provide a clear quotation.</p><a className="button light" href="https://chengetai.co.zw" target="_blank" rel="noreferrer">Contact ChengetAi <span>↗</span></a><small>Our official website is the current contact route. Dedicated enquiry channels will be added after verification.</small></div></section>

      <footer className="footer"><div className="wrap footer-inner"><a className="brand footer-brand" href="#"><span className="brand-mark">C<span>AI</span></span><span>ChengetAi <b>Digital</b></span></a><span>Practical digital growth for Zimbabwean businesses.</span><span>© {new Date().getFullYear()} ChengetAi Digital</span></div></footer>
    </main>
  );
}
