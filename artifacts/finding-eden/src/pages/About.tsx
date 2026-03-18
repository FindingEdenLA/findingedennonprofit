import { Link } from "wouter";

export default function About() {
  return (
    <>
      {/* Page Hero */}
      <section
        style={{
          padding: "5rem 0 3.5rem",
          background: "#eee7db",
        }}
      >
        <div
          style={{
            width: "min(1180px, calc(100% - 2rem))",
            marginInline: "auto",
          }}
        >
          <span className="eden-eyebrow">About the founder</span>
          <h1
            style={{
              fontFamily: "var(--app-font-serif)",
              color: "#1c281f",
              maxWidth: "700px",
              marginBottom: "1rem",
            }}
          >
            Finding Eden was born from a need that was never met.
          </h1>
          <p
            className="eden-lead"
            style={{ maxWidth: "60ch" }}
          >
            This project began as an answer to the kind of space that would have changed
            everything during years of survival mode, trauma, and trying to heal alone.
          </p>
        </div>
      </section>

      {/* Founder Story */}
      <section style={{ padding: "5rem 0" }}>
        <div
          style={{
            width: "min(1180px, calc(100% - 2rem))",
            marginInline: "auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "3rem",
            alignItems: "start",
          }}
        >
          <div>
            <div style={{ marginBottom: ".75rem", display: "flex", flexWrap: "wrap", gap: ".5rem" }}>
              <span className="eden-badge">Founder, Finding Eden</span>
              <span className="eden-badge">Los Angeles, CA</span>
              <span className="eden-badge">Trauma-informed community healing</span>
            </div>
            <p style={{ color: "#3d5045" }}>
              Finding Eden was born from a very personal place.
            </p>
            <p style={{ color: "#3d5045" }}>
              I moved to Los Angeles on my own when I was 19, and like many people
              navigating their early adulthood, my twenties were full of exploration,
              mistakes, and hard lessons. Some of those choices led me into cycles of
              trauma, instability, and emotional survival mode that were incredibly
              difficult to break out of. For many years I was trying to process depression,
              heal from past experiences, and figure out who I was — all while feeling like
              I was doing it alone.
            </p>
            <p style={{ color: "#3d5045" }}>
              During some of my lowest and most mentally challenging chapters, what I
              needed most was a safe place where people could come together to move,
              create, talk honestly, and support each other through the complicated process
              of healing. A place where you didn't have to pretend everything was okay.
            </p>
            <p style={{ color: "#3d5045" }}>
              That idea became Finding Eden.
            </p>
            <p style={{ color: "#3d5045" }}>
              Finding Eden is not a clinical program. It's not a class. It's a community
              space — a place where people can come as they are, explore healing through
              movement and creativity, share their stories without judgment, and find
              belonging in a room full of real people doing the same honest work.
            </p>
            <p style={{ color: "#3d5045" }}>
              I'm building this because I know what it feels like to not have it. And I
              believe that the world becomes a little safer and a little kinder when people
              stop carrying so much alone.
            </p>
          </div>

          <div>
            <div
              style={{
                background: "#fff",
                borderRadius: "18px",
                overflow: "hidden",
                boxShadow: "0 14px 40px rgba(36,49,40,.1)",
                border: "1px solid rgba(47,64,52,.06)",
              }}
            >
              <img
                src="/images/founder-portrait.jpeg"
                alt="Melanie, founder of Finding Eden"
                style={{
                  width: "100%",
                  aspectRatio: "4/5",
                  objectFit: "cover",
                  objectPosition: "center top",
                  display: "block",
                }}
              />
              <div style={{ padding: "1rem 1.25rem" }}>
                <p style={{ color: "#5a675f", fontSize: ".95rem", margin: 0 }}>
                  Melanie — Founder of Finding Eden
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ padding: "5rem 0", background: "#d7e0d7" }}>
        <div
          style={{
            width: "min(1180px, calc(100% - 2rem))",
            marginInline: "auto",
          }}
        >
          <span className="eden-eyebrow">What we stand for</span>
          <h2
            style={{
              fontFamily: "var(--app-font-serif)",
              color: "#1c281f",
              marginBottom: "2rem",
              maxWidth: "600px",
            }}
          >
            The values that shape everything we do.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {[
              {
                title: "Trauma-informed care",
                desc: "Everything we offer is designed with sensitivity to trauma, pacing, and the understanding that healing is not linear.",
              },
              {
                title: "Radical accessibility",
                desc: "Healing shouldn't be gated by income. We're working to make every offering as accessible as possible.",
              },
              {
                title: "Creative expression",
                desc: "Art, movement, storytelling, and music are not extras — they are pathways. We take them seriously.",
              },
              {
                title: "Honest community",
                desc: "We prioritize real connection over polished performance. People can come as they are.",
              },
              {
                title: "Non-clinical support",
                desc: "We complement — not replace — therapy. We fill the space between clinical care and everyday life.",
              },
              {
                title: "Community accountability",
                desc: "We're accountable to the people we serve. This is built by and for the community, not above it.",
              },
            ].map((v) => (
              <div
                key={v.title}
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
                    fontSize: "1.25rem",
                    color: "#1c281f",
                    marginBottom: ".5rem",
                  }}
                >
                  {v.title}
                </h3>
                <p style={{ color: "#5a675f", margin: 0, fontSize: ".95rem" }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "5rem 0" }}>
        <div
          style={{
            width: "min(1180px, calc(100% - 2rem))",
            marginInline: "auto",
          }}
        >
          <div
            style={{
              background: "linear-gradient(135deg,#2f4034,#566b5b)",
              color: "#fff",
              borderRadius: "28px",
              padding: "3rem 2.5rem",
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
                This is just the beginning.
              </h2>
              <p style={{ color: "rgba(255,255,255,.8)", maxWidth: "50ch" }}>
                Finding Eden is growing — and we're looking for people who want to be part
                of building something that matters.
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
                href="/vision"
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
                See the vision
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
