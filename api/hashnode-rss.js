const FEED_URL = "https://franciscoshub.hashnode.dev/rss.xml";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).end();
  }
  try {
    const upstream = await fetch(FEED_URL, { signal: AbortSignal.timeout(10000) });
    if (!upstream.ok) throw new Error("Feed unavailable");
    const xml = await upstream.text();
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=60, s-maxage=300, stale-while-revalidate=600");
    return res.status(200).send(xml);
  } catch {
    return res.status(502).json({ error: "Blog feed unavailable" });
  }
}
