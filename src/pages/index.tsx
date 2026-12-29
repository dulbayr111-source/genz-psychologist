import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, BookOpen, Check, CircleHelp, Frown, Heart, Laugh, Meh, RotateCcw, Smile, Sparkles, X, CloudRain, Brain, Globe, House, Microscope } from "lucide-react";
import { modules, type StudyModule } from "./modules";
import { BookLibrary } from "../components/book-library";
import { FilmLibrary } from "../components/film-library";
import { AccountButton } from "../components/account";
import { Home } from "../components/home";
import { News } from "../components/news";
import { Papers } from "../components/papers";
import { Research, ResearchDialog } from "../components/research";
import { organization } from "../data/organization";
import { StudyPlan } from "../components/study-plan";
import { researchTopics } from "../data/research";
import { Theories } from "../components/theories";
import { countTheories, theorySets } from "../data/theories";

const moods = [
  { name: "Баяртай", icon: Laugh, bg: "#fff2d8", tone: "#815816", quote: "Сайхан мөчөө түр азнаад анзаар. Чамд юу баяр авчирсныг санах нь үнэ цэнтэй." },
  { name: "Тайван", icon: Smile, bg: "#e8f5e9", tone: "#396e4d", quote: "Амар тайван мөчийг заавал ямар нэг зүйлээр дүүргэх албагүй. Зүгээр л мэдрээрэй." },
  { name: "Хэвийн", icon: Meh, bg: "#f0e9fa", tone: "#69449c", quote: "Өдөр бүр онцгой байх албагүй. Энгийн өдрүүдэд ч өөртөө халамжтай хандаж болно." },
  { name: "Түгшүүртэй", icon: Frown, bg: "#fbe9ed", tone: "#9b4166", quote: "Бүхнийг нэг дор шийдэх албагүй. Түр амьсгаа аваад, хийж болох хамгийн жижиг алхмаа сонго." },
  { name: "Гунигтай", icon: CloudRain, bg: "#e6effb", tone: "#42659b", quote: "Өнөөдөр хэцүү байж болно. Энэ мэдрэмжийг ганцаараа туулах албагүй — итгэдэг хүнтэйгээ ярилцаарай." },
];

// Нүүр ба гурван үндсэн хэсэг. anchors нь тухайн хэсэгт хамаарах холбоосууд.
const views = [
  { id: "home", label: "Нүүр", hint: "Бидний тухай", icon: House, anchors: ["home", "about", "install", "membership"] },
  { id: "theory", label: "Онол, практик", hint: "Хөтөлбөр, модуль, онол", icon: Brain, anchors: ["theory", "mood", "study", "modules"] },
  { id: "research", label: "Судалгаа", hint: "Арга зүй, SPSS, өгүүлэл", icon: Microscope, anchors: ["research", "papers", "research-tools"] },
  { id: "knowledge", label: "Танин мэдэхүй", hint: "Мэдээ, ном, кино", icon: Globe, anchors: ["knowledge", "news", "books", "book-search", "films", "film-search"] },
] as const;
type View = (typeof views)[number]["id"];
const viewOf = (hash: string) => views.find(view => (view.anchors as readonly string[]).includes(hash.slice(1)))?.id;

