import { Link } from "wouter";

export default function ArticleFlashbacks() {
  return (
    <>
      <section style={{ padding: "5rem 0 3rem", background: "#eee7db" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", maxWidth: "800px" }}>
          <Link href="/resources" style={{ color: "#6f8072", fontSize: ".88rem", display: "inline-flex", alignItems: "center", gap: ".4rem", marginBottom: "1.5rem" }}>← Back to Resources</Link>
          <span className="eden-badge">Trauma & Healing</span>
          <h1 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "1rem", marginTop: ".75rem" }}>
            Emotional Flashbacks: When the Past Floods the Present
          </h1>
          <p className="eden-lead">What emotional flashbacks are, how they differ from memory, and practical tools for managing them.</p>
          <p style={{ color: "#6f8072", fontSize: ".85rem", marginTop: "1rem" }}>6 min read</p>
        </div>
      </section>

      <section style={{ padding: "4rem 0 6rem" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", maxWidth: "720px" }}>
          <div style={{ display: "grid", gap: "1.5rem", color: "#3d5045", fontSize: "1.05rem", lineHeight: 1.8 }}>
            <p>You can be in the middle of an ordinary afternoon — sitting at your desk, having a conversation, watching something on your phone — and suddenly feel overwhelmed by an emotion that seems to come from nowhere. Shame so thick it feels physical. Terror without a clear source. Loneliness so deep it collapses your chest. Rage that arrives without warning and doesn't match the moment.</p>
            <p>This is what an emotional flashback feels like. And for many people who carry unprocessed trauma or grew up in environments where their emotional needs weren't met, emotional flashbacks are a regular and often confusing part of life.</p>

            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>What makes them different from regular emotions</h2>
            <p>Regular emotions are usually tied to something happening in the present — a disappointment, a conflict, good news, a loss. They tend to have a clear cause and a proportional intensity. They move through you and shift.</p>
            <p>Emotional flashbacks are different. They feel disproportionate to what's happening now. They arrive with the full intensity of how you felt as a child or during a past trauma — abandoned, worthless, terrified, small — without a clear present-day trigger. They often include an inner critical voice that sounds like an authority figure from the past.</p>
            <p>They are not memories — you typically won't see images or scenes. You feel the emotion of the past as if it's happening right now.</p>

            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>Why they happen</h2>
            <p>Emotional flashbacks are the nervous system's attempt to protect you from what felt overwhelming in the past. If a certain feeling was once unbearable or dangerous — if expressing anger led to punishment, or if sadness led to abandonment, or if joy was repeatedly shattered — your system learned to keep watch for the early signals of those states.</p>
            <p>When something in the present even slightly resembles the past, the alarm goes off. The original emotion floods in. And unlike a visual memory, which often has some distance built in ("that was then"), an emotional flashback drops you directly into the feeling.</p>

            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>What helps</h2>
            <p>The most important thing to know is that emotional flashbacks are not signs that something is wrong with you — they are signs that something difficult happened. Understanding this can be the beginning of releasing some of the shame that often accompanies these experiences.</p>
            <p>Some practical tools:</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: ".75rem" }}>
              {[
                { title: "Name what's happening.", desc: "Say to yourself: 'This is an emotional flashback. I am in the present. The past cannot hurt me right now.' This activates your prefrontal cortex and creates distance from the emotion." },
                { title: "Slow your breathing.", desc: "Long exhales activate the parasympathetic nervous system. Try a 4-count inhale and 8-count exhale, repeated 3–5 times." },
                { title: "Orient to the present.", desc: "Look around the room. Name five things you can see. Feel your feet on the floor. Drink a glass of water. Bring your attention to the current moment and your physical surroundings." },
                { title: "Speak to the younger part.", desc: "You might place a hand on your heart and gently say: 'I know you're scared. You're not in that situation anymore. You're safe now.' This is not silly — it's reparenting, and it works." },
                { title: "Give it space, don't fight it.", desc: "Trying to stop an emotional flashback by force often intensifies it. The goal is not to stop the emotion but to hold it with awareness rather than be swallowed by it." },
              ].map(item => (
                <li key={item.title} style={{ background: "#fff", borderRadius: "12px", padding: "1rem 1.25rem", border: "1px solid rgba(47,64,52,.07)" }}>
                  <strong style={{ color: "#1c281f" }}>{item.title}</strong>
                  <p style={{ margin: ".25rem 0 0", color: "#5a675f", fontSize: ".95rem" }}>{item.desc}</p>
                </li>
              ))}
            </ul>

            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>Over time</h2>
            <p>Emotional flashbacks become less frequent and intense with healing. As you process the underlying experiences — through therapy, somatic work, creative expression, and safe community — the nervous system gradually learns that the past is past. The flashbacks don't disappear overnight, but they do change. They become shorter, less overwhelming, and easier to recognize in the moment.</p>
            <p>The fact that you can name what's happening is already part of the healing.</p>

            <div style={{ background: "#d7e0d7", borderRadius: "14px", padding: "1.5rem", borderLeft: "3px solid #6f8072", marginTop: ".5rem" }}>
              <p style={{ color: "#2f4034", fontWeight: 500, margin: 0 }}>If emotional flashbacks are significantly disrupting your life, working with a trauma-informed therapist is an important support. Finding Eden's community spaces are a complement — not a replacement — for clinical care.</p>
            </div>
          </div>

          <div style={{ marginTop: "4rem", display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "space-between", alignItems: "center", padding: "1.5rem", background: "#fff", borderRadius: "14px", border: "1px solid rgba(47,64,52,.08)" }}>
            <div>
              <p style={{ color: "#1c281f", fontWeight: 600, margin: "0 0 .25rem" }}>Need support right now?</p>
              <p style={{ color: "#6f8072", margin: 0, fontSize: ".9rem" }}>Go to in-the-moment tools for grounding and breathing exercises.</p>
            </div>
            <Link href="/tools" style={{ display: "inline-flex", alignItems: "center", background: "#2f4034", color: "#fff", borderRadius: "999px", padding: ".75rem 1.5rem", fontWeight: 700 }}>Go to tools →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
