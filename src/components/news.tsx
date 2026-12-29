import { useEffect, useState } from "react";
import { ArrowUpRight, Globe, Send } from "lucide-react";

// Telegram сувгаа үүсгэсний дараа холбоосыг нь энд бичнэ, жишээ нь "https://t.me/genz_psychology".
const TELEGRAM_URL: string = "";

type Topic = "world" | "mongolian" | "psychology";
type Item = { title: string; url: string; source: string; topic: Topic; lang: string; date: string | null };
type Feed = { updated: string | null; items: Item[] };
const topics: { key: Topic; label: string }[] = [
  { key: "world", label: "Дэлхийд" }, { key: "mongolian", label: "Монгол хэлээр" }, { key: "psychology", label: "Сэтгэл судлал" },
];
const SEEN = "genz-news-seen";

function ago(date: string | null) {
  if (!date) return "";
  const minutes = Math.max(0, Math.round((Date.now() - Date.parse(date)) / 60000));
  if (minutes < 60) return `${minutes} минутын өмнө`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)} цагийн өмнө`;
  return `${Math.floor(minutes / 1440)} өдрийн өмнө`;
}

export function News() {
  const [feed, setFeed] = useState<Feed | null>(null);
  const [failed, setFailed] = useState(false);
  const [topic, setTopic] = useState<Topic | null>(null);
  const [seen] = useState(() => { try { return localStorage.getItem(SEEN) ?? ""; } catch { return ""; } });

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const response = await fetch("./news.json", { cache: "no-cache" });
        if (!response.ok) throw new Error();
        const data: Feed = await response.json();
        if (!active) return;
        setFeed(data); setFailed(false);
        const newest = data.items.reduce((max, item) => (item.date ?? "") > max ? item.date! : max, "");
        try { if (newest) localStorage.setItem(SEEN, newest); } catch { /* хадгалах боломжгүй */ }
      } catch { if (active) setFailed(true); }
    }
    void load();
    const refresh = () => { if (document.visibilityState === "visible") void load(); };
    document.addEventListener("visibilitychange", refresh);
    return () => { active = false; document.removeEventListener("visibilitychange", refresh); };
  }, []);

  const shown = topic ?? topics.find(({ key }) => feed?.items.some(item => item.topic === key))?.key ?? "world";
  const items = feed?.items.filter(item => item.topic === shown) ?? [];
  const isNew = (item: Item) => Boolean(seen && item.date && item.date > seen);
  return <section className="news wrap" id="news" aria-labelledby="news-title">
    <div className="section-head">
      <div className="section-label"><span className="eyebrow"><Globe size={14}/> ӨДРИЙН МЭДЭЭ</span>{feed?.updated && <span className="module-count">{ago(feed.updated)}</span>}</div>
      <h2 id="news-title">Дэлхийд юу болж байна?</h2>
      <p>Гарчиг дээр дарвал эх сайт нь нээгдэнэ. Мэдээ уншаад сэтгэл түгшвэл түр завсарлаарай.</p>
    </div>
    <div className="library-access" role="group" aria-label="Мэдээний төрөл">{topics.map(({ key, label }) => {
      const count = feed?.items.filter(item => item.topic === key && isNew(item)).length ?? 0;
      return <button key={key} type="button" aria-pressed={shown === key} onClick={() => setTopic(key)}>{label}{count > 0 && <span>{count} шинэ</span>}</button>;
    })}</div>
    <div aria-live="polite">
      {items.length > 0 ? <ul className="news-list">{items.map(item => <li key={item.url}><a href={item.url} target="_blank" rel="noopener noreferrer">
        <span><strong lang={item.lang}>{item.title}</strong><small>{item.source}{item.date && ` · ${ago(item.date)}`}{isNew(item) && <b>Шинэ</b>}</small></span><ArrowUpRight size={17} aria-hidden="true"/>
      </a></li>)}</ul>
        : <p className="news-empty">{failed ? "Мэдээ ачаалагдсангүй. Интернэтээ шалгаад дахин нээгээрэй." : feed ? "Энэ төрлийн мэдээ хараахан татагдаагүй байна. Сайт шинэчлэгдэхэд энд гарна." : "Мэдээ ачаалж байна…"}</p>}
    </div>
    {TELEGRAM_URL && <a className="cta cta-primary news-telegram" href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer">Өглөө бүр утсандаа авах <Send size={16}/></a>}
  </section>;
}
