const COOKIE_NAME = "sqli_demo_creds";
export const DEFAULT_USERNAME = "Rifai Dwi Satrio";
export const DEFAULT_NPM = "202343502452";

function parseCookies(req) {
  const header = req.headers.cookie || "";
  return Object.fromEntries(
    header.split(";").map((c) => {
      const idx = c.indexOf("=");
      if (idx === -1) return [c.trim(), ""];
      return [c.slice(0, idx).trim(), decodeURIComponent(c.slice(idx + 1))];
    })
  );
}

export function getCredentials(req) {
  const cookies = parseCookies(req);
  const raw = cookies[COOKIE_NAME];
  if (!raw) return { username: DEFAULT_USERNAME, npm: DEFAULT_NPM };
  try {
    const parsed = JSON.parse(raw);
    return {
      username: parsed.username || DEFAULT_USERNAME,
      npm: parsed.npm || DEFAULT_NPM,
    };
  } catch {
    return { username: DEFAULT_USERNAME, npm: DEFAULT_NPM };
  }
}

export function setCredentialsCookie(res, username, npm) {
  const value = encodeURIComponent(JSON.stringify({ username, npm }));
  res.setHeader(
    "Set-Cookie",
    `${COOKIE_NAME}=${value}; Path=/; Max-Age=31536000; SameSite=Lax`
  );
}
