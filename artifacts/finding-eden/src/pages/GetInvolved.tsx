export default function GetInvolved() {
  return (
    <>
      <section style={{ padding: "5rem 0 3.5rem", background: "#eee7db" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <span className="eden-eyebrow">Get involved</span>
          <h1 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", maxWidth: "700px", marginBottom: "1rem" }}>
            Finding Eden is built one person at a time. Join us.
          </h1>
          <p className="eden-lead">
            Whether you want to volunteer, collaborate as a facilitator or artist, donate,
            or simply stay connected — there's a place for you in this project.
          </p>
        </div>
      </section>

      {/* Ways to Get Involved */}
      <section style={{ padding: "5rem 0" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <span className="eden-eyebrow">How you can help</span>
          <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "2rem", maxWidth: "600px" }}>Many ways to be part of this.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
            {[
              { icon: "🤸", title: "Volunteer", desc: "Help with events — setup, facilitation support, documentation, guest welcome, and logistics." },
              { icon: "🎨", title: "Facilitate or Lead a Workshop", desc: "If you're a healer, artist, movement practitioner, or storyteller, we'd love to hear from you." },
              { icon: "💚", title: "Donate", desc: "Financial support funds venues, facilitators, art supplies, and the infrastructure to grow." },
              { icon: "📸", title: "Photograph or Document", desc: "Help capture the visual story of Finding Eden through photography or videography." },
              { icon: "📣", title: "Spread the Word", desc: "Share Finding Eden with people who might need it. Community growth starts with personal connection." },
              { icon: "🤝", title: "Partner or Sponsor", desc: "Businesses, foundations, and organizations can partner to support the vision at a larger scale." },
            ].map(item => (
              <div key={item.title} style={{ background: "#fff", borderRadius: "18px", padding: "1.5rem", border: "1px solid rgba(47,64,52,.07)", boxShadow: "0 4px 20px rgba(36,49,40,.07)" }}>
                <div style={{ fontSize: "1.8rem", marginBottom: ".6rem" }}>{item.icon}</div>
                <h3 style={{ fontFamily: "var(--app-font-serif)", fontSize: "1.2rem", color: "#1c281f", marginBottom: ".4rem" }}>{item.title}</h3>
                <p style={{ color: "#5a675f", margin: 0, fontSize: ".9rem" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Onboarding Form */}
      <section style={{ padding: "5rem 0", background: "#d7e0d7" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem", alignItems: "start" }}>
            <div>
              <span className="eden-eyebrow">Founding community</span>
              <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "1rem" }}>Join the founding community.</h2>
              <p style={{ color: "#3d5045" }}>
                Finding Eden is forming its founding community — the people who will help
                shape what this project becomes. Whether your interest is as a volunteer, a
                collaborator, a practitioner, or a supporter, we'd love to hear from you.
              </p>
              <p style={{ color: "#3d5045" }}>
                Fill out the form and we'll be in touch with next steps.
              </p>
              <img src="/images/community-walk.jpeg" alt="Community members" style={{ width: "100%", borderRadius: "18px", aspectRatio: "4/3", objectFit: "cover", marginTop: "1.5rem" }} />
            </div>
            <div style={{ background: "#fff", borderRadius: "18px", padding: "2rem", border: "1px solid rgba(47,64,52,.07)", boxShadow: "0 4px 20px rgba(36,49,40,.07)" }}>
              <form action="https://formspree.io/f/mqedapga" method="POST" style={{ display: "grid", gap: "1rem" }}>
                <input type="hidden" name="_subject" value="Finding Eden Founding Community Onboarding" />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem" }}>
                  <label style={{ display: "grid", gap: ".4rem", fontWeight: 600, fontSize: ".9rem", color: "#1c281f" }}>
                    Full name
                    <input type="text" name="name" required style={{ border: "1px solid rgba(47,64,52,.2)", borderRadius: "8px", padding: ".6rem .85rem", fontSize: ".95rem", background: "#fafafa" }} />
                  </label>
                  <label style={{ display: "grid", gap: ".4rem", fontWeight: 600, fontSize: ".9rem", color: "#1c281f" }}>
                    Email
                    <input type="email" name="email" required style={{ border: "1px solid rgba(47,64,52,.2)", borderRadius: "8px", padding: ".6rem .85rem", fontSize: ".95rem", background: "#fafafa" }} />
                  </label>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem" }}>
                  <label style={{ display: "grid", gap: ".4rem", fontWeight: 600, fontSize: ".9rem", color: "#1c281f" }}>
                    Phone (optional)
                    <input type="text" name="phone" style={{ border: "1px solid rgba(47,64,52,.2)", borderRadius: "8px", padding: ".6rem .85rem", fontSize: ".95rem", background: "#fafafa" }} />
                  </label>
                  <label style={{ display: "grid", gap: ".4rem", fontWeight: 600, fontSize: ".9rem", color: "#1c281f" }}>
                    City / neighborhood
                    <input type="text" name="location" style={{ border: "1px solid rgba(47,64,52,.2)", borderRadius: "8px", padding: ".6rem .85rem", fontSize: ".95rem", background: "#fafafa" }} />
                  </label>
                </div>
                <label style={{ display: "grid", gap: ".4rem", fontWeight: 600, fontSize: ".9rem", color: "#1c281f" }}>
                  How did you find Finding Eden?
                  <input type="text" name="source" style={{ border: "1px solid rgba(47,64,52,.2)", borderRadius: "8px", padding: ".6rem .85rem", fontSize: ".95rem", background: "#fafafa" }} />
                </label>
                <label style={{ display: "grid", gap: ".4rem", fontWeight: 600, fontSize: ".9rem", color: "#1c281f" }}>
                  How would you like to get involved?
                  <textarea name="interest" required rows={3} placeholder="Volunteer, donor, facilitator, artist, sponsor, photographer, etc." style={{ border: "1px solid rgba(47,64,52,.2)", borderRadius: "8px", padding: ".6rem .85rem", fontSize: ".95rem", background: "#fafafa", resize: "vertical" }} />
                </label>
                <label style={{ display: "grid", gap: ".4rem", fontWeight: 600, fontSize: ".9rem", color: "#1c281f" }}>
                  Relevant experience or offerings (optional)
                  <textarea name="experience" rows={3} placeholder="Share any healing, creative, nonprofit, or community experience." style={{ border: "1px solid rgba(47,64,52,.2)", borderRadius: "8px", padding: ".6rem .85rem", fontSize: ".95rem", background: "#fafafa", resize: "vertical" }} />
                </label>
                <button type="submit" style={{ background: "#2f4034", color: "#fff", border: "none", borderRadius: "999px", padding: ".9rem 2rem", fontWeight: 700, fontSize: "1rem", cursor: "pointer", alignSelf: "flex-start" }}>
                  Submit →
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
