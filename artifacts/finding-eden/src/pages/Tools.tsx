import { useState } from "react";

type ToolCategory = "anxiety" | "overwhelm" | "shutdown" | "racing";

const categories: { key: ToolCategory; label: string; icon: string; desc: string }[] = [
  { key: "anxiety", label: "Anxiety & Activation", icon: "🌊", desc: "When your body feels like it's on high alert — restlessness, fast heartbeat, tight chest." },
  { key: "overwhelm", label: "Overwhelm & Flooding", icon: "🌪️", desc: "When everything feels like too much and you can't think clearly or slow down." },
  { key: "shutdown", label: "Shutdown & Numbness", icon: "🌑", desc: "When you feel disconnected, flat, foggy, or like you've gone somewhere else." },
  { key: "racing", label: "Racing Thoughts", icon: "⚡", desc: "When your mind won't stop — looping, ruminating, or jumping between worries." },
];

const tools: Record<ToolCategory, { title: string; duration: string; steps: string[]; note?: string }[]> = {
  anxiety: [
    {
      title: "4-7-8 Breathing",
      duration: "2–5 minutes",
      steps: [
        "Find a comfortable position — sitting or lying down.",
        "Inhale slowly through your nose for a count of 4.",
        "Hold your breath for a count of 7.",
        "Exhale slowly and completely through your mouth for a count of 8.",
        "Repeat 3–6 cycles. Notice your heart rate begin to slow.",
      ],
      note: "The extended exhale activates your parasympathetic nervous system — the part of your body that calms you down.",
    },
    {
      title: "Cold Water Reset",
      duration: "30 seconds",
      steps: [
        "Splash cold water on your face, wrists, or the back of your neck.",
        "Alternatively, hold an ice cube in each hand.",
        "Focus entirely on the physical sensation — the cold, the shock, the temperature.",
        "Take 3 slow breaths while staying with the sensation.",
        "Notice what shifts in your body.",
      ],
      note: "Cold activates the dive reflex and quickly lowers heart rate and anxiety.",
    },
    {
      title: "5-4-3-2-1 Grounding",
      duration: "3–5 minutes",
      steps: [
        "Name 5 things you can see around you right now.",
        "Name 4 things you can physically feel (floor, chair, air, clothing).",
        "Name 3 things you can hear.",
        "Name 2 things you can smell (or two things you love the smell of).",
        "Name 1 thing you can taste.",
      ],
      note: "This exercise brings your attention to the present moment and interrupts the anxiety loop.",
    },
  ],
  overwhelm: [
    {
      title: "Box Breathing",
      duration: "3–5 minutes",
      steps: [
        "Sit upright with both feet flat on the floor.",
        "Breathe in slowly through your nose for 4 counts.",
        "Hold for 4 counts.",
        "Breathe out slowly through your mouth for 4 counts.",
        "Hold for 4 counts.",
        "Repeat 5–8 times.",
      ],
      note: "Box breathing is used by Navy SEALs for stress management. It works by regulating CO2 and activating the rest response.",
    },
    {
      title: "Body Scan Release",
      duration: "5–8 minutes",
      steps: [
        "Lie down or sit comfortably. Close your eyes or soften your gaze.",
        "Starting at the top of your head, slowly scan downward.",
        "Notice where you're holding tension — jaw, shoulders, chest, hands.",
        "As you find tension, breathe into that spot and consciously release it.",
        "Continue to your feet. End with 3 full-body exhales.",
      ],
    },
    {
      title: "One-Page Brain Dump",
      duration: "5 minutes",
      steps: [
        "Grab paper and a pen (or your phone notes).",
        "Set a 5-minute timer.",
        "Write everything that's in your head — no editing, no order, no grammar.",
        "Tasks, worries, feelings, random thoughts — all of it.",
        "When the timer ends, close the page. You don't have to solve anything right now.",
      ],
      note: "Getting thoughts out of your head and onto paper reduces cognitive overload and creates a sense of temporary relief.",
    },
  ],
  shutdown: [
    {
      title: "Movement to Wake Up",
      duration: "2–5 minutes",
      steps: [
        "Stand up if you can. If not, remain seated.",
        "Start by slowly rolling your shoulders back 5 times.",
        "Add gentle neck rolls side to side.",
        "Shake your hands out — like you're flicking water off your fingers.",
        "Do 10 gentle bounces in place, or if seated, tap your feet rapidly for 30 seconds.",
        "Take 3 deep breaths and notice if anything has shifted.",
      ],
      note: "Physical movement — especially gentle shaking — helps discharge the freeze state from the nervous system.",
    },
    {
      title: "Warm Sensory Reset",
      duration: "5 minutes",
      steps: [
        "Make a warm drink — tea, broth, warm water with lemon.",
        "Hold the cup in both hands and feel the warmth.",
        "Take small, slow sips. Focus on the temperature, taste, and sensation.",
        "If possible, wrap yourself in a blanket or put on a sweater.",
        "Sit with the warmth for 5 minutes. Don't try to think. Just feel.",
      ],
      note: "Warmth signals safety to the nervous system and gently brings the body out of shutdown.",
    },
    {
      title: "Orienting Exercise",
      duration: "2–3 minutes",
      steps: [
        "Slowly look around the room from left to right.",
        "Name what you see — out loud if possible, internally if not.",
        "Find something interesting — a color, a texture, a shape.",
        "Let your gaze rest on it for a moment.",
        "Repeat, moving slowly through your environment.",
      ],
      note: "Orienting is a natural animal behavior that signals 'I am safe.' It helps bring you back into the present.",
    },
  ],
  racing: [
    {
      title: "Physiological Sigh",
      duration: "30 seconds",
      steps: [
        "Take a full breath in through your nose.",
        "At the top of the inhale, take one more short sniff in (to fully inflate your lungs).",
        "Then exhale slowly and completely through your mouth.",
        "Repeat 3–5 times.",
      ],
      note: "Stanford neuroscience research shows this is the fastest way to lower physiological stress. Two inhales fully deflate the air sacs in your lungs.",
    },
    {
      title: "Write It Out, Then Contain It",
      duration: "10 minutes",
      steps: [
        "Write down the thought loop that's happening — what's the core worry?",
        "Write it out fully. Don't hold back.",
        "Now write this: 'I hear this worry. I don't need to solve it right now.'",
        "Close the notebook or flip to a blank page.",
        "Set a time tomorrow when you'll actually think about it.",
      ],
      note: "Racing thoughts often intensify when we try to suppress them. This technique acknowledges the thought without feeding it.",
    },
    {
      title: "Havening Touch",
      duration: "3–5 minutes",
      steps: [
        "Cross your arms and place each hand on the opposite shoulder.",
        "Slowly stroke downward from your shoulder to your elbow, alternating arms.",
        "Continue this rhythmic stroking while focusing on your breath.",
        "If it helps, count the strokes slowly.",
        "After 3–5 minutes, notice if your thoughts have slowed.",
      ],
      note: "Bilateral sensory input creates delta waves in the brain, which calm the amygdala and reduce the emotional charge of intrusive thoughts.",
    },
  ],
};

