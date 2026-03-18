import { Link } from "wouter";

export default function ArticleTrauma() {
  return (
    <>
      <section style={{ padding: "5rem 0 3rem", background: "#eee7db" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", maxWidth: "800px" }}>
          <Link href="/resources" style={{ color: "#6f8072", fontSize: ".88rem", display: "inline-flex", alignItems: "center", gap: ".4rem", marginBottom: "1.5rem" }}>← Back to Resources</Link>
          <span className="eden-badge">Trauma & Healing</span>
          <h1 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "1rem", marginTop: ".75rem" }}>
            Understanding Trauma and the Nervous System
          </h1>
          <p className="eden-lead">How trauma stores itself in the body, why your reactions make sense, and what happens neurologically when we heal.</p>
          <p style={{ color: "#6f8072", fontSize: ".85rem", marginTop: "1rem" }}>8 min read</p>
        </div>
      </section>

      <section style={{ padding: "4rem 0 6rem" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", maxWidth: "720px" }}>
          <div style={{ display: "grid", gap: "1.5rem", color: "#3d5045", fontSize: "1.05rem", lineHeight: 1.8 }}>
            <p>Healing often begins with understanding. Many people carry emotional experiences in their bodies without realizing how those memories shape their daily reactions, relationships, and sense of self. Learning about trauma and the nervous system can help people approach their own healing with compassion rather than judgment.</p>

            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>What is trauma, really?</h2>
            <p>Trauma is not the event itself — it's the response your nervous system had to an experience that felt overwhelming, threatening, or inescapable. Trauma is what happens inside you, not what happened outside you.</p>
            <p>This distinction matters because it removes the need to rank or compare experiences. You don't need to have survived a "big enough" event to have a traumatic response. Chronic stress, emotional neglect, instability, and accumulated small experiences can be just as impactful as singular major events.</p>

            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>The nervous system's survival response</h2>
            <p>Your nervous system has one primary job: keep you alive. When it senses danger — real or perceived — it activates survival responses automatically, before your thinking brain can intervene.</p>
            <p>These responses are:</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: ".5rem" }}>
              {["Fight — aggression, irritability, difficulty tolerating threat", "Flight — anxiety, avoidance, restlessness, panic", "Freeze — shutdown, numbness, dissociation, collapse", "Fawn — people-pleasing, losing your own needs to manage others' emotions"].map(item => (
                <li key={item} style={{ display: "flex", gap: ".75rem" }}>
                  <span style={{ color: "#6f8072", flexShrink: 0 }}>•</span>
                  {item}
                </li>
              ))}
            </ul>
            <p>None of these are character flaws. They are automatic, biological responses to perceived threat.</p>

            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>Why the body holds trauma</h2>
            <p>Trauma gets stored in the body when the activation cycle is interrupted. Normally, stress activates the nervous system, leads to action (fight or flight), and then the body completes the cycle and returns to baseline. When action isn't possible — when you're too young to leave, too scared to fight, too frozen to run — the activation energy gets stored in the body without resolution.</p>
            <p>This is why so many trauma responses feel physical: chest tightness, chronic muscle tension, digestive issues, trouble breathing, an ever-present sense of dread. These aren't imagined symptoms. They are the body's best attempt to hold unfinished survival processing.</p>

            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>How healing actually happens</h2>
            <p>Healing from trauma is not primarily a thinking process — it is a body process. The most effective trauma therapies engage the nervous system directly: EMDR, somatic experiencing, body-based movement, breath work, sensory processing.</p>
            <p>This is why activities like dance, art, creative expression, and community circles can be genuinely therapeutic — not metaphorically, but neurologically. When the body is safe, engaged, and moving, it begins to complete the activation cycles that were interrupted.</p>
            <p>Healing also happens through co-regulation — being in a safe relationship with another person whose nervous system is calm. This is part of why community matters. We regulate each other. A room full of people who feel safe together creates conditions for individual healing that are hard to replicate alone.</p>

            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>What this means for you</h2>
            <p>If you recognize your reactions here, that recognition itself is a form of healing. When you understand why you respond the way you do, you can begin to bring compassion to experiences that you may have been criticizing in yourself for years.</p>
            <p>You are not broken. You are responding to what happened to you. And healing — real, nervous-system-level healing — is possible.</p>

            <div style={{ background: "#d7e0d7", borderRadius: "14px", padding: "1.5rem", borderLeft: "3px solid #6f8072", marginTop: ".5rem" }}>
              <p style={{ color: "#2f4034", fontWeight: 500, margin: 0 }}>Finding Eden's programs — somatic movement, creative healing, and community circles — are all designed with this understanding at their core. The space is trauma-informed not as a label, but as a practice.</p>
            </div>
          </div>

          <div style={{ marginTop: "4rem", display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "space-between", alignItems: "center", padding: "1.5rem", background: "#fff", borderRadius: "14px", border: "1px solid rgba(47,64,52,.08)" }}>
            <div>
              <p style={{ color: "#1c281f", fontWeight: 600, margin: "0 0 .25rem" }}>Continue reading</p>
              <p style={{ color: "#6f8072", margin: 0, fontSize: ".9rem" }}>Explore more resources in the library</p>
            </div>
            <Link href="/resources" style={{ display: "inline-flex", alignItems: "center", background: "#2f4034", color: "#fff", borderRadius: "999px", padding: ".75rem 1.5rem", fontWeight: 700 }}>All articles →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
