export default function AppPage() {
  return (
    <>
      <section style={{ padding: "4rem 0 2.5rem", background: "#eee7db" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <span className="eden-eyebrow">Finding Eden App</span>
          <h1 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", maxWidth: "700px", marginBottom: "1rem" }}>
            Your companion for healing and self-care.
          </h1>
          <p className="eden-lead">
            Access the Finding Eden guided tools, programs, and resources in one
            interactive experience.
          </p>
        </div>
      </section>

      <section style={{ padding: "2rem 0 5rem" }}>
        <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto" }}>
          <div
            style={{
              background: "#fff",
              borderRadius: "24px",
              border: "1px solid rgba(47,64,52,.08)",
              boxShadow: "0 14px 40px rgba(36,49,40,.1)",
              overflow: "hidden",
              position: "relative",
            }}
          >
            <iframe
              src="https://eac5dc22-7425-4f4d-84f5-a4131b29c285-00-3sytkpn3xexmh.worf.replit.dev/finding-eden/"
              title="Finding Eden App"
              style={{
                width: "100%",
                height: "85vh",
                minHeight: "600px",
                border: "none",
                display: "block",
              }}
              allow="camera; microphone; geolocation"
              loading="lazy"
            />
          </div>
          <p style={{ color: "#6f8072", fontSize: ".85rem", marginTop: ".75rem", textAlign: "center" }}>
            If the app doesn't load,{" "}
            <a
              href="https://eac5dc22-7425-4f4d-84f5-a4131b29c285-00-3sytkpn3xexmh.worf.replit.dev/finding-eden/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#2f4034", fontWeight: 600 }}
            >
              open it in a new tab →
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
