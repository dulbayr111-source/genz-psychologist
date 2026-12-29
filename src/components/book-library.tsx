import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, LibraryBig, Search } from "lucide-react";
import { books, topics, type Book } from "../data/books";

const pageSize = 9;
const languages = { mn: "Монгол", en: "Англи" } as const;
const accessOptions = [
  { key: "read", label: "Цахимаар унших", Icon: BookOpen },
  { key: "catalog", label: "Каталог үзэх", Icon: LibraryBig },
] as const;
const accessCounts = { read: 0, catalog: 0 };
for (const book of books) accessCounts[book.access]++;
const palettes = [["#f0e7fc", "#69419a"], ["#e4effa", "#365f8d"], ["#f9e8ee", "#8b405f"], ["#e9f3e8", "#39654a"], ["#fcf0dc", "#81581e"]];
const normalize = (text: string) => text.toLowerCase().normalize("NFD").replace(/(\p{Script=Latin})\p{M}+/gu, "$1").normalize("NFC").replace(/[^\p{L}\p{N}]+/gu, " ").trim();

function BookCard({ book }: { book: Book }) {
  const [bg, ink] = palettes[topics.indexOf(book.topic) % palettes.length];
  return <li className="library-card" data-language={book.language} style={{ "--book-bg": bg, "--book-ink": ink } as CSSProperties}>
    <div className="library-card-top">
      <span className="library-spine"><BookOpen size={22} strokeWidth={1.7}/><span>{String(book.id).padStart(2, "0")}</span></span>
      <div className="library-card-copy"><p className="library-meta">{languages[book.language]} <span>·</span> {book.topic}</p>
        <h3 lang={book.language}>{book.title}</h3><p className="library-author" lang={book.language}>{book.author}</p>
      </div>
    </div>
    <div className="library-card-footer">
      <a className="library-action" aria-label={`${book.title} — ${book.access === "read" ? "Цахимаар унших" : "Каталог үзэх"}`} href={book.url} target="_blank" rel="noreferrer">{book.access === "read" ? "Цахимаар унших" : "Каталог үзэх"} <ArrowUpRight size={14}/></a><span className="library-source">{book.source}</span>
    </div>
  </li>;
}

export function BookLibrary() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const [language, setLanguage] = useState("");
  const [access, setAccess] = useState<Book["access"] | "">("");
  const [page, setPage] = useState(1);
  const section = useRef<HTMLElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const target = location.hash === "#books" ? section.current : location.hash === "#book-search" ? search.current : null;
    if (!target) return;
    const frame = requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));
    return () => cancelAnimationFrame(frame);
  }, []);
  const words = normalize(query).split(" ").filter(Boolean);
  const found = books.filter(book => (!topic || book.topic === topic) && (!language || book.language === language) && (!access || book.access === access) && words.every(word => normalize(`${book.title} ${book.author}`).includes(word)));
  const pages = Math.ceil(found.length / pageSize);
  const start = (page - 1) * pageSize;
  const active = Boolean(query || topic || language || access);
  const clear = () => { setQuery(""); setTopic(""); setLanguage(""); setAccess(""); setPage(1); search.current?.focus(); };
  const move = (next: number) => { setPage(next); requestAnimationFrame(() => results.current?.focus()); };
  return <section ref={section} className="book-library wrap" id="books" aria-labelledby="books-title">
    <header className="library-banner">
      <div className="library-banner-copy"><span className="eyebrow"><LibraryBig size={16}/> НОМЫН САН</span>
        <h2 id="books-title">Сэтгэл судлалын 100 ном</h2>
        <p>Монгол, англи хэл дээрх сурах бичиг, судалгааны бүтээл, гарын авлагууд.</p>
        <a href="#book-search" className="library-jump">Ном хайх <ArrowDown size={15}/></a>
      </div>
      <div className="library-art" aria-hidden="true"><svg viewBox="0 0 340 200" fill="none"><ellipse cx="170" cy="100" rx="153" ry="48" transform="rotate(-18 170 100)"/><ellipse cx="170" cy="100" rx="151" ry="58" transform="rotate(13 170 100)" strokeDasharray="3 5"/><path d="M42 99h22m-11-11v22m226 21h22m-11-11v22M268 37h16m-8-8v16"/><circle cx="94" cy="147" r="4"/><circle cx="234" cy="53" r="4"/></svg><span>100</span></div>
    </header>
    <div className="library-shelf">
      <div className="library-filters">
        <label htmlFor="book-search"><span id="book-search-label">Ном хайх</span><span className="library-search"><Search size={17}/><input ref={search} id="book-search" aria-labelledby="book-search-label" type="search" value={query} onChange={e => { setQuery(e.target.value); setPage(1); }} placeholder="Номын нэр, зохиогч"/></span></label>
        <label htmlFor="book-topic">Сэдэв<select id="book-topic" value={topic} onChange={e => { setTopic(e.target.value); setPage(1); }}><option value="">Бүх сэдэв</option>{topics.map(item => <option key={item}>{item}</option>)}</select></label>
        <label htmlFor="book-language">Хэл<select id="book-language" value={language} onChange={e => { setLanguage(e.target.value); setPage(1); }}><option value="">Бүх хэл</option><option value="mn">Монгол</option><option value="en">Англи</option></select></label>
      </div>
      <fieldset className="library-access" aria-label="Унших боломж">
        {accessOptions.map(({ key, label, Icon }) => <button key={key} type="button" aria-pressed={access === key} onClick={() => { setAccess(access === key ? "" : key); setPage(1); }}><Icon size={13} aria-hidden="true"/> {label} <span>{accessCounts[key]}</span></button>)}
      </fieldset>
      <div className="library-results">
        <p ref={results} tabIndex={-1} aria-live="polite"><strong>{found.length} ном</strong>{found.length > 0 && <span> · {start + 1}–{Math.min(start + pageSize, found.length)}-ыг харуулж байна</span>}</p>
        {active && <button type="button" onClick={clear}>Шүүлт арилгах</button>}
      </div>
      <p className="library-note">Цахимаар унших холбоос бүтэн эхийг өөр сайтад нээнэ. Каталогийн холбоосоор номын мэдээлэл, зээлэх эсвэл худалдан авах боломжийг шалгана.</p>
      {found.length > 0 ? <ul className="library-grid">{found.slice(start, start + pageSize).map(book => <BookCard key={book.id} book={book}/>)}</ul> : <div className="library-empty"><Search size={22}/><h3>Ном олдсонгүй</h3><p>Нэр, зохиогчоо өөрөөр бичих эсвэл шүүлтээ өөрчлөөд үзээрэй.</p><button type="button" onClick={clear}>Бүх номыг харах</button></div>}
      {pages > 1 && <nav className="library-pagination" aria-label="Номын сангийн хуудас"><button type="button" disabled={page === 1} onClick={() => move(page - 1)}><ArrowLeft size={15}/> Өмнөх</button><span>Хуудас {page} / {pages}</span><button type="button" disabled={page === pages} onClick={() => move(page + 1)}>Дараах <ArrowRight size={15}/></button></nav>}
    </div>
  </section>;
}
