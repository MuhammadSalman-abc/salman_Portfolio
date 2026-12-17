"use client";

import { CircleAlert, RotateCcw } from "lucide-react";
import { useEffect, type ReactElement } from "react";
import type { ErrorPageProps } from "@/types";

const ErrorPage = ({ error, reset }: ErrorPageProps): ReactElement => {
  useEffect(() => { console.error(error); }, [error]);
  return <main style={{ minHeight: "100vh", display: "grid", placeContent: "center", gap: 16, padding: 24, background: "#08080d", color: "#f3f1f7", fontFamily: "Arial, sans-serif" }}>
    <CircleAlert aria-hidden="true" color="#f87171" size={32} />
    <p style={{ color: "#f87171", margin: 0 }}>Application error</p>
    <h1 style={{ margin: 0 }}>The application could not load.</h1>
    <p style={{ color: "#aaa5b5", margin: 0 }}>The error was captured at the application boundary.</p>
    <button onClick={reset} type="button" style={{ display: "inline-flex", alignItems: "center", gap: 8, width: "fit-content", padding: "12px 16px", border: "1px solid #087eaa", borderRadius: 8, background: "#071a35", color: "inherit", cursor: "pointer" }}><RotateCcw aria-hidden="true" size={16} /> Retry</button>
  </main>;
};

export default ErrorPage;