function useView() {
  const [view, setView] = useState<View>(() => viewOf(location.hash) ?? "home");
  useEffect(() => {
    let frame = 0;
    const sync = () => {
      const next = viewOf(location.hash);
      if (!next) return;
      setView(next);
      // Нуугдсан хэсэг харагдсаны дараа зорьсон газар руу гүйлгэнэ.
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" })); });
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", sync); };
  }, []);
  return view;
}

function ModuleDialog({ item, index, onClose }: { item: StudyModule; index: number; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null]);
  const answered = answers.filter(a => a !== null).length;
  const score = answers.reduce<number>((sum, value) => sum + (value ?? 0), 0);
  const Icon = item.icon;
  useEffect(() => {
    const el = dialog.current;
    el?.showModal();
    return () => el?.close();
  }, []);
  return (
    <dialog ref={dialog} className="module-dialog" aria-labelledby="dialog-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <article className="dialog-content">
        <header className="dialog-head" style={{ "--card": item.bg, "--tone": item.tone } as CSSProperties}>
          <div className="dialog-nav"><button className="back-btn" onClick={onClose} autoFocus><ArrowLeft size={17}/> Буцах</button><button className="close-btn" aria-label="Хаах" onClick={onClose}><X size={22}/></button></div>
          <div className="dialog-kicker"><Icon size={19}/> МОДУЛЬ {String(index + 1).padStart(2, "0")}</div>
          <h2 id="dialog-title">{item.title}</h2>
          <p>{item.intro}</p>
        </header>
        <div className="dialog-body">
          <section aria-labelledby="tips-title">
            <h3 id="tips-title">Туршаад үзэх хоёр арга</h3>
            <div className="tips">{item.tips.map(([title, tip], i) => <div className="tip" key={title}><span>{i + 1}</span><div><strong>{title}</strong><p>{tip}</p></div></div>)}</div>
          </section>
          <section className="quiz" aria-labelledby="quiz-title">
            <div className="quiz-head"><h3 id="quiz-title">Өөрийгөө ажиглах 3 асуулт</h3><span aria-live="polite">{answered} / 3</span></div>
            <p>Сүүлийн долоо хоногоо бодоод, өөрт хамгийн тохирох хариултыг сонгоорой.</p>
            {item.questions.map((question, i) => <fieldset key={question}>
              <legend>{i + 1}. {question}</legend>
              <div className="choices">{["Бараг үгүй", "Заримдаа", "Ихэнхдээ"].map((choice, value) => <label key={choice}><input type="radio" name={`question-${i}`} checked={answers[i] === value} onChange={() => setAnswers(prev => prev.map((answer, j) => i === j ? value : answer))}/><span>{choice}</span></label>)}</div>
            </fieldset>)}
            <div aria-live="polite">
              {answered === 3 && <div className="result">
                <div className="result-top"><strong>{score} / 6 оноо</strong><button className="reset-btn" onClick={() => setAnswers([null, null, null])}><RotateCcw size={15}/> Дахин хариулах</button></div>
                <p>{score < 2 ? "Эдгээр дадлыг нэг нэгээр нь туршиж эхлээрэй." : score < 5 ? "Зарим дадал хэдийн бий болжээ. Нэгийг нь сонгоод илүү тогтмол туршаарай." : "Эдгээр дадлыг тогтмол хэрэглэж байгаа бололтой. Өөрт тань хамгийн их тус болдгийг үргэлжлүүлээрэй."}</p>
                <p><strong>Дараагийн жижиг алхам:</strong> {item.action}</p>
              </div>}
            </div>
            <p className="quiz-note">Энэ бол өөрийгөө ажиглах дасгал бөгөөд оношилгоо биш.</p>
          </section>
          <Theories set={theorySets[index]} />
          <button className="back-btn final-back" onClick={onClose}><ArrowLeft size={17}/> Буцах</button>
        </div>
      </article>
    </dialog>
  );
}

function Orbits() {
  return <svg className="orbits" viewBox="0 0 1240 420" fill="none" aria-hidden="true">
    <defs><linearGradient id="orbital-lines" x1="135" y1="300" x2="1080" y2="35" gradientUnits="userSpaceOnUse"><stop stopColor="#c28755"/><stop offset=".49" stopColor="#e28e5d"/><stop offset="1" stopColor="#ffbc6f"/></linearGradient></defs>
    <g stroke="url(#orbital-lines)"><ellipse cx="620" cy="217" rx="545" ry="104" transform="rotate(-13 620 217)"/><ellipse cx="620" cy="217" rx="530" ry="117" transform="rotate(13 620 217)" strokeDasharray="4 6"/><path d="M124 185h52m-26-26v52m915-36h36m-18-18v36M303 326h26m-13-13v26M955 38h26m-13-13v26"/></g>
    <g fill="#ffdfaf" stroke="#c97949"><circle cx="244" cy="286" r="4"/><circle cx="1001" cy="91" r="5"/><circle cx="1041" cy="366" r="4"/><circle cx="202" cy="103" r="3"/></g>
    <g fill="#f2a463"><circle cx="116" cy="278" r="2"/><circle cx="1008" cy="279" r="2"/><circle cx="1086" cy="225" r="2.5"/><circle cx="329" cy="98" r="2"/></g>
  </svg>;
}

