import { Link } from "wouter";

const programs = [
  {
    title: "Somatic Movement",
    image: "/images/program-somatic.jpg",
    desc: "Trauma-informed movement, grounding sequences, gentle mobility, music-led release, and body-awareness exercises that help people reconnect with sensation and safety.",
    items: [
      "Grounding and arrival movement sequences",
      "Music-led somatic release",
      "Gentle body-awareness practices",
      "Dance and free-form movement",
      "Partner-based trust exercises",
    ],
  },
  {
    title: "Creative Healing",
    image: "/images/program-art.jpg",
    desc: "Guided art-making, collage, journaling, expressive prompts, and creative processing for people who need a less verbal doorway into healing.",
    items: [
      "Mixed-media art workshops",
      "Collage and visual storytelling",
      "Guided journaling and reflection prompts",
      "Music and sound exploration",
      "Group mural and collaborative art",
    ],
  },
  {
    title: "Nervous System Support",
    image: "/images/program-regulation.jpg",
    desc: "Breathwork, sensory regulation tools, quiet room practices, and accessible techniques for managing overwhelm, anxiety, and shutdown states.",
    items: [
      "Breathwork and vagal toning",
      "Sensory regulation tools and kits",
      "Quiet room and decompression space",
      "Cold/warm sensory reset techniques",
      "Self-compassion and nervous system education",
    ],
  },
  {
    title: "Community Circles",
    image: "/images/program-circles.jpg",
    desc: "Facilitated group conversations that create space for honesty, peer support, and the kind of connection that happens when people stop performing.",
    items: [
      "Open storytelling circles",
      "Theme-based discussion groups",
      "Grief, loss, and transition circles",
      "Support for caregivers and parents",
      "Post-experience integration conversations",
    ],
  },
  {
    title: "Youth Programs",
    image: "/images/youth-art-room.jpg",
    desc: "Accessible creative healing programs for young people and teens navigating identity, mental health, school stress, and emotional development.",
    items: [
      "Teen art and expression workshops",
      "Youth emotional literacy circles",
      "Family healing sessions",
      "School-adjacent mental wellness support",
      "Mentorship through creative collaboration",
    ],
  },
  {
    title: "Storytelling & Voices",
    image: "/images/vos-support-sessions.png",
    desc: "Story sharing, anonymous reflection, and community narrative work that helps people feel less alone by hearing the truth in someone else's experience.",
    items: [
      "Anonymous reflection wall and submissions",
      "Live community storytelling sessions",
      "Podcast and voice recordings",
      "Written story archive and publication",
      "Peer testimony events",
    ],
  },
];

export default function Programs() {
  return (
    <>
      {/* Page Hero */}
      <section style={{ padding: "5rem 0 3.5rem", background: "#eee7db" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <span className="eden-eyebrow">Programs & workshops</span>
          <h1
            style={{
              fontFamily: "var(--app-font-serif)",
              color: "#1c281f",
              maxWidth: "700px",
              marginBottom: "1rem",
            }}
          >
            Sample experiences that reflect the heart of Finding Eden.
          </h1>
          <p className="eden-lead">
            These offerings can be hosted as stand-alone workshops, recurring classes,
            community circles, or stations within a larger launch event.
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section style={{ padding: "5rem 0" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {programs.map((p) => (
              <div
                key={p.title}
                style={{
                  background: "#fff",
                  borderRadius: "18px",
                  overflow: "hidden",
                  border: "1px solid rgba(47,64,52,.07)",
                  boxShadow: "0 4px 20px rgba(36,49,40,.08)",
                }}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  style={{
                    width: "100%",
                    aspectRatio: "16/9",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                <div style={{ padding: "1.5rem" }}>
                  <h3
                    style={{
                      fontFamily: "var(--app-font-serif)",
                      fontSize: "1.5rem",
                      color: "#1c281f",
                      marginBottom: ".6rem",
                    }}
                  >
                    {p.title}
                  </h3>
                  <p style={{ color: "#5a675f", marginBottom: "1rem", fontSize: ".95rem" }}>
                    {p.desc}
                  </p>
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      display: "grid",
                      gap: ".4rem",
                    }}
                  >
                    {p.items.map((item) => (
                      <li
                        key={item}
                        style={{
                          display: "flex",
                          gap: ".6rem",
                          alignItems: "flex-start",
                          fontSize: ".88rem",
                          color: "#3d5045",
                        }}
                      >
                        <span style={{ color: "#6f8072", flexShrink: 0, marginTop: "2px" }}>
                          •
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "4rem 0 5rem" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <div
            style={{
              background: "linear-gradient(135deg,#2f4034,#566b5b)",
              borderRadius: "28px",
              padding: "3rem 2.5rem",
              color: "#fff",
              display: "flex",
              flexWrap: "wrap",
              gap: "2rem",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: "var(--app-font-serif)",
                  color: "#fff",
                  marginBottom: ".75rem",
                  maxWidth: "500px",
                }}
              >
                Want to facilitate or collaborate?
              </h2>
              <p style={{ color: "rgba(255,255,255,.8)", maxWidth: "50ch" }}>
                We're building a founding team of facilitators, artists, healers, and
                supporters. If your work aligns, we'd love to connect.
              </p>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: ".8rem" }}>
              <Link
                href="/get-involved"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  background: "#fff",
                  color: "#1c281f",
                  borderRadius: "999px",
                  padding: ".9rem 1.8rem",
                  fontWeight: 700,
                }}
              >
                Get involved →
              </Link>
              <Link
                href="/event"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  background: "#e8d6aa",
                  color: "#1b241d",
                  borderRadius: "999px",
                  padding: ".9rem 1.8rem",
                  fontWeight: 700,
                  border: "1px solid #c3aa6f",
                }}
              >
                See the launch event
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
