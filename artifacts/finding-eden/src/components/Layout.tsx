import { useState } from "react";
import { Link, useLocation } from "wouter";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/start-here", label: "Start Here" },
  { href: "/tools", label: "Tools" },
  { href: "/resources", label: "Resources" },
  { href: "/voices", label: "Voices" },
  { href: "/event", label: "Event" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "https://eac5dc22-7425-4f4d-84f5-a4131b29c285-00-3sytkpn3xexmh.worf.replit.dev/finding-eden/", label: "App", external: true },
  { href: "/online-journal", label: "Online Journal" },
];

function Header() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: "rgba(247,245,239,.93)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(47,64,52,.08)",
      }}
    >
      <div
        style={{
          width: "min(1180px, calc(100% - 2rem))",
          marginInline: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
          padding: ".9rem 0",
          position: "relative",
        }}
      >
        <Link href="/" style={{ display: "flex", flexDirection: "column" }}>
          <strong
            style={{
              fontFamily: "var(--app-font-serif)",
              fontSize: "1.75rem",
              lineHeight: ".95",
              color: "#1c281f",
            }}
          >
            Finding Eden
          </strong>
          <span className="eden-eyebrow" style={{ margin: 0 }}>
            Where wellness finds you
          </span>
        </Link>

        <button
          onClick={() => setOpen(!open)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            fontSize: "1.7rem",
            cursor: "pointer",
            color: "#2f4034",
          }}
          className="mobile-nav-toggle"
          aria-label="Toggle navigation"
        >
          {open ? "✕" : "☰"}
        </button>

        <nav
          className={open ? "nav-open" : ""}
          style={{
            display: "flex",
          }}
        >
          <ul
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: ".6rem",
              listStyle: "none",
              padding: 0,
              margin: 0,
              alignItems: "center",
            }}
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener"
                    style={{
                      fontSize: ".9rem",
                      color: "#5a675f",
                      fontWeight: 400,
                      padding: ".25rem .1rem",
                    }}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    style={{
                      fontSize: ".9rem",
                      color: location === link.href ? "#2f4034" : "#5a675f",
                      fontWeight: location === link.href ? 600 : 400,
                      padding: ".25rem .1rem",
                    }}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <a
                href="https://pay.findingeden.info/donate"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  background: "#2f4034",
                  color: "#fff",
                  borderRadius: "999px",
                  padding: ".6rem 1.2rem",
                  fontWeight: 700,
                  fontSize: ".9rem",
                  border: "1px solid #2f4034",
                }}
              >
                Donate
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .mobile-nav-toggle { display: block !important; }
          header nav {
            display: none !important;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(247,245,239,.98);
            border-bottom: 1px solid rgba(47,64,52,.1);
            padding: 1rem;
            box-shadow: 0 12px 30px rgba(36,49,40,.12);
          }
          header nav.nav-open { display: block !important; }
          header nav ul { flex-direction: column; gap: .5rem; }
          header nav li { width: 100%; }
          header nav a { display: block; width: 100%; padding: .5rem 0; }
        }
      `}</style>
    </header>
  );
}

function Footer() {
  return (
    <footer
      style={{
        background: "#1c281f",
        color: "#d7e0d7",
        padding: "4rem 0 2rem",
        marginTop: "auto",
      }}
    >
      <div
        style={{
          width: "min(1180px, calc(100% - 2rem))",
          marginInline: "auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "2.5rem",
        }}
      >
        <div>
          <h3
            style={{
              fontFamily: "var(--app-font-serif)",
              fontSize: "1.75rem",
              color: "#fff",
              margin: "0 0 .75rem",
            }}
          >
            Finding Eden
          </h3>
          <p style={{ color: "#a8b9ad", fontSize: ".95rem", marginBottom: ".5rem" }}>
            Building community spaces for healing, creativity, and connection in Los
            Angeles.
          </p>
          <p style={{ color: "#7a8f80", fontSize: ".82rem" }}>
            Grassroots nonprofit visioning future programs in movement, art,
            storytelling, regulation, and community healing.
          </p>
        </div>
        <div>
          <h4
            style={{
              fontFamily: "var(--app-font-serif)",
              color: "#c5d4ca",
              margin: "0 0 1rem",
              fontSize: "1.1rem",
            }}
          >
            Explore
          </h4>
          {[
            { href: "/programs", label: "Programs" },
            { href: "/voices", label: "Voices of Strength" },
            { href: "/event", label: "Launch Event" },
            { href: "/resources", label: "Resources" },
            { href: "/vision", label: "Vision" },
          ].map((l) => (
            <p key={l.href} style={{ margin: "0 0 .5rem" }}>
              <Link href={l.href} style={{ color: "#a8b9ad", fontSize: ".95rem" }}>
                {l.label}
              </Link>
            </p>
          ))}
        </div>
        <div>
          <h4
            style={{
              fontFamily: "var(--app-font-serif)",
              color: "#c5d4ca",
              margin: "0 0 1rem",
              fontSize: "1.1rem",
            }}
          >
            Connect
          </h4>
          <p style={{ margin: "0 0 .5rem" }}>
            <a
              href="mailto:contact@findingeden.info"
              style={{ color: "#a8b9ad", fontSize: ".95rem" }}
            >
              contact@findingeden.info
            </a>
          </p>
          <p style={{ margin: "0 0 .5rem" }}>
            <a
              href="mailto:submit.vos@gmail.com"
              style={{ color: "#a8b9ad", fontSize: ".95rem" }}
            >
              submit.vos@gmail.com
            </a>
          </p>
          <p style={{ margin: "0 0 .5rem" }}>
            <a
              href="https://pay.findingeden.info/donate"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#a8b9ad", fontSize: ".95rem" }}
            >
              Donate
            </a>
          </p>
          <p style={{ margin: "0 0 .5rem" }}>
            <Link href="/get-involved" style={{ color: "#a8b9ad", fontSize: ".95rem" }}>
              Join the founding community
            </Link>
          </p>
        </div>
      </div>
      <div
        style={{
          width: "min(1180px, calc(100% - 2rem))",
          marginInline: "auto",
          marginTop: "3rem",
          paddingTop: "1.5rem",
          borderTop: "1px solid rgba(215,224,215,.12)",
          color: "#5a7060",
          fontSize: ".82rem",
        }}
      >
        © {new Date().getFullYear()} Finding Eden. Los Angeles, CA.
      </div>
    </footer>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
    </div>
  );
}
