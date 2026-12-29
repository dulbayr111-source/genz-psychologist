import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Clapperboard, Film as FilmIcon, LibraryBig, Play, Search } from "lucide-react";
import { films, filmTopics, type Film, type FilmAccess, type FilmTopic } from "../data/films";

const pageSize = 9;
const topics = Object.keys(filmTopics) as FilmTopic[];
const accessOptions = {
  full: { label: "Бүтэн кино үзэх", Icon: Play },
  trailer: { label: "Трейлер үзэх", Icon: Clapperboard },
  catalog: { label: "Каталог үзэх", Icon: LibraryBig },
} as const;
const accessKeys = Object.keys(accessOptions) as FilmAccess[];
const normalize = (text: string) => text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const indexedFilms = films.map(film => ({ film, searchable: normalize(`${film.title} ${film.year}`) }));

function FilmCard({ film }: { film: Film }) {
  const { label, Icon } = accessOptions[film.access];
  return <li className="library-card film-card" data-film-id={film.id} data-access={film.access}>
    <div className="library-card-top">
      <span className="library-spine" aria-hidden="true"><FilmIcon size={20} strokeWidth={1.7}/><span>{String(film.id).padStart(2, "0")}</span></span>
      <div className="library-card-copy">
        <p className="library-meta">{film.year} <span>·</span> {filmTopics[film.topic]}</p>
        <h3>{film.title}</h3>
        <p className="film-viewing-note">{film.note}</p>
      </div>
    </div>
    <div className="library-card-footer">
      <a className="library-action" aria-label={`${film.title} — ${label}`} href={film.url} target="_blank" rel="noopener noreferrer"><Icon size={13} aria-hidden="true"/> {label} <ArrowUpRight size={13} aria-hidden="true"/></a>
      <span className="library-source">{film.source}</span>
    </div>
  </li>;
}

function FilmBanner() {
  return <header className="library-banner film-banner">
    <div className="library-banner-copy">
      <span className="eyebrow"><Clapperboard size={16} aria-hidden="true"/> КИНО САН</span>
      <h2 id="films-title">Сэтгэл судлалтай холбоотой 100 кино</h2>
      <p>Мэдрэмж, ой санамж, харилцааг өөр өнцгөөс харахад туслах гадаадын кинонууд.</p>
      <a href="#film-search" className="library-jump">Кино хайх <ArrowDown size={15} aria-hidden="true"/></a>
    </div>
    <svg className="film-art" viewBox="0 0 350 206" fill="none" aria-hidden="true">
      <ellipse cx="181" cy="104" rx="155" ry="53" transform="rotate(-18 181 104)" stroke="#f2a566" opacity=".64"/>
      <ellipse cx="181" cy="104" rx="155" ry="67" transform="rotate(17 181 104)" stroke="#f3b46d" strokeDasharray="2 6" opacity=".55"/>
      <path d="M46 48h20m-10-10v20m241 99h24m-12-12v24M276 32h14m-7-7v14" stroke="#ffcf95" strokeLinecap="round"/>
      <circle cx="66" cy="147" r="3" fill="#ffd18a"/><circle cx="301" cy="72" r="2" fill="#fff0d5"/>
      <g transform="rotate(-10 175 103)">
        <rect x="62" y="46" width="226" height="114" rx="12" fill="#ffc785" fillOpacity=".2" stroke="#f1b47c"/>
        <rect x="74" y="61" width="202" height="84" rx="7" fill="#ffc88f"/>
        <path d="M81 53h10m21 0h10m21 0h10m21 0h10m21 0h10m21 0h10m21 0h10m-186 100h10m21 0h10m21 0h10m21 0h10m21 0h10m21 0h10m21 0h10" stroke="#ffe4bd" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="175" cy="103" r="30" stroke="#9a552d" strokeDasharray="3 4"/>
        <path d="M166 89v28l23-14-23-14Z" fill="#55301f" stroke="#55301f" strokeLinejoin="round"/>
      </g>
    </svg>
  </header>;
}

