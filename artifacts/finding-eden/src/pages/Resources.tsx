import { Link } from "wouter";

const articles = [
  {
    slug: "article-trauma",
    title: "Understanding Trauma and the Nervous System",
    category: "Trauma & Healing",
    excerpt: "How trauma stores itself in the body, why your reactions make sense, and what happens neurologically when we heal.",
    readTime: "8 min read",
  },
  {
    slug: "article-emotional-flashbacks",
    title: "Emotional Flashbacks: When the Past Floods the Present",
    category: "Trauma & Healing",
    excerpt: "What emotional flashbacks are, how they differ from memory, and practical tools for managing them.",
    readTime: "6 min read",
  },
  {
    slug: "article-boundaries",
    title: "Boundaries and Emotional Safety",
    category: "Relationships",
    excerpt: "How to recognize when your boundaries have been crossed, how to set them without guilt, and why they're acts of love.",
    readTime: "7 min read",
  },
  {
    slug: "article-creative-healing",
    title: "Creative Expression as Therapy",
    category: "Creative Healing",
    excerpt: "Why art, movement, and storytelling are evidence-based pathways to healing — not just hobbies.",
    readTime: "5 min read",
  },
];

export default function Resources() {
  return (
    <>
      <section style={{ padding: "5rem 0 3.5rem", background: "#eee7db" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <span className="eden-eyebrow">Resource Library</span>
          <h1 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", maxWidth: "700px", marginBottom: "1rem" }}>
            Grounded, practical writing on healing — human and real.
          </h1>
          <p className="eden-lead">
            These articles are designed to inform without overwhelming and to give language
            to experiences that often go unnamed.
          </p>
        </div>
      </section>

      <section style={{ padding: "5rem 0" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem" }}>
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/${article.slug}`}
                style={{ display: "block", textDecoration: "none" }}
              >
                <div
                  style={{
                    background: "#fff",
                    borderRadius: "18px",
                    padding: "1.75rem",
                    border: "1px solid rgba(47,64,52,.07)",
                    boxShadow: "0 4px 20px rgba(36,49,40,.07)",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    gap: ".75rem",
                    transition: "transform .2s, box-shadow .2s",
                  }}
                >
                  <span className="eden-badge" style={{ alignSelf: "flex-start" }}>{article.category}</span>
                  <h3 style={{ fontFamily: "var(--app-font-serif)", fontSize: "1.35rem", color: "#1c281f", margin: 0, lineHeight: 1.2 }}>{article.title}</h3>
                  <p style={{ color: "#5a675f", margin: 0, fontSize: ".93rem", flex: 1 }}>{article.excerpt}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: ".82rem", color: "#6f8072" }}>{article.readTime}</span>
                    <span style={{ color: "#2f4034", fontWeight: 600, fontSize: ".9rem" }}>Read →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "4rem 0 5rem", background: "#d7e0d7" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", display: "flex", flexWrap: "wrap", gap: "2rem", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: ".75rem", maxWidth: "500px" }}>Need something more immediate?</h2>
            <p style={{ color: "#3d5045" }}>Our in-the-moment tools page has breathing exercises, grounding techniques, and sensory resets for right now.</p>
          </div>
          <Link href="/tools" style={{ display: "inline-flex", alignItems: "center", background: "#2f4034", color: "#fff", borderRadius: "999px", padding: ".9rem 1.8rem", fontWeight: 700, whiteSpace: "nowrap" }}>Go to tools →</Link>
        </div>
      </section>
    </>
  );
}
