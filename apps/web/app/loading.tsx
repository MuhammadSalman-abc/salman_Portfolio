import type { ReactElement } from "react";

const Loading = (): ReactElement => (
  <main aria-label="Loading application" role="status" style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#08080d" }}>
    <span style={{ width: 128, height: 8, borderRadius: 999, background: "linear-gradient(90deg, #05c8e7, #8b45fa)", animation: "pulse 1.4s ease-in-out infinite" }} />
  </main>
);

export default Loading;
