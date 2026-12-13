import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [mode, setMode] = useState("rentan");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, username, password }),
      });
      const data = await res.json();
      setResult(data);
    } finally {
      setLoading(false);
    }
  }

  const isSafe = mode === "aman";

  return (
    <div className="page">
      {isSafe ? (
        <span className="badge badge-safe">VERSI AMAN - DEMO TUGAS 3</span>
      ) : (
        <span className="badge badge-danger">VERSI RENTAN - DEMO TUGAS 3</span>
      )}

      <h1>
        {isSafe
          ? "Login (Dengan Proteksi SQL Injection)"
          : "Login (Tanpa Proteksi SQL Injection)"}
      </h1>

      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Memproses..." : "Login"}
        </button>
      </form>

      {result && (
        <>
          <div className={`result-box ${isSafe ? "safe" : ""}`}>
            Query yang dijalankan:
            {"\n"}
            {result.sql}
            {result.params ? `\nParameter: ${JSON.stringify(result.params)}` : ""}
            {result.error ? `\n\nSQL Error: ${result.error}` : ""}
          </div>

          {result.success ? (
            <div className="alert-success">
              LOGIN BERHASIL sebagai: <strong>{result.user}</strong>
            </div>
          ) : (
            <div className="alert-fail">Login gagal / ditolak.</div>
          )}
        </>
      )}

      <div className="tabs">
        <button
          type="button"
          className={mode === "rentan" ? "active" : "secondary"}
          onClick={() => {
            setMode("rentan");
            setResult(null);
          }}
        >
          Mode Rentan
        </button>
        <button
          type="button"
          className={mode === "aman" ? "active safe" : "secondary"}
          onClick={() => {
            setMode("aman");
            setResult(null);
          }}
        >
          Mode Aman
        </button>
        <Link href="/settings">Atur Nama &amp; NPM</Link>
      </div>

      <p className="note">
        Demo untuk Tugas 3 (SQL Injection). Jangan pakai data atau kredensial asli.
      </p>
    </div>
  );
}
