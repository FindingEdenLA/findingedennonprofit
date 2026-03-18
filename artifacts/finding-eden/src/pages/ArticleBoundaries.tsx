import { Link } from "wouter";

export default function ArticleBoundaries() {
  return (
    <>
      <section style={{ padding: "5rem 0 3rem", background: "#eee7db" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", maxWidth: "800px" }}>
          <Link href="/resources" style={{ color: "#6f8072", fontSize: ".88rem", display: "inline-flex", alignItems: "center", gap: ".4rem", marginBottom: "1.5rem" }}>← Back to Resources</Link>
          <span className="eden-badge">Relationships</span>
          <h1 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "1rem", marginTop: ".75rem" }}>
            Boundaries and Emotional Safety
          </h1>
          <p className="eden-lead">How to recognize when your limits have been crossed, how to set them without guilt, and why they are acts of love — not rejection.</p>
          <p style={{ color: "#6f8072", fontSize: ".85rem", marginTop: "1rem" }}>7 min read</p>
        </div>
      </section>

      <section style={{ padding: "4rem 0 6rem" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", maxWidth: "720px" }}>
          <div style={{ display: "grid", gap: "1.5rem", color: "#3d5045", fontSize: "1.05rem", lineHeight: 1.8 }}>
            <p>Boundaries have become a heavily used word in wellness spaces — and like many heavily used words, they've started to mean different things to different people. Some people hear "boundaries" and think: walls, coldness, rejection. Others hear it and think: something you enforce on other people to control them. Neither of these is what boundaries actually are.</p>
            <p>Boundaries are what you are willing to accept. They are the line between your emotional and physical space and someone else's. They exist whether or not you name them, and their absence tends to create chronic resentment, exhaustion, and a slow erosion of self.</p>

            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>What it actually feels like when a boundary is crossed</h2>
            <p>Many people struggle to name their boundaries because they didn't learn to trust their internal signals growing up. They were told not to be "too sensitive," that their feelings were dramatic, or that caring for others meant ignoring what they needed. Over time, the signals get quieter. You learn to override them.</p>
            <p>But the signals are still there. A boundary being crossed usually feels like one or more of these:</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: ".5rem" }}>
              {["A tightening in your chest or stomach", "Resentment that builds slowly after certain interactions", "Dreading seeing someone or answering the phone", "Feeling emptied out after time with a person", "Saying yes while internally screaming no", "Anger that feels disproportionate — but isn't"].map(item => (
                <li key={item} style={{ display: "flex", gap: ".75rem" }}><span style={{ color: "#6f8072", flexShrink: 0 }}>•</span>{item}</li>
              ))}
            </ul>
            <p>These signals are not overreactions. They are your nervous system communicating a misalignment between what you need and what you're allowing.</p>

            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>Why setting boundaries feels so hard</h2>
            <p>For many people — especially those who grew up in environments where their needs were dismissed, where love felt conditional, or where conflict meant danger — setting a boundary carries enormous emotional weight. It can feel like:</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: ".5rem" }}>
              {["I will lose this relationship", "They will see me as selfish or difficult", "I don't have the right to ask for this", "My needs aren't important enough", "If I say no, something bad will happen"].map(item => (
                <li key={item} style={{ display: "flex", gap: ".75rem" }}><span style={{ color: "#6f8072", flexShrink: 0 }}>•</span>{item}</li>
              ))}
            </ul>
            <p>These fears are often rooted in very real past experiences. They made sense then. They are worth examining now.</p>

            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>What boundaries actually do</h2>
            <p>Setting a boundary creates the conditions for a relationship to actually work long-term. It's not a wall — it's a fence with a gate. You're not closing off; you're defining the terms under which real connection is possible.</p>
            <p>Relationships without boundaries tend to generate resentment, exhaustion, and eventually some form of withdrawal or explosion. Relationships with honest communication about needs and limits — while challenging — tend to be more genuine, more stable, and more nourishing for both people.</p>
            <p>A boundary protects both you and the relationship.</p>

            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>Some language to start with</h2>
            <p>Boundaries don't have to be confrontational. They can be calm, clear, and kind:</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: ".5rem" }}>
              {[
                '"I can\'t take calls after 9 pm — I need that time to decompress."',
                '"I\'m not in a place to talk about that right now."',
                '"I hear that you\'re frustrated. I\'m willing to continue this conversation when we\'ve both had time to calm down."',
                '"I\'ve decided I\'m going to step back from this situation."',
                '"That doesn\'t work for me."',
              ].map(item => (
                <li key={item} style={{ display: "flex", gap: ".75rem", fontStyle: "italic" }}><span style={{ color: "#6f8072", flexShrink: 0 }}>•</span>{item}</li>
              ))}
            </ul>
            <p>You don't owe an explanation. You can give one if you want to, but the boundary itself is complete without a lengthy justification.</p>

            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>Building the capacity</h2>
            <p>Setting boundaries is a skill — and like any skill, it gets easier with practice. Start small. Notice the signals your body is giving you. Start saying no to low-stakes situations. Notice what happens. Notice that most of the time, the feared catastrophe doesn't occur.</p>
            <p>And in a community like Finding Eden — where honesty is valued and people are practicing showing up as they actually are — there is space to practice being real about what you need.</p>

            <div style={{ background: "#d7e0d7", borderRadius: "14px", padding: "1.5rem", borderLeft: "3px solid #6f8072", marginTop: ".5rem" }}>
              <p style={{ color: "#2f4034", fontWeight: 500, margin: 0 }}>Boundaries are not a destination — they're an ongoing practice. And every time you honor what you need, you teach yourself that your needs are worth honoring.</p>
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
