import { setCredentialsCookie, getCredentials } from "../../lib/settings";

export default function handler(req, res) {
  if (req.method === "GET") {
    res.status(200).json(getCredentials(req));
    return;
  }

  if (req.method === "POST") {
    const { username, npm } = req.body || {};
    if (!username || !npm) {
      res.status(400).json({ error: "Username dan NPM wajib diisi" });
      return;
    }
    setCredentialsCookie(res, username, npm);
    res.status(200).json({ ok: true });
    return;
  }

  res.status(405).json({ error: "Method not allowed" });
}
