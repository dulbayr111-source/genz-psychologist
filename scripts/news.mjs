// Мэдээний RSS-ээс гарчиг, холбоос татаж public/news.json үүсгэнэ. GitHub Actions 3 цаг тутам ажиллуулна.
// Telegram руу өдрийн тойм илгээх бол: node scripts/news.mjs --notify
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const FEEDS = [
  { source: "НҮБ-ын мэдээ", topic: "world", lang: "en", url: "https://news.un.org/feed/subscribe/en/news/all/rss.xml" },
  { source: "BBC News", topic: "world", lang: "en", url: "https://feeds.bbci.co.uk/news/world/rss.xml" },
  { source: "ScienceDaily", topic: "psychology", lang: "en", url: "https://www.sciencedaily.com/rss/mind_brain/psychology.xml" },
  { source: "iKon.mn", topic: "mongolian", lang: "mn", url: "https://ikon.mn/rss" },
];
const PER_FEED = 8;
const FILE = new URL("../public/news.json", import.meta.url);

const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = text => text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, code) => {
  if (code[0] !== "#") return entities[code.toLowerCase()] ?? all;
  const point = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : Number(code.slice(1));
  return point > 0 && point <= 0x10ffff ? String.fromCodePoint(point) : "";
});
const field = (xml, name) => {
  const raw = xml.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i"))?.[1] ?? "";
  const cdata = raw.match(/<!\[CDATA\[([\s\S]*?)\]\]>/);
  return decode(cdata ? cdata[1] : raw).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
};

export function parseFeed(xml, { source, topic, lang }) {
  return [...xml.matchAll(/<item[\s>][\s\S]*?<\/item>/gi)].flatMap(([item]) => {
    const title = field(item, "title").slice(0, 220);
    const url = field(item, "link");
    const time = Date.parse(field(item, "pubDate"));
    if (!title || !/^https?:\/\//.test(url)) return [];
    return [{ title, url, source, topic, lang, date: Number.isNaN(time) ? null : new Date(time).toISOString() }];
  }).slice(0, PER_FEED);
}

async function get(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { "user-agent": "genz-psychologist-news/1.0", accept: "application/rss+xml, application/xml, application/json, */*" } });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.text();
}

const siteUrl = () => {
  const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? "").split("/");
  // Энэ сайт /old/ хаяг дээр байрладаг. Үндсэн хаягт Generation Z Psychologist апп бий.
  return owner && repo ? `https://${owner}.github.io/${repo}/old/` : null;
};

// Эх сурвалж түр унасан үед өмнөх мэдээг хэвээр үлдээнэ.
async function previousItems() {
  try { return JSON.parse(await get(`${siteUrl()}news.json`)).items ?? []; }
  catch { try { return JSON.parse(await readFile(FILE, "utf8")).items ?? []; } catch { return []; } }
}

async function collect() {
  const previous = await previousItems();
  let fresh = 0;
  const lists = await Promise.all(FEEDS.map(async feed => {
    try {
      const items = parseFeed(await get(feed.url), feed);
      if (!items.length) throw new Error("мэдээ олдсонгүй");
      fresh++;
      console.log(`${feed.source}: ${items.length}`);
      return items;
    } catch (error) {
      console.warn(`::warning::${feed.source} татагдсангүй: ${error.message}`);
      return previous.filter(item => item.source === feed.source);
    }
  }));
  const seen = new Set();
  const items = lists.flat().filter(item => !seen.has(item.url) && seen.add(item.url)).sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
  if (!fresh) { console.warn("::warning::Нэг ч эх сурвалж татагдсангүй, өмнөх мэдээг үлдээлээ."); if (!items.length) return; }
  await writeFile(FILE, JSON.stringify({ updated: fresh ? new Date().toISOString() : null, items }, null, 1));
}

const escape = text => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export function digest(items, site) {
  const pick = (topic, count) => items.filter(item => item.topic === topic).slice(0, count);
  const block = (title, list) => list.length ? `<b>${title}</b>\n${list.map(item => `• <a href="${escape(item.url)}">${escape(item.title)}</a> (${escape(item.source)})`).join("\n")}` : "";
  const blocks = [block("Дэлхийд", pick("world", 3)), block("Монгол хэлээр", pick("mongolian", 2)), block("Сэтгэл судлал", pick("psychology", 1))].filter(Boolean);
  return blocks.length ? `☀️ <b>Өглөөний тойм</b>\n\n${blocks.join("\n\n")}${site ? `\n\n<a href="${site}#news">Аппаар үзэх</a>` : ""}` : "";
}

async function notify() {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = process.env;
  if (!token || !chat) { console.log("Telegram тохируулаагүй тул алгаслаа."); return; }
  const text = digest(JSON.parse(await readFile(FILE, "utf8")).items, siteUrl());
  if (!text) return;
  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST", signal: AbortSignal.timeout(20000), headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text, parse_mode: "HTML", link_preview_options: { is_disabled: true } }),
  });
  console.log(response.ok ? "Telegram тойм илгээгдлээ." : `::warning::Telegram алдаа: HTTP ${response.status}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  try { await (process.argv.includes("--notify") ? notify() : collect()); }
  catch (error) { console.warn(`::warning::Мэдээний алхам амжилтгүй: ${error.name}`); }
}
