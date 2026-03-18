export default function ShareYourStory() {
  return (
    <>
      <section style={{ padding: "5rem 0 3.5rem", background: "#eee7db" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", maxWidth: "760px" }}>
          <span className="eden-eyebrow">Voices of Strength</span>
          <h1 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "1rem" }}>
            Share your story.
          </h1>
          <p className="eden-lead">
            Your story might be exactly what someone else needs to hear. You don't have to
            have it all figured out to share something honest.
          </p>
        </div>
      </section>

      <section style={{ padding: "5rem 0" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem", alignItems: "start" }}>
          <div>
            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "1rem" }}>What you can share</h2>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2rem", display: "grid", gap: ".7rem" }}>
              {[
                "A personal healing story or turning point",
                "A reflection on a hard chapter",
                "A letter to your past self",
                "A truth you've never said out loud",
                "A poem, piece of writing, or image",
                "A response to a journal prompt",
                "Something you needed to hear that no one told you",
              ].map(item => (
                <li key={item} style={{ display: "flex", gap: ".75rem", alignItems: "flex-start", color: "#3d5045" }}>
                  <span style={{ color: "#6f8072", flexShrink: 0, marginTop: "2px" }}>•</span>
                  {item}
                </li>
              ))}
            </ul>
            <div style={{ background: "#d7e0d7", borderRadius: "14px", padding: "1.25rem" }}>
              <p style={{ color: "#2f4034", fontWeight: 600, margin: "0 0 .5rem" }}>Your privacy is protected.</p>
              <p style={{ color: "#3d5045", margin: 0, fontSize: ".9rem" }}>
                All submissions are reviewed before publishing. You can submit anonymously.
                We will never share your name or contact information without your explicit
                permission.
              </p>
            </div>
          </div>

          <div style={{ background: "#fff", borderRadius: "18px", padding: "2rem", border: "1px solid rgba(47,64,52,.07)", boxShadow: "0 4px 20px rgba(36,49,40,.07)" }}>
            <form action="https://formspree.io/f/submit.vos" method="POST" style={{ display: "grid", gap: "1rem" }}>
              <input type="hidden" name="_subject" value="Voices of Strength Story Submission" />
              <label style={{ display: "grid", gap: ".4rem", fontWeight: 600, fontSize: ".9rem", color: "#1c281f" }}>
                Name (or how you'd like to be credited)
                <input type="text" name="name" placeholder="Optional — leave blank to submit anonymously" style={{ border: "1px solid rgba(47,64,52,.2)", borderRadius: "8px", padding: ".6rem .85rem", fontSize: ".95rem", background: "#fafafa" }} />
              </label>
              <label style={{ display: "grid", gap: ".4rem", fontWeight: 600, fontSize: ".9rem", color: "#1c281f" }}>
                Email (for follow-up only)
                <input type="email" name="email" placeholder="Optional — not published" style={{ border: "1px solid rgba(47,64,52,.2)", borderRadius: "8px", padding: ".6rem .85rem", fontSize: ".95rem", background: "#fafafa" }} />
              </label>
              <label style={{ display: "grid", gap: ".4rem", fontWeight: 600, fontSize: ".9rem", color: "#1c281f" }}>
                Title for your story (optional)
                <input type="text" name="title" style={{ border: "1px solid rgba(47,64,52,.2)", borderRadius: "8px", padding: ".6rem .85rem", fontSize: ".95rem", background: "#fafafa" }} />
              </label>
              <label style={{ display: "grid", gap: ".4rem", fontWeight: 600, fontSize: ".9rem", color: "#1c281f" }}>
                Your story *
                <textarea name="story" required rows={8} placeholder="Share whatever feels right. There is no wrong way to do this." style={{ border: "1px solid rgba(47,64,52,.2)", borderRadius: "8px", padding: ".6rem .85rem", fontSize: ".95rem", background: "#fafafa", resize: "vertical", lineHeight: 1.6 }} />
              </label>
              <label style={{ display: "flex", gap: ".6rem", alignItems: "flex-start", color: "#3d5045", fontSize: ".9rem", cursor: "pointer" }}>
                <input type="checkbox" name="consent" required style={{ marginTop: "3px", flexShrink: 0 }} />
                I consent to this story being reviewed and potentially published by Finding Eden on the Voices of Strength platform.
              </label>
              <button type="submit" style={{ background: "#2f4034", color: "#fff", border: "none", borderRadius: "999px", padding: ".9rem 2rem", fontWeight: 700, fontSize: "1rem", cursor: "pointer", alignSelf: "flex-start" }}>
                Submit story →
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
