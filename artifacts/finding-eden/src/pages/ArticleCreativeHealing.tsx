import { Link } from "wouter";

export default function ArticleCreativeHealing() {
  return (
    <>
      <section style={{ padding: "5rem 0 3rem", background: "#eee7db" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", maxWidth: "800px" }}>
          <Link href="/resources" style={{ color: "#6f8072", fontSize: ".88rem", display: "inline-flex", alignItems: "center", gap: ".4rem", marginBottom: "1.5rem" }}>← Back to Resources</Link>
          <span className="eden-badge">Creative Healing</span>
          <h1 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "1rem", marginTop: ".75rem" }}>
            Creative Expression as Therapy
          </h1>
          <p className="eden-lead">Why art, movement, and storytelling are evidence-based pathways to healing — not just hobbies.</p>
          <p style={{ color: "#6f8072", fontSize: ".85rem", marginTop: "1rem" }}>5 min read</p>
        </div>
      </section>

      <section style={{ padding: "4rem 0 6rem" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", maxWidth: "720px" }}>
          <div style={{ display: "grid", gap: "1.5rem", color: "#3d5045", fontSize: "1.05rem", lineHeight: 1.8 }}>
            <p>There's a common assumption that art and creative expression are nice things to do — hobbies, pastimes, activities for people who aren't dealing with serious problems. The research tells a completely different story.</p>
            <p>Creative expression — through visual art, music, movement, writing, storytelling, and play — engages parts of the brain and nervous system that words alone cannot reach. For people carrying unprocessed trauma, grief, shame, or overwhelm, creativity can open pathways to healing that more traditional, verbal approaches miss entirely.</p>

            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>Why words sometimes aren't enough</h2>
            <p>Trauma and intense emotion are stored in the body and the limbic system — areas of the brain that operate below language. When you try to talk about a traumatic experience, you're using the prefrontal cortex — the thinking, verbal, rational part of your brain — to access information that lives somewhere else.</p>
            <p>This is one reason why talking about trauma doesn't always make it better. You can recount the story a thousand times and still feel just as activated, just as stuck. The body is still holding it.</p>
            <p>Creative expression bypasses this problem. When you paint something without knowing why, when you move your body without choreographing it, when you write without editing — you're accessing a different register of experience. One that is less defended, more honest, and more directly connected to what the body is holding.</p>

            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>What the research shows</h2>
            <p>Art therapy has significant clinical evidence supporting its use in trauma treatment, PTSD, depression, and anxiety. Studies have found that:</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: ".5rem" }}>
              {[
                "Visual art-making reduces cortisol (stress hormone) levels regardless of skill level",
                "Music activates reward centers in the brain and can shift mood and emotion regulation",
                "Dance and movement help discharge stored stress from the nervous system",
                "Expressive writing reduces intrusive thoughts and improves immune function",
                "Storytelling supports meaning-making and narrative coherence after traumatic experiences",
              ].map(item => (
                <li key={item} style={{ display: "flex", gap: ".75rem" }}><span style={{ color: "#6f8072", flexShrink: 0 }}>•</span>{item}</li>
              ))}
            </ul>
            <p>These are not small or incidental effects. Creative expression is a serious healing modality.</p>

            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>You don't have to be good at it</h2>
            <p>This is perhaps the most important thing to understand. The therapeutic benefit of creative expression has nothing to do with skill level or artistic quality. The benefit comes from the process — from the act of engaging, expressing, and externalizing what's inside.</p>
            <p>A five-year-old finger painting has the same neurological effects as a trained artist at work. What matters is engagement, not output.</p>
            <p>The pressure to create something "good" is often what stops people from accessing creative healing at all. Setting that pressure down — even temporarily — is itself a form of practice.</p>

            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>How Finding Eden approaches this</h2>
            <p>Every creative offering at Finding Eden is designed with this understanding at its center. There is no critique, no evaluation, no display pressure. The art-making, the movement, the storytelling are the point — not the products.</p>
            <p>For people who have spent years being told that their creative impulses weren't serious, weren't valuable, or weren't good enough — Finding Eden offers a space where the act of making is sacred. Where expression is enough.</p>

            <div style={{ background: "#d7e0d7", borderRadius: "14px", padding: "1.5rem", borderLeft: "3px solid #6f8072", marginTop: ".5rem" }}>
              <p style={{ color: "#2f4034", fontWeight: 500, margin: 0 }}>You don't have to be an artist to benefit from creativity. You just have to be willing to make something — even something small, even something that no one will ever see. The healing is in the making.</p>
            </div>
          </div>

          <div style={{ marginTop: "4rem", display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "space-between", alignItems: "center", padding: "1.5rem", background: "#fff", borderRadius: "14px", border: "1px solid rgba(47,64,52,.08)" }}>
            <div>
              <p style={{ color: "#1c281f", fontWeight: 600, margin: "0 0 .25rem" }}>Explore programs</p>
              <p style={{ color: "#6f8072", margin: 0, fontSize: ".9rem" }}>See Finding Eden's creative healing offerings</p>
            </div>
            <Link href="/programs" style={{ display: "inline-flex", alignItems: "center", background: "#2f4034", color: "#fff", borderRadius: "999px", padding: ".75rem 1.5rem", fontWeight: 700 }}>View programs →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
