"use client";

import { useEffect, useState } from "react";

export default function ResultPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem("auditData");

    if (stored) {
      setData(JSON.parse(stored));
    }
  }, []);

  if (!data) {
    return <h1>Loading...</h1>;
  }

  let savings = 0;
  let recommendation = "";

  if (data.tool.toLowerCase() === "chatgpt team") {
    savings = 30;
    recommendation = "Switch to ChatGPT Plus";
  } else {
    savings = 10;
    recommendation = "Current setup is okay";
  }

  return (
    <main style={{ padding: "40px" }}>
      <h1>Audit Result</h1>

      <p>Tool: {data.tool}</p>

      <p>Monthly Spend: ${data.spend}</p>

      <p>Potential Savings: ${savings}</p>

      <p>Recommendation: {recommendation}</p>

      <br />

      <input placeholder="Enter your email" />

      <br />
      <br />

      <button>Submit</button>
    </main>
  );
}