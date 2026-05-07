"use client";

import { useState } from "react";

export default function Home() {
  const [tool, setTool] = useState("");
  const [spend, setSpend] = useState("");
  const [team, setTeam] = useState("");

  const handleSubmit = () => {
    const data = {
      tool,
      spend,
      team,
    };

    localStorage.setItem("auditData", JSON.stringify(data));

    window.location.href = "/result";
  };

  return (
    <main style={{ padding: "40px" }}>
      <h1>AI Spend Audit Tool</h1>

      <br />

      <input
        placeholder="AI Tool Name"
        value={tool}
        onChange={(e) => setTool(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Monthly Spend"
        value={spend}
        onChange={(e) => setSpend(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Team Size"
        value={team}
        onChange={(e) => setTeam(e.target.value)}
      />

      <br />
      <br />

      <button onClick={handleSubmit}>
        Check Savings
      </button>
    </main>
  );
}