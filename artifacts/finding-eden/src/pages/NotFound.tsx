import { Link } from "wouter";

export default function NotFound() {
  return (
    <section style={{ padding: "8rem 0", textAlign: "center" }}>
      <div style={{ width: "min(1180px, calc(100% - 2rem))", marginInline: "auto", maxWidth: "600px" }}>
        <h1 style={{ fontFamily: "var(--app-font-serif)", color: "#1c281f", marginBottom: "1rem" }}>
          Page not found.
        </h1>
        <p style={{ color: "#5a675f", marginBottom: "2rem" }}>
          This page doesn't exist, or the path has changed. Return home and continue from there.
        </p>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", background: "#2f4034", color: "#fff", borderRadius: "999px", padding: ".9rem 2rem", fontWeight: 700 }}>
          Go home →
        </Link>
      </div>
    </section>
  );
}
