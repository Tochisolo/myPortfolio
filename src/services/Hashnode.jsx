const FEED_PATH = "/api/hashnode-rss";
const BLOG_URL = "https://franciscoshub.hashnode.dev";

async function loadFeed() {
  const response = await fetch(FEED_PATH, { headers: { Accept: "application/rss+xml, application/xml, text/xml" } });
  if (!response.ok) throw new Error(`Blog feed returned HTTP ${response.status}`);
  const xml = new DOMParser().parseFromString(await response.text(), "application/xml");
  if (xml.querySelector("parsererror") || !xml.querySelector("rss channel")) {
    throw new Error("Invalid blog feed");
  }
  return Array.from(xml.querySelectorAll("rss channel item"), (item) => {
    const value = (name) => item.getElementsByTagName(name)[0]?.textContent || "";
    const url = new URL(value("link"));
    const slug = url.pathname.split("/").filter(Boolean).pop();
    const content = value("content:encoded") || value("description");
    return {
      id: value("guid") || url.href,
      title: value("title"),
      brief: value("description").replace(/<[^>]*>/g, "").trim(),
      slug,
      publishedAt: value("pubDate"),
      readTimeInMinutes: Math.max(1, Math.ceil((new DOMParser().parseFromString(content, "text/html").body.textContent.match(/\S+/g) || []).length / 200)),
      coverImage: { url: item.getElementsByTagName("enclosure")[0]?.getAttribute("url") || "" },
      author: { name: value("dc:creator") },
      tags: [],
      content: { html: sanitizeArticle(content) },
    };
  });
}

// Keep the formatting used in articles while removing executable markup.
function sanitizeArticle(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const allowed = new Set(["P", "BR", "H1", "H2", "H3", "H4", "H5", "H6", "STRONG", "B", "EM", "I", "S", "DEL", "BLOCKQUOTE", "PRE", "CODE", "UL", "OL", "LI", "A", "IMG", "HR", "TABLE", "THEAD", "TBODY", "TR", "TH", "TD", "FIGURE", "FIGCAPTION", "SPAN", "DIV", "SUP", "SUB"]);
  for (const el of Array.from(doc.body.querySelectorAll("*"))) {
    if (!allowed.has(el.tagName)) { el.remove(); continue; }
    for (const attr of Array.from(el.attributes)) {
      const permitted = (el.tagName === "A" && attr.name === "href") ||
        (el.tagName === "IMG" && ["src", "alt"].includes(attr.name)) ||
        (el.tagName === "CODE" && attr.name === "class");
      if (!permitted || (["href", "src"].includes(attr.name) && !/^https?:\/\//i.test(attr.value))) el.removeAttribute(attr.name);
    }
    if (el.tagName === "A") el.setAttribute("rel", "noopener noreferrer");
  }
  return doc.body.innerHTML;
}

export const fetchPosts = async (first = 12) => (await loadFeed()).slice(0, first);
export const fetchPostBySlug = async (slug) => (await loadFeed()).find((post) => post.slug === slug) || null;
export const formatDate = (dateString) => new Date(dateString).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
export const getPostUrl = (slug) => `${BLOG_URL}/${encodeURIComponent(slug)}`;
