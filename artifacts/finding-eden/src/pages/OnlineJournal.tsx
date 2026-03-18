export default function OnlineJournal() {
  return (
    <>
      <section style={{ padding: "5rem 0 3.5rem", background: "#eee7db" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", maxWidth: "760px" }}>
          <span className="eden-eyebrow">Voices of Strength</span>
          <h1 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "1rem" }}>
            Online Journal
          </h1>
          <p className="eden-lead">
            A space to reflect, process, and reconnect with yourself.
          </p>
        </div>
      </section>

      <section style={{ padding: "5rem 0" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem", alignItems: "start" }}>
          <div>
            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "1rem" }}>What you can explore</h2>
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
              <p style={{ color: "#2f4034", fontWeight: 600, margin: "0 0 .5rem" }}>This is your space.</p>
              <p style={{ color: "#3d5045", margin: 0, fontSize: ".9rem" }}>
                Use these prompts privately, in your own notebook, or however serves you best.
                There is no right way to journal. Only your way.
              </p>
            </div>
          </div>

          <div style={{ display: "grid", gap: "1.25rem" }}>
            {[
              {
                prompt: "What are you carrying right now that you haven't said out loud?",
                note: "Start wherever you are. Don't edit yourself.",
              },
              {
                prompt: "Write a letter to your past self — the version of you who needed someone to say something.",
                note: "What did they need to hear? What do you wish someone had told you?",
              },
              {
                prompt: "What does healing feel like in your body, when it's happening?",
                note: "Try to describe it physically — not just emotionally.",
              },
              {
                prompt: "What is one truth you've been holding that feels too big or too uncomfortable to say aloud?",
                note: "Write it here, even if only for yourself.",
              },
              {
                prompt: "Describe a moment when you felt most like yourself. What was happening? What made it feel safe?",
                note: "Notice what conditions allowed you to be present.",
              },
              {
                prompt: "What would your life look like if you stopped performing okayness?",
                note: "Not the catastrophe version — the honest one.",
              },
            ].map((item, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: "18px", padding: "1.5rem", border: "1px solid rgba(47,64,52,.07)", boxShadow: "0 4px 20px rgba(36,49,40,.07)" }}>
                <p style={{ fontFamily: "var(--app-font-serif)", fontSize: "1.15rem", color: "#1c281f", margin: "0 0 .5rem", lineHeight: 1.4 }}>
                  {item.prompt}
                </p>
                <p style={{ color: "#6f8072", margin: 0, fontSize: ".88rem", fontStyle: "italic" }}>{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
