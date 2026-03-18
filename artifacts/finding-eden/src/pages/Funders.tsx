export default function Funders() {
  return (
    <>
      <section style={{ padding: "5rem 0 3.5rem", background: "#eee7db" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <span className="eden-eyebrow">Funders & partners</span>
          <h1 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", maxWidth: "700px", marginBottom: "1rem" }}>
            Help build Finding Eden from the ground up.
          </h1>
          <p className="eden-lead">
            Finding Eden is a grassroots project building toward a permanent community
            healing center in Los Angeles. Your support helps move the vision from concept
            to lived reality.
          </p>
        </div>
      </section>

      <section style={{ padding: "5rem 0" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem", alignItems: "center" }}>
          <div>
            <span className="eden-eyebrow">What support makes possible</span>
            <ul style={{ listStyle: "none", padding: 0, margin: "1rem 0 1.5rem", display: "grid", gap: ".7rem" }}>
              {[
                "Launch events and monthly pop-up workshops",
                "Stipends for trauma-informed facilitators and artists",
                "Supplies for art, journaling, movement, and sensory regulation",
                "Venue rentals, insurance, setup, accessibility, and documentation",
                "Future investment in a physical home base and core staff",
              ].map(item => (
                <li key={item} style={{ display: "flex", gap: ".75rem", alignItems: "flex-start", color: "#3d5045" }}>
                  <span style={{ color: "#6f8072", flexShrink: 0, marginTop: "2px" }}>•</span>
                  {item}
                </li>
              ))}
            </ul>
            <div style={{ display: "flex", flexWrap: "wrap", gap: ".8rem" }}>
              <a href="https://pay.findingeden.info/donate" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", background: "#2f4034", color: "#fff", borderRadius: "999px", padding: ".9rem 1.8rem", fontWeight: 700 }}>Donate now →</a>
            </div>
          </div>
          <img src="/images/vision-collage.jpg" alt="Finding Eden vision" style={{ width: "100%", borderRadius: "18px", aspectRatio: "4/3", objectFit: "cover" }} />
        </div>
      </section>

      <section style={{ padding: "5rem 0", background: "#d7e0d7" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <span className="eden-eyebrow">Ways to partner</span>
          <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "2rem", maxWidth: "600px" }}>Multiple levels of support.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem" }}>
            {[
              { title: "Individual Donor", tier: "Any amount", desc: "Your donation directly funds programming, supplies, and the operating costs of making events possible." },
              { title: "Event Sponsor", tier: "Event-level", desc: "Support a single event — venue, facilitation, supplies, and documentation. Public acknowledgment included." },
              { title: "Founding Partner", tier: "Ongoing", desc: "A recurring partnership that supports the growth of Finding Eden toward a permanent center." },
              { title: "In-Kind Support", tier: "Flexible", desc: "Venue space, supplies, printing, photography, food, professional services — all of it helps." },
              { title: "Grant Funding", tier: "Institutional", desc: "Finding Eden is pursuing grant funding. We welcome connections to foundations aligned with our mission." },
              { title: "Corporate Wellness", tier: "Corporate", desc: "Offer community healing experiences to your team as part of a corporate wellness initiative." },
            ].map(tier => (
              <div key={tier.title} style={{ background: "#fff", borderRadius: "18px", padding: "1.5rem", border: "1px solid rgba(47,64,52,.06)", boxShadow: "0 4px 20px rgba(36,49,40,.07)" }}>
                <span style={{ display: "inline-block", background: "#d7e0d7", borderRadius: "999px", padding: ".2rem .75rem", fontSize: ".8rem", color: "#2f4034", fontWeight: 600, marginBottom: ".75rem" }}>{tier.tier}</span>
                <h3 style={{ fontFamily: "var(--app-font-serif)", fontSize: "1.2rem", color: "#1c281f", marginBottom: ".5rem" }}>{tier.title}</h3>
                <p style={{ color: "#5a675f", margin: 0, fontSize: ".9rem" }}>{tier.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "5rem 0" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", maxWidth: "700px" }}>
          <span className="eden-eyebrow">Get in touch</span>
          <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "1rem" }}>Interested in partnering?</h2>
          <p style={{ color: "#3d5045", marginBottom: "1.5rem" }}>
            We'd love to have a conversation. Reach out directly and we'll respond within
            a few days.
          </p>
          <form action="https://formspree.io/f/mqedapga" method="POST" style={{ display: "grid", gap: "1rem", background: "#fff", borderRadius: "18px", padding: "2rem", border: "1px solid rgba(47,64,52,.07)", boxShadow: "0 4px 20px rgba(36,49,40,.07)" }}>
            <input type="hidden" name="_subject" value="Finding Eden Funder/Partner Inquiry" />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem" }}>
              <label style={{ display: "grid", gap: ".4rem", fontWeight: 600, fontSize: ".9rem", color: "#1c281f" }}>
                Name / Organization
                <input type="text" name="name" required style={{ border: "1px solid rgba(47,64,52,.2)", borderRadius: "8px", padding: ".6rem .85rem", fontSize: ".95rem", background: "#fafafa" }} />
              </label>
              <label style={{ display: "grid", gap: ".4rem", fontWeight: 600, fontSize: ".9rem", color: "#1c281f" }}>
                Email
                <input type="email" name="email" required style={{ border: "1px solid rgba(47,64,52,.2)", borderRadius: "8px", padding: ".6rem .85rem", fontSize: ".95rem", background: "#fafafa" }} />
              </label>
            </div>
            <label style={{ display: "grid", gap: ".4rem", fontWeight: 600, fontSize: ".9rem", color: "#1c281f" }}>
              How would you like to support Finding Eden?
              <textarea name="message" required rows={4} style={{ border: "1px solid rgba(47,64,52,.2)", borderRadius: "8px", padding: ".6rem .85rem", fontSize: ".95rem", background: "#fafafa", resize: "vertical" }} />
            </label>
            <button type="submit" style={{ background: "#2f4034", color: "#fff", border: "none", borderRadius: "999px", padding: ".9rem 2rem", fontWeight: 700, fontSize: "1rem", cursor: "pointer", alignSelf: "flex-start" }}>
              Send inquiry →
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
