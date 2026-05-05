"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function Home() {
  const [job, setJob] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (!job) return;

    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/career", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ job }),
      });

      const data = await res.json();
      setResult(data.result);
    } catch (err) {
      setResult("Błąd połączenia z API");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Arial",
        background: "#0f0f0f",
        color: "white",
        minHeight: "100vh",
      }}
    >
      {/* 🔥 HERO */}
      <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>
        🚀 Sprawdź swoją ścieżkę kariery w 10 sekund
      </h1>

      <p style={{ fontSize: "18px", color: "#aaa", maxWidth: "600px" }}>
        Wpisz zawód i zobacz:
        <br />👉 jak zacząć  
        <br />👉 ile zarabiać  
        <br />👉 jak zdobyć pierwszą pracę
      </p>

      {/* 🔥 SOCIAL PROOF */}
      <p style={{ marginTop: "20px", color: "#22c55e" }}>
        ✔ 127 osób już sprawdziło dziś
      </p>

      {/* 🔥 INPUT */}
      <div style={{ marginTop: "30px" }}>
        <input
          type="text"
          placeholder="np. Programista"
          value={job}
          onChange={(e) => setJob(e.target.value)}
          style={{
            padding: "12px",
            width: "250px",
            borderRadius: "8px",
            border: "none",
          }}
        />

        <button
          onClick={handleClick}
          disabled={loading}
          style={{
            marginLeft: "10px",
            padding: "12px 20px",
            background: "#22c55e",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          {loading ? "Ładowanie..." : "Sprawdź"}
        </button>
      </div>

      {/* 🔥 PRZYKŁAD */}
      <div style={{ marginTop: "30px", color: "#aaa" }}>
        💡 Spróbuj: programista, lekarz, mechanik
      </div>

      {/* 🔽 WYNIK */}
      {result && (
        <div
          style={{
            marginTop: "40px",
            maxWidth: "700px",
            padding: "20px",
            background: "#111",
            borderRadius: "10px",
          }}
        >
          <ReactMarkdown>{result}</ReactMarkdown>
        </div>
      )}

      {/* 💰 PAYWALL */}
      {result && result.includes("Limit wyczerpany") && (
        <div style={{ marginTop: "30px" }}>
          <p style={{ color: "#f87171" }}>
            🔒 Limit darmowych użyć wyczerpany
          </p>

          <button
            onClick={() =>
              window.open(
                "https://revolut.me/wojciechw82?currency=PLN",
                "_blank"
              )
            }
            style={{
              marginTop: "10px",
              padding: "14px 28px",
              background: "#22c55e",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontSize: "18px",
              cursor: "pointer",
            }}
          >
            🔓 Odblokuj za 19 zł
          </button>
        </div>
      )}

      {/* 🔥 BENEFITY */}
      <div style={{ marginTop: "60px", color: "#aaa" }}>
        <h3>Dlaczego warto?</h3>
        <ul>
          <li>Szybka odpowiedź (10 sekund)</li>
          <li>Konkretne zarobki</li>
          <li>Ścieżka krok po kroku</li>
        </ul>
      </div>
    </div>
  );
}