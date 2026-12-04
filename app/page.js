"use client";
import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function run() {
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      setOutput(data.output);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>PromptWars 2026 starter</h1>
      <p>Replace this page with your solution once the problem statement is released.</p>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={6}
        style={{ width: "100%" }}
        placeholder="Type an input here"
      />
      <button onClick={run} disabled={loading || !input.trim()} style={{ marginTop: 12 }}>
        {loading ? "Working..." : "Run"}
      </button>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {output && <pre style={{ whiteSpace: "pre-wrap" }}>{output}</pre>}
    </main>
  );
}
