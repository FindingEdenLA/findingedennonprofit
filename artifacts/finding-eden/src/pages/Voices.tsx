import { Link } from "wouter";

const stories = [
  {
    id: 1,
    title: "The Room I Needed",
    excerpt: "I spent most of my twenties performing okayness. Fine at work. Fine with friends. Falling apart at home. I didn't know what I needed — I just knew therapy felt like too much pressure and Instagram felt hollow. Then someone invited me to a circle. I wasn't sure I'd speak. I didn't. But I listened. And that was enough.",
    tag: "Healing",
    anonymous: true,
  },
  {
    id: 2,
    title: "Movement Unlocked Something Words Couldn't",
    excerpt: "I'd talked about the accident in therapy for three years. I'd described it, analyzed it, explained it. But the first time I danced — like really moved with intention in a group — I cried in a way I hadn't in years. My body remembered what my words had smoothed over.",
    tag: "Somatic Healing",
    anonymous: true,
  },
  {
    id: 3,
    title: "I Didn't Realize I Was Isolated",
    excerpt: "I had people around me. I had a job. I had a full calendar. But something was deeply lonely about all of it — like no one was actually seeing me. When I started sharing more honestly — in writing, then eventually out loud — I found that other people felt the same way. That was the beginning of something.",
    tag: "Community",
    anonymous: true,
  },
  {
    id: 4,
    title: "Art Was My First Language",
    excerpt: "My family didn't talk about feelings growing up. What we did was cook, build, make things. As an adult, I realized I'd been processing everything through making — drawings, songs, collages nobody saw. Finding a community that took that seriously as healing changed how I saw myself.",
    tag: "Creative Expression",
    anonymous: true,
  },
];

export default function Voices() {
  return (
    <>
      <section style={{ padding: "5rem 0 3.5rem", background: "#eee7db" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <span className="eden-eyebrow">Voices of Strength</span>
          <h1 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", maxWidth: "700px", marginBottom: "1rem" }}>
            A space for people who need to be heard without performing.
          </h1>
          <p className="eden-lead">
            Real stories. Anonymous submissions. Honest reflections. Shared because the
            distance between people closes when someone says what everyone else has been
            afraid to say.
          </p>
        </div>
      </section>

      <section style={{ padding: "5rem 0" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem" }}>
            {stories.map((story) => (
              <div
                key={story.id}
                style={{
                  background: "#fff",
                  borderRadius: "18px",
                  padding: "1.75rem",
                  border: "1px solid rgba(47,64,52,.07)",
                  boxShadow: "0 4px 20px rgba(36,49,40,.07)",
                  display: "flex",
                  flexDirection: "column",
                  gap: ".75rem",
                }}
              >
                <span className="eden-badge" style={{ alignSelf: "flex-start" }}>{story.tag}</span>
                <h3 style={{ fontFamily: "var(--app-font-serif)", fontSize: "1.4rem", color: "#1c281f", margin: 0 }}>{story.title}</h3>
                <p style={{ color: "#5a675f", fontSize: ".95rem", fontStyle: "italic", lineHeight: 1.7, flex: 1 }}>"{story.excerpt}"</p>
                {story.anonymous && (
                  <p style={{ color: "#6f8072", fontSize: ".82rem", margin: 0 }}>— Submitted anonymously</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Image */}
      <section style={{ padding: "0 0 5rem" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <img src="/images/group-circle.jpeg" alt="Community healing circle" style={{ width: "100%", borderRadius: "18px", aspectRatio: "21/9", objectFit: "cover", objectPosition: "center 30%" }} />
        </div>
      </section>

      {/* Share Your Story */}
      <section style={{ padding: "5rem 0", background: "#d7e0d7" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem", alignItems: "center" }}>
            <div>
              <span className="eden-eyebrow">Share your story</span>
              <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "1rem" }}>Your story might be the one someone else needs to hear.</h2>
              <p style={{ color: "#3d5045", marginBottom: "1.5rem" }}>
                Voices of Strength accepts anonymous or named submissions. You can share
                whatever you're comfortable sharing — a reflection, a turning point, a
                moment that changed something, or a truth you've never said out loud.
              </p>
              <p style={{ color: "#3d5045", marginBottom: "1.5rem" }}>
                All submissions are reviewed before being shared. You are in control of
                what gets published and how.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: ".8rem" }}>
                <Link href="/share-your-story" style={{ display: "inline-flex", alignItems: "center", background: "#2f4034", color: "#fff", borderRadius: "999px", padding: ".9rem 1.8rem", fontWeight: 700 }}>Share your story →</Link>
              </div>
            </div>
            <div style={{ background: "#fff", borderRadius: "18px", padding: "1.75rem", border: "1px solid rgba(47,64,52,.07)" }}>
              <h3 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "1rem" }}>What you can share</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: ".7rem" }}>
                {[
                  "A personal healing story or turning point",
                  "A reflection on what helped you survive a hard chapter",
                  "A letter to your past self",
                  "A truth you've never said out loud",
                  "A poem, piece of writing, or piece of art",
                  "A response to a journal prompt",
                ].map(item => (
                  <li key={item} style={{ display: "flex", gap: ".75rem", alignItems: "flex-start", color: "#3d5045", fontSize: ".95rem" }}>
                    <span style={{ color: "#6f8072", flexShrink: 0, marginTop: "2px" }}>•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
