import { Link } from "wouter";

export default function Vision() {
  return (
    <>
      <section style={{ padding: "5rem 0 3.5rem", background: "#eee7db" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <span className="eden-eyebrow">The vision</span>
          <h1 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", maxWidth: "700px", marginBottom: "1rem" }}>
            A permanent home for community healing in Los Angeles.
          </h1>
          <p className="eden-lead">
            Finding Eden is working toward a physical space — a warm, accessible place
            designed for movement, creativity, storytelling, quiet support, and human
            connection.
          </p>
        </div>
      </section>

      <section style={{ padding: "5rem 0" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem", alignItems: "center" }}>
          <div>
            <span className="eden-eyebrow">The long-term goal</span>
            <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f" }}>A center where healing is built into the walls.</h2>
            <p style={{ color: "#3d5045" }}>
              Finding Eden is envisioned as a calming community environment — not a clinic,
              not a gym, and not a typical wellness studio. A space that holds both the
              quiet and the expressive. A place where people can slow down, reconnect with
              themselves, and find others who are doing the same honest work.
            </p>
            <p style={{ color: "#3d5045" }}>
              The long-term goal is a permanent home with dedicated rooms for somatic
              movement, art and creative healing, nervous system support, community circles,
              storytelling, and quiet reflection. A rooftop garden. Natural light. Soft
              materials. A "Welcome" sign that actually means it.
            </p>
          </div>
          <img src="/images/welcome-space.jpeg" alt="Finding Eden welcome space concept" style={{ width: "100%", borderRadius: "18px", aspectRatio: "4/3", objectFit: "cover" }} />
        </div>
      </section>

      <section style={{ padding: "5rem 0", background: "#d7e0d7" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <span className="eden-eyebrow">Spaces inside the vision</span>
          <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "2rem", maxWidth: "600px" }}>
            Each room designed for a different kind of healing.
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem" }}>
            {[
              { title: "Movement Room", desc: "Open floor space for somatic movement, dance, yoga, and body-based healing work.", image: "/images/vision-movement-room.jpg" },
              { title: "Creative Studio", desc: "Art supplies, crafting tables, journaling stations, sound equipment, and creative tools.", image: "/images/vision-art-room.jpg" },
              { title: "Quiet Rooms", desc: "Sensory-minimal spaces for decompression, reflection, and nervous system regulation.", image: "/images/vision-reflection-room.jpg" },
              { title: "Community Circle Space", desc: "A warm, comfortable room for group conversations, storytelling, and support circles.", image: "/images/vision-exterior.jpg" },
              { title: "Rooftop Garden", desc: "Outdoor nature space for grounding, fresh air, and community gathering in warmer months.", image: "/images/vision-rooftop-garden.jpg" },
              { title: "Welcome & Resource Area", desc: "A gentle arrival point with tea, information, volunteer desk, and community resources.", image: "/images/vision-collage.jpg" },
            ].map((room) => (
              <div key={room.title} style={{ background: "#fff", borderRadius: "18px", overflow: "hidden", border: "1px solid rgba(47,64,52,.06)", boxShadow: "0 4px 20px rgba(36,49,40,.07)" }}>
                <img src={room.image} alt={room.title} style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
                <div style={{ padding: "1.25rem" }}>
                  <h3 style={{ fontFamily: "var(--app-font-serif)", fontSize: "1.2rem", color: "#1c281f", marginBottom: ".4rem" }}>{room.title}</h3>
                  <p style={{ color: "#5a675f", margin: 0, fontSize: ".9rem" }}>{room.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "5rem 0" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem", alignItems: "center" }}>
            <div style={{ background: "linear-gradient(135deg,#2f4034,#566b5b)", borderRadius: "28px", padding: "3rem 2.5rem", color: "#fff" }}>
              <h2 style={{ fontFamily: "var(--app-font-serif)", color: "#fff", marginBottom: "1rem" }}>Help bring the vision to life.</h2>
              <p style={{ color: "rgba(255,255,255,.8)", marginBottom: "1.5rem" }}>
                Every donation, every volunteer, every partnership moves Finding Eden one
                step closer to a permanent home. The vision is clear — what we need now is
                community.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: ".8rem" }}>
                <a href="https://pay.findingeden.info/donate" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", background: "#fff", color: "#1c281f", borderRadius: "999px", padding: ".9rem 1.8rem", fontWeight: 700 }}>Donate now →</a>
                <Link href="/funders" style={{ display: "inline-flex", alignItems: "center", background: "#e8d6aa", color: "#1b241d", borderRadius: "999px", padding: ".9rem 1.8rem", fontWeight: 700, border: "1px solid #c3aa6f" }}>Funding & partners</Link>
              </div>
            </div>
            <img src="/images/community-walk.jpeg" alt="Community walking together" style={{ width: "100%", borderRadius: "18px", aspectRatio: "4/3", objectFit: "cover" }} />
          </div>
        </div>
      </section>
    </>
  );
}
