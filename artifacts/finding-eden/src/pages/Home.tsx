import { Link } from "wouter";

const pathways = [
  {
    label: "Start Here",
    href: "/start-here",
    desc: "Not sure where to begin? Start here for a gentle, guided entry point.",
    icon: "🌱",
  },
  {
    label: "In-the-Moment Tools",
    href: "/tools",
    desc: "Breathing, grounding, and sensory exercises for when you need them now.",
    icon: "🌬️",
  },
  {
    label: "Voices of Strength",
    href: "/voices",
    desc: "Real stories from people navigating healing, honesty, and hard chapters.",
    icon: "🎙️",
  },
  {
    label: "Resource Library",
    href: "/resources",
    desc: "In-depth articles on trauma, boundaries, creative healing, and more.",
    icon: "📖",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          position: "relative",
          minHeight: "78svh",
          display: "grid",
          alignItems: "end",
          background:
            "linear-gradient(180deg,rgba(28,40,31,.08),rgba(28,40,31,.62)), url('/images/welcome-space.jpeg') center/cover no-repeat",
          color: "#fff",
        }}
      >
        <div
          style={{
            width: "min(1180px, calc(100% - 2rem))",
            marginInline: "auto",
            padding: "6rem 0 4rem",
          }}
        >
          <div
            style={{
              width: "min(780px,100%)",
              background: "rgba(20,29,22,.32)",
              border: "1px solid rgba(255,255,255,.16)",
              backdropFilter: "blur(10px)",
              borderRadius: "24px",
              padding: "2rem 1.75rem",
            }}
          >
            <span
              style={{
                letterSpacing: ".16em",
                textTransform: "uppercase",
                fontSize: ".78rem",
                color: "#a8c8b0",
                fontWeight: 700,
                display: "block",
                marginBottom: ".75rem",
              }}
            >
              Community healing · Los Angeles
            </span>
            <h1
              style={{
                color: "#fff",
                marginBottom: "1rem",
                fontFamily: "var(--app-font-serif)",
              }}
            >
              Where wellness finds you.
            </h1>
            <p
              style={{
                fontSize: "1.2rem",
                color: "rgba(255,255,255,.88)",
                maxWidth: "58ch",
                marginBottom: "1.5rem",
              }}
            >
              Finding Eden is a community healing space for people navigating trauma,
              burnout, and the complicated work of becoming themselves — through
              movement, creativity, storytelling, and real human connection.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: ".8rem" }}>
              <Link
                href="/start-here"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  background: "#fff",
                  color: "#1c281f",
                  borderRadius: "999px",
                  padding: ".85rem 1.6rem",
                  fontWeight: 700,
                  fontSize: ".97rem",
                  border: "1px solid rgba(255,255,255,.3)",
                }}
              >
                Start here
              </Link>
              <a
                href="#what-this-is"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  background: "rgba(255,255,255,.14)",
                  color: "#fff",
                  borderRadius: "999px",
                  padding: ".85rem 1.6rem",
                  fontWeight: 600,
                  fontSize: ".97rem",
                  border: "1px solid rgba(255,255,255,.22)",
                }}
              >
                Learn more
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* What This Is */}
      <section id="what-this-is" style={{ padding: "5rem 0" }}>
        <div
          style={{
            width: "min(1180px, calc(100% - 2rem))",
            marginInline: "auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem",
            alignItems: "center",
          }}
        >
          <div>
            <img
              src="/images/community-walk.jpeg"
              alt="Community members walking together"
              style={{
                width: "100%",
                borderRadius: "18px",
                aspectRatio: "4/3",
                objectFit: "cover",
              }}
            />
          </div>
          <div>
            <span className="eden-eyebrow">What this is</span>
            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>
              A space built for the parts of healing that happen between therapy sessions.
            </h2>
            <p style={{ color: "#3d5045" }}>
              Almost every person carries something privately. Anxiety. Loss. Grief.
              Burnout. Confusion. Most people don't have a safe place to take those
              things — somewhere that isn't clinical, isn't expensive, and doesn't
              require you to have it together.
            </p>
            <p style={{ color: "#3d5045" }}>
              Finding Eden exists to create that place. Movement heals. Creativity heals.
              Being witnessed without judgment heals. Community heals.
            </p>
            <Link
              href="/about"
              style={{
                display: "inline-flex",
                alignItems: "center",
                background: "#2f4034",
                color: "#fff",
                borderRadius: "999px",
                padding: ".85rem 1.5rem",
                fontWeight: 700,
                fontSize: ".97rem",
                marginTop: ".5rem",
              }}
            >
              The founder story →
            </Link>
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section style={{ padding: "5rem 0", background: "#d7e0d7" }}>
        <div
          style={{
            width: "min(1180px, calc(100% - 2rem))",
            marginInline: "auto",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span className="eden-eyebrow">Who it's for</span>
            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>
              Anyone who is carrying something and looking for a softer way through.
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {[
              {
                title: "People healing from trauma",
                desc: "Who need space to process without pressure or performance.",
              },
              {
                title: "Those in burnout or transition",
                desc: "Who feel stuck, disconnected, or unsure where life is headed.",
              },
              {
                title: "Creative and expressive people",
                desc: "Who process through movement, art, music, writing, or story.",
              },
              {
                title: "Anyone craving real community",
                desc: "Who are tired of surface-level connection and want something honest.",
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  background: "#fff",
                  borderRadius: "18px",
                  padding: "1.5rem",
                  border: "1px solid rgba(47,64,52,.06)",
                  boxShadow: "0 4px 20px rgba(36,49,40,.07)",
                }}
              >
                <h3
                  style={{
                    fontFamily: "var(--app-font-serif)",
                    fontSize: "1.3rem",
                    color: "#1c281f",
                    marginBottom: ".5rem",
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ color: "#5a675f", margin: 0, fontSize: ".95rem" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Helps */}
      <section style={{ padding: "5rem 0" }}>
        <div
          style={{
            width: "min(1180px, calc(100% - 2rem))",
            marginInline: "auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem",
            alignItems: "center",
          }}
        >
          <div>
            <span className="eden-eyebrow">How it helps</span>
            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>
              Programs designed to meet you where you are.
            </h2>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: "1rem 0 1.5rem",
                display: "grid",
                gap: ".7rem",
              }}
            >
              {[
                "Somatic movement and body-based grounding",
                "Creative art workshops and expressive healing",
                "Nervous system regulation and sensory support",
                "Community circles and honest storytelling",
                "Youth programs and family creative spaces",
              ].map((item) => (
                <li
                  key={item}
                  style={{
                    display: "flex",
                    gap: ".75rem",
                    alignItems: "flex-start",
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
            <Link
              href="/programs"
              style={{
                display: "inline-flex",
                alignItems: "center",
                background: "#2f4034",
                color: "#fff",
                borderRadius: "999px",
                padding: ".85rem 1.5rem",
                fontWeight: 700,
              }}
            >
              Explore programs →
            </Link>
          </div>
          <div>
            <img
              src="/images/group-circle.jpeg"
              alt="Community healing circle"
              style={{
                width: "100%",
                borderRadius: "18px",
                aspectRatio: "4/3",
                objectFit: "cover",
              }}
            />
          </div>
        </div>
      </section>

      {/* Pathways */}
      <section style={{ padding: "5rem 0", background: "#eee7db" }}>
        <div
          style={{
            width: "min(1180px, calc(100% - 2rem))",
            marginInline: "auto",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <span className="eden-eyebrow">Where to go next</span>
            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>
              Four ways into the Finding Eden space.
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {pathways.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                style={{
                  display: "block",
                  background: "#fff",
                  borderRadius: "18px",
                  padding: "1.75rem 1.5rem",
                  border: "1px solid rgba(47,64,52,.07)",
                  boxShadow: "0 4px 20px rgba(36,49,40,.07)",
                  transition: "transform .2s, box-shadow .2s",
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: ".75rem" }}>{p.icon}</div>
                <h3
                  style={{
                    fontFamily: "var(--app-font-serif)",
                    fontSize: "1.3rem",
                    color: "#1c281f",
                    marginBottom: ".5rem",
                  }}
                >
                  {p.label}
                </h3>
                <p style={{ color: "#5a675f", margin: 0, fontSize: ".92rem" }}>
                  {p.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Launch Event CTA */}
      <section style={{ padding: "5rem 0" }}>
        <div
          style={{
            width: "min(1180px, calc(100% - 2rem))",
            marginInline: "auto",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1.5rem",
              alignItems: "center",
            }}
          >
            <img
              src="/images/creative-studio.jpeg"
              alt="Creative healing studio"
              style={{
                width: "100%",
                borderRadius: "18px",
                aspectRatio: "4/3",
                objectFit: "cover",
              }}
            />
            <div
              style={{
                background: "linear-gradient(135deg,#2f4034,#566b5b)",
                color: "#fff",
                borderRadius: "28px",
                padding: "2.5rem 2rem",
                boxShadow: "0 14px 40px rgba(36,49,40,.18)",
              }}
            >
              <span
                style={{
                  letterSpacing: ".16em",
                  textTransform: "uppercase",
                  fontSize: ".78rem",
                  color: "#a8c8b0",
                  fontWeight: 700,
                  display: "block",
                  marginBottom: ".75rem",
                }}
              >
                Spring launch event
              </span>
              <h2
                style={{
                  fontFamily: "var(--app-font-serif)",
                  color: "#fff",
                  marginBottom: "1rem",
                }}
              >
                Finding Eden: A community healing experience.
              </h2>
              <p style={{ color: "rgba(255,255,255,.82)", marginBottom: "1.5rem" }}>
                Our first gathering introduces the vision through movement, art,
                storytelling, and community connection. A felt sense of what Finding Eden
                is building.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: ".8rem" }}>
                <Link
                  href="/event"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    background: "#fff",
                    color: "#1c281f",
                    borderRadius: "999px",
                    padding: ".85rem 1.5rem",
                    fontWeight: 700,
                  }}
                >
                  Event details →
                </Link>
                <Link
                  href="/get-involved"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    background: "#e8d6aa",
                    color: "#1b241d",
                    borderRadius: "999px",
                    padding: ".85rem 1.5rem",
                    fontWeight: 700,
                    border: "1px solid #c3aa6f",
                  }}
                >
                  Get involved
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section style={{ padding: "5rem 0", background: "#d7e0d7" }}>
        <div
          style={{
            width: "min(1180px, calc(100% - 2rem))",
            marginInline: "auto",
            textAlign: "center",
          }}
        >
          <span className="eden-eyebrow">Get involved</span>
          <h2
            style={{
              fontFamily: "var(--app-font-serif)",
              color: "#1c281f",
              maxWidth: "700px",
              marginInline: "auto",
              marginBottom: "1rem",
            }}
          >
            This project grows one person at a time. You can be part of it.
          </h2>
          <p
            style={{
              color: "#3d5045",
              maxWidth: "55ch",
              marginInline: "auto",
              marginBottom: "2rem",
            }}
          >
            Whether you want to volunteer, donate, collaborate as a facilitator or artist,
            or just stay connected — Finding Eden is being built by people who care about
            this work.
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1rem",
              justifyContent: "center",
            }}
          >
            <Link
              href="/get-involved"
              style={{
                display: "inline-flex",
                alignItems: "center",
                background: "#2f4034",
                color: "#fff",
                borderRadius: "999px",
                padding: ".95rem 2rem",
                fontWeight: 700,
              }}
            >
              Join us →
            </Link>
            <a
              href="https://pay.findingeden.info/donate"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                background: "#fff",
                color: "#1c281f",
                borderRadius: "999px",
                padding: ".95rem 2rem",
                fontWeight: 700,
                border: "1px solid rgba(47,64,52,.15)",
              }}
            >
              Donate
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