export default function Index() {
  const view = useView();
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [openModule, setOpenModule] = useState<number | null>(null);
  const [openTopic, setOpenTopic] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const mood = selectedMood !== null ? moods[selectedMood] : null;
  const close = () => {
    setOpenModule(null);
    setOpenTopic(null);
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }));
  };
  return (
    <div id="top" className="site">
      <div className="opening">
        <header className="site-header wrap">
          <a className="brand" href="#home"><span className="brand-mark"><Sparkles size={18}/></span><span>Z үеийн сэтгэл зүйч</span></a>
          <div className="header-side"><a className="header-org" href="#about">{organization.name}</a><AccountButton /></div>
        </header>
        <main>
          <nav className="view-tabs" aria-label="Сайтын хэсгүүд"><div className="wrap">{views.map(({ id, label, hint, icon: Icon }) => <a key={id} href={`#${id}`} aria-current={view === id ? "true" : undefined}><Icon size={22} aria-hidden="true"/><span><strong>{label}</strong><small>{hint}</small></span></a>)}</div></nav>
          <div id="home" hidden={view !== "home"}>
          <section className="hero wrap" aria-labelledby="hero-title">
            <Orbits />
            <div className="hero-inner">
              <div className="hero-label"><span /> ИХ СУРГУУЛИЙН ОЮУТНУУДАД <span /></div>
              <h1 id="hero-title"><span className="wordmark">Z ҮЕИЙН</span><span className="hero-title">Сэтгэл зүйч</span></h1>
              <p>Сэтгэл санаагаа ойлгож, хичээлийн стрессээ зохицуулж, өөрийгөө илүү сайн танихад туслах орон зай.</p>
              <div className="hero-actions"><a className="cta cta-primary" href="#study">Сурч эхлэх <ArrowDown size={17}/></a><a className="cta cta-secondary" href="#mood">Мэдрэмжээ анзаарах <Heart size={17}/></a></div>
            </div>
          </section>
          <Home entries={views.slice(1)} />
          </div>
          <div id="theory" hidden={view !== "theory"}>
            <nav className="view-jump wrap" aria-label="Онол, практикийн хэсгүүд"><a href="#mood">Сэтгэл санаа</a><a href="#study">Сурах хөтөлбөр</a><a href="#modules">12 модуль</a></nav>
          <section id="mood" className="mood-panel wrap" aria-labelledby="mood-title">
            <div className="mood-top">
              <div className="mood-copy"><span className="eyebrow"><Heart size={13}/> ӨДРИЙН ТЭМДЭГЛЭЛ</span><h2 id="mood-title">Өнөөдөр ямар байна?</h2></div>
              <div className="mood-options" role="group" aria-label="Өнөөдрийн сэтгэл санаа">{moods.map(({ name, icon: Icon, bg, tone }, i) => <button key={name} className="mood-button" aria-pressed={selectedMood === i} style={{ "--mood-bg": bg, "--mood-tone": tone } as CSSProperties} onClick={() => setSelectedMood(i)}><span className="mood-icon"><Icon size={24}/>{selectedMood === i && <span className="mood-check"><Check size={10}/></span>}</span>{name}</button>)}</div>
            </div>
            <div className="mood-message" aria-live="polite"><Sparkles size={15}/><p>{mood ? `«${mood.quote}»` : "Одоо мэдэрч буй зүйлээ сонгоод, өөртөө зориулсан нэг өгүүлбэр уншаарай."}</p></div>
          </section>
          <StudyPlan onOpen={(ref, button) => { opener.current = button; if (ref.kind === "module") setOpenModule(ref.index); else setOpenTopic(ref.index); }} />
          <section className="modules wrap" id="modules" aria-labelledby="modules-title">
            <div className="section-head">
              <div className="section-label"><span className="eyebrow"><BookOpen size={14}/> ӨӨРИЙГӨӨ ТАНИХ НЬ</span><span className="module-count">12 МОДУЛЬ</span></div>
              <h2 id="modules-title">Сэтгэл зүйн модулиуд</h2>
              <p>Өөрт хэрэгтэй сэдвээ сонгоод, бодит зөвлөгөө уншиж, гурван асуултаар өөрийгөө ажиглаарай.</p>
            </div>
            <div className="module-grid">{modules.map(({ title, icon: Icon, bg, tone, desc }, i) => <button key={title} className="module-card" aria-haspopup="dialog" style={{ "--card": bg, "--tone": tone } as CSSProperties} onClick={e => { opener.current = e.currentTarget; setOpenModule(i); }}>
              <span className="card-top"><span className="module-icon"><Icon size={23}/></span><span className="card-number">МОДУЛЬ {String(i + 1).padStart(2, "0")}</span></span>
              <span className="card-title">{title}</span><span className="card-desc">{desc}</span>
              <span className="card-action">Модуль нээх · {countTheories(theorySets[i])} онол <ArrowRight size={16}/></span>
            </button>)}</div>
          </section>
          </div>
          <div hidden={view !== "research"}>
            <nav className="view-jump wrap" aria-label="Судалгааны хэсгүүд"><a href="#research">Арга зүй, SPSS</a><a href="#research-tools">Тооцоолуур</a><a href="#papers">Судалгааны бичвэр</a></nav>
            <Research />
            <Papers />
          </div>
          <div id="knowledge" hidden={view !== "knowledge"}>
            <nav className="view-jump wrap" aria-label="Танин мэдэхүйн хэсгүүд"><a href="#news">Мэдээ</a><a href="#books">100 ном</a><a href="#films">100 кино</a></nav>
            <News />
            <BookLibrary />
            <FilmLibrary />
          </div>
          <section className="support-band" aria-labelledby="support-title"><div className="support-inner wrap"><CircleHelp size={29}/><div><h2 id="support-title">Тусламж хүсэх нь хэвийн зүйл.</h2><p>Энэ апп нь онош тавихгүй, мэргэжлийн зөвлөгөөг орлохгүй. Хэцүү мэдрэмж удаан үргэлжилж, өдөр тутмын амьдралд нөлөөлж байвал сургуулийнхаа сэтгэл зүйч эсвэл эрүүл мэндийн мэргэжилтэнд хандаарай.</p></div></div></section>
        </main>
      </div>
      <footer className="site-footer wrap"><a className="brand" href="#home"><span className="brand-mark"><Sparkles size={17}/></span>Z үеийн сэтгэл зүйч</a><a className="footer-top" href="#top">Дээш очих <ArrowUp size={16}/></a></footer>
      {openTopic !== null && <ResearchDialog key={`topic-${openTopic}`} item={researchTopics[openTopic]} index={openTopic} onClose={close}/>}
      {openModule !== null && <ModuleDialog key={openModule} item={modules[openModule]} index={openModule} onClose={close}/>}
    </div>
  );
}
