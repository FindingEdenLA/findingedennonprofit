import { Link } from "wouter";

export default function StartHere() {
  return (
    <>
      <section style={{ padding: "5rem 0 3.5rem", background: "#eee7db" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", maxWidth: "700px" }}>
          <span className="eden-eyebrow">New here? Start here.</span>
          <h1 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "1rem" }}>
            You don't have to have it figured out to walk through the door.
          </h1>
          <p className="eden-lead">
            If you found Finding Eden in a hard moment — or if you're just curious —
            this page is designed for you. We'll walk through what this place is, what to
            expect, and where to go next. Take your time.
          </p>
        </div>
      </section>

      {/* First: You Belong Here */}
      <section style={{ padding: "5rem 0" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", maxWidth: "800px" }}>
          <span className="eden-eyebrow">First thing</span>
          <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "1rem" }}>You don't have to be in crisis to come here.</h2>
          <p style={{ color: "#3d5045", fontSize: "1.05rem" }}>
            Finding Eden is not a crisis line. It's not an emergency resource. It's a
            community healing space — which means it's for people in all different places
            in their journey.
          </p>
          <p style={{ color: "#3d5045", fontSize: "1.05rem" }}>
            You might be going through something hard right now. You might be recovering
            from something hard. You might just have that persistent feeling that
            something is off and you're not sure what.
          </p>
          <p style={{ color: "#3d5045", fontSize: "1.05rem" }}>
            All of that is welcome here.
          </p>
          <div style={{ background: "#d7e0d7", borderRadius: "18px", padding: "2rem", marginTop: "2rem", border: "1px solid rgba(47,64,52,.08)" }}>
            <p style={{ fontFamily: "var(--app-font-serif)", fontSize: "1.5rem", color: "#2f4034", margin: 0, lineHeight: 1.3 }}>
              "You don't need to perform your healing. You just need to show up."
            </p>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section style={{ padding: "5rem 0", background: "#d7e0d7" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <span className="eden-eyebrow">What to expect</span>
          <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "2rem", maxWidth: "600px" }}>A space that meets you where you are.</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem" }}>
            {[
              { icon: "🤝", title: "No pressure to share", desc: "You can observe, listen, and participate at whatever level feels right. There's no requirement to open up on day one." },
              { icon: "🎨", title: "Multiple ways to engage", desc: "Movement, art, sound, writing, conversation — there are many pathways in. You don't have to use words to heal." },
              { icon: "👥", title: "A room full of real people", desc: "Everyone here is carrying something. That shared humanity is part of what makes it safe." },
              { icon: "🌿", title: "Non-clinical, non-judgmental", desc: "We are not therapists. We are humans building a space for honest community. Trained facilitators guide, not fix." },
              { icon: "🕰️", title: "Come and go as you need", desc: "There's no attendance requirement. Come when you can, take breaks when you need to, and return when you're ready." },
              { icon: "💬", title: "Anonymity is respected", desc: "In storytelling and reflection spaces, you can share anonymously. Nothing you share will be shared without your consent." },
            ].map((item) => (
              <div key={item.title} style={{ background: "#fff", borderRadius: "18px", padding: "1.5rem", border: "1px solid rgba(47,64,52,.06)", boxShadow: "0 4px 20px rgba(36,49,40,.07)" }}>
                <div style={{ fontSize: "1.8rem", marginBottom: ".6rem" }}>{item.icon}</div>
                <h3 style={{ fontFamily: "var(--app-font-serif)", fontSize: "1.15rem", color: "#1c281f", marginBottom: ".4rem" }}>{item.title}</h3>
                <p style={{ color: "#5a675f", margin: 0, fontSize: ".9rem" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where to Go Next */}
      <section style={{ padding: "5rem 0" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <span className="eden-eyebrow">Choose your path</span>
          <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "2rem", maxWidth: "600px" }}>Where would you like to start?</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.25rem" }}>
            {[
              { title: "I need something right now", desc: "Go to In-the-Moment Tools for grounding, breathing, and sensory reset exercises.", href: "/tools", cta: "Go to tools →", color: "#2f4034" },
              { title: "I want to learn more", desc: "Read the Resource Library — in-depth articles on trauma, emotional healing, boundaries, and nervous system regulation.", href: "/resources", cta: "Explore resources →", color: "#2f4034" },
              { title: "I want to connect", desc: "Read real stories from the community on Voices of Strength — anonymous, honest, and healing-centered.", href: "/voices", cta: "Read voices →", color: "#2f4034" },
              { title: "I want to get involved", desc: "Find out how to join Finding Eden as a volunteer, facilitator, collaborator, or founding supporter.", href: "/get-involved", cta: "Get involved →", color: "#2f4034" },
            ].map((path) => (
              <div key={path.title} style={{ background: "#fff", borderRadius: "18px", padding: "1.75rem", border: "1px solid rgba(47,64,52,.07)", boxShadow: "0 4px 20px rgba(36,49,40,.07)", display: "flex", flexDirection: "column", gap: ".75rem" }}>
                <h3 style={{ fontFamily: "var(--app-font-serif)", fontSize: "1.3rem", color: "#1c281f", margin: 0 }}>{path.title}</h3>
                <p style={{ color: "#5a675f", margin: 0, fontSize: ".92rem", flex: 1 }}>{path.desc}</p>
                <Link href={path.href} style={{ display: "inline-flex", alignItems: "center", background: "#2f4034", color: "#fff", borderRadius: "999px", padding: ".7rem 1.4rem", fontWeight: 700, fontSize: ".88rem", width: "fit-content" }}>{path.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* If you're in crisis */}
      <section style={{ padding: "4rem 0 5rem", background: "#eee7db" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", maxWidth: "700px" }}>
          <div style={{ background: "#fff", borderRadius: "18px", padding: "2rem", border: "1px solid rgba(47,64,52,.08)" }}>
            <h3 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: ".75rem" }}>If you're in immediate crisis</h3>
            <p style={{ color: "#3d5045" }}>
              Finding Eden is not a crisis resource. If you are in immediate danger or
              experiencing a mental health emergency, please reach out to:
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: "1rem 0 0", display: "grid", gap: ".6rem" }}>
              <li style={{ color: "#3d5045" }}><strong>988 Suicide & Crisis Lifeline:</strong> Call or text <strong>988</strong></li>
              <li style={{ color: "#3d5045" }}><strong>Crisis Text Line:</strong> Text HOME to <strong>741741</strong></li>
              <li style={{ color: "#3d5045" }}><strong>Emergency Services:</strong> Call <strong>911</strong></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
