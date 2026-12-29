import { useState } from "react";
import { ArrowUpRight, ChevronDown, FileText, Search } from "lucide-react";
import { papers, paperTopics } from "../data/papers";

const normalize = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const indexed = papers.map(paper => ({ paper, text: normalize([paper.title, paper.original, paper.authors, paper.journal, paper.year, paper.finding].join(" ")) }));

export function Papers() {
  const [topic, setTopic] = useState("");
  const [query, setQuery] = useState("");
  const words = normalize(query).split(" ").filter(Boolean);
  const found = indexed.filter(({ paper, text }) => (!topic || paper.topic === topic) && words.every(word => text.includes(word)));
  return <section className="papers wrap" id="papers" aria-labelledby="papers-title">
    <div className="section-head">
      <div className="section-label"><span className="eyebrow"><FileText size={14}/> СУДАЛГААНЫ БИЧВЭР</span><span className="module-count">{papers.length} ӨГҮҮЛЭЛ</span></div>
      <h2 id="papers-title">Судалгаа юу гэж байна?</h2>
      <p>Сэтгэл судлалын өгүүллүүдийн монгол тойм. Товчийг нь уншаад, эх бичвэрийг нь нээгээрэй.</p>
    </div>
    <div className="library-filters papers-filters">
      <label htmlFor="paper-search"><span>Өгүүлэл хайх</span><span className="library-search"><Search size={17}/><input id="paper-search" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Нойр, түгшүүр, зохиогч…"/></span></label>
      <label htmlFor="paper-topic">Сэдэв<select id="paper-topic" value={topic} onChange={e => setTopic(e.target.value)}><option value="">Бүх сэдэв</option>{paperTopics.map(item => <option key={item}>{item}</option>)}</select></label>
    </div>
    <p className="papers-count" role="status">{found.length ? `${found.length} өгүүлэл` : "Өгүүлэл олдсонгүй. Өөр үгээр хайж үзээрэй."}</p>
    <div className="papers-list">{found.map(({ paper }) => <details className="theory" key={paper.original}>
      <summary><span><strong>{paper.title}</strong><small>{paper.authors} · {paper.year} · {paper.design}</small></span><ChevronDown size={18} aria-hidden="true"/></summary>
      <div className="theory-body">
        <p lang="en" className="papers-original">{paper.original}</p>
        <p><b>Юу олсон бэ:</b> {paper.finding}</p>
        <p><b>Хэнийг судалсан:</b> {paper.sample}</p>
        <p><b>Чамд ямар хэрэгтэй:</b> {paper.meaning}</p>
        <p><b>Болгоомжтой унших:</b> {paper.caution}</p>
        <p className="theory-source">{paper.journal}, {paper.year}. <a href={paper.url} target="_blank" rel="noreferrer">{paper.open ? "Бүтэн бичвэр унших" : "Хураангуй унших"} <ArrowUpRight size={12} aria-hidden="true"/></a></p>
      </div>
    </details>)}</div>
    <p className="account-hint papers-note">g гэдэг нь ялгааны хэмжээ: ойролцоогоор 0.2 бага, 0.5 дунд, 0.8 их. Сөрөг тэмдэг нь шинж тэмдэг буурсныг илтгэнэ. Дипломын ажилдаа иш татахдаа тоймоос биш, эх өгүүллээс нь уншиж эшлээрэй.</p>
  </section>;
}
