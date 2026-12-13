import { useEffect, useState } from "react";
import Link from "next/link";

export default function Settings() {
  const [username, setUsername] = useState("");
  const [npm, setNpm] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((data) => {
        setUsername(data.username || "");
        setNpm(data.npm || "");
      });
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaved(false);
    await fetch("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, npm }),
    });
    setSaved(true);
  }

  return (
    <div className="page">
      <h1>Atur Nama &amp; NPM</h1>
      <p>
        Nilai ini dipakai sebagai satu-satunya akun demo di tabel{" "}
        <code>demo_users</code> (username &amp; password login normal).
      </p>

      <form onSubmit={handleSubmit}>
        <label>Nama (Username)</label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label>NPM (Password)</label>
        <input type="text" value={npm} onChange={(e) => setNpm(e.target.value)} />

        <button type="submit">Simpan</button>
      </form>

      {saved && <div className="alert-success">Tersimpan.</div>}

      <div className="tabs">
        <Link href="/">&larr; Kembali ke halaman login</Link>
      </div>
    </div>
  );
}
