import type { ReactElement } from "react";
import { CircleAlert } from "lucide-react";
import Link from "next/link";

const NotFound = (): ReactElement => (
  <main style={{ minHeight: "100vh", display: "grid", alignContent: "center", justifyItems: "start", gap: 16, padding: 24, background: "#08080d", color: "#f3f1f7", fontFamily: "Arial, sans-serif" }}>
    <CircleAlert aria-hidden="true" color="#fbbf24" size={32} />
    <p style={{ color: "#fbbf24", margin: 0 }}>404</p>
    <h1 style={{ margin: 0 }}>Page not found</h1>
    <p style={{ color: "#aaa5b5", margin: 0 }}>The requested route does not exist.</p>
    <Link href="/" style={{ marginTop: 8, padding: "12px 16px", border: "1px solid #087eaa", borderRadius: 8, color: "inherit", textDecoration: "none" }}>Return home</Link>
  </main>
);

export default NotFound;