export function FilmLibrary() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<FilmTopic | "">("");
  const [access, setAccess] = useState<FilmAccess | "">("");
  const [page, setPage] = useState(1);
  const section = useRef<HTMLElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const target = location.hash === "#films" ? section.current : location.hash === "#film-search" ? search.current : null;
    if (!target) return;
    const frame = requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));
    return () => cancelAnimationFrame(frame);
  }, []);
  const words = normalize(query).split(" ").filter(Boolean);
  const matches = indexedFilms.filter(({ film, searchable }) => (!topic || film.topic === topic) && words.every(word => searchable.includes(word)));
  const counts = { full: 0, trailer: 0, catalog: 0 };
  for (const { film } of matches) counts[film.access]++;
  const found = access ? matches.filter(({ film }) => film.access === access) : matches;
  const pages = Math.ceil(found.length / pageSize);
  const start = (page - 1) * pageSize;
  const clear = () => { setQuery(""); setTopic(""); setAccess(""); setPage(1); search.current?.focus(); };
  const move = (next: number) => { setPage(next); requestAnimationFrame(() => results.current?.focus()); };
  return <section ref={section} className="book-library film-library wrap" id="films" aria-labelledby="films-title">
    <FilmBanner />
    <div className="library-shelf">
      <div className="library-filters film-filters">
        <label htmlFor="film-search"><span id="film-search-label">Кино хайх</span><span className="library-search"><Search size={17} aria-hidden="true"/><input ref={search} id="film-search" aria-labelledby="film-search-label" type="search" value={query} onChange={e => { setQuery(e.target.value); setPage(1); }} placeholder="Киноны нэр, он"/></span></label>
        <label htmlFor="film-topic">Сэдэв<select id="film-topic" value={topic} onChange={e => { setTopic(e.target.value as FilmTopic | ""); setPage(1); }}><option value="">Бүх сэдэв</option>{topics.map(key => <option key={key} value={key}>{filmTopics[key]}</option>)}</select></label>
      </div>
      <fieldset className="library-access" aria-label="Үзэх холбоосын төрөл">
        {accessKeys.map(key => {
          const { label, Icon } = accessOptions[key];
          return <button key={key} type="button" aria-pressed={access === key} onClick={() => { setAccess(access === key ? "" : key); setPage(1); }}><Icon size={13} aria-hidden="true"/> {label} <span>{counts[key]}</span></button>;
        })}
      </fieldset>
      <div className="library-results">
        <p ref={results} tabIndex={-1} aria-live="polite"><strong>{found.length} кино</strong>{found.length > 0 && <span> · {start + 1}–{Math.min(start + pageSize, found.length)}-ыг харуулж байна</span>}</p>
        {(query || topic || access) && <button type="button" onClick={clear}>Шүүлт арилгах</button>}
      </div>
      <p className="library-note">Холбоосууд шинэ табад нээгдэнэ. Бүтэн кино нь бүс нутаг, захиалгын эрхээс хамаарч болно. Каталогт киноны мэдээлэл бий, бүтэн кино заавал байхгүй.</p>
      {found.length > 0 ? <ul className="library-grid">{found.slice(start, start + pageSize).map(({ film }) => <FilmCard key={film.id} film={film}/>)}</ul> : <div className="library-empty"><Search size={22} aria-hidden="true"/><h3>Кино олдсонгүй</h3><p>Нэр, оноо өөрөөр бичих эсвэл шүүлтээ өөрчлөөд үзээрэй.</p><button type="button" onClick={clear}>Бүх киног харах</button></div>}
      {pages > 1 && <nav className="library-pagination" aria-label="Кино сангийн хуудас"><button type="button" disabled={page === 1} onClick={() => move(page - 1)}><ArrowLeft size={15} aria-hidden="true"/> Өмнөх</button><span>Хуудас {page} / {pages}</span><button type="button" disabled={page === pages} onClick={() => move(page + 1)}>Дараах <ArrowRight size={15} aria-hidden="true"/></button></nav>}
      <p className="library-note film-content-note">Зарим кино сэтгэл зүйн хувьд хүнд сэдэв хөндөнө. Киноны дүрслэл нь оношилгоо, мэргэжлийн зөвлөгөө эсвэл судалгааны нотолгоо биш.</p>
    </div>
  </section>;
}