export default function Tools() {
  const [activeCategory, setActiveCategory] = useState<ToolCategory>("anxiety");

  return (
    <>
      <section style={{ padding: "5rem 0 3.5rem", background: "#eee7db" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", maxWidth: "760px" }}>
          <span className="eden-eyebrow">In-the-moment tools</span>
          <h1 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "1rem" }}>
            Real exercises for when you need them right now.
          </h1>
          <p className="eden-lead">
            These tools are designed to help you regulate your nervous system, slow down
            racing thoughts, and come back to yourself. Choose what fits your current
            state.
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section style={{ padding: "3rem 0 0", borderBottom: "1px solid rgba(47,64,52,.1)" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <div style={{ display: "flex", gap: ".75rem", flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: ".5rem",
                  background: activeCategory === cat.key ? "#2f4034" : "#fff",
                  color: activeCategory === cat.key ? "#fff" : "#2f4034",
                  border: activeCategory === cat.key ? "1px solid #2f4034" : "1px solid rgba(47,64,52,.15)",
                  borderRadius: "999px",
                  padding: ".65rem 1.25rem",
                  fontWeight: 600,
                  fontSize: ".9rem",
                  cursor: "pointer",
                  marginBottom: ".5rem",
                  transition: ".2s",
                }}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Active Category Description */}
      <section style={{ padding: "2rem 0 0" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <div style={{ background: "#d7e0d7", borderRadius: "12px", padding: "1rem 1.5rem", display: "inline-block" }}>
            <p style={{ color: "#2f4034", margin: 0, fontWeight: 500 }}>
              <strong>{categories.find(c => c.key === activeCategory)?.icon}</strong>{" "}
              {categories.find(c => c.key === activeCategory)?.desc}
            </p>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section style={{ padding: "2.5rem 0 5rem" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem" }}>
            {tools[activeCategory].map((tool) => (
              <div key={tool.title} style={{ background: "#fff", borderRadius: "18px", padding: "1.75rem", border: "1px solid rgba(47,64,52,.07)", boxShadow: "0 4px 20px rgba(36,49,40,.07)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: ".75rem", flexWrap: "wrap", gap: ".5rem" }}>
                  <h3 style={{ fontFamily: "var(--app-font-serif)", fontSize: "1.4rem", color: "#1c281f", margin: 0 }}>{tool.title}</h3>
                  <span style={{ background: "#d7e0d7", borderRadius: "999px", padding: ".2rem .75rem", fontSize: ".8rem", color: "#2f4034", fontWeight: 600, whiteSpace: "nowrap" }}>{tool.duration}</span>
                </div>
                <ol style={{ padding: "0 0 0 1.2rem", margin: "0 0 1rem", color: "#3d5045", display: "grid", gap: ".6rem" }}>
                  {tool.steps.map((step, i) => (
                    <li key={i} style={{ fontSize: ".95rem" }}>{step}</li>
                  ))}
                </ol>
                {tool.note && (
                  <div style={{ background: "#eee7db", borderRadius: "10px", padding: ".85rem 1rem", borderLeft: "3px solid #6f8072" }}>
                    <p style={{ color: "#5a675f", fontSize: ".87rem", margin: 0, fontStyle: "italic" }}>{tool.note}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources CTA */}
      <section style={{ padding: "0 0 5rem" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <div style={{ background: "#d7e0d7", borderRadius: "18px", padding: "2.5rem", display: "flex", flexWrap: "wrap", gap: "1.5rem", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h3 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: ".5rem" }}>Want to understand more?</h3>
              <p style={{ color: "#3d5045", margin: 0 }}>Our Resource Library has in-depth articles on trauma, the nervous system, and emotional healing.</p>
            </div>
            <a href="/resources" style={{ display: "inline-flex", alignItems: "center", background: "#2f4034", color: "#fff", borderRadius: "999px", padding: ".9rem 1.8rem", fontWeight: 700, whiteSpace: "nowrap" }}>Explore resources →</a>
          </div>
        </div>
      </section>
    </>
  );
}
