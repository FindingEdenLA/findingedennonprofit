import { Link } from "wouter";

const schedule = [
  { element: "Opening circle & welcome", purpose: "Help guests arrive and feel settled." },
  { element: "Somatic movement or grounding session", purpose: "Help guests arrive in their bodies and feel safe enough to engage." },
  { element: "Art therapy / reflective creative station", purpose: "Offer a non-verbal outlet for reflection and expression." },
  { element: "Tea, reset, and conversation space", purpose: "Time to integrate, breathe, and connect organically." },
  { element: "Community reflection circle or guided discussion", purpose: "Create meaningful connection and emotional honesty." },
  { element: "Anonymous reflection wall", purpose: "Space to share thoughts privately within the group." },
  { element: "Resource & volunteer station", purpose: "Invite people into the next step of supporting the project." },
  { element: "Closing circle and grounding", purpose: "A intentional ending that honors the experience." },
];

export default function Event() {
  return (
    <>
      <section style={{ padding: "5rem 0 3.5rem", background: "#eee7db" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <span className="eden-eyebrow">Spring launch event</span>
          <h1 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", maxWidth: "700px", marginBottom: "1rem" }}>
            Finding Eden: a community healing experience.
          </h1>
          <p className="eden-lead">
            The launch event is designed to introduce the Finding Eden vision through a
            sample of each core category — movement, art, regulation, storytelling, and
            community connection.
          </p>
        </div>
      </section>

      {/* About the Event */}
      <section style={{ padding: "5rem 0" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem", alignItems: "center" }}>
          <div>
            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "1rem" }}>A powerful first gathering.</h2>
            <p style={{ color: "#3d5045" }}>
              The goal is to create an inspirational but grounded event that gives people
              a felt sense of what Finding Eden is trying to build. Rather than
              over-explaining the idea, the event lets people step into it.
            </p>
            <p style={{ color: "#3d5045" }}>
              Attendees will move through different stations and experiences at their own
              pace — there is no required participation, no performance, and no pressure to
              share anything you're not ready to share.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: ".8rem", marginTop: "1.5rem" }}>
              <Link href="/get-involved" style={{ display: "inline-flex", alignItems: "center", background: "#2f4034", color: "#fff", borderRadius: "999px", padding: ".9rem 1.8rem", fontWeight: 700 }}>Join us →</Link>
              <Link href="/funders" style={{ display: "inline-flex", alignItems: "center", background: "#fff", color: "#1c281f", borderRadius: "999px", padding: ".9rem 1.8rem", fontWeight: 700, border: "1px solid rgba(47,64,52,.15)" }}>Support this event</Link>
            </div>
          </div>
          <img src="/images/launch-event.jpg" alt="Finding Eden launch event concept" style={{ width: "100%", borderRadius: "18px", aspectRatio: "4/3", objectFit: "cover" }} />
        </div>
      </section>

      {/* Schedule */}
      <section style={{ padding: "5rem 0", background: "#eee7db" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <span className="eden-eyebrow">Event flow</span>
          <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "2rem", maxWidth: "600px" }}>What the experience looks like.</h2>
          <div style={{ display: "grid", gap: ".75rem" }}>
            {schedule.map((item, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: "14px", padding: "1.25rem 1.5rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", alignItems: "center", border: "1px solid rgba(47,64,52,.06)", boxShadow: "0 2px 12px rgba(36,49,40,.06)" }}>
                <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                  <span style={{ background: "#d7e0d7", color: "#2f4034", borderRadius: "50%", width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: ".88rem", flexShrink: 0 }}>{i + 1}</span>
                  <strong style={{ color: "#1c281f", fontSize: ".97rem" }}>{item.element}</strong>
                </div>
                <p style={{ color: "#5a675f", margin: 0, fontSize: ".9rem" }}>{item.purpose}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Images */}
      <section style={{ padding: "5rem 0" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
            <img src="/images/creative-studio.jpeg" alt="Creative studio" style={{ width: "100%", borderRadius: "18px", aspectRatio: "4/3", objectFit: "cover" }} />
            <img src="/images/group-circle.jpeg" alt="Group healing circle" style={{ width: "100%", borderRadius: "18px", aspectRatio: "4/3", objectFit: "cover" }} />
            <img src="/images/community-walk.jpeg" alt="Community walk" style={{ width: "100%", borderRadius: "18px", aspectRatio: "4/3", objectFit: "cover" }} />
          </div>
        </div>
      </section>

      {/* Support CTA */}
      <section style={{ padding: "4rem 0 5rem" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <div style={{ background: "linear-gradient(135deg,#2f4034,#566b5b)", borderRadius: "28px", padding: "3rem 2.5rem", color: "#fff", display: "flex", flexWrap: "wrap", gap: "2rem", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#fff", marginBottom: ".75rem", maxWidth: "500px" }}>Help make this event happen.</h2>
              <p style={{ color: "rgba(255,255,255,.8)", maxWidth: "50ch" }}>
                Donations fund the venue, facilitators, art supplies, and everything that
                makes a healing experience like this possible.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: ".8rem" }}>
              <a href="https://pay.findingeden.info/donate" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", background: "#fff", color: "#1c281f", borderRadius: "999px", padding: ".9rem 1.8rem", fontWeight: 700 }}>Donate now →</a>
              <Link href="/get-involved" style={{ display: "inline-flex", alignItems: "center", background: "#e8d6aa", color: "#1b241d", borderRadius: "999px", padding: ".9rem 1.8rem", fontWeight: 700, border: "1px solid #c3aa6f" }}>Volunteer</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
